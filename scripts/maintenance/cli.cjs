#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),v=require('./validate.cjs'),DAY=86400000;
const CLOSURE=new Set(['duplicate','obsolete','deferred']);
function options(argv) {
  const [command,...rest]=argv;
  const fields={validate:['registry','assessments','ledger','snapshot'],plan:['ledger','snapshot','as-of'],views:['registry','assessments','as-of'],ledger:['ledger','snapshot','as-of']};
  if(!Object.hasOwn(fields,command)) throw new Error('Use validate, plan, views or ledger.');
  const out={command};
  for(let i=0;i<rest.length;i+=2){
    const k=rest[i].slice(2);
    if(!rest[i].startsWith('--')||!fields[command].includes(k)||!rest[i+1]||rest[i+1].startsWith('--')||Object.hasOwn(out,k)) throw new Error('Invalid or duplicate option: '+rest[i]);
    out[k]=rest[i+1];
  }
  if(command==='validate'&&Object.keys(out).length===1)throw new Error('Provide at least one input.');
  if(command!=='validate')for(const k of fields[command])if(!out[k])throw new Error('Missing --'+k);
  return out;
}
function time(x){if(!v.timestamp(x))throw new Error('--as-of must be UTC ISO timestamp');return Date.parse(x);}
const age=(ms,ts)=>(ms-Date.parse(ts))/DAY;
function validateCatalog(registry,assessments) {
  const catalog=v.catalogMap(registry),mapped=v.assessmentMap(assessments);
  for(const [key,assessment] of mapped)if(catalog.get(key)?.repoUrl!==assessment.repo_url)throw new Error('Assessment does not match exact current catalog identity: '+key);
  return {catalog,mapped};
}
const confirmed=(c,state)=>c.state===state&&v.SOURCE_LEVELS.has(c.level);
function views(registry,assessments,asOf) {
  const ms=time(asOf),{catalog,mapped}=validateCatalog(registry,assessments);
  const groups=Object.fromEntries(['current-v2','legacy-v1-confirmed','legacy-v1-unverified-v2','legacy-v1-archived','unverified','archive'].map(k=>[k,[]]));
  for(const [key,record] of catalog){
    const assessment=mapped.get(key);
    let group='unverified',reason='No assessment record';
    if(assessment){
      const {lifecycle,compatibility:{v1,v2}}=assessment;
      if(age(ms,assessment.reviewed_at)<0)throw new Error('Assessment reviewed after --as-of');
      if(['archived','unavailable','superseded'].includes(lifecycle.state)){group=confirmed(v1,'supported')&&!confirmed(v2,'supported')?'legacy-v1-archived':'archive';reason=lifecycle.state+': '+lifecycle.reason;}
      else if(confirmed(v2,'supported')){group='current-v2';reason='V2 '+v2.level+'; lifecycle '+lifecycle.state;}
      else if(confirmed(v1,'supported')){
        if(confirmed(v2,'unsupported')){group='legacy-v1-confirmed';reason='V1 supported; V2 incompatibility documented';}
        else{group='legacy-v1-unverified-v2';reason='V1 supported; V2 migration not independently established';}
      }else reason='V1/V2 evidence does not warrant current recommendation';
    }
    groups[group].push({key,record,assessment,reason,stale:assessment?age(ms,assessment.reviewed_at)>90:false});
  }
  for(const rows of Object.values(groups))rows.sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
  return groups;
}
function plan(ledger,snapshot,asOf) {
  const ms=time(asOf),reviews=v.ledgerMap(ledger),prs=v.snapshotMap(snapshot),snapshotAge=age(ms,snapshot.observed_at);
  if(snapshotAge<0)throw new Error('Snapshot observed after --as-of');
  const rows=[];
  for(const number of [...new Set([...reviews.keys(),...prs.keys()])].sort((a,b)=>a-b)){
    const r=reviews.get(number),p=prs.get(number);
    let recommendation,why;
    if(!p)[recommendation,why]=['not_in_snapshot','Missing PR from supplied snapshot; closure state unknown'];
    else if(p.state!=='open')[recommendation,why]=['already_'+p.state,'Snapshot shows PR not open'];
    else if(!r)[recommendation,why]=['unreviewed','No ledger record'];
    else if(r.head_sha!==p.head_sha||r.title!==p.title)[recommendation,why]=['stale_record','PR head or title changed'];
    else if(['applied','reopened'].includes(r.review_state))[recommendation,why]=['recheck_history','Previously closed/reopened; fresh review required'];
    else if(r.review_state!=='reviewed')[recommendation,why]=['review_required','Disposition remains proposed'];
    else if(snapshotAge>1||age(ms,r.reviewed_at)>30||age(ms,r.reviewed_at)<0||Date.parse(r.reviewed_at)>Date.parse(snapshot.observed_at))[recommendation,why]=['refresh_evidence','Review/snapshot stale, future-dated or snapshot predates review'];
    else if(CLOSURE.has(r.decision))[recommendation,why]=['closure_candidate','Maintainer-reviewed disposition; separate approval and live recheck still required'];
    else if(r.decision==='ready_for_review')[recommendation,why]=['review_candidate','Ready for review, not authorization to merge'];
    else if(r.decision==='needs_update')[recommendation,why]=['update_candidate','Needs update; no comment will be sent'];
    else[recommendation,why]=['hold','Evidence insufficient'];
    rows.push({number,title:p?.title||r.title,pr_url:p?.pr_url||r.pr_url,head_sha:p?.head_sha||r.head_sha,observed_state:p?.state||'unknown',recommendation,why,decision:r?.decision||null,reason_code:r?.reason_code||null,reason:r?.reason||null,reopen_condition:r?.reopen_condition||null,review_state:r?.review_state||'unreviewed'});
  }
  return {mode:'dry-run-only',repository:snapshot.repository,snapshot_at:snapshot.observed_at,as_of:asOf,rows};
}
// Literal Markdown, not raw contributor text. Neutralize control/bidi characters.
function literal(x){return String(x??'').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]+/g,' ').replace(/[&<>\[\]()!*_#\x60|\\~]/g,c=>'&#'+c.codePointAt(0)+';');}
function link(label,url){if(!v.httpsUrl(url))throw new Error('Unsafe URL');return '['+literal(label)+'](<'+new URL(url).href+'>)';}
const evidence=rows=>rows.map(x=>link(x.kind,x.url)+': '+literal(x.note)+' ('+literal(x.observed_at)+(x.revision?', '+literal(x.revision):'')+')').join('; ');
function renderViews(groups,asOf){
  const headings={'current-v2':'Current V2 (evidence-backed support)','legacy-v1-confirmed':'Legacy V1 (documented V2 incompatibility)','legacy-v1-unverified-v2':'Legacy V1 (V2 migration not established)','legacy-v1-archived':'Legacy V1 (archived, superseded or unavailable)',unverified:'Unverified (not recommended as current)',archive:'Archive (historical records)'};
  const lines=['# Draft catalog views','','Dry-run preview; no public catalog or registry changed. As of '+asOf+'.',''];
  for(const [group,rows] of Object.entries(groups)){
    lines.push('## '+headings[group]+' ('+rows.length+')','');
    for(const {record,assessment,reason,stale} of rows){
      lines.push('- '+link(record.displayName,record.repoUrl)+' ('+literal(record.type)+') — '+literal(reason)+(stale?'; review older than 90 days':''));
      if(assessment){
        for(const major of ['v1','v2']){
          const c=assessment.compatibility[major];
          if(c.state!=='unknown'||c.evidence.length)lines.push('  - '+major.toUpperCase()+': '+literal(c.state+' / '+c.level+(c.version_range?' / '+c.version_range:''))+(c.reason?' — '+literal(c.reason):'')+(c.evidence.length?' — '+evidence(c.evidence):''));
        }
        if(assessment.lifecycle.evidence.length)lines.push('  - Lifecycle evidence: '+evidence(assessment.lifecycle.evidence));
      }
    }
    if(!rows.length)lines.push('_None in this supplied snapshot._');
    lines.push('');
  }
  return lines.join('\n');
}
function renderLedger(result,ledger){
  const records=v.ledgerMap(ledger),lines=['# Draft PR disposition ledger','','DRY RUN ONLY. Proposed or reviewed dispositions are not closure authorization. No PR changed.','','Snapshot: '+result.snapshot_at+' | As of: '+result.as_of,''];
  for(const row of result.rows){
    lines.push('## '+link('#'+row.number+' '+row.title,row.pr_url),'','- Observed state: '+literal(row.observed_state),'- Review state: '+literal(row.review_state),'- Recommendation: '+literal(row.recommendation)+' — '+literal(row.why));
    if(row.decision)lines.push('- Disposition: '+literal(row.decision+' / '+row.reason_code),'- Reason: '+literal(row.reason),'- Reopening or re-review condition: '+literal(row.reopen_condition),'- Evidence: '+(evidence(records.get(row.number).evidence)||'None supplied'));
    lines.push('');
  }
  return lines.join('\n');
}
function run(argv){
  const opt=options(argv),data=Object.fromEntries(['registry','assessments','ledger','snapshot'].filter(k=>opt[k]).map(k=>[k,JSON.parse(fs.readFileSync(opt[k],'utf8'))]));
  switch(opt.command){
    case 'validate':
      if(Object.hasOwn(data,'registry')&&Object.hasOwn(data,'assessments'))validateCatalog(data.registry,data.assessments);
      else{if(Object.hasOwn(data,'registry'))v.catalogMap(data.registry);if(Object.hasOwn(data,'assessments'))v.assessmentMap(data.assessments);}
      if(Object.hasOwn(data,'ledger'))v.ledgerMap(data.ledger);if(Object.hasOwn(data,'snapshot'))v.snapshotMap(data.snapshot);
      return JSON.stringify({mode:'validation-only',valid:true,inputs:Object.keys(data)},null,2);
    case 'plan': return JSON.stringify(plan(data.ledger,data.snapshot,opt['as-of']),null,2);
    case 'ledger': return renderLedger(plan(data.ledger,data.snapshot,opt['as-of']),data.ledger);
    case 'views': return renderViews(views(data.registry,data.assessments,opt['as-of']),opt['as-of']);
  }
}
if(require.main===module){try{process.stdout.write(run(process.argv.slice(2))+'\n');}catch(e){process.stderr.write('Maintenance dry run: '+e.message+'\n');process.exitCode=1;}}
module.exports={plan,views,renderLedger,renderViews,run};
