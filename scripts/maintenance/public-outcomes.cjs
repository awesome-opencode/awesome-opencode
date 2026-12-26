#!/usr/bin/env node
'use strict';
// Offline consistency check over maintainer-owned observations. No network,
// write paths, actions or automatic publication. Private ledger text is never rendered.
const {ledgerMap,timestamp}=require('./validate.cjs');
const {literal,markdownHref}=require('../utils/presentation');
const REPO='awesome-opencode/awesome-opencode', MAX_BYTES=4*1024*1024, MAX_ROWS=10000, DAY=86400000;
const TEMPLATES=Object.freeze({
  duplicate_existing:['duplicate','Already represented in the directory.','distinct_entry','Comment on the original PR with the distinct scope or missing information for re-review.'],
  duplicate_pr:['duplicate','Another submission covers the same entry.','distinct_entry','Comment on the original PR with a distinction or additional evidence for re-review.'],
  upstream_archived:['obsolete','The upstream project was archived.','updated_evidence','Comment on the original PR or submit an updated entry with evidence of maintained upstream support.'],
  upstream_superseded:['obsolete','The upstream project was superseded.','updated_evidence','Comment on the original PR or submit an updated entry identifying the maintained successor.'],
  irrelevant_to_opencode:['obsolete','The reviewed scope did not establish relevance to OpenCode.','updated_evidence','Comment on the original PR or submit an updated entry documenting its OpenCode integration.'],
  confirmed_unavailable:['obsolete','The reviewed upstream entry was unavailable.','updated_evidence','Comment on the original PR or submit an updated entry with the accessible maintained source.'],
  review_capacity:['deferred','Deferred because of review capacity, not rejected on project merit.','capacity_re_review','Comment on the original PR when circumstances change or request re-review under the agreed maintenance process.']
});
function fail(){throw new Error('Invalid outcome input');}
function exact(x,keys){
  if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).length!==keys.length||keys.some(k=>!Object.hasOwn(x,k)))fail();
}
function arr(x){if(!Array.isArray(x)||x.length>MAX_ROWS)fail();return x;}
function str(x,re){if(typeof x!=='string'||/[^\x21-\x7e]/.test(x)||!re.test(x))fail();return x;}
function number(x){if(!Number.isSafeInteger(x)||x<1)fail();return x;}
const head=x=>str(x,/^[a-f0-9]{40}$/);
const eventId=x=>str(x,/^[1-9][0-9]{0,29}$/);
const login=x=>str(x,/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?(?:\[bot\])?$/);
function time(x){if(!timestamp(x))fail();return Date.parse(x);}
const different=(a,b)=>a.toLowerCase()!==b.toLowerCase();
function unique(m,k,v){if(m.has(k))fail();m.set(k,v);}
function prLink(n){return '[#'+n+']('+markdownHref('https://github.com/'+REPO+'/pull/'+n)+')';}
function approved(e,asOf){
  const a=e.public_review;
  exact(a,['status','reason_code','route_code','approved_by','approved_at',...(a?.reason_code==='duplicate_pr'?['duplicate_of_pr']:[])]);
  if(a?.reason_code==='duplicate_pr'&&(number(a.duplicate_of_pr)===e.number))fail();
  if(a.status!=='approved'||!Object.hasOwn(TEMPLATES,a.reason_code))fail();
  const t=TEMPLATES[a.reason_code];
  if(a.route_code!==t[2]||e.decision!==t[0])fail();
  login(a.approved_by);
  if(time(a.approved_at)<time(e.verified_at)||time(a.approved_at)>asOf)fail();
}
function collect(input){
  exact(input,['schema_version','repository','as_of','ledger','events','snapshot']);
  if(input.schema_version!==1||input.repository!==REPO)fail();
  const asOf=time(input.as_of);
  // The existing private ledger is checked, not serialized into public output.
  const ledger=ledgerMap(arr(input.ledger)), eventIds=new Map(),histories=new Map();
  for(const e of arr(input.events)){
    if(e?.type==='closed'){
      exact(e,['number','head_sha','event_id','type','actor','occurred_at','verified_by','verified_at','decision','reason_code','public_review']);
      if(!Object.hasOwn(TEMPLATES,e.reason_code)||TEMPLATES[e.reason_code][0]!==e.decision)fail();
      // Explicit proposed/reviewed wording has no public eligibility; absent approval
      // is represented by null. A claimed approval must follow the verification.
      if(e.public_review!==null){approved(e,asOf);if(e.public_review.reason_code!==e.reason_code)fail();}
    }else if(e?.type==='reopened'){
      exact(e,['number','head_sha','event_id','type','actor','occurred_at','verified_by','verified_at']);
    }else fail();
    number(e.number);head(e.head_sha);eventId(e.event_id);login(e.actor);login(e.verified_by);
    if(!different(e.actor,e.verified_by)||time(e.occurred_at)>time(e.verified_at)||time(e.verified_at)>asOf)fail();
    unique(eventIds,e.event_id,e);
    if(!histories.has(e.number))histories.set(e.number,[]);
    histories.get(e.number).push(e);
  }
  for(const events of histories.values()){
    events.sort((a,b)=>time(a.occurred_at)-time(b.occurred_at));
    // Each history starts with a close and alternates. Contradictory or
    // same-time events fail closed rather than inventing an ordering.
    for(let i=0;i<events.length;i++){
      if(events[i].type!==(i%2?'reopened':'closed')||(i&&time(events[i-1].occurred_at)>=time(events[i].occurred_at)))fail();
    }
  }
  const s=input.snapshot;
  exact(s,['repository','observed_at','observer','pull_requests']);
  if(s.repository!==REPO)fail();
  login(s.observer);
  const observed=time(s.observed_at);
  if(observed>asOf)fail();
  const current=new Map();
  for(const p of arr(s.pull_requests)){
    if(p?.state==='closed'){
      exact(p,['number','head_sha','state','last_event_id','closed_at','actor']);
      eventId(p.last_event_id);login(p.actor);if(time(p.closed_at)>observed)fail();
    }else if(p?.state==='open'||p?.state==='merged'){
      exact(p,['number','head_sha','state']);
    }else fail();
    number(p.number);head(p.head_sha);
    unique(current,p.number,p);
  }
  const rows=[];
  if(asOf-observed>DAY)return rows;
  for(const [n,events] of histories){
    const e=events.at(-1),r=ledger.get(n),p=current.get(n);
    if(e.type!=='closed'||!e.public_review||!r||r.review_state!=='applied'||!p||p.state!=='closed')continue;
    if(r.head_sha!==e.head_sha||p.head_sha!==e.head_sha||r.decision!==e.decision||r.reason_code!==e.reason_code)continue;
    if(e.public_review.reason_code==='duplicate_pr'&&!r.evidence.some(x=>x.kind==='duplicate-pr'&&x.url==='https://github.com/'+REPO+'/pull/'+e.public_review.duplicate_of_pr))continue;
    if(p.last_event_id!==e.event_id||p.actor!==e.actor||time(p.closed_at)!==time(e.occurred_at))continue;
    if(events.length>1&&time(r.reviewed_at)<=time(events.at(-2).occurred_at))continue;
    if(!different(s.observer,e.actor)||time(e.verified_at)>observed||time(r.reviewed_at)>time(e.occurred_at)||time(r.observed_effect.observed_at)<time(e.occurred_at)||time(r.observed_effect.observed_at)>observed||time(e.public_review.approved_at)>observed)continue;
    // Only public fields cross this boundary. Actor is an independently
    // observed public GitHub login; approval and verifier identities stay private.
    rows.push({number:n,actor:e.actor,closed_at:e.occurred_at,reason_code:e.public_review.reason_code,...(e.public_review.reason_code==='duplicate_pr'?{duplicate_of_pr:e.public_review.duplicate_of_pr}:{})});
  }
  return withholdDuplicateCycles(rows).sort((a,b)=>a.number-b.number);
}
// A circular duplicate reference is not a valid public rationale. Work on
// eligible closure candidates only; withhold both cycle members and any
// candidate chain leading into the cycle. Iterative traversal is bounded by
// the validated row count; no recursion or inference about an absent target.
function withholdDuplicateCycles(rows){
  const edges=new Map(rows.filter(r=>r.duplicate_of_pr!==undefined).map(r=>[r.number,r.duplicate_of_pr]));
  const blocked=new Map();
  for(const start of edges.keys()){
    const trail=[],seen=new Set();let n=start;
    while(edges.has(n)&&!blocked.has(n)&&!seen.has(n)){
      trail.push(n);seen.add(n);n=edges.get(n);
    }
    const cycle=seen.has(n)||blocked.get(n)===true;
    for(const k of trail)blocked.set(k,cycle);
  }
  return rows.filter(r=>blocked.get(r.number)!==true);
}
function render(input){
  const rows=collect(input),lines=['# Draft closed-submission outcome ledger','','DRAFT ONLY — manually review before public release. Current closed outcomes supported by supplied independent observations as of '+input.as_of+'. No proposed decision is shown as closed.',''];
  if(!rows.length)lines.push('_No eligible verified closed outcomes in the supplied records._','');
  for(const r of rows){
    const [decision,reason,,route]=TEMPLATES[r.reason_code];
    lines.push('## '+prLink(r.number),'','- Closed: '+literal(r.closed_at)+' (UTC)','- Recorded closure actor: '+literal(r.actor),'- Disposition: '+literal(decision),'- Reason: '+literal(reason)+(r.duplicate_of_pr?' Recorded duplicate reference: '+prLink(r.duplicate_of_pr)+'; current target state is not asserted.':''),'- Re-review: '+literal(route),'');
  }
  return lines.join('\n')+'\n';
}
async function main(argv,stdin,stdout,stderr){
  try{
    if(argv.length!==0)fail();
    const chunks=[];let bytes=0;
    for await(const chunk of stdin){const b=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk);bytes+=b.length;if(bytes>MAX_BYTES)fail();chunks.push(b);}
    // Fatal UTF-8 decode so invalid bytes never become replacement characters.
    const input=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks)));
    stdout.write(render(input));
    return 0;
  }catch{
    // Do not echo private ledger content, parser snippets, or filenames.
    stderr.write('Outcome ledger: invalid input; nothing rendered.\n');
    return 1;
  }
}
if(require.main===module)main(process.argv.slice(2),process.stdin,process.stdout,process.stderr).then(code=>{process.exitCode=code;});
module.exports={render,collect,main};
