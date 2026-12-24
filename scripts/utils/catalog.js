'use strict';
const fs=require('node:fs'),path=require('node:path');
const {allPaths,collect,runWorker,boundedFile,utf8}=require('../maintenance/intake.cjs');
const {parseEntry}=require('../maintenance/intake-worker.cjs');
const {generateEntryHtml}=require('./template');
const CATEGORIES=['plugins','themes','agents','projects','resources'];
const ROOT=path.resolve(__dirname,'../..');
function fail(s){throw new Error(s);}
function safeLink(s){
  if(typeof s!=='string'||!/^https:\/\//.test(s)||/[\s<>"\u0000-\u001f]/.test(s))return false;
  try{const u=new URL(s);return !!u.hostname&&u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
}
function loadCatalog(root=ROOT){
  // All five published category directories must exist. Missing is an error,
  // not an empty category; examples are validated but never published.
  for(const type of CATEGORIES){
    const dir=path.join(root,'data',type);
    if(!fs.existsSync(dir)||!fs.lstatSync(dir).isDirectory()||fs.lstatSync(dir).isSymbolicLink())fail('Required category missing or invalid: '+type);
  }
  const files=allPaths(root),input=collect(root,files,true);
  runWorker(input.files);
  const groups=Object.fromEntries(CATEGORIES.map(type=>[type,[]])),ids=new Set();
  // Same immutable bytes and same restricted parser as intake. The bounded
  // worker has already parsed the entire input successfully.
  for(const f of input.files){
    const [,type,name]=f.path.split('/'),record=parseEntry(f.text);
    if(!safeLink(record.repo)||(record.homepage!==undefined&&!safeLink(record.homepage)))fail('Invalid catalog link: '+f.path);
    if(type==='examples')continue;
    const id=name.slice(0,-5);
    if(ids.has(id))fail('Duplicate published product ID: '+id);
    ids.add(id);groups[type].push({...record,_fileName:id});
  }
  return {groups,count:ids.size,files};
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
module.exports={ROOT,CATEGORIES,loadCatalog,renderReadme,renderRegistry,generateReadme,exportRegistry,realDirectory,atomicWrite};
