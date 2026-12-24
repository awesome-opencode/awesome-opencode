#!/usr/bin/env node
'use strict';
// Trusted Git-object intake prototype; no candidate checkout or code execution.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {LIMITS,isEntryPath,validatePaths,collect,runWorker,boundedFile,utf8}=require('./intake.cjs');
const REPOSITORY='awesome-opencode/awesome-opencode',REMOTE='https://github.com/'+REPOSITORY+'.git';
const SHA=/^[0-9a-f]{40}$/;
const MAX_EVENT=1048576,MAX_COMMIT=131072,MAX_DIFF=262144,MAX_GIT_MS=10000,MAX_FETCH_MS=60000;
const ACTIONS=new Set(['opened','reopened','synchronize','ready_for_review']);
function fail(x){throw new Error(x);}
function sha(x){if(typeof x!=='string'||x.length!==40||!SHA.test(x))fail('Invalid full Git SHA');return x;}
function parseEvent(e,expected){
  if(!e||typeof e!=='object'||!ACTIONS.has(e.action)||e.repository?.full_name!==REPOSITORY||
    e.pull_request?.base?.repo?.full_name!==REPOSITORY||e.pull_request?.base?.ref!=='main'||
    e.pull_request?.state!=='open'||e.pull_request?.merged===true)fail('Unsupported event or repository');
  const number=e.number;
  if(!Number.isSafeInteger(number)||number<=0||e.pull_request.number!==number)fail('Invalid pull request identity');
  const base=sha(expected.base),head=sha(expected.head),candidate=sha(expected.candidate);
  if(base===head||base===candidate||head===candidate)fail('Commit identities must be distinct');
  if(sha(e.pull_request.base.sha)!==base||sha(e.pull_request.head?.sha)!==head)fail('Event SHA mismatch');
  // Candidate must come from independently supplied GITHUB_SHA. If the event
  // also includes a merge_commit_sha it must agree; ordered parents still checked.
  const c=e.pull_request.merge_commit_sha;
  if(c!==undefined&&c!==null&&sha(c)!==candidate)fail('Event merge SHA mismatch');
  return {number,base,head,candidate};
}
function git(repo,args,{timeout=MAX_GIT_MS,maxBuffer=MAX_DIFF}={}){
  // No candidate checkout, credential helper, inherited Git config or lazy
  // blob retrieval. Object repository must itself be caller-controlled.
  const env={PATH:process.env.PATH,HOME:path.join(repo,'.awesome-intake-no-home'),XDG_CONFIG_HOME:path.join(repo,'.awesome-intake-no-home'),LANG:'C',LC_ALL:'C',GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',
    GIT_TERMINAL_PROMPT:'0',GIT_NO_REPLACE_OBJECTS:'1',GIT_NO_LAZY_FETCH:'1',GIT_OPTIONAL_LOCKS:'0',GIT_LITERAL_PATHSPECS:'1'};
  const r=spawnSync('git',['--no-pager','--no-replace-objects','-c','core.hooksPath=/dev/null','-c','maintenance.auto=false',
    '-c','gc.auto=0','-c','credential.helper=','-c','protocol.file.allow=never','-C',repo,...args],{shell:false,env,timeout,maxBuffer,killSignal:'SIGKILL'});
  if(r.error||r.signal||r.status!==0)fail('Git object operation failed or exceeded resource bound');
  return {stdout:r.stdout,stderr:r.stderr};
}
const gitText=(repo,args,opts)=>utf8(git(repo,args,opts).stdout);
function objectSize(repo,oid,type){
  sha(oid);
  if(gitText(repo,['cat-file','-t',oid],{maxBuffer:1024}).trim()!==type)fail('Unexpected Git object type or missing object');
  const s=gitText(repo,['cat-file','-s',oid],{maxBuffer:1024}).trim();
  if(!/^[0-9]+$/.test(s)||!Number.isSafeInteger(Number(s)))fail('Invalid Git object size');
  return Number(s);
}
function commitParents(repo,oid){
  if(objectSize(repo,oid,'commit')>MAX_COMMIT)fail('Commit metadata exceeds size bound');
  const text=utf8(git(repo,['cat-file','commit',oid],{maxBuffer:MAX_COMMIT}).stdout),split=text.indexOf('\n\n');
  if(split<0)fail('Malformed commit metadata');
  const headers=text.slice(0,split).split('\n');
  if(!/^tree [0-9a-f]{40}$/.test(headers[0]||''))fail('Malformed commit tree');
  return headers.filter(l=>l.startsWith('parent ')).map(l=>sha(l.slice(7)));
}
function verifyParents(repo,i){
  // Raw headers rather than shallow-history parent inference.
  commitParents(repo,i.base);commitParents(repo,i.head);
  const p=commitParents(repo,i.candidate);
  if(p.length!==2||p[0]!==i.base||p[1]!==i.head)fail('Candidate ordered parents mismatch');
}
function parseDiff(raw){
  const text=utf8(raw);if(!text)return [];
  if(!text.endsWith('\0'))fail('Malformed structured Git diff');
  const fields=text.slice(0,-1).split('\0');
  if(fields.length%2||fields.length/2>LIMITS.files)fail('Git diff file count or shape exceeds bound');
  const seen=new Set(),out=[];
  for(let n=0;n<fields.length;n+=2){
    const m=/^:([0-7]{6}) ([0-7]{6}) ([0-9a-f]{40}) ([0-9a-f]{40}) ([AMDT])$/.exec(fields[n]),p=fields[n+1];
    if(!m||!p||seen.has(p))fail('Malformed or duplicate Git diff entry');
    seen.add(p);out.push({oldMode:m[1],newMode:m[2],oldOid:m[3],newOid:m[4],status:m[5],path:p});
  }return out;
}
function reviewReasons(changes){
  if(!changes.length)return {empty_change_set:1};
  const r={},add=k=>{r[k]=(r[k]||0)+1;},zero='0'.repeat(40);
  for(const c of changes){
    if(!isEntryPath(c.path))add('non_catalog_or_invalid_path');
    if(c.status==='D')add('deletion_or_rename_requires_review');
    else if(c.status==='T'||c.newMode!=='100644'||(c.status==='A'&&(c.oldMode!=='000000'||c.oldOid!==zero))||
      (c.status==='M'&&(c.oldMode!=='100644'||c.oldOid===zero))||c.newOid===zero)add('unexpected_git_mode_or_change');
  }return r;
}
function stage(repo,i){
  verifyParents(repo,i);
  const changes=parseDiff(git(repo,['diff-tree','-r','--no-commit-id','--raw','-z','--no-renames','--no-ext-diff',
    '--no-textconv','--no-abbrev',i.base,i.candidate,'--'],{maxBuffer:MAX_DIFF}).stdout);
  const reasons=reviewReasons(changes);
  // Mixed change sets require human review. No candidate blob contents are
  // read or staged if any deletion, out-of-scope path or unexpected mode.
  if(Object.keys(reasons).length)return {result:'requires_human_review',changed:changes.length,reasons,validated:0};
  validatePaths(changes.map(c=>c.path));let bytes=0;
  for(const c of changes){
    c.size=objectSize(repo,c.newOid,'blob');bytes+=c.size;
    if(c.size>LIMITS.fileBytes||bytes>LIMITS.totalBytes)fail('Candidate blob byte budget exceeded');
  }
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'awesome-candidate-data-'));
  try{
    for(const c of changes){
      const blob=git(repo,['cat-file','blob',c.newOid],{maxBuffer:LIMITS.fileBytes+1}).stdout;
      if(blob.length!==c.size)fail('Candidate blob byte size mismatch');
      const dest=path.join(root,...c.path.split('/'));
      fs.mkdirSync(path.dirname(dest),{recursive:true,mode:0o700});fs.writeFileSync(dest,blob,{flag:'wx',mode:0o600});
    }
    const staged=collect(root,changes.map(c=>c.path));
    if(staged.bytes!==bytes)fail('Staged candidate byte size mismatch');
    return {result:'validated_catalog_data_only',changed:changes.length,bytes,validated:runWorker(staged.files)};
  }finally{fs.rmSync(root,{recursive:true,force:true});}
}
function fetchStage(i){
  // Non-active workflow prototype. Exact trusted base checkout first.
  const trusted=path.resolve(__dirname,'../..');
  if(gitText(trusted,['rev-parse','HEAD'],{maxBuffer:1024}).trim()!==i.base)fail('Trusted validator checkout does not match base');
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'awesome-object-db-'));
  try{
    git(root,['init','--bare','--template='],{maxBuffer:16384});
    const r=git(root,['-c','fetch.fsckObjects=true','-c','transfer.fsckObjects=true','fetch','--no-tags','--no-auto-maintenance',
      '--depth=2','--filter=blob:limit='+(LIMITS.fileBytes+1),REMOTE,
      'refs/pull/'+i.number+'/merge:refs/heads/candidate'],{timeout:MAX_FETCH_MS,maxBuffer:65536});
    // Advisory transport optimization, NOT a hard pack-byte limit.
    if(/filtering not recognized|does not support filter|filter.*unsupported/i.test(utf8(r.stderr)))fail('Remote did not support requested filter');
    if(gitText(root,['rev-parse','refs/heads/candidate'],{maxBuffer:1024}).trim()!==i.candidate)fail('Fetched candidate ref changed');
    return stage(root,i);
  }finally{fs.rmSync(root,{recursive:true,force:true});}
}
function options(argv){
  const o={};for(let j=0;j<argv.length;j++){
    const a=argv[j];
    if(a==='--fetch'&&!o.fetch)o.fetch=true;
    else if(['--objects','--event','--base','--head','--candidate'].includes(a)&&!Object.hasOwn(o,a.slice(2))&&argv[j+1]&&!argv[j+1].startsWith('--'))o[a.slice(2)]=argv[++j];
    else fail('Invalid or duplicate option');
  }
  if(!['event','base','head','candidate'].every(k=>o[k])|| (!!o.objects===!!o.fetch))fail('Expected event, base, head and candidate plus exactly one object source');
  return o;
}
function run(argv){
  const o=options(argv);let event;
  try{event=JSON.parse(utf8(boundedFile(o.event,MAX_EVENT)));}catch{fail('Invalid bounded event JSON');}
  const i=parseEvent(event,o),result=o.fetch?fetchStage(i):stage(path.resolve(o.objects),i);
  return {mode:'trusted-git-data-intake-prototype',repository:REPOSITORY,pull_request:i.number,base:i.base,head:i.head,candidate:i.candidate,...result};
}
if(require.main===module){
  try{const r=run(process.argv.slice(2));process.stdout.write(JSON.stringify(r,null,2)+'\n');if(r.result==='requires_human_review')process.exitCode=2;}
  catch(e){const safe=typeof e.message==='string'&&/^[A-Za-z0-9 /:.,_-]+$/.test(e.message)&&!e.code;process.stderr.write('Trusted Git intake rejected: '+(safe?e.message:'object or input operation failed')+'\n');process.exitCode=1;}
}
module.exports={parseEvent,parseDiff,reviewReasons,stage,run};
