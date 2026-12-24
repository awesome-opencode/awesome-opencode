#!/usr/bin/env node
'use strict';
// Standalone standard-library-only offline artifact verifier. No network,
// package install, Git push, artifact execution or target checkout writes.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const FILES=Object.freeze(['README.md','dist/registry.json']),MAX_ARTIFACT=4*1024*1024,MAX_MANIFEST=8192;
const HEX40=/^[a-f0-9]{40}$/,HEX64=/^[a-f0-9]{64}$/,NUM=/^[1-9][0-9]{0,19}$/;
const keys=(obj,expected)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).sort().join('|')===[...expected].sort().join('|');
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function fail(s){throw new Error(s);}
function match(value,pattern){return typeof value==='string'&&pattern.test(value)&&pattern.exec(value)[0]===value;}
const META=['source_sha','run_id','run_attempt','package_sha256','lock_sha256'];
function validMeta(m){
  if(!keys(m,META)||!match(m.source_sha,HEX40)||!match(m.run_id,NUM)||!match(m.run_attempt,NUM)||
    !match(m.package_sha256,HEX64)||!match(m.lock_sha256,HEX64))fail('Invalid artifact source or run metadata');
}
function validOutput(bytes){
  return Buffer.isBuffer(bytes)&&bytes.length>0&&bytes.length<=MAX_ARTIFACT;
}
function makeManifest(meta,outputs){
  validMeta(meta);
  if(!keys(outputs,FILES))fail('Artifact outputs must have exactly the fixed destinations');
  const files=FILES.map(name=>{
    const bytes=outputs[name];if(!validOutput(bytes))fail('Invalid artifact output size');
    return {path:name,bytes:bytes.length,sha256:hash(bytes)};
  });
  return {schema_version:1,...Object.fromEntries(META.map(k=>[k,meta[k]])),files};
}
function realDir(dir){
  const resolved=path.resolve(dir),actual=fs.realpathSync(resolved);
  if(actual!==resolved||!fs.lstatSync(resolved).isDirectory())fail('Invalid artifact directory');
  return resolved;
}
function readBounded(file,limit){
  const resolved=path.resolve(file);
  if(fs.realpathSync(resolved)!==resolved)fail('Artifact symlink not permitted');
  const first=fs.lstatSync(resolved);
  if(!first.isFile()||first.isSymbolicLink()||first.nlink!==1||first.size<1||first.size>limit)fail('Invalid artifact file type or size');
  if(fs.constants.O_NOFOLLOW===undefined||fs.constants.O_NONBLOCK===undefined)fail('Required file safety flags unavailable');
  const fd=fs.openSync(resolved,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK);
  try{
    const a=fs.fstatSync(fd),same=(x,y)=>x.dev===y.dev&&x.ino===y.ino&&x.size===y.size&&x.mtimeMs===y.mtimeMs&&x.ctimeMs===y.ctimeMs;
    if(!a.isFile()||a.nlink!==1||!same(a,first))fail('Artifact changed before read');
    const bytes=Buffer.alloc(a.size+1);let n=0;
    while(n<bytes.length){const count=fs.readSync(fd,bytes,n,bytes.length-n,null);if(!count)break;n+=count;}
    if(n!==a.size||!same(a,fs.fstatSync(fd)))fail('Artifact changed while reading');
    return bytes.subarray(0,n);
  }finally{fs.closeSync(fd);}
}
function verifyBundle(dir,expected){
  if(!keys(expected,[...META,'current_main_sha','manifest_sha256']))fail('Incomplete expected artifact identity');
  const metadata=Object.fromEntries(META.map(k=>[k,expected[k]]));validMeta(metadata);
  if(!match(expected.current_main_sha,HEX40)||expected.current_main_sha!==expected.source_sha)fail('Current main differs from artifact source');
  if(!match(expected.manifest_sha256,HEX64))fail('Invalid expected manifest digest');
  const root=realDir(dir),dist=realDir(path.join(root,'dist'));
  if(fs.readdirSync(root).sort().join('|')!=='README.md|dist|manifest.json'||fs.readdirSync(dist).join('|')!=='registry.json')fail('Unexpected or partial artifact file set');
  const bytes=readBounded(path.join(root,'manifest.json'),MAX_MANIFEST);
  if(hash(bytes)!==expected.manifest_sha256)fail('Artifact manifest digest mismatch');
  let m;try{m=JSON.parse(bytes.toString('utf8'));}catch{fail('Invalid artifact manifest');}
  if(!keys(m,['schema_version',...META,'files'])||m.schema_version!==1||!META.every(k=>m[k]===metadata[k]))fail('Artifact source, dependencies or run mismatch');
  if(!Array.isArray(m.files)||m.files.length!==FILES.length)fail('Invalid artifact manifest file list');
  for(const [i,row] of m.files.entries()){
    if(!keys(row,['path','bytes','sha256'])||row.path!==FILES[i]||!Number.isSafeInteger(row.bytes)||row.bytes<1||row.bytes>MAX_ARTIFACT||!match(row.sha256,HEX64))fail('Invalid artifact manifest destination');
    const data=readBounded(path.join(root,...FILES[i].split('/')),MAX_ARTIFACT);
    if(data.length!==row.bytes||hash(data)!==row.sha256)fail('Artifact output digest or size mismatch');
  }
  const canonical=Buffer.from(JSON.stringify({schema_version:1,...metadata,files:m.files.map(f=>({path:f.path,bytes:f.bytes,sha256:f.sha256}))},null,2)+'\n');
  if(!canonical.equals(bytes))fail('Noncanonical artifact manifest');
  return {mode:'offline-publish-verification-only',source_sha:m.source_sha,run_id:m.run_id,run_attempt:m.run_attempt,manifest_sha256:expected.manifest_sha256,files:m.files};
}
function options(argv){
  const o={},names=['artifact','source-sha','current-main-sha','run-id','run-attempt','package-sha256','lock-sha256','manifest-sha256'];
  for(let i=0;i<argv.length;i+=2){
    const key=argv[i].slice(2);if(!argv[i].startsWith('--')||!names.includes(key)||Object.hasOwn(o,key)||!argv[i+1]||argv[i+1].startsWith('--'))fail('Invalid verifier option');
    o[key]=argv[i+1];
  }
  if(!names.every(n=>o[n]))fail('All verifier options required');
  return o;
}
if(require.main===module){
  try{const o=options(process.argv.slice(2)),expected=Object.fromEntries(Object.entries(o).filter(([k])=>k!=='artifact').map(([k,v])=>[k.replaceAll('-','_'),v]));
    process.stdout.write(JSON.stringify(verifyBundle(o.artifact,expected),null,2)+'\n');}
  catch(e){const safe=!e.code&&/^[A-Za-z0-9 /:.,_-]+$/.test(e.message);process.stderr.write('Artifact verification rejected: '+(safe?e.message:'file or manifest operation failed')+'\n');process.exitCode=1;}
}
module.exports={FILES,MAX_ARTIFACT,MAX_MANIFEST,hash,makeManifest,verifyBundle,validMeta};
