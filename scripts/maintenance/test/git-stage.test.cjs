'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process'),yaml=require('js-yaml');
const {parseEvent,parseDiff,reviewReasons,parseTree,stage,deadline}=require('../git-stage.cjs'),{LIMITS}=require('../intake.cjs');
const cli=path.join(__dirname,'../git-stage.cjs'),REPO='awesome-opencode/awesome-opencode';
const entry='name: Example\nrepo: https://github.com/example/project\ntagline: Synthetic entry\ndescription: Plain sample.\n';
function fixture(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'awesome-git-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const repo=path.join(root,'repo');fs.mkdirSync(repo);
  function git(...args){
    const r=spawnSync('git',['-c','user.name=Fixture','-c','user.email=fixture@example.invalid','-c','core.hooksPath=/dev/null','-C',repo,...args],{
      encoding:'utf8',shell:false,env:{PATH:process.env.PATH,LANG:'C',GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',GIT_TERMINAL_PROMPT:'0'}});
    assert.equal(r.status,0,r.stderr);return r.stdout.trim();
  }
  const put=(name,content)=>{const p=path.join(repo,name);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,content);return p;};
  git('init','-q','-b','main','--template=');
  put('data/plugins/original.yaml',entry);
  for(const type of ['themes','agents','projects','resources'])put('data/'+type+'/base-'+type+'.yaml',entry.replace('/project','/'+type));
  git('add','--all');git('commit','-qm','fixture base');
  let base=git('rev-parse','HEAD');
  function candidate(change,{reverse=false,single=false,divergent=false}={}){
    change({repo,put,git});git('add','--all');git('commit','-qm','fixture head','--allow-empty');
    const head=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
    const parents=single?['-p',base]:reverse?['-p',head,'-p',base]:['-p',base,'-p',head];
    let candidate;
    if(divergent){
      git('checkout','--detach',base);put('data/plugins/base-only.yaml',entry.replace('/project','/base-only'));
      git('add','--all');git('commit','-qm','divergent base');base=git('rev-parse','HEAD');
      git('merge','--no-ff','--no-edit',head);candidate=git('rev-parse','HEAD');
    }else candidate=git('commit-tree',tree,...parents,'-m','fixture test merge');
    const event={number:42,action:'synchronize',repository:{full_name:REPO},pull_request:{number:42,state:'open',merged:false,base:{repo:{full_name:REPO},ref:'main',sha:base},head:{sha:head},merge_commit_sha:candidate}};
    return {base,head,candidate,event,repo,root,put,git};
  }
  return {candidate};
}
function run(f,{event=f.event,expected=f,fetch=false}={}){
  const eventPath=path.join(f.root,'event.json');fs.writeFileSync(eventPath,JSON.stringify(event));
  return spawnSync(process.execPath,[cli,...(fetch?['--fetch']:['--objects',f.repo]),'--event',eventPath,
    '--base',expected.base,'--head',expected.head,'--candidate',expected.candidate],{encoding:'utf8'});
}
function result(r,status){assert.equal(r.status,status,r.stderr||r.stdout);return JSON.parse(r.stdout);}
function rejected(r){assert.equal(r.status,1,r.stdout||r.stderr);assert.match(r.stderr,/^Trusted Git intake rejected:/);}
test('actual entrypoint validates whole immutable tree and routes valid bulk additions/modifications to review',t=>{
  const f=fixture(t).candidate(({put})=>{put('data/plugins/original.yaml',entry.replace('Plain sample.','Updated sample.'));put('data/plugins/other.ntfy.yaml',entry.replace('/project','/other'));});
  f.put('data/plugins/original.yaml','uncommitted irrelevant text');
  const before=f.git('rev-parse','HEAD'),r=result(run(f),2);
  assert.equal(r.result,'requires_human_review');assert.equal(r.reasons.bulk_catalog_change,2);assert.equal(r.validated,6);assert.equal(f.git('rev-parse','HEAD'),before);
  assert.equal(fs.readFileSync(path.join(f.repo,'data/plugins/original.yaml'),'utf8'),'uncommitted irrelevant text');
});
test('deletion requires review, never counted as pass',t=>{
  const f=fixture(t).candidate(({repo})=>fs.unlinkSync(path.join(repo,'data/plugins/original.yaml')));
  const r=result(run(f),2);assert.equal(r.validated,0);assert.equal(r.reasons.deletion_or_rename_requires_review,1);
});
test('rename is deletion/addition and requires review',t=>{
  const f=fixture(t).candidate(({repo})=>fs.renameSync(path.join(repo,'data/plugins/original.yaml'),path.join(repo,'data/plugins/renamed.yaml')));
  const r=result(run(f),2);assert.equal(r.changed,2);assert.equal(r.reasons.deletion_or_rename_requires_review,1);
});
test('mixed data and candidate manifest/script/workflow change holds entire PR',t=>{
  const f=fixture(t).candidate(({put})=>{
    put('data/plugins/add.yaml','name: [synthetic invalid text');put('package.json','{"name":"fixture-only","scripts":{"postinstall":"echo not-run"}}');
    put('scripts/validate.js','console.log("not executed");\n');put('.github/workflows/example.yml','name: fixture only\n');
  });
  const out=run(f),r=result(out,2);assert.equal(r.validated,0);assert.equal(r.reasons.non_catalog_or_invalid_path,3);
  assert.ok(!out.stdout.includes('not-run'));assert.ok(!out.stderr.includes('synthetic invalid text'));
});
test('even candidate schema and example changes require separate review',t=>{
  const f=fixture(t).candidate(({put})=>{put('data/schema.json','{}');put('data/examples/ex.yaml',entry);});
  const r=result(run(f),2);assert.equal(r.reasons.non_catalog_or_invalid_path,2);
});
test('symlink mode is not materialized',t=>{
  const f=fixture(t).candidate(({repo})=>fs.symlinkSync('original.yaml',path.join(repo,'data/plugins/link.yaml')));
  assert.equal(result(run(f),2).reasons.unexpected_git_mode_or_change,1);
});
test('executable mode requires review',t=>{
  const f=fixture(t).candidate(({put})=>fs.chmodSync(put('data/plugins/executable.yaml',entry),0o755));
  assert.equal(result(run(f),2).reasons.unexpected_git_mode_or_change,1);
});
test('invalid filename is not printed or passed to shell',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/space name.yaml',entry));
  const r=run(f),body=result(r,2);assert.equal(body.reasons.non_catalog_or_invalid_path,1);assert.ok(!r.stdout.includes('space name'));
});
test('no-op candidate cannot pass automatically',t=>{
  const f=fixture(t).candidate(()=>{});
  assert.equal(result(run(f),2).reasons.empty_change_set,1);
});
test('event repository/ref/PR number/action mismatch rejected',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')));
  for(const mutate of [e=>e.repository.full_name='other/repo',e=>e.pull_request.base.repo.full_name='other/repo',
    e=>e.pull_request.base.ref='other',e=>e.pull_request.number=43,e=>e.action='closed',e=>e.pull_request.state='closed']){
    const e=structuredClone(f.event);mutate(e);rejected(run(f,{event:e}));
  }
});
test('event SHA mismatch, malformed SHA, unresolved candidate rejected',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')));
  const modified=structuredClone(f.event);modified.pull_request.merge_commit_sha='b'.repeat(40);rejected(run(f,{event:modified}));
  rejected(run(f,{expected:{...f,base:'main'}}));
  rejected(run(f,{expected:{...f,head:'b'.repeat(40)}}));
  const missing='b'.repeat(40),event=structuredClone(f.event);event.pull_request.merge_commit_sha=missing;
  rejected(run(f,{event,expected:{...f,candidate:missing}}));
});
test('candidate requires exact ordered pair of parents',t=>{
  const reversed=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')),{reverse:true});
  const single=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')),{single:true});
  for(const f of [reversed,single]){const r=run(f);rejected(r);assert.match(r.stderr,/parents mismatch/);}
});
test('missing event merge SHA still requires independent candidate and parents',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')));const e=structuredClone(f.event);delete e.pull_request.merge_commit_sha;
  assert.equal(result(run(f,{event:e}),0).validated,6);
});
test('duplicate structured diff paths, malformed diff, over-budget count rejected',()=>{
  const meta=':000000 100644 '+'0'.repeat(40)+' '+'a'.repeat(40)+' A';
  const row=meta+'\0data/plugins/add.yaml\0';assert.throws(()=>parseDiff(Buffer.from(row+row)),/duplicate/);
  assert.throws(()=>parseDiff(Buffer.from(row.slice(0,-1))),/Malformed/);
  const big=Array.from({length:LIMITS.files+1},(_,n)=>meta+'\0data/plugins/item-'+n+'.yaml\0').join('');
  assert.throws(()=>parseDiff(Buffer.from(big)),/file count/);
});
test('candidate blob byte bounds fail before parse',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/too-large.yaml',' '.repeat(LIMITS.fileBytes+1)));
  const r=run(f);rejected(r);assert.match(r.stderr,/byte budget exceeded/);
});
test('aggregate blob budget across distinct paths fails',t=>{
  const f=fixture(t).candidate(({put})=>{
    for(let n=0;n<=Math.floor(LIMITS.totalBytes/LIMITS.fileBytes);n++)put('data/plugins/item-'+n+'.yaml',' '.repeat(LIMITS.fileBytes));
  });
  const r=run(f);rejected(r);assert.match(r.stderr,/byte budget exceeded/);
});
test('malformed approved YAML is rejected by shared worker without input echo',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml','name: [synthetic invalid text'));
  const r=run(f);rejected(r);assert.ok(!r.stderr.includes('synthetic invalid text'));
});
test('fetch prototype refuses untrusted base checkout before network',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')));const r=run(f,{fetch:true});rejected(r);assert.match(r.stderr,/checkout does not match base/);
});
test('non-active workflow example uses read-only permissions and pinned actions',()=>{
  const file=path.resolve(__dirname,'../../../maintenance/examples/trusted-intake.workflow.yml'),text=fs.readFileSync(file,'utf8'),wf=yaml.load(text);
  assert.equal(wf.permissions.contents,'read');assert.deepEqual(Object.keys(wf.permissions),['contents']);
  assert.ok(wf.on.pull_request);assert.ok(!wf.on.pull_request_target);
  const steps=wf.jobs['trusted-data'].steps;assert.ok(steps.filter(x=>x.uses).every(x=>/@[0-9a-f]{40}$/.test(x.uses)));
  assert.equal(steps[0].with['persist-credentials'],false);assert.equal(steps[1].with['node-version'],'24.24.0');assert.equal(steps[1].with['package-manager-cache'],false);assert.match(steps[2].run,/--ignore-scripts/);
  assert.ok(!text.includes('continue-on-error'));assert.match(steps[3].run,/"\$GITHUB_SHA"/);
});

test('single valid addition checks all unchanged entries and uses actual merged (not head) tree',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')),{divergent:true});
  const r=result(run(f),0);assert.equal(r.changed,1);assert.equal(r.validated,7);assert.equal(r.published,7);
});
test('duplicate canonical repo with unchanged baseline rejected across GitHub name case, git suffix and slash',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/duplicate.yaml',entry.replace('example/project','Example/PROJECT.git/')));
  const r=run(f);rejected(r);assert.match(r.stderr,/Duplicate published repository identity/);
});
test('global duplicate ID with unchanged entry rejected',t=>{
  const f=fixture(t).candidate(({put})=>put('data/themes/original.yaml',entry.replace('/project','/new')));
  const r=run(f);rejected(r);assert.match(r.stderr,/Duplicate published product ID/);
});
test('separate monorepo subpath is not the same repository identity',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/project/tree/main/packages/second')));
  assert.equal(result(run(f),0).published,6);
});
test('invalid URL credentials rejected using shared catalog policy',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('https://github.com','https://user@github.com')));
  const r=run(f);rejected(r);assert.match(r.stderr,/Invalid catalog link/);
});
test('gitlink is treated as non-catalog mode and does not recurse',t=>{
  const f=fixture(t).candidate(({repo,git})=>{
    const p='data/plugins/submodule.yaml';fs.mkdirSync(path.join(repo,p));
    git('update-index','--add','--cacheinfo','160000,'+git('rev-parse','HEAD')+','+p);
  });
  const r=result(run(f),2);assert.equal(r.reasons.unexpected_git_mode_or_change,1);
});
test('invalid UTF-8 in blob fails closed',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',Buffer.concat([Buffer.from(entry),Buffer.from([255])])));
  const r=run(f);rejected(r);assert.match(r.stderr,/not valid UTF-8/);
});
test('missing loose object cannot become successful partial catalog',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')));
  const oid=f.git('rev-parse',f.candidate+':data/plugins/add.yaml');
  fs.unlinkSync(path.join(f.repo,'.git/objects',oid.slice(0,2),oid.slice(2)));
  rejected(run(f));
});
test('overall deadline fails before Git or parsing even for valid fixture',t=>{
  const f=fixture(t).candidate(({put})=>put('data/plugins/add.yaml',entry.replace('/project','/new')));
  assert.throws(()=>stage(f.repo,f,{remaining:deadline(0)}),/Overall Git staging deadline exceeded/);
});
test('structured tree refuses duplicate paths, invalid UTF-8 and over-count',()=>{
  const line='100644 blob '+ 'a'.repeat(40)+'\tdata/plugins/add.yaml\0';
  assert.throws(()=>parseTree(Buffer.from(line+line)),/Unexpected merged catalog/);
  assert.throws(()=>parseTree(Buffer.from([255])),/UTF-8/);
  assert.throws(()=>parseTree(Buffer.from(line.repeat(LIMITS.files+3))),/file count/);
});
