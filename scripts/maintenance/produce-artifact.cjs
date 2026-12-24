#!/usr/bin/env node
'use strict';
// Trusted producer only: verify exact clean source + installed lock metadata,
// render one complete in-memory pair and publish an atomic local artifact
// directory. Never push, overwrite an existing bundle or change public files.
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {ROOT,loadCatalog,renderReadme,renderRegistry,realDirectory}=require('../utils/catalog');
const {boundedFile}=require('./intake.cjs');
const {FILES,hash,makeManifest,validMeta,verifyBundle}=require('./artifact-contract.cjs');
function fail(s){throw new Error(s);}
function git(root,args){
  const r=spawnSync('git',['--no-pager','--no-replace-objects','-c','core.hooksPath=/dev/null','-C',root,...args],
    {shell:false,env:{PATH:process.env.PATH,LANG:'C',GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',GIT_OPTIONAL_LOCKS:'0',GIT_NO_REPLACE_OBJECTS:'1'},encoding:'utf8',timeout:10000,maxBuffer:262144});
  if(r.error||r.status!==0)fail('Source Git verification failed');return r.stdout;
}
function dependencyMetadata(root){
  const pkg=boundedFile(path.join(root,'package.json'),131072),lock=boundedFile(path.join(root,'package-lock.json'),1048576);
  const declared=JSON.parse(lock),installed=JSON.parse(boundedFile(path.join(root,'node_modules','.package-lock.json'),1048576));
  if(!declared.packages||!installed.packages)fail('Dependency lock metadata missing');
  const sourceKeys=Object.keys(declared.packages).filter(k=>k!=='').sort(),installedKeys=Object.keys(installed.packages).sort();
  if(JSON.stringify(sourceKeys)!==JSON.stringify(installedKeys))fail('Installed dependency set differs from source lock');
  for(const k of sourceKeys){
    if(!/^node_modules\/(?:[a-zA-Z0-9@._-]+\/?)+$/.test(k)||k.split('/').includes('..')||k.split('/').includes('.'))fail('Unexpected dependency path');
    const a=declared.packages[k],b=installed.packages[k];
    if(!a||!b||!a.integrity||a.version!==b.version||a.integrity!==b.integrity||a.resolved!==b.resolved)fail('Installed dependency metadata differs from source lock');
    // Detect a mismatched actual package version too. Clean npm ci is still
    // required; lock metadata is not an independent hash of installed files.
    const manifest=JSON.parse(boundedFile(path.join(root,k,'package.json'),524288));
    if(manifest.version!==a.version)fail('Installed package version differs from source lock');
  }
  return {package_sha256:hash(pkg),lock_sha256:hash(lock)};
}
function verifySource(root,source){
  if(typeof source!=='string'||source.length!==40||!/^[a-f0-9]{40}$/.test(source))fail('Invalid source SHA');
  if(git(root,['rev-parse','HEAD']).trim()!==source||git(root,['rev-parse','--show-toplevel']).trim()!==path.resolve(root))fail('Trusted source checkout differs from expected SHA');
  const status=git(root,['status','--porcelain=v1','-z','--untracked-files=all','--ignored=matching','--','data','templates','scripts','package.json','package-lock.json']);
  if(status!=='')fail('Trusted generation inputs differ from committed source');
  return dependencyMetadata(root);
}
function writeBundle(out,meta,outputs){
  const target=path.resolve(out),parent=realDirectory(path.dirname(target));
  try{fs.lstatSync(target);fail('Artifact destination already exists');}catch(e){if(e.code!=='ENOENT')throw e;}
  const manifest=makeManifest(meta,outputs),manifestBytes=Buffer.from(JSON.stringify(manifest,null,2)+'\n');
  const stage=fs.mkdtempSync(path.join(parent,'.awesome-artifact-'));
  try{
    fs.mkdirSync(path.join(stage,'dist'));
    for(const name of FILES)fs.writeFileSync(path.join(stage,...name.split('/')),outputs[name],{flag:'wx',mode:0o644});
    fs.writeFileSync(path.join(stage,'manifest.json'),manifestBytes,{flag:'wx',mode:0o644});
    const manifest_sha256=hash(manifestBytes);
    verifyBundle(stage,{...meta,current_main_sha:meta.source_sha,manifest_sha256});
    fs.renameSync(stage,target);
    return {mode:'local-artifact-produced',...meta,manifest_sha256,files:manifest.files};
  }finally{fs.rmSync(stage,{recursive:true,force:true});}
}
function produce({root=ROOT,source,runId,runAttempt,out}){
  const before=verifySource(root,source);
  const meta={source_sha:source,run_id:runId,run_attempt:runAttempt,...before};validMeta(meta);
  const catalog=loadCatalog(root);
  const outputs={'README.md':Buffer.from(renderReadme(catalog,root)),'dist/registry.json':Buffer.from(renderRegistry(catalog,true))};
  const after=verifySource(root,source);
  if(JSON.stringify(before)!==JSON.stringify(after))fail('Generation dependency inputs changed');
  return writeBundle(out,meta,outputs);
}
function opts(args){
  const o={},names=['source-sha','run-id','run-attempt','out'];
  for(let i=0;i<args.length;i+=2){const k=args[i].slice(2);if(!args[i].startsWith('--')||!names.includes(k)||Object.hasOwn(o,k)||!args[i+1]||args[i+1].startsWith('--'))fail('Invalid producer option');o[k]=args[i+1];}
  if(!names.every(k=>o[k]))fail('All producer options required');return o;
}
if(require.main===module){
  try{const o=opts(process.argv.slice(2));process.stdout.write(JSON.stringify(produce({source:o['source-sha'],runId:o['run-id'],runAttempt:o['run-attempt'],out:o.out}),null,2)+'\n');}
  catch(e){const safe=!e.code&&/^[A-Za-z0-9 /:.,_-]+$/.test(e.message);process.stderr.write('Artifact production failed: '+(safe?e.message:'input or file operation failed')+'\n');process.exitCode=1;}
}
module.exports={produce,verifySource,dependencyMetadata,writeBundle};
