'use strict';
const fs=require('node:fs'),path=require('node:path');
const {LIMITS,allPaths,collect,runWorker,boundedFile,utf8}=require('../maintenance/intake.cjs');
const {parseEntry}=require('../maintenance/intake-worker.cjs');
const {generateEntryHtml}=require('./template');
const CATEGORIES=['plugins','themes','agents','projects','resources'];
const ROOT=path.resolve(__dirname,'../..');
function fail(s){throw new Error(s);}
function safeLink(s){
  if(typeof s!=='string'||!/^https:\/\//.test(s)||/[\s<>"\\\u0000-\u001f\u007f]/.test(s))return false;
  if(s.slice(8).split(/[/?#]/,1)[0].includes('@'))return false;
  try{const u=new URL(s);return !!u.hostname&&u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
}
function repoIdentity(s){
  if(!safeLink(s))fail('Invalid catalog link');
  const u=new URL(s);
  // Conservative URL identity: do not chase redirects or discard branch,
  // subpath, query or fragment. GitHub owner/repository names are insensitive
  // to case; the optional .git suffix and trailing slash are equivalent.
  if(u.hostname==='github.com'&&!u.port){
    const parts=u.pathname.split('/').slice(1);
    while(parts.at(-1)==='')parts.pop();
    if(parts.length>=2&&parts.slice(0,2).every(x=>/^[a-zA-Z0-9_.-]+$/.test(x))){
      parts[0]=parts[0].toLowerCase();parts[1]=parts[1].toLowerCase().replace(/\.git$/,'');
      u.pathname='/'+parts.join('/');
    }
  }
  return u.href;
}
function catalogFromFiles(files,{remaining=()=>LIMITS.parseTimeoutMs}={}){
  const groups=Object.fromEntries(CATEGORIES.map(type=>[type,[]])),ids=new Set(),repos=new Set();
  runWorker(files,Math.min(LIMITS.parseTimeoutMs,remaining()));
  for(const f of files){
    remaining();
    const [,type,name]=f.path.split('/'),record=parseEntry(f.text);
    if(!safeLink(record.repo)||(record.homepage!==undefined&&!safeLink(record.homepage)))fail('Invalid catalog link: '+f.path);
    if(type==='examples')continue;
    const id=name.slice(0,-5),identity=repoIdentity(record.repo);
    if(ids.has(id))fail('Duplicate published product ID: '+id);
    if(repos.has(identity))fail('Duplicate published repository identity: '+id);
    ids.add(id);repos.add(identity);groups[type].push({...record,_fileName:id});
  }
  remaining();
  return {groups,count:ids.size,files:files.map(f=>f.path)};
}
function loadCatalog(root=ROOT){
  // All five published category directories must exist. Missing is an error,
  // not an empty category; examples are validated but never published.
  for(const type of CATEGORIES){
    const dir=path.join(root,'data',type);
    if(!fs.existsSync(dir)||!fs.lstatSync(dir).isDirectory()||fs.lstatSync(dir).isSymbolicLink())fail('Required category missing or invalid: '+type);
  }
  const files=allPaths(root),input=collect(root,files,true);
  return catalogFromFiles(input.files);
}
function renderReadme(catalog,root=ROOT){
  const template=utf8(boundedFile(path.join(root,'templates','README.template.md'),65536));
  const content={},counts={};
  for(const type of CATEGORIES){
    const key=type.toUpperCase();
    const entries=[...catalog.groups[type]].sort((a,b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase(),'en')||a._fileName.localeCompare(b._fileName,'en'));
    content[key]=entries.map(generateEntryHtml).join('\n\n');counts[key]=0;
  }
  // One replacement pass; data is never reinterpreted as another template
  // placeholder or JS replacement-string metacharacters.
  const rendered=template.replace(/\{\{([A-Z]+)\}\}/g,(match,key)=>{
    if(!Object.hasOwn(content,key))fail('Unknown template placeholder');
    counts[key]++;return content[key];
  });
  if(Object.values(counts).some(x=>x!==1))fail('Missing or duplicate template placeholder');
  return rendered;
}
function renderRegistry(catalog,pretty=true){
  const rows=[];
  for(const type of CATEGORIES)for(const e of catalog.groups[type]){
    const row={productId:e._fileName,type,displayName:e.name,repoUrl:e.repo,tagline:e.tagline,
      description:e.description,scope:e.scope?.length?e.scope:['global'],tags:e.tags?.length?e.tags:[],
      homepageUrl:e.homepage,installation:e.installation,minVersion:e.min_version};
    rows.push(row);
  }
  rows.sort((a,b)=>a.type.localeCompare(b.type,'en')||a.productId.localeCompare(b.productId,'en'));
  return JSON.stringify(rows,null,pretty?2:0);
}
function realDirectory(dir,create=false){
  const resolved=path.resolve(dir);
  if(!fs.existsSync(resolved)&&create){realDirectory(path.dirname(resolved),true);fs.mkdirSync(resolved);}
  if(fs.realpathSync(resolved)!==resolved||!fs.lstatSync(resolved).isDirectory())fail('Expected real output directory');
  return resolved;
}
function atomicWrite(file,content,{createDirectory=false}={}){
  const target=path.resolve(file),parent=realDirectory(path.dirname(target),createDirectory);
  try{
    const info=fs.lstatSync(target);
    if(!info.isFile()||info.isSymbolicLink()||info.nlink!==1)fail('Expected regular output file');
  }catch(e){if(e.code!=='ENOENT')throw e;}
  const tmp=fs.mkdtempSync(path.join(parent,'.awesome-output-'));
  try{
    const staged=path.join(tmp,'output');
    fs.writeFileSync(staged,content,{flag:'wx',mode:0o644});
    fs.renameSync(staged,target);
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
}
function generateReadme(root=ROOT){
  const catalog=loadCatalog(root),text=renderReadme(catalog,root);
  atomicWrite(path.join(root,'README.md'),text);
  return catalog.count;
}
function exportRegistry({root=ROOT,outputPath=null,pretty=false}={}){
  const catalog=loadCatalog(root),text=renderRegistry(catalog,pretty);
  if(outputPath)atomicWrite(outputPath,text,{createDirectory:true});
  return {text,count:catalog.count};
}
module.exports={ROOT,CATEGORIES,safeLink,repoIdentity,catalogFromFiles,loadCatalog,renderReadme,renderRegistry,generateReadme,exportRegistry,realDirectory,atomicWrite};
