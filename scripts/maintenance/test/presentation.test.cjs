'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {safeLink,literal,htmlHref,markdownHref,repoPresentation}=require('../../utils/presentation');
const {generateEntryHtml}=require('../../utils/template');
const {catalogFromFiles,renderRegistry}=require('../../utils/catalog');
const {renderViews}=require('../cli.cjs');
const yaml=require('js-yaml');
const example={name:'Example',repo:'https://github.com/example/project',tagline:'Plain sample',description:'Ordinary description.'};
test('ordinary text and exact fixed GitHub badge are preserved',()=>{
  const h=generateEntryHtml(example);
  assert.match(h,/<summary><b>Example<\/b> <img src="https:\/\/badgen.net\/github\/stars\/example\/project" height="14"\/> - <i>Plain sample<\/i><\/summary>/);
  assert.ok(h.includes('Ordinary description.'));
});
test('benign structural characters are displayed literally with no extra tags, links, images or raw blank lines',()=>{
  const h=generateEntryHtml({...example,name:'Name <sample>',tagline:'[label](link) *text*',description:'<example> & [link](https://example.org)\n\n![image](https://example.org/test.png)\n&#60;sample&#62;'});
  assert.match(h,/Name &#60;sample&#62;/);assert.match(h,/&#91;label&#93;&#40;link&#41;/);
  assert.match(h,/<br><br>&#33;&#91;image/);assert.match(h,/&#38;&#35;60;sample&#38;&#35;62;/);
  assert.equal((h.match(/<img /g)||[]).length,1);assert.equal((h.match(/<a /g)||[]).length,1);
  assert.equal((h.match(/<\/?details>/g)||[]).length,2);assert.ok(!h.includes('<example>'));assert.ok(!h.includes('\n\n'));
});
test('unicode line breaks, bidi/control and literal numeric entities do not escape context',()=>{
  assert.equal(literal('a\u2028b\u2029c\r\nd\t\u202e',{multiline:true}),'a<br>b<br>c<br>d');
  assert.equal(literal('abc\n\n# text'),'abc &#35; text');
  assert.equal(literal('&amp;'),'&#38;amp;');assert.equal(literal('a\u061c\u200e\u200fb'),'a b');
});
test('same URL syntax guard in generator and Markdown view, safe encoding is preserved',()=>{
  const url='https://example.org/path%20one?q=a%22b&x=one#two';
  assert.ok(safeLink(url));assert.equal(htmlHref(url),'https://example.org/path%20one?q=a%22b&#38;x=one#two');
  assert.equal(markdownHref(url),'<https://example.org/path%20one?q=a%22b&amp;x=one#two>');
  const h=generateEntryHtml({...example,repo:url});assert.equal((h.match(/<a /g)||[]).length,1);assert.ok(!h.includes('<img'));
  for(const invalid of ['https:///example.org/path','https://@example.org/path','https://example.org/path%0a','https://example.org/path%ZZ','https://example.org/one\\two','http://example.org','https://example.org/one"two']){
    assert.equal(safeLink(invalid),false);assert.throws(()=>generateEntryHtml({...example,repo:invalid}),/Invalid catalog link/);assert.throws(()=>markdownHref(invalid),/Unsafe URL/);
  }
});
test('only exact GitHub host with valid unencoded owner/repo segments creates a fixed badge',()=>{
  for(const u of ['https://example.org/github.com/owner/repo','https://github.com.example.org/owner/repo','https://example.org/?repo=https://github.com/owner/repo','https://github.com/owner/repo%20one','https://github.com:444/owner/repo'])assert.equal(repoPresentation(u).badge,null);
  assert.deepEqual(repoPresentation('https://gist.github.com/owner/id'),{label:'View Gist',badge:null});
  assert.deepEqual(repoPresentation('https://github.com/owner/repo/discussions/1'),{label:'View Discussion',badge:null});
  assert.equal(repoPresentation('https://github.com/owner/repo.git/tree/main/pkg?example=a#b').badge,'https://badgen.net/github/stars/owner/repo');
});
test('restricted YAML catalog to HTML/JSON preserves metadata as data, not trusted markup',()=>{
  const record={...example,description:'Literal <example>',installation:'**Read the docs**'};
  const c=catalogFromFiles([{path:'data/plugins/example.yaml',text:yaml.dump(record)}]);
  const row=JSON.parse(renderRegistry(c,true))[0];
  assert.deepEqual([row.description,row.installation],[record.description,record.installation]);
  assert.match(generateEntryHtml(c.groups.plugins[0]),/Literal &#60;example&#62;/);
});
test('evidence and status Markdown view escapes contributor label and entity characters',()=>{
  const groups={unverified:[{record:{displayName:'Example [literal] @name',repoUrl:'https://example.org/path?a=b&x=y',type:'plugins'},reason:'Literal <tag>\n## Heading'}]};
  const text=renderViews(groups,'2026-12-24T00:00:00Z');
  assert.match(text,/Example &#91;literal&#93; &#64;name/);
  assert.match(text,/\?a=b&amp;x=y/);
  assert.match(text,/Literal &#60;tag&#62; &#35;&#35; Heading/);
});
