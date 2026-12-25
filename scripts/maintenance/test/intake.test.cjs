'use strict';
const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), os=require('node:os'), path=require('node:path'), {spawnSync}=require('node:child_process'), yaml=require('js-yaml');
const {LIMITS,isEntryPath,validatePaths,collect,runWorker,validateWorkerResult,utf8}=require('../intake.cjs'), {parseEntry}=require('../intake-worker.cjs');
const repo=path.resolve(__dirname,'../../..'),cli=path.join(__dirname,'../intake.cjs');
const valid='name: Example\nrepo: https://github.com/example/project\ntagline: Simple example\ndescription: |\n  Plain multiline content.\n  Preserve punctuation: & and * are text.\nscope: [global]\ntags: [example]\n';
function sandbox(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'awesome-intake-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.mkdirSync(path.join(root,'data/plugins'),{recursive:true});
  return {root,put(relative,content){const f=path.join(root,relative);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,content);return f;},
    manifest(values){const f=path.join(root,'paths.json');fs.writeFileSync(f,JSON.stringify(values));return f;}};
}
const execute=args=>spawnSync(process.execPath,[cli,...args],{encoding:'utf8'});
const candidate=(b,paths=['data/plugins/example.yaml'])=>execute(['--root',b.root,'--manifest',b.manifest(paths)]);
function rejected(r){assert.notEqual(r.status,0);assert.match(r.stderr,/^Trusted intake rejected:/);}
test('real entrypoint validates actual baseline including examples',()=>{
  const r=execute(['--root',repo,'--all']);assert.equal(r.status,0,r.stderr);
  const count=fs.readdirSync(path.join(repo,'data'),{withFileTypes:true}).filter(x=>x.isDirectory()).reduce((n,d)=>n+fs.readdirSync(path.join(repo,'data',d.name)).filter(x=>x.endsWith('.yaml')).length,0);
  assert.equal(JSON.parse(r.stdout).validated,count);assert.equal(JSON.parse(r.stdout).selection,'baseline-including-examples');
});
test('restricted parser values equal existing parser for every trusted YAML',()=>{
  const data=path.join(repo,'data');for(const dir of fs.readdirSync(data,{withFileTypes:true}).filter(x=>x.isDirectory()))for(const name of fs.readdirSync(path.join(data,dir.name)).filter(f=>f.endsWith('.yaml'))){
    const source=fs.readFileSync(path.join(data,dir.name,name),'utf8');assert.deepEqual(parseEntry(source),yaml.load(source),dir.name+'/'+name);
  }
});
test('real manifest entrypoint handles dotted filename and literal punctuation',t=>{
  const b=sandbox(t);b.put('data/plugins/example.ntfy.yaml',valid);const r=candidate(b,['data/plugins/example.ntfy.yaml']);assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).validated,1);
});
test('candidate package and schema cannot control base validator',t=>{
  const b=sandbox(t);b.put('package.json','{"name":"candidate-not-executed","scripts":{"postinstall":"echo not-run"}}');b.put('data/schema.json','{"type":"object"}');
  b.put('data/plugins/example.yaml','name: Incomplete');rejected(candidate(b));b.put('data/plugins/example.yaml',valid);assert.equal(candidate(b).status,0);rejected(candidate(b,['data/schema.json']));
});
test('strict categories, filenames, extension and traversal guard',()=>{
  for(const f of ['data/plugins/../projects/example.yaml','/data/plugins/example.yaml','data/plugins/sub/example.yaml','data/plugins/example.yml','data/plugins/file name.yaml','data/plugins/example.yaml\n','data/plugins/.hidden.yaml','data\\plugins\\example.yaml','data/other/example.yaml','data/plugins/Example.yaml','data/examples/agent.yaml','package.json'])assert.equal(isEntryPath(f),false,f);
  assert.equal(isEntryPath('data/examples/agent.yaml',true),true);assert.equal(isEntryPath('data/plugins/opencode-ntfy.sh.yaml'),true);assert.equal(isEntryPath('data/plugins/'+'a'.repeat(201)+'.yaml'),false);
});
test('manifest rejects duplicates, invalid objects, empty and over limit',()=>{
  const p='data/plugins/example.yaml';for(const x of [[p,p],[null],[{path:p}],[],{path:p},Array.from({length:LIMITS.files+1},(_,i)=>'data/plugins/item-'+i+'.yaml')])assert.throws(()=>validatePaths(x));
});
test('real entrypoint rejects nonarray manifest and maintainer example selection',t=>{
  const b=sandbox(t);b.put('data/plugins/example.yaml',valid);rejected(candidate(b,{path:'data/plugins/example.yaml'}));rejected(candidate(b,['data/examples/agent.yaml']));
});
test('symbolic-link candidate file rejected',t=>{const b=sandbox(t);fs.symlinkSync(b.put('outside.yaml',valid),path.join(b.root,'data/plugins/example.yaml'));rejected(candidate(b));});
test('symbolic-link category rejected',t=>{const b=sandbox(t);b.put('outside/example.yaml',valid);fs.rmdirSync(path.join(b.root,'data/plugins'));fs.symlinkSync(path.join(b.root,'outside'),path.join(b.root,'data/plugins'));rejected(candidate(b));});
test('symbolic-link root rejected',t=>{const b=sandbox(t);b.put('data/plugins/example.yaml',valid);fs.symlinkSync(b.root,path.join(b.root,'linked'));rejected(execute(['--root',path.join(b.root,'linked'),'--manifest',b.manifest(['data/plugins/example.yaml'])]));});
test('hard-linked file rejected',t=>{const b=sandbox(t);fs.linkSync(b.put('outside.yaml',valid),path.join(b.root,'data/plugins/example.yaml'));rejected(candidate(b));});
test('directory with yaml filename rejected',t=>{const b=sandbox(t);fs.mkdirSync(path.join(b.root,'data/plugins/example.yaml'));rejected(candidate(b));});
test('nonexistent file fails closed',t=>rejected(candidate(sandbox(t))));
test('individual file and manifest byte bounds',t=>{
  const b=sandbox(t);b.put('data/plugins/example.yaml','a'.repeat(LIMITS.fileBytes+1));rejected(candidate(b));const m=b.put('paths.json',' '.repeat(LIMITS.manifestBytes+1));rejected(execute(['--root',b.root,'--manifest',m]));
});
test('aggregate file byte budget',t=>{const b=sandbox(t),paths=Array.from({length:Math.floor(LIMITS.totalBytes/LIMITS.fileBytes)+1},(_,i)=>'data/plugins/item-'+i+'.yaml');for(const p of paths)b.put(p,' '.repeat(LIMITS.fileBytes));assert.throws(()=>collect(b.root,paths),/byte budget/);});
test('invalid UTF-8 rejected',t=>{const b=sandbox(t);b.put('data/plugins/example.yaml',Buffer.from([0xc3,0x28]));rejected(candidate(b));assert.throws(()=>utf8(Buffer.from([0xc3,0x28])));});
test('ordinary YAML alias and anchor unsupported',()=>{assert.throws(()=>parseEntry(valid.replace('name: Example','name: &title Example').replace('tagline: Simple example','tagline: *title')));assert.throws(()=>parseEntry(valid.replace('name: Example','name: &title Example')));});
test('ordinary merge key, unknown key and nested collection rejected',()=>{for(const f of ['\n<<: {name: New}\n','\ncustom: value\n','\nextra: {name: New}\n'])assert.throws(()=>parseEntry(valid+f));assert.throws(()=>parseEntry(valid.replace('tags: [example]','tags: [[example]]')));});
test('duplicate key and multiple documents rejected',()=>{assert.throws(()=>parseEntry(valid+'\nname: Other\n'));assert.throws(()=>parseEntry(valid+'\n---\nname: Other\n'));});
test('oversized string, array, excess depth rejected',()=>{assert.throws(()=>parseEntry(valid.replace('  Plain multiline content.','  '+'a'.repeat(LIMITS.stringChars+1))));assert.throws(()=>parseEntry(valid.replace('tags: [example]','tags: ['+Array(LIMITS.arrayItems+1).fill('example').join(', ')+']')));assert.throws(()=>parseEntry(valid.replace('tags: [example]','tags: '+'['.repeat(12)+'example'+']'.repeat(12))));});
test('real entrypoint rejects malformed YAML without replaying input snippets',t=>{const b=sandbox(t);b.put('data/plugins/example.yaml','name: [private synthetic invalid fragment');const r=candidate(b);rejected(r);assert.ok(!r.stderr.includes('private synthetic invalid fragment'));});
test('worker timeout fails closed',()=>assert.throws(()=>runWorker([{path:'data/plugins/example.yaml',text:valid}],1),/worker failed, timed out/));
test('baseline-only mode rejects unexpected category',t=>{const b=sandbox(t);b.put('data/plugins/example.yaml',valid);b.put('data/other/example.yaml',valid);rejected(execute(['--root',b.root,'--all']));});
test('entrypoint refuses combined modes and unknown flags',t=>{const b=sandbox(t);b.put('data/plugins/example.yaml',valid);rejected(execute(['--root',b.root,'--all','--manifest',b.manifest(['data/plugins/example.yaml'])]));rejected(execute(['--root',b.root,'--all','--timeout-ms','100000']));});

test('count and structured worker results preserve exact input order and decoded values',()=>{
  const files=[{path:'data/plugins/example.yaml',text:valid},{path:'data/projects/second.yaml',text:valid}];
  assert.equal(runWorker(files),2);
  assert.deepEqual(runWorker(files,LIMITS.parseTimeoutMs,{records:true}),
    files.map(f=>({path:f.path,record:parseEntry(f.text)})));
});
test('structured worker receiver rejects incomplete, reordered, unknown and malformed data',()=>{
  const files=[{path:'data/plugins/example.yaml',text:valid},{path:'data/projects/second.yaml',text:valid}];
  const good={ok:true,validated:2,records:files.map(f=>({path:f.path,record:parseEntry(f.text)}))};
  const encode=x=>Buffer.from(JSON.stringify(x)+'\n');
  assert.deepEqual(validateWorkerResult(encode(good),files,true),good.records);
  const rejected=[
    {...good,validated:1}, {...good,records:good.records.slice(0,1)}, {...good,records:[...good.records].reverse()},
    {...good,unexpected:'private'}, {...good,records:[{...good.records[0],extra:'private'},good.records[1]]},
    {...good,records:[{...good.records[0],record:{...good.records[0].record,secret:'private'}},good.records[1]]},
    {...good,records:[{...good.records[0],record:{...good.records[0].record,tags:[['bad']]}},good.records[1]]},
    {...good,records:[{...good.records[0],record:{...good.records[0].record,name:[]}},good.records[1]]},
  ];
  for(const value of rejected)assert.throws(()=>validateWorkerResult(encode(value),files,true));
  assert.throws(()=>validateWorkerResult(Buffer.from(JSON.stringify(good).replace('"ok":true','"ok":true,"ok":true')+'\n'),files,true),/noncanonical/);
  assert.throws(()=>validateWorkerResult(Buffer.alloc(LIMITS.workerRecordResultBytes+1),files,true),/exceeds bound/);
  assert.throws(()=>validateWorkerResult(Buffer.from([0xff]),files,true),/no valid result/);
  assert.throws(()=>validateWorkerResult(encode(good),files),/malformed/);
});
test('catalog production does not load YAML parser module in the parent process',()=>{
  const catalog=fs.readFileSync(path.join(__dirname,'../../utils/catalog.js'),'utf8');
  assert.doesNotMatch(catalog,/intake-worker|parseEntry\(/);
  assert.match(catalog,/runWorker\(files,Math.min\(LIMITS.parseTimeoutMs,remaining\(\)\),\{records:true\}\)/);
});
