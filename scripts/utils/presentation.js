// Shared literal rendering and URL syntax boundary. No URL is fetched.
'use strict';
function safeLink(value){
  if(typeof value!=='string'||!/^https:\/\//.test(value)||/[\s<>"\\\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/u.test(value))return false;
  const authority=value.slice(8).split(/[/?#]/,1)[0];
  if(!authority||authority.includes('@')||/%(?![0-9a-f]{2})/i.test(value)||/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(value))return false;
  try{const u=new URL(value);return !!u.hostname&&u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
}
const entity=c=>'&#'+c.codePointAt(0)+';';
function literal(x,{multiline=false}={}){
  // Remove formatting controls, then encode raw HTML and common Markdown
  // delimiters (including mention and URL autolink introducers).
  const normalized=String(x??'').replace(/\r\n|\r|\n|\u2028|\u2029/g,'\n')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g,' ');
  const escaped=normalized.replace(/[&<>\[\]()!*_#\x60|\\~@:]/g,entity);
  // Never introduce a raw line break from contributor data inside an HTML
  // block or a Markdown row. Fixed rendered <br> preserves deliberate paragraphs.
  return multiline?escaped.trimEnd().replace(/\n/g,'<br>'):escaped.replace(/\n+/g,' ');
}
function htmlHref(value){
  if(!safeLink(value))throw new Error('Invalid catalog link');
  // Keep supplied href bytes for compatibility; escaped exactly once.
  return value.replace(/[&"'<>]/g,entity);
}
function markdownHref(value){
  if(!safeLink(value))throw new Error('Unsafe URL');
  // Angle-delimited Markdown destination; entities in the URL remain literal.
  return '<'+new URL(value).href.replace(/&/g,'&amp;')+'>';
}
function repoPresentation(value){
  if(!safeLink(value))throw new Error('Invalid catalog link');
  const u=new URL(value),parts=u.pathname.split('/').slice(1);
  if(u.hostname==='gist.github.com'&&!u.port)return {label:'View Gist',badge:null};
  if(u.hostname!=='github.com'||u.port)return {label:'View Repository',badge:null};
  if(parts[2]==='discussions')return {label:'View Discussion',badge:null};
  const [owner,rawRepo]=parts,repo=rawRepo?.replace(/\.git$/i,'');
  // A badge is a fixed endpoint plus only valid unencoded path segments.
  if(!owner||!repo||!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(owner)||
    !/^[a-zA-Z0-9_.-]+$/.test(repo)||repo==='.'||repo==='..')return {label:'View Repository',badge:null};
  return {label:'View Repository',badge:'https://badgen.net/github/stars/'+owner+'/'+repo};
}
module.exports={safeLink,literal,htmlHref,markdownHref,repoPresentation};
