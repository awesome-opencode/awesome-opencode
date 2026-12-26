'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {renderPreview,readInputs,run}=require('../preview.cjs');
const ROOT=path.resolve(__dirname,'../../..'), AS_OF='2026-12-24T21:08:00Z', REVIEW='2026-12-24T12:00:00Z';
const source=(kind='source')=>({kind,url:'https://example.com/guide?a=1&b=2',observed_at:REVIEW,note:'Reviewed text'});
const scope=(state='supported',level='source-reviewed',reason='Portable config only; review account access.')=>({state,level,evidence:state==='unknown'?[]:[source(level==='author-claim'?'docs':level==='runtime-tested'?'runtime-test':'source')],...(state==='unknown'?{}:{version_range:'2.0+ (source only)'}),reason});
const registry=(id,type='plugins',data={})=>({type,productId:id,displayName:id,repoUrl:'https://example.com/'+id,tagline:'Plain summary',...data});
const assessment=(r,v1=scope(),v2=scope(),life='active')=>({schema_version:1,type:r.type,product_id:r.productId,repo_url:r.repoUrl,reviewed_at:REVIEW,compatibility:{v1,v2},lifecycle:{state:life,reason:'Review network and permissions.',evidence:[source()]}});
const idsOf=outputs=>[...outputs].filter(([f])=>f!=='README.md').flatMap(([,s])=>[...s.matchAll(/<br>\x60((?:plugins|projects|agents|themes|resources)\/[a-z0-9.-]+)\x60 \|/g)].map(m=>m[1])).sort();

const browseTargets=outputs=>[...outputs.get('browse.md').matchAll(/\]\((current-v2|legacy-v1|unverified|archive)\.md#(catalog-[a-z0-9.-]+)\)/g)].map(m=>({page:m[1]+'.md',name:m[2]}));
function verifyBrowse(outputs,reg){
  const expected=reg.map(r=>'catalog-'+r.type+'-'+r.productId).sort();
  const targets=browseTargets(outputs),names=targets.map(t=>t.name);
  assert.equal(targets.length,reg.length);assert.equal(new Set(names).size,reg.length);assert.deepEqual(names.sort(),expected);
  const anchors=[];
  for(const page of ['current-v2.md','legacy-v1.md','unverified.md','archive.md']){
    const found=[...outputs.get(page).matchAll(/<a name="(catalog-[a-z0-9.-]+)"><\/a>/g)].map(m=>m[1]);
    anchors.push(...found);
    assert.equal(found.length,idsOf(new Map([[page,outputs.get(page)]])).length);
    assert.deepEqual(found.sort(),targets.filter(t=>t.page===page).map(t=>t.name).sort());
  }
  assert.deepEqual(anchors.sort(),expected);
  assert.equal(idsOf(new Map([['browse.md',outputs.get('browse.md')]])).length,0);
  assert.doesNotMatch(outputs.get('browse.md'),/^\|/m);
  assert.doesNotMatch(outputs.get('browse.md'),/\]\(<?https?:\/\//);
  assert.match(outputs.get('README.md'),/Browse all entries in a compact list\]\(browse.md\)/);
}
test('compact preview partitions exact identities, V1 lanes, author claims and archive precedence',()=>{
  const reg=[registry('dual'),registry('legacy'),registry('unknown-v2'),registry('unknown'),registry('archived'),registry('historic','projects'),registry('tested','themes'),registry('author','agents')];
  const rows=[assessment(reg[0]),assessment(reg[1],scope(),scope('unsupported')),assessment(reg[2],scope(),scope('unknown','unknown')),assessment(reg[3],scope('unknown','unknown'),scope('unknown','unknown')),assessment(reg[4],scope(),scope(),'archived'),assessment(reg[5],scope(),scope('unknown','unknown'),'archived'),assessment(reg[6],scope('unknown','unknown'),scope('supported','runtime-tested')),assessment(reg[7],scope('unknown','unknown'),scope('supported','author-claim'))];
  const byKey=new Map(reg.map(r=>[r.type+'/'+r.productId,'2026-12-24-fixture.json']));
  const result=renderPreview(reg,rows,AS_OF,byKey);
  assert.deepEqual(idsOf(result),reg.map(r=>r.type+'/'+r.productId).sort());
  verifyBrowse(result,reg);
  assert.match(result.get('browse.md'),/Current V2 candidates \(2\)[\s\S]*Legacy V1 — documented V2 incompatibility \(1\)[\s\S]*Legacy V1 — V2 unverified \(1\)[\s\S]*Unverified integrations \(2\)[\s\S]*Archive — historical V1 support \(1\)[\s\S]*Archive — other historical entries \(1\)/);
  assert.match(result.get('current-v2.md'),/plugins\/dual/);
  const dual=result.get('dual-v1-v2.md');
  assert.match(dual,/1 of 2 Current V2 candidates/);
  assert.match(dual,/\[dual\]\(current-v2.md#catalog-plugins-dual\)/);
  assert.doesNotMatch(dual,/current-v2.md#catalog-(?:plugins-(?:legacy|unknown-v2|archived)|projects-historic|themes-tested|agents-author)/);
  assert.match(result.get('current-v2.md'),/<a name="catalog-plugins-dual"><\/a>/);
  assert.match(result.get('README.md'),/V1 and V2 support index/);
  assert.match(result.get('legacy-v1.md'),/V1 and V2 support index/);
  assert.equal(idsOf(new Map([['dual-v1-v2.md',dual]])).length,0);
  assert.match(result.get('current-v2.md'),/runtime test/);
  assert.doesNotMatch(result.get('current-v2.md'),/agents\/author|plugins\/archived/);
  assert.match(result.get('legacy-v1.md'),/Confirmed V1-only[\s\S]*plugins\/legacy[\s\S]*V1 supported, V2 unverified[\s\S]*plugins\/unknown-v2/);
  assert.match(result.get('unverified.md'),/author claim/);
  assert.match(result.get('archive.md'),/History|Historical/);
  assert.match(result.get('archive.md'),/projects\/historic/);
  assert.ok([...result.values()].every(s=>s.endsWith('\n')));
  assert.deepEqual(result,renderPreview([...reg].reverse(),[...rows].reverse(),AS_OF,byKey));
});
test('compact preview uses literal output, safe HTTPS links and fixed relative evidence paths',()=>{
  const r=registry('safe','plugins',{displayName:'Notes [draft] | <b>literal</b>',tagline:'Line one\nLine two | [words](https://example.com) @reader'});
  const a=assessment(r,scope(),scope('supported','source-reviewed','Preview <thing>\nwith | delimiter and & literal.'));
  const result=renderPreview([r],[a],AS_OF,new Map([['plugins/safe','2026-12-24-fixture.json']]));
  const s=result.get('current-v2.md');
  assert.match(s,/Notes &#91;draft&#93; &#124; &#60;b&#62;literal&#60;\/b&#62;/);
  assert.match(result.get('dual-v1-v2.md'),/Notes &#91;draft&#93; &#124; &#60;b&#62;literal&#60;\/b&#62;/);
  assert.doesNotMatch(result.get('dual-v1-v2.md'),/<b>|@reader/);
  verifyBrowse(result,[r]);
  assert.match(result.get('browse.md'),/Notes &#91;draft&#93; &#124; &#60;b&#62;literal&#60;\/b&#62;/);
  assert.match(result.get('browse.md'),/Line one Line two &#124; &#91;words&#93;/);
  assert.doesNotMatch(result.get('browse.md'),/<b>|@reader|\[words\]\(https/);
  assert.match(s,/Line one Line two &#124; &#91;words&#93;/);
  assert.doesNotMatch(s,/<b>|\[words\]\(https|@reader/);
  assert.match(s,/https:\/\/example.com\/guide\?a=1&amp;b=2/);
  assert.match(s,/\.\.\/\.\.\/maintenance\/assessments\/2026-12-24-fixture\.json/);
  assert.throws(()=>renderPreview([r],[a],AS_OF,new Map([['plugins/safe','../bad.json']])),/Invalid assessment filename/);
  assert.throws(()=>renderPreview([{...r,repoUrl:'http://example.com/safe'}],[a],AS_OF),/invalid registry identity/);
  assert.throws(()=>renderPreview([r],[a],'2026-12-23T12:00:00Z'),/after --as-of/);
  const badIdentity=registry('bad\n');
  assert.throws(()=>renderPreview([badIdentity],[assessment(badIdentity)],AS_OF),/Invalid preview anchor identity|invalid registry identity|invalid pattern/);
});
test('complete real preview is deterministic and exactly 200 stable IDs',()=>{
  const {registry:reg,assessments:rows,fileByKey,editionOverlays}=readInputs(ROOT);
  assert.equal(reg.length,200);assert.equal(rows.length,200);
  const result=renderPreview(reg,rows,AS_OF,fileByKey,editionOverlays);
  assert.deepEqual(idsOf(result),reg.map(x=>x.type+'/'+x.productId).sort());
  assert.equal(idsOf(result).length,200);
  verifyBrowse(result,reg);
  assert.equal([...result].length,8);
  const current=result.get('current-v2.md'),dual=result.get('dual-v1-v2.md');
  const targets=[...dual.matchAll(/\]\(current-v2\.md#(catalog-[a-z0-9.-]+)\)/g)].map(x=>x[1]);
  const anchors=[...current.matchAll(/<a name="(catalog-[a-z0-9.-]+)"><\/a>/g)].map(x=>x[1]);
  const rowDual=current.split('\n').filter(l=>l.startsWith('| <a name="catalog-')&&/<br>V1&#58; supported ·/.test(l)).map(l=>l.match(/<a name="([^"]+)"/)[1]);
  assert.equal(anchors.length,143);assert.equal(new Set(anchors).size,143);
  assert.equal(targets.length,112);assert.equal(new Set(targets).size,112);
  assert.deepEqual(targets.sort(),rowDual.sort());
  assert.ok(targets.every(x=>anchors.includes(x)));
  assert.match(dual,/112 of 143 Current V2 candidates/);
  assert.equal(idsOf(new Map([['dual-v1-v2.md',dual]])).length,0);
  assert.deepEqual(result,renderPreview([...reg].reverse(),[...rows].reverse(),AS_OF,fileByKey,[...editionOverlays].reverse()));
  assert.equal(run(['--check','--as-of',AS_OF]).registry,200);
  assert.match(result.get('README.md'),/Current V2.*143/);
  assert.match(result.get('README.md'),/confirmed incompatibility.*20/);
  assert.match(result.get('README.md'),/V2 unverified.*18/);
  assert.match(result.get('README.md'),/Unverified.*16/);
  assert.match(result.get('README.md'),/Archive.*3/);
  for(const page of ['current-v2.md','legacy-v1.md','unverified.md','archive.md']){
    const links=[...result.get(page).matchAll(/\[record\]\(\.\.\/\.\.\/maintenance\/assessments\/([^)]+)\)/g)];
    assert.equal(links.length,idsOf(new Map([[page,result.get(page)]])).length);
    for(const [,f] of links)assert.ok(fs.existsSync(path.join(ROOT,'maintenance','assessments',f)));
  }
});
test('edition overlays are identity-bound, evidence-bound and do not create catalog entries',()=>{
  const r=registry('rename'),v=scope(),a=assessment(r,v,v);
  const pin='a'.repeat(40),url='https://github.com/example/example/blob/'+pin+'/adapter.ts';
  a.compatibility.v1.evidence=[{...source(),url,revision:pin}];
  const o={schema_version:1,type:r.type,product_id:r.productId,repo_url:r.repoUrl,
    display_label:'New [name] <b>edition</b>',aliases:['Old name'],summary:'Separate source editions; no runtime claim.',
    editions:[
      {label:'Plugin',host_scope:'opencode-v1-v2',reviewed_source:'Source tag',summary:'Plugin source only.',evidence:[{label:'Adapter',url}]},
      {label:'Native',host_scope:'standalone-not-plugin',reviewed_source:'Source guide',summary:'Standalone, not a plugin.',evidence:[{label:'Guide',url}]}
    ]};
  const output=renderPreview([r],[a],AS_OF,new Map(),[o]);
  assert.deepEqual(idsOf(output),['plugins/rename']);
  assert.match(output.get('current-v2.md'),/New &#91;name&#93; &#60;b&#62;edition&#60;\/b&#62;.*edition-guides.md#edition-plugins-rename/);
  assert.match(output.get('dual-v1-v2.md'),/New &#91;name&#93;.*current-v2.md#catalog-plugins-rename/);
  assert.match(output.get('browse.md'),/New &#91;name&#93;.*current-v2.md#catalog-plugins-rename/);
  verifyBrowse(output,[r]);
  assert.match(output.get('edition-guides.md'),/Old name[\s\S]*current-v2.md#catalog-plugins-rename/);
  assert.doesNotMatch(output.get('edition-guides.md'),/<b>/);
  assert.equal(idsOf(new Map([['edition-guides.md',output.get('edition-guides.md')]])).length,0);
  assert.throws(()=>renderPreview([r],[a],AS_OF,new Map(),[{...o,repo_url:'https://example.com/other'}]),/identity/);
  assert.throws(()=>renderPreview([r],[a],AS_OF,new Map(),[o,o]),/unique/);
  const bad=structuredClone(o);bad.editions[0].evidence[0].url='https://example.com/unknown';
  assert.throws(()=>renderPreview([r],[a],AS_OF,new Map(),[bad]),/pinned assessment observation/);
  const unsupported=assessment(r,scope('unknown','unknown'),a.compatibility.v2);
  assert.throws(()=>renderPreview([r],[unsupported],AS_OF,new Map(),[o]),/unassessed V1/);
  assert.throws(()=>renderPreview([r],[a],AS_OF,new Map(),[{...o,unexpected:true}]),/Invalid edition overlay record/);
});
test('issue 714 reader journey finds OmO Ultimate V2 and V1 history, not standalone install',()=>{
  const {registry:reg,assessments:rows,fileByKey,editionOverlays}=readInputs(ROOT);
  const output=renderPreview(reg,rows,AS_OF,fileByKey,editionOverlays);
  const home=output.get('README.md'),current=output.get('current-v2.md'),dual=output.get('dual-v1-v2.md'),guide=output.get('edition-guides.md');
  assert.match(home,/Oh My OpenCode &#40;OmO Ultimate&#41;\]\(edition-guides.md#edition-plugins-oh-my-opencode\)/);
  assert.match(dual,/Oh My OpenCode &#40;OmO Ultimate&#41;\]\(current-v2.md#catalog-plugins-oh-my-opencode\)/);
  const row=current.split('\n').find(l=>l.includes('name="catalog-plugins-oh-my-opencode"'));
  assert.ok(row);assert.match(row,/edition-guides.md#edition-plugins-oh-my-opencode/);
  assert.match(row,/V2&#58; supported[\s\S]*v5.1.184 adapter[\s\S]*exact installed package version and minimum host are not verified/);
  const heading=guide.indexOf('name="edition-plugins-oh-my-opencode"');assert.ok(heading>=0);
  const details=guide.slice(heading);
  assert.match(details,/Canonical listing\]\(current-v2.md#catalog-plugins-oh-my-opencode\)/);
  assert.match(details,/Ultimate[\s\S]*v5.1.184 source tag[\s\S]*a644ce06a64b83ddfaa618a617df42c74d78a87d\/docs\/guide\/installation.md/);
  assert.match(details,/Historical OpenCode plugin[\s\S]*v4.19.4 source tag[\s\S]*b072d279110bdda2c6ac2525d0d24dc54d16148a\/packages\/omo-opencode\/src\/index.ts/);
  assert.match(details,/OmO Native[\s\S]*Standalone; not an OpenCode plugin[\s\S]*omo-ai/);
  assert.match(details,/not a verified installation/);
  assert.equal(idsOf(output).filter(k=>k==='plugins/oh-my-opencode').length,1);
  assert.equal(idsOf(output).length,200);
});
test('preview CLI only writes fixed preview destinations and fails check on drift or duplicate inputs',t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'maintenance-preview-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  for(const p of ['dist','maintenance/assessments','docs'])fs.mkdirSync(path.join(root,p),{recursive:true});
  const r=registry('fixture'),a=assessment(r);const reg=path.join(root,'dist','registry.json'),records=path.join(root,'maintenance','assessments','2026-12-24-fixture.json');
  fs.writeFileSync(reg,JSON.stringify([r]));fs.writeFileSync(records,JSON.stringify([a]));fs.writeFileSync(path.join(root,'README.md'),'published');
  assert.equal(run(['--write','--as-of',AS_OF],root).registry,1);
  assert.equal(run(['--check','--as-of',AS_OF],root).assessments,1);
  assert.equal(fs.readFileSync(path.join(root,'README.md'),'utf8'),'published');
  assert.deepEqual(fs.readdirSync(path.join(root,'docs','preview')).sort(),['README.md','archive.md','browse.md','current-v2.md','dual-v1-v2.md','edition-guides.md','legacy-v1.md','unverified.md'].sort());
  fs.appendFileSync(path.join(root,'docs','preview','README.md'),'drift');
  assert.throws(()=>run(['--check','--as-of',AS_OF],root),/Preview differs/);
  fs.writeFileSync(path.join(root,'maintenance','assessments','2026-12-24-duplicate.json'),JSON.stringify([a]));
  assert.throws(()=>run(['--write','--as-of',AS_OF],root),/Repeated assessment key/);
  fs.unlinkSync(path.join(root,'maintenance','assessments','2026-12-24-duplicate.json'));
  fs.unlinkSync(path.join(root,'docs','preview','README.md'));fs.symlinkSync(path.join(root,'README.md'),path.join(root,'docs','preview','README.md'));
  assert.throws(()=>run(['--write','--as-of',AS_OF],root),/Unsafe preview destination/);
  assert.equal(fs.readFileSync(path.join(root,'README.md'),'utf8'),'published');
});
