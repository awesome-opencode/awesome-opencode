'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {Readable,Writable}=require('node:stream');
const {spawnSync}=require('node:child_process'),path=require('node:path');
const {render,collect,main}=require('../public-outcomes.cjs');
const REPO='awesome-opencode/awesome-opencode', P='https://github.com/'+REPO+'/pull/1';
const HEAD='a'.repeat(40), LATER='b'.repeat(40), T0='2026-12-25T08:00:00Z', T1='2026-12-25T09:00:00Z', T2='2026-12-25T09:01:00Z', T3='2026-12-25T09:02:00Z', T4='2026-12-25T10:00:00Z';
function fixture(){
  return {schema_version:1,repository:REPO,as_of:T4,
    ledger:[{schema_version:1,number:1,title:'Private title @secret [click](https://evil.invalid)',pr_url:P,head_sha:HEAD,reviewed_at:T0,review_state:'applied',decision:'duplicate',reason_code:'duplicate_pr',reason:'INTERNAL_SECRET raw risk note <script>',reopen_condition:'private token=sk-secret',evidence:[{kind:'duplicate-pr',url:'https://github.com/'+REPO+'/pull/2',observed_at:T0,note:'PRIVATE_EVIDENCE secret'}],observed_effect:{state:'closed',observed_at:T2,url:P}}],
    events:[{number:1,head_sha:HEAD,event_id:'100',type:'closed',actor:'public-actor',occurred_at:T1,verified_by:'independent-observer',verified_at:T2,decision:'duplicate',reason_code:'duplicate_pr',public_review:{status:'approved',reason_code:'duplicate_pr',route_code:'distinct_entry',approved_by:'editor-reviewer',approved_at:T3,duplicate_of_pr:2}}],
    snapshot:{repository:REPO,observed_at:T4,observer:'current-observer',pull_requests:[{number:1,head_sha:HEAD,state:'closed',last_event_id:'100',closed_at:T1,actor:'public-actor'}]}};
}
function mutate(fn){const f=fixture();fn(f);return f;}
const noRows=f=>{assert.deepEqual(collect(f),[]);assert.match(render(f),/No eligible verified closed outcomes/);assert.doesNotMatch(render(f),/## \[#1\]/);};
test('positive: only exact independently verified public-safe closure, deterministic, no private content',()=>{
  const f=fixture(),before=JSON.stringify(f),out=render(f);
  assert.match(out,/\[#1\]\(<https:\/\/github.com\/awesome-opencode\/awesome-opencode\/pull\/1>\)/);
  assert.match(out,/Recorded closure actor: public-actor/);assert.match(out,/Another submission covers the same entry/);
  assert.match(out,/\[#2\]\(<https:\/\/github.com\/awesome-opencode\/awesome-opencode\/pull\/2>\)/);
  assert.match(out,/Re-review:/);assert.doesNotMatch(out,/INTERNAL_SECRET|private token|PRIVATE_EVIDENCE|evil\.invalid|secret|independent-observer|editor-reviewer|example\/repo|current-observer|aaaaaaaa/);
  assert.equal(JSON.stringify(f),before);assert.equal(render(f),out);
});
test('proposed and reviewed never become closed, even with a matching receipt',()=>{
  for(const state of ['proposed','reviewed'])noRows(mutate(f=>{f.ledger[0].review_state=state;delete f.ledger[0].observed_effect;}));
});
test('missing event or current observation or public wording approval excludes outcome',()=>{
  for(const fn of [f=>f.events=[],f=>f.snapshot.pull_requests=[],f=>f.events[0].public_review=null,f=>f.ledger=[]])noRows(mutate(fn));
});
test('closed without separately observed private effect is invalid',()=>assert.throws(()=>render(mutate(f=>delete f.ledger[0].observed_effect))));
test('head drift, exact event, actor, closure time and decision mismatch all withhold',()=>{
  for(const fn of [f=>f.snapshot.pull_requests[0].head_sha=LATER,f=>f.ledger[0].evidence[0].url='https://github.com/'+REPO+'/pull/3',f=>f.ledger[0].head_sha=LATER,f=>f.events[0].head_sha=LATER,f=>f.snapshot.pull_requests[0].last_event_id='101',f=>f.snapshot.pull_requests[0].actor='other-actor',f=>f.snapshot.pull_requests[0].closed_at=T2,f=>{f.ledger[0].decision='obsolete';f.ledger[0].reason_code='upstream_archived';f.ledger[0].evidence[0].kind='repository-metadata';}])noRows(mutate(fn));
});
test('stale snapshot, self-observed state or verification later than snapshot excludes',()=>{
  noRows(mutate(f=>f.as_of='2026-12-27T10:00:01Z'));
  noRows(mutate(f=>f.snapshot.observer='PUBLIC-ACTOR'));
  noRows(mutate(f=>f.snapshot.observed_at=T1));
});
test('reopened, merged or open PR is not listed closed; event history retained',()=>{
  const reopen={number:1,head_sha:HEAD,event_id:'101',type:'reopened',actor:'public-actor',occurred_at:T3,verified_by:'independent-observer',verified_at:T4};
  const f=mutate(f=>{f.events.push(reopen);f.snapshot.pull_requests=[{number:1,head_sha:HEAD,state:'open'}];});
  const before=JSON.stringify(f);noRows(f);assert.equal(JSON.stringify(f),before);
  noRows(mutate(f=>f.events.push(reopen)));
  for(const state of ['open','merged'])noRows(mutate(f=>f.snapshot.pull_requests=[{number:1,head_sha:HEAD,state}]));
  noRows(mutate(f=>{f.ledger[0].review_state='reopened';f.ledger[0].observed_effect.state='open';}));
});
test('a new close after reopening requires fresh review and exact newest event',()=>{
  const f=fixture();
  f.events.push({number:1,head_sha:LATER,event_id:'101',type:'reopened',actor:'public-actor',occurred_at:T3,verified_by:'independent-observer',verified_at:T4});
  const e=structuredClone(f.events[0]);e.head_sha=LATER;e.event_id='102';e.occurred_at='2026-12-25T11:00:00Z';e.verified_at='2026-12-25T11:01:00Z';e.public_review.approved_at='2026-12-25T11:02:00Z';f.events.push(e);
  f.snapshot.observed_at=f.as_of='2026-12-25T12:00:00Z';f.snapshot.pull_requests[0]={number:1,head_sha:LATER,state:'closed',last_event_id:'102',closed_at:e.occurred_at,actor:e.actor};
  f.ledger[0].head_sha=LATER;f.ledger[0].observed_effect.observed_at=e.verified_at;
  noRows(f);f.ledger[0].reviewed_at=T3;noRows(f);f.ledger[0].reviewed_at=T4;assert.equal(collect(f).length,1);assert.equal(f.events.length,3);
});
function duplicateGraph(edges){
  const f=fixture();f.ledger=[];f.events=[];f.snapshot.pull_requests=[];
  for(const [n,target] of edges){
    const row=fixture(),r=row.ledger[0],e=row.events[0],p=row.snapshot.pull_requests[0];
    const url='https://github.com/'+REPO+'/pull/'+n;
    r.number=n;r.pr_url=url;r.observed_effect.url=url;
    r.evidence[0].url='https://github.com/'+REPO+'/pull/'+target;
    e.number=n;e.event_id=String(100+n);e.public_review.duplicate_of_pr=target;
    p.number=n;p.last_event_id=e.event_id;
    f.ledger.push(r);f.events.push(e);f.snapshot.pull_requests.push(p);
  }
  return f;
}
test('duplicate reference cycles and chains feeding cycles are withheld, including longer cycles',()=>{
  noRows(duplicateGraph([[1,2],[2,1]]));
  const f=duplicateGraph([[4,1],[1,2],[2,3],[3,1],[5,6]]);
  assert.deepEqual(collect(f).map(r=>r.number),[5]);
  const before=JSON.stringify(f);const out=render(f);
  assert.match(out,/## \[#5\]/);assert.doesNotMatch(out,/## \[#[1-4]\]/);
  assert.equal(JSON.stringify(f),before);
  assert.equal(render(f),render({...f,ledger:[...f.ledger].reverse(),events:[...f.events].reverse(),snapshot:{...f.snapshot,pull_requests:[...f.snapshot.pull_requests].reverse()}}));
});
test('noncyclic duplicate chains remain eligible; destination status is not inferred',()=>{
  const f=duplicateGraph([[1,2],[2,3]]);
  assert.deepEqual(collect(f).map(r=>r.number),[1,2]);
  const out=render(f);assert.match(out,/Recorded duplicate reference: \[#3\].*current target state is not asserted/);
  assert.doesNotMatch(out,/surviving|still open/);
});
test('duplicate identities, chronology conflicts and invalid fields fail closed',()=>{
  const bad=[
    f=>f.events.push(structuredClone(f.events[0])),
    f=>f.snapshot.pull_requests.push(structuredClone(f.snapshot.pull_requests[0])),
    f=>f.ledger.push(structuredClone(f.ledger[0])),
    f=>f.events.push({...f.events[0],event_id:'101'}),
    f=>f.events[0].verified_by='PUBLIC-ACTOR',
    f=>f.events[0].actor='@user](https://evil.invalid)',
    f=>f.events[0].event_id='100\nmalicious',
    f=>f.events[0].event_id='100\n',
    f=>f.events[0].actor='public-actor\n',
    f=>f.events[0].head_sha=HEAD+'\n',
    f=>f.events[0].head_sha='oops',
    f=>f.events[0].number=1.5,
    f=>f.events[0].public_review.duplicate_of_pr=1,
    f=>f.events[0].public_review.duplicate_of_pr='https://evil.invalid',
    f=>f.events[0].public_review.route_code='private data',
    f=>f.events[0].public_review.status='proposed',
    f=>f.events[0].public_review.approved_at=T0,
    f=>f.events[0].public_review.detail='SECRET',
    f=>f.events[0].extra='SECRET',
    f=>f.snapshot.repository='evil/repo',
    f=>f.snapshot.observed_at='2027-01-01T00:00:00Z',
    f=>f.ledger[0].pr_url='https://evil.invalid',
    f=>f.repository='evil/repo',
    f=>f.events[0].reason_code='invalid',
    f=>f.events[0].verified_at=T0,
    f=>f.events[0].public_review.reason_code='review_capacity'
  ];
  for(const fn of bad)assert.throws(()=>render(mutate(fn)));
});
test('empty actual closure receipts render only empty draft; no effect inferred from merged/proposed rows',()=>{
  const f=fixture();f.events=[];f.snapshot.pull_requests=[{number:1,head_sha:HEAD,state:'merged'}];f.ledger[0].review_state='proposed';delete f.ledger[0].observed_effect;noRows(f);
});
async function entry(chunks,argv=[]){
  let out='',err='';
  const sink=fn=>new Writable({write(b,enc,cb){fn(b.toString());cb();}});
  const code=await main(argv,Readable.from(chunks),sink(s=>out+=s),sink(s=>err+=s));
  return {code,out,err};
}
test('actual CLI main stream path: positive, malformed, private error, invalid UTF-8, oversized and unexpected argv',async()=>{
  assert.deepEqual(await entry([JSON.stringify(fixture())]),{code:0,out:render(fixture()),err:''});
  for(const [chunks,args] of [[[Buffer.from('malformed SECRET')],[]],[[Buffer.from([0xff])],[]],[[Buffer.alloc(4*1024*1024+1)],[]],[[JSON.stringify(fixture())],['--write']]]){
    const r=await entry(chunks,args);assert.equal(r.code,1);assert.equal(r.out,'');assert.equal(r.err,'Outcome ledger: invalid input; nothing rendered.\n');
  }
});
test('real CLI subprocess stdin/stdout, zero vs nonzero exit; no output file',()=>{
  const cli=path.join(__dirname,'../public-outcomes.cjs');
  const good=spawnSync(process.execPath,[cli],{input:JSON.stringify(fixture()),encoding:'utf8'});
  assert.equal(good.status,0);assert.equal(good.stdout,render(fixture()));assert.equal(good.stderr,'');
  const bad=spawnSync(process.execPath,[cli],{input:'{private secret',encoding:'utf8'});
  assert.equal(bad.status,1);assert.equal(bad.stdout,'');assert.equal(bad.stderr,'Outcome ledger: invalid input; nothing rendered.\n');
});
