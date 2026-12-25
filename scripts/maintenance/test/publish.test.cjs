'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process'),yaml=require('js-yaml');
const catalog=require('../../utils/catalog');
const {FILES,hash,makeManifest,verifyBundle}=require('../artifact-contract.cjs');
const {writeBundle,produce,verifySource,dependencyMetadata}=require('../produce-artifact.cjs');
const repo=path.resolve(__dirname,'../../..'),template=fs.readFileSync(path.join(repo,'templates/README.template.md'));
const entry='name: Example\nrepo: https://github.com/example/project\ntagline: Fixture\ndescription: Plain sample.\n';
const meta={source_sha:'a'.repeat(40),run_id:'123',run_attempt:'1',package_sha256:'b'.repeat(64),lock_sha256:'c'.repeat(64)};
const output={'README.md':Buffer.from('fixture readme'),'dist/registry.json':Buffer.from('[]')};
function sandbox(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'awesome-publish-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const put=(relative,content)=>{const f=path.join(root,relative);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,content);return f;};
  return {root,put};
}
function catalogFixture(t){
  const b=sandbox(t);
  for(const type of catalog.CATEGORIES)fs.mkdirSync(path.join(b.root,'data',type),{recursive:true});
  b.put('templates/README.template.md',template);
  b.put('data/plugins/example.yaml',entry);
  b.put('README.md','old README');b.put('dist/registry.json','old registry');
  return b;
}
function assertUnchanged(b){assert.equal(fs.readFileSync(path.join(b.root,'README.md'),'utf8'),'old README');assert.equal(fs.readFileSync(path.join(b.root,'dist/registry.json'),'utf8'),'old registry');}
function expected(receipt,overrides={}){return {...meta,current_main_sha:meta.source_sha,manifest_sha256:receipt.manifest_sha256,...overrides};}
function bundle(t){
  const b=sandbox(t),dir=path.join(b.root,'bundle'),receipt=writeBundle(dir,meta,output);
  return {b,dir,receipt,expected:expected(receipt)};
}
function rewriteManifest(f,mutate){
  const file=path.join(f.dir,'manifest.json'),m=JSON.parse(fs.readFileSync(file));mutate(m);
  const bytes=Buffer.from(JSON.stringify(m,null,2)+'\n');fs.writeFileSync(file,bytes);
  return {...f.expected,manifest_sha256:hash(bytes)};
}
test('literal preview changes only 83 entry blocks; registry contract stays exactly published',()=>{
  const c=catalog.loadCatalog(repo),before=fs.readFileSync(path.join(repo,'README.md'),'utf8'),after=catalog.renderReadme(c,repo);
  const pattern=/<details>\n  <summary>.*?<\/details>/gs;
  const a=[...before.matchAll(pattern)].map(m=>m[0]),b=[...after.matchAll(pattern)].map(m=>m[0]);
  assert.equal(a.length,200);assert.equal(b.length,200);
  assert.equal(a.filter((x,i)=>x!==b[i]).length,83);
  assert.equal(before.replace(pattern,'ENTRY'),after.replace(pattern,'ENTRY'));
  const attrs=(entries,pattern)=>entries.flatMap(x=>[...x.matchAll(pattern)].map(m=>m[1]));
  // Existing authored HTML anchors in descriptions are deliberately literal,
  // not additional navigable markup. Only fixed repo links and badges remain.
  assert.equal(attrs(a,/<a href="([^"]+)"/g).length+attrs(a,/<a href='([^']+)'/g).length,202);
  const links=attrs(b,/<a href="([^"]+)"/g);assert.equal(links.length,200);
  const records=JSON.parse(catalog.renderRegistry(c,true));
  assert.deepEqual([...links].sort(),records.map(r=>r.repoUrl).sort());
  const images=attrs(b,/<img src="([^"]+)"/g);assert.equal(images.length,196);
  assert.deepEqual(images,attrs(a,/<img src="([^"]+)"/g));
  assert.ok(!after.includes('<prompt>'));
  assert.equal(hash(Buffer.from(before)),'841325f5952f7bc515765414817dc2518c739669dfa21ef79b9f7a69050e581e');
  assert.equal(hash(Buffer.from(after)),'b36724e6863aae8240a06bdf3ea43c5ccb038b98345312f9359f2b5e435a5501');
  assert.equal(catalog.renderRegistry(c,true),fs.readFileSync(path.join(repo,'dist/registry.json'),'utf8'));
});
test('malformed record causes both generator and export to abort with existing outputs unchanged',t=>{
  const b=catalogFixture(t);b.put('data/plugins/broken.yaml','name: Incomplete');
  assert.throws(()=>catalog.generateReadme(b.root));assert.throws(()=>catalog.exportRegistry({root:b.root,outputPath:path.join(b.root,'dist/registry.json')}));
  assertUnchanged(b);
});
test('missing category fails closed instead of producing empty section',t=>{
  const b=catalogFixture(t);fs.rmdirSync(path.join(b.root,'data/themes'));
  assert.throws(()=>catalog.generateReadme(b.root),/category missing/);
  assert.throws(()=>catalog.exportRegistry({root:b.root,outputPath:path.join(b.root,'dist/registry.json')}),/category missing/);assertUnchanged(b);
});
test('malformed category contents rejected without altering outputs',t=>{
  const b=catalogFixture(t);b.put('data/projects/unknown.txt','benign');assert.throws(()=>catalog.generateReadme(b.root));
  assert.throws(()=>catalog.exportRegistry({root:b.root,outputPath:path.join(b.root,'dist/registry.json')}));assertUnchanged(b);
});
test('duplicate stable product ID is rejected across categories',t=>{
  const b=catalogFixture(t);b.put('data/projects/example.yaml',entry);assert.throws(()=>catalog.generateReadme(b.root),/Duplicate published product ID/);assertUnchanged(b);
});
test('semantic link guard rejects non HTTPS and credentials',t=>{
  const b=catalogFixture(t);for(const url of ['http://example.org/project','https://person@example.org/project']){
    b.put('data/plugins/example.yaml',entry.replace('https://github.com/example/project',url));assert.throws(()=>catalog.generateReadme(b.root),/Invalid catalog link/);assertUnchanged(b);
  }
});
test('restricted scalar parsing values stay consistent with intake, replacement strings literal',t=>{
  const b=catalogFixture(t);b.put('data/plugins/example.yaml',entry.replace('Plain sample.','true'));
  const c=catalog.loadCatalog(b.root),registry=JSON.parse(catalog.renderRegistry(c,true));assert.equal(registry[0].description,'true');
  assert.equal(typeof yaml.load('description: true').description,'boolean');
  b.put('data/plugins/example.yaml',entry.replace('Plain sample.',()=> 'Literal $& and {{PROJECTS}}'));
  const text=catalog.renderReadme(catalog.loadCatalog(b.root),b.root);assert.ok(text.includes('Literal $&#38; and {{PROJECTS}}'));
});
test('missing template placeholder fails before writing README',t=>{
  const b=catalogFixture(t);b.put('templates/README.template.md',template.toString().replace('{{THEMES}}',''));assert.throws(()=>catalog.generateReadme(b.root),/placeholder/);assertUnchanged(b);
});
test('existing entrypoints atomically generate expected fixture outputs',t=>{
  const b=catalogFixture(t);assert.equal(catalog.generateReadme(b.root),1);assert.equal(catalog.exportRegistry({root:b.root,outputPath:path.join(b.root,'dist/registry.json'),pretty:true}).count,1);
  const first=fs.readFileSync(path.join(b.root,'README.md')),second=fs.readFileSync(path.join(b.root,'dist/registry.json'));catalog.generateReadme(b.root);catalog.exportRegistry({root:b.root,outputPath:path.join(b.root,'dist/registry.json'),pretty:true});
  assert.deepEqual(fs.readFileSync(path.join(b.root,'README.md')),first);assert.deepEqual(fs.readFileSync(path.join(b.root,'dist/registry.json')),second);
});
test('atomic writer refuses symlink output',t=>{
  const b=catalogFixture(t);fs.unlinkSync(path.join(b.root,'README.md'));const target=b.put('outside.md','leave unchanged');fs.symlinkSync(target,path.join(b.root,'README.md'));assert.throws(()=>catalog.generateReadme(b.root),/regular output/);assert.equal(fs.readFileSync(target,'utf8'),'leave unchanged');
});
test('complete fixed artifact and actual offline verifier entrypoint',t=>{
  const f=bundle(t),r=verifyBundle(f.dir,f.expected);assert.deepEqual(r.files.map(x=>x.path),FILES);
  const args=['--artifact',f.dir,...Object.entries(f.expected).flatMap(([k,v])=>['--'+k.replaceAll('_','-'),v])];
  const cli=spawnSync(process.execPath,[path.join(__dirname,'../artifact-contract.cjs'),...args],{encoding:'utf8'});
  assert.equal(cli.status,0,cli.stderr);assert.equal(JSON.parse(cli.stdout).mode,'offline-publish-verification-only');
});
test('bundle deterministic for same inputs and source/run metadata',t=>{
  const f=bundle(t),other=path.join(f.b.root,'another'),second=writeBundle(other,Object.fromEntries(Object.entries(meta).reverse()),output);assert.equal(second.manifest_sha256,f.receipt.manifest_sha256);
  assert.deepEqual(fs.readFileSync(path.join(other,'manifest.json')),fs.readFileSync(path.join(f.dir,'manifest.json')));
});
test('producer refuses existing destination and invalid pair without partial bundle',t=>{
  const f=bundle(t);assert.throws(()=>writeBundle(f.dir,meta,output),/already exists/);assert.equal(verifyBundle(f.dir,f.expected).files.length,2);
  const other=path.join(f.b.root,'partial');assert.throws(()=>writeBundle(other,meta,{'README.md':Buffer.from('only one')}));assert.ok(!fs.existsSync(other));
});
test('stale current main and wrong source, run, attempt or lock package identity reject',t=>{
  const f=bundle(t);for(const overrides of [{current_main_sha:'d'.repeat(40)},{source_sha:'d'.repeat(40),current_main_sha:'d'.repeat(40)},{run_id:'456'},{run_attempt:'2'},{lock_sha256:'d'.repeat(64)},{package_sha256:'d'.repeat(64)},{manifest_sha256:'d'.repeat(64)}])assert.throws(()=>verifyBundle(f.dir,{...f.expected,...overrides}));
});
test('altered bytes and incomplete artifact reject',t=>{
  const f=bundle(t);fs.writeFileSync(path.join(f.dir,'README.md'),'fixture changed');assert.throws(()=>verifyBundle(f.dir,f.expected),/digest or size/);
  fs.unlinkSync(path.join(f.dir,'dist/registry.json'));assert.throws(()=>verifyBundle(f.dir,f.expected),/file set/);
});
test('extraneous artifact files reject',t=>{const f=bundle(t);fs.writeFileSync(path.join(f.dir,'other.txt'),'benign');assert.throws(()=>verifyBundle(f.dir,f.expected),/file set/);});
test('even independently digested manifest with unexpected paths or duplicates rejects',t=>{
  const f=bundle(t);const changed=rewriteManifest(f,m=>{m.files[0].path='other.md';});assert.throws(()=>verifyBundle(f.dir,changed),/destination/);
  const changed2=rewriteManifest(f,m=>{m.files[0].path='dist/registry.json';});assert.throws(()=>verifyBundle(f.dir,changed2),/destination/);
});
test('symbolic/hard-linked artifact file refused',t=>{
  const f=bundle(t),target=f.b.put('outside.md',output['README.md']),file=path.join(f.dir,'README.md');
  fs.unlinkSync(file);fs.symlinkSync(target,file);assert.throws(()=>verifyBundle(f.dir,f.expected),/symlink/);
  fs.unlinkSync(file);fs.linkSync(target,file);assert.throws(()=>verifyBundle(f.dir,f.expected),/type or size/);
});
function sourceFixture(t){
  const b=catalogFixture(t),git=(...args)=>{
    const r=spawnSync('git',['-c','user.name=Fixture','-c','user.email=fixture@example.invalid','-c','core.hooksPath=/dev/null','-C',b.root,...args],{encoding:'utf8',shell:false});
    assert.equal(r.status,0,r.stderr);return r.stdout.trim();
  };
  b.put('package.json','{"name":"fixture","version":"1.0.0"}');
  b.put('package-lock.json','{"lockfileVersion":3,"packages":{"":{"name":"fixture","version":"1.0.0"}}}');
  b.put('node_modules/.package-lock.json','{"lockfileVersion":3,"packages":{}}');
  b.put('.gitignore','node_modules/\n');
  git('init','-q','-b','main','--template=');git('add','--all');git('commit','-qm','fixture trusted source');
  return {...b,source:git('rev-parse','HEAD')};
}
test('source-bound bundle uses clean exact commit and refuses dirty generation inputs',t=>{
  const b=sourceFixture(t),out=path.join(b.root,'bundle'),receipt=produce({root:b.root,source:b.source,runId:'123',runAttempt:'1',out});
  assert.equal(receipt.source_sha,b.source);assert.equal(receipt.files.length,2);assertUnchanged(b);
  b.put('data/plugins/example.yaml',entry.replace('Plain sample.','Dirty input.'));
  const other=path.join(b.root,'new-bundle');assert.throws(()=>produce({root:b.root,source:b.source,runId:'123',runAttempt:'1',out:other}),/committed source/);assert.ok(!fs.existsSync(other));
});
test('wrong source SHA rejected, installed dependency mismatch rejected',t=>{
  const b=sourceFixture(t);assert.throws(()=>verifySource(b.root,'d'.repeat(40)),/checkout/);
  b.put('node_modules/.package-lock.json','{"packages":{"node_modules/unexpected":{"version":"1.0.0"}}}');
  assert.throws(()=>verifySource(b.root,b.source),/dependency set/);
});
test('actual reviewed installed lock metadata matches source lock',()=>{
  const result=dependencyMetadata(repo);assert.equal(result.lock_sha256,hash(fs.readFileSync(path.join(repo,'package-lock.json'))));
});
test('inert publisher example pins actions and never executes artifact or repository scripts in publisher',()=>{
  const wf=yaml.load(fs.readFileSync(path.join(repo,'maintenance/examples/publish-catalog.workflow.yml'),'utf8'));
  assert.equal(wf.permissions.contents,'read');assert.equal(wf.jobs['verify-publisher'].permissions.contents,'read');
  const build=wf.jobs.build.steps,publisher=wf.jobs['verify-publisher'].steps;
  assert.ok([...build,...publisher].filter(s=>s.uses).every(s=>/@[a-f0-9]{40}$/.test(s.uses)));
  assert.equal(build[0].with['persist-credentials'],false);assert.equal(build[1].with['package-manager-cache'],false);
  assert.equal(build[1].with['node-version'],'24.24.0');assert.equal(publisher[0].with['persist-credentials'],false);
  const upload=build.find(s=>s.id==='upload'),download=publisher.find(s=>s.uses?.startsWith('actions/download-artifact@'));
  assert.ok(upload?.uses?.startsWith('actions/upload-artifact@'));
  assert.equal(wf.jobs.build.outputs.artifact_id,'${{ steps.upload.outputs.artifact-id }}');
  assert.equal(wf.jobs.build.outputs.artifact_digest,'${{ steps.upload.outputs.artifact-digest }}');
  assert.equal(download.with['artifact-ids'],'${{ needs.build.outputs.artifact_id }}');
  assert.ok(!Object.hasOwn(download.with,'name')&&!Object.hasOwn(download.with,'github-token')&&!Object.hasOwn(download.with,'run-id'));
  const check=publisher.find(s=>s.name==='Check trusted upload receipt before same-run download');
  assert.ok(publisher.indexOf(check)<publisher.indexOf(download));
  assert.match(check.run,/EXPECTED_ARTIFACT_ID/);assert.match(check.run,/EXPECTED_ARTIFACT_DIGEST/);
  const script=publisher.at(-1).run.split('\n').filter(l=>!l.trim().startsWith('#')).join('\n');
  assert.ok(!/\bnpm\b|\bnode\b|git push|scripts\//.test(script));assert.match(script,/git ls-remote/);assert.match(script,/EXPECTED_MANIFEST_SHA256/);
});
test('reviewed inline publisher filesystem/hash/manifest checks run offline on complete and corrupted bundles',t=>{
  // The prior live main/exact checkout checks are deliberately not exercised
  // here; run the exact local-only suffix from the inert definition.
  const b=sandbox(t),pkg=b.put('package.json','{}'),lock=b.put('package-lock.json','{"fixture":true}');
  const identity={...meta,package_sha256:hash(fs.readFileSync(pkg)),lock_sha256:hash(fs.readFileSync(lock))};
  const dir=path.join(b.root,'catalog-bundle'),r=writeBundle(dir,identity,output);
  const wf=yaml.load(fs.readFileSync(path.join(repo,'maintenance/examples/publish-catalog.workflow.yml'),'utf8'));
  const script=wf.jobs['verify-publisher'].steps.at(-1).run;
  const start=script.indexOf('artifact="$RUNNER_TEMP/catalog-bundle"');
  assert.ok(start>0);
  const run=(manifestSha=r.manifest_sha256)=>spawnSync('bash',['-euo','pipefail','-c',script.slice(start)],{
    cwd:b.root,encoding:'utf8',shell:false,env:{PATH:process.env.PATH,RUNNER_TEMP:b.root,
      EXPECTED_SOURCE:identity.source_sha,EXPECTED_MANIFEST_SHA256:manifestSha,GITHUB_RUN_ID:identity.run_id,GITHUB_RUN_ATTEMPT:identity.run_attempt}});
  const good=run();assert.equal(good.status,0,good.stderr);assert.match(good.stdout,/no publication performed/);
  const manifest=path.join(dir,'manifest.json'), original=fs.readFileSync(manifest,'utf8');
  const duplicate=original.replace('"schema_version": 1,','"schema_version": 1,\n  "schema_version": 1,');
  fs.writeFileSync(manifest,duplicate);assert.notEqual(run(hash(Buffer.from(duplicate))).status,0);
  fs.writeFileSync(manifest,original);
  fs.writeFileSync(path.join(dir,'README.md'),'corrupted');assert.notEqual(run().status,0);
});
test('noncanonical duplicate-key manifest rejected even with independently supplied matching digest',t=>{
  const f=bundle(t),file=path.join(f.dir,'manifest.json'),original=fs.readFileSync(file,'utf8');
  const bytes=Buffer.from(original.replace('"schema_version": 1,','"schema_version": 1,\n  "schema_version": 1,'));
  fs.writeFileSync(file,bytes);assert.throws(()=>verifyBundle(f.dir,{...f.expected,manifest_sha256:hash(bytes)}),/Noncanonical artifact manifest/);
});

test('shared generator canonical duplicate policy preserves monorepo subpaths',t=>{
  const b=catalogFixture(t);
  b.put('data/projects/another.yaml',entry.replace('example/project','EXAMPLE/PROJECT.git/'));
  assert.throws(()=>catalog.generateReadme(b.root),/Duplicate published repository identity/);assertUnchanged(b);
  b.put('data/projects/another.yaml',entry.replace('example/project','EXAMPLE/PROJECT/tree/main/packages/other'));
  assert.equal(catalog.loadCatalog(b.root).count,2);
});
test('guard rejects empty userinfo and raw backslash without fetching links',()=>{
  for(const url of ['https://@example.org/path','https://example.org\\path'])assert.equal(catalog.safeLink(url),false);
  assert.notEqual(catalog.repoIdentity('https://github.com/example/project/tree/main/packages/One'),catalog.repoIdentity('https://github.com/example/project/tree/main/packages/one'));
});
