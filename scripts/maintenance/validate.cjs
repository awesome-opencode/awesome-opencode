'use strict';
const fs = require('node:fs'), path = require('node:path');
const schemas = Object.fromEntries(['assessment','pr-ledger','pr-snapshot'].map(n => [n, JSON.parse(fs.readFileSync(path.join(__dirname,'../../maintenance/schema',n+'.json'),'utf8'))]));
const SOURCE_LEVELS = new Set(['source-reviewed','runtime-tested']);
const TYPES = new Set(['plugins','themes','agents','projects','resources']);
function fail(at, why) { throw new Error(at+': '+why); }
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const nonblank = x => typeof x === 'string' && x.trim().length > 0;
function httpsUrl(x) {
  if (!nonblank(x) || !/^https:\/\//.test(x) || /[\s<>]/.test(x)) return false;
  try { const u = new URL(x); return u.protocol === 'https:' && !!u.hostname && !u.username && !u.password; } catch { return false; }
}
function timestamp(x) {
  if (typeof x !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(x)) return false;
  const ms = Date.parse(x);
  return Number.isFinite(ms) && new Date(ms).toISOString() === (x.length===20 ? x.replace('Z','.000Z') : x);
}
// Strict, dependency-free evaluator for only the draft-07 schema keywords used here.
// Unknown keywords and external refs fail closed.
const KEYWORDS = new Set(['$schema','title','description','definitions','$ref','type','const','enum','required','properties','additionalProperties','items','pattern','minLength','maxLength','minimum','format']);
function schema(value, s, at, root=s) {
  for (const k of Object.keys(s)) if (!KEYWORDS.has(k)) fail(at,'unsupported schema keyword '+k);
  if (s.$ref) {
    if (!/^#\/definitions\/[a-zA-Z0-9_-]+$/.test(s.$ref)) fail(at,'unsupported reference');
    const name=s.$ref.split('/').at(-1);
    if (!Object.hasOwn(root.definitions||{},name)) fail(at,'unknown reference');
    return schema(value,root.definitions[name],at,root);
  }
  const types={object:object(value),array:Array.isArray(value),string:typeof value==='string',integer:Number.isSafeInteger(value)};
  if (s.type && !types[s.type]) fail(at,'expected '+s.type);
  if (Object.hasOwn(s,'const') && value!==s.const) fail(at,'invalid constant');
  if (s.enum && !s.enum.includes(value)) fail(at,'invalid enum');
  if (s.minimum!==undefined && value<s.minimum) fail(at,'below minimum');
  if (s.pattern && (typeof value!=='string'||!new RegExp(s.pattern).test(value))) fail(at,'invalid pattern');
  if (s.minLength!==undefined && (!nonblank(value)||value.length<s.minLength)) fail(at,'blank or too short');
  if (s.maxLength!==undefined && value.length>s.maxLength) fail(at,'too long');
  if (s.format==='uri' && !httpsUrl(value)) fail(at,'expected safe HTTPS URL');
  else if (s.format==='date-time' && !timestamp(value)) fail(at,'expected UTC ISO timestamp');
  else if(s.format && !['uri','date-time'].includes(s.format)) fail(at,'unsupported format');
  if(object(value)) {
    for(const k of s.required||[]) if(!Object.hasOwn(value,k)) fail(at,'missing '+k);
    for(const k of Object.keys(value)) {
      if(Object.hasOwn(s.properties||{},k)) schema(value[k],s.properties[k],at+'.'+k,root);
      else if(s.additionalProperties===false) fail(at,'unknown property '+k);
    }
  }
  if(s.items) for(const [i,item] of value.entries()) schema(item,s.items,at+'['+i+']',root);
}
function evidenceBefore(records, reviewed, at) {
  for(const r of records) if(Date.parse(r.observed_at)>Date.parse(reviewed)) fail(at,'evidence observed after review');
}
function validateAssessment(r,at) {
  schema(r,schemas.assessment,at);
  for(const major of ['v1','v2']) {
    const {state,level,evidence}=r.compatibility[major], pos=at+'.compatibility.'+major;
    evidenceBefore(evidence,r.reviewed_at,pos);
    const has=(...kind)=>evidence.some(e=>kind.includes(e.kind));
    if(state==='unknown' && level!=='unknown') fail(pos,'unknown support must retain unknown level');
    if(state!=='unknown' && (level==='unknown'||!evidence.length)) fail(pos,'support requires evidence');
    if(level==='author-claim'&&!has('author-claim','docs')) fail(pos,'author claim requires claim or docs');
    if(level==='source-reviewed'&&!has('docs','manifest','source')) fail(pos,'source review requires docs, manifest or source');
    if(level==='runtime-tested'&&!has('runtime-test')) fail(pos,'runtime claim requires runtime-test evidence');
  }
  if(r.lifecycle.state!=='unknown'&&!r.lifecycle.evidence.some(e=>['repository-metadata','source','docs','manifest','http-result'].includes(e.kind))) fail(at,'non-unknown lifecycle requires upstream evidence');
  evidenceBefore(r.lifecycle.evidence,r.reviewed_at,at);
}
const reasons={
  ready_for_review:['documented_compatibility'],
  needs_update:['fix_submission','missing_compatibility_evidence'],
  duplicate:['duplicate_existing','duplicate_pr'],
  obsolete:['upstream_archived','upstream_superseded','irrelevant_to_opencode','confirmed_unavailable'],
  deferred:['review_capacity'],unknown:['insufficient_evidence','not_reviewed']
};
function prUrl(n){return 'https://github.com/awesome-opencode/awesome-opencode/pull/'+n;}
function validateLedger(r,at) {
  schema(r,schemas['pr-ledger'],at);
  if(r.pr_url!==prUrl(r.number)) fail(at,'URL must match PR number');
  if(!reasons[r.decision].includes(r.reason_code)) fail(at,'reason does not match decision');
  evidenceBefore(r.evidence,r.reviewed_at,at);
  const evidenceKinds={
    duplicate_existing:['catalog-record'],duplicate_pr:['duplicate-pr'],upstream_archived:['repository-metadata'],
    upstream_superseded:['source','docs','repository-metadata'],irrelevant_to_opencode:['source','docs','submission'],
    confirmed_unavailable:['repository-metadata','http-result'],review_capacity:['maintainer-policy'],
    documented_compatibility:['docs','manifest','source']
  };
  const required=evidenceKinds[r.reason_code];
  if(required&&!r.evidence.some(x=>required.includes(x.kind))) fail(at,'missing required disposition evidence');
  if(['applied','reopened'].includes(r.review_state)){
    const x=r.observed_effect;
    if(!x||x.state!==(r.review_state==='applied'?'closed':'open')||x.url!==r.pr_url||Date.parse(x.observed_at)<Date.parse(r.reviewed_at)) fail(at,'missing or inconsistent observed effect');
    if(!['duplicate','obsolete','deferred'].includes(r.decision)) fail(at,'closure history requires closure disposition');
  } else if(r.observed_effect) fail(at,'unapplied record cannot claim effect');
}
function mapOf(rows, key, validator, at) {
  if(!Array.isArray(rows)) fail(at,'expected JSON array');
  const m=new Map();
  for(const [i,r] of rows.entries()){
    const name=at+'['+i+']'; validator(r,name);
    const id=key(r);
    if(m.has(id)) fail(name,'duplicate key '+id);
    m.set(id,r);
  }
  return m;
}
const key=r=>r.type+'/'+(r.product_id||r.productId);
const assessmentMap=rows=>mapOf(rows,key,validateAssessment,'assessments');
const ledgerMap=rows=>mapOf(rows,r=>r.number,validateLedger,'ledger');
function snapshotMap(s) {
  schema(s,schemas['pr-snapshot'],'snapshot');
  return mapOf(s.pull_requests,r=>r.number,(r,at)=>{if(r.pr_url!==prUrl(r.number))fail(at,'URL must match PR number');},'snapshot.pull_requests');
}
function catalogMap(rows) {
  return mapOf(rows,key,(r,at)=>{
    if(!object(r)||!TYPES.has(r.type)||typeof r.productId!=='string'||!/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(r.productId)||!nonblank(r.displayName)||!httpsUrl(r.repoUrl)) fail(at,'invalid registry identity');
  },'registry');
}
module.exports={assessmentMap,ledgerMap,snapshotMap,catalogMap,timestamp,httpsUrl,SOURCE_LEVELS,fail};
