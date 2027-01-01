# G2 operating metrics and recurring review — proposed

**Internal maintainer checkpoint only, 26 December 2026.** Complements [roadmap](MAINTENANCE-ROADMAP.md), [New Year signoff](NEW-YEAR-MAINTAINER-SIGNOFF.md), and [reviewer kit](CONTRIBUTOR-TRANSITION-REVIEW-KIT.md). No automatic PR action, outreach, public report, policy activation or new reviewer permission. The existing read-only intake watch stays low-noise.

## Current baseline and definitions

Two non-atomic complete open-PR snapshots. Age is calendar elapsed UTC time from GitHub `created_at` to the stated checkpoint (days = seconds / 86,400), not time since last update. Only currently open rows are in the denominator; all creation dates present. The 19:10 UTC calculation uses the open-page observations made during the evening intake pass, not an atomic GitHub snapshot.

| Metric | Dec 26 12:17 UTC | Dec 26 19:10 UTC |
| --- | ---: | ---: |
| Distinct observed open/unmerged PRs | 182 | 183 |
| Original frozen identities / additions | 175 / 7 | 175 / 8 |
| Median open age, days | 17.76 | 18.04 |
| Oldest open, #427, days | 196.07 | 196.35 |
| Age <7 days | 42 | 42 |
| Age 7–<30 days | 85 | 86 |
| Age 30–<90 days | 53 | 53 |
| Age ≥90 days | 2 | 2 |
| New IDs vs previous complete snapshot | #1230, #1231 | #1232 |
| Changed heads vs previous current review targets | #1097 MAST (separate refresh) | None |
| Disappeared original IDs / unexplained prior head mismatch | 0 / 0 after refresh | 0 / 0 |
| Separate delta proposed dispositions | 1 unknown, 6 needs update | 1 unknown, 7 needs update |
| Actual authorized/applied backlog closures reported in this project | None | None |

The earlier baseline compared all 182 exact heads, including the one changed original #1097; its replacement-head review is separate and original remains immutable. Evening read independently compared prior 182 current review targets with 183 open metadata rows, one new only; it did not recertify every source. [Exact-head intake and actual trusted data results](pr-intake-delta-2026-12-25.md) distinguish candidate validation from live PR review and approval. #1202 was an authorized security merge, not a backlog closure. [Public closure outcome draft](PR-OUTCOMES-DRAFT.md) correctly contains no verified closure receipts.

The <7-day age cohort is **not gross weekly intake**: closed/merged arrivals are excluded. Median queue age is **not time to first review**. Do not infer closures from disappearance; recheck individual PR state. Do not infer actual maintainer reviews/approvals from assistant source proposals, bot checks or mechanical validation.

### Catalog coverage, independent of queue throughput

Published registry 200 stable IDs, exact 200 assessed (review window Dec 24 20:18:40–21:03:47 UTC). V1 150 supported, 31 unsupported, 19 unknown; V2 144 supported, 22 unsupported, 34 unknown (37 unique identities unknown in at least one major). Lifecycle: 185 active, 2 archived, 1 superseded, 12 unknown. These are scoped source observations, not a contemporary runtime/security claim. Current V2 = 143 because lifecycle excludes one otherwise V2-supported historical entry; 112 dual links. Preserve actual 200-ID join. [Metadata semantics proposal](COMPATIBILITY-METADATA-PROPOSAL.md) explains why a host floor or generation cannot be inferred from legacy values.

## Weekly operating receipt (minimal proposed routine)

Use the existing twice-daily read-only watch to collect complete open-ID pages, exact head/base/state, start/end UTC, pagination/failed requests and count. Compare with prior complete immutable snapshot: new, changed head, absent/unverified, unchanged; for each new/changed target refresh exact metadata, source scope and candidate data-only validation where trusted and bounded. Keep historical evidence and newly proposed head separate, never mutate a frozen record. If duplicate pages, unavailable refs, mixed code or stale/unknown input, record re-review blocker rather than passing it. Do not run contributed code, trigger actions or access credentials.

Once weekly record this small aggregate receipt in the roadmap or dated evidence file; keep meaningful differences, not repeated unchanged noise:

| Metric | Exact denominator / method | If unavailable |
| --- | --- | --- |
| Current queue count, median and age buckets | All distinct currently observed open PR IDs; created-at UTC as above | Mark incomplete snapshot and suppress comparable delta |
| Open additions/changed/absent/unchanged | Set comparison of consecutive complete captures; re-read absent PRs individually | Unknown if prior or current capture incomplete; not actual closure |
| Gross arrivals during week | Every repository PR created in interval, including subsequently closed/merged; complete paginated creation history | Unknown (current open cohort is not substitute) |
| New source proposals completed | Distinct exact `PR number + head SHA` with a new reviewed evidence packet, separated from simple metadata refresh and mechanical data validation | Unknown if review receipt missing |
| Actual human first meaningful review latency | Complete human review/timeline data including closed/merged; define meaningful review with maintainers, not bot labels or timestamp proxies | Unknown until an agreed definition and complete events exist |
| Actual reviewed/approved/applied throughput | Independent authorized transitions by date, exact PR/head and action receipt, separately count actual merges and closures; no proposed labels | Unknown if no reliable complete records, never equate to draft throughput |
| Reviewer capacity/load | Opt-in maintainer/volunteer reported availability and completed scoped reviews; no contributor ranking | Unknown until agreed cadence and reporting |
| Compatibility/evidence drift | Exact affected catalog IDs; unknown major slots, upstream release/source/owner change, old review flags as point-in-time observations | Unknown if source check incomplete; no automatic status flip |
| Sensitive-report handling | Count verified, appropriately authorized private reports without contents, identities or technical details | Unknown until a verified private reporting mechanism exists |

Open cohort metrics above are reproducible from the observed metadata and timestamp; this initial receipt does not establish true gross weekly arrivals, human review latency, maintained reviewer capacity or sensitive-report counts. Volunteers choose scoped evidence work; maintainers conduct/approve actual decisions. No performance target before the team agrees realistic review cadence and capacity.

## Escalation and refresh

- Host major changes trigger scoped re-review, not a blanket status flip. Upstream new releases, transfer/provenance changes, documented API or source-admission changes affect matching identities; release change alone proves neither compatibility nor incompatibility.
- Prioritize actual broken links, specific data/permission/credential/financial/external-action boundaries and evidence drift. Review only affected IDs, retain historical source pins and distinguish source, author, runtime and package artifact evidence.
- Report meaningful new findings, stuck policy/security gates or genuinely overdue items to the owner, not automatic actions. A complete source proposal is still not a maintainer disposition. Fair notice period, reviewer process, private reporting and all actual PR actions/publication require the separate agreed gates from the signoff.

**Receipt scope:** historical 12:17 UTC metrics independently derived from complete read-only connector snapshot; 19:10 UTC metrics computed from 183 distinct paginated open records with valid creation timestamps and exact earlier-head comparison, using timestamp arithmetic only. No new code, schema or active workflow. No current throughput/capacity claim or user notification enacted by this document.

## Subsequent checkpoint, 27 December 13:00 UTC

Complete non-atomic paginated metadata: 186 distinct open, 175 frozen identities + eleven delta proposals; prior 183 current review heads unchanged with MAST refresh; new #1234/#1235/#1236, no disappeared prior IDs. All creation times present. Median current open age 18.41 days, oldest #427 197.10 days, buckets <7 / 7–<30 / 30–<90 / ≥90 = 42 / 87 / 55 / 2. Eleven delta proposals: one unknown, ten needs update, all enhanced; ten YAML candidate-data checks pass, one README-only format hold. Still not gross arrival, human review latency, reviewer capacity or actual applied closure. [Intake evidence](pr-intake-delta-2026-12-25.md). No action or policy activation.

## Subsequent checkpoint, 27 December 19:07 UTC

Complete non-atomic paginated metadata: 189 distinct open, 175 frozen identities + fourteen delta proposals. Compared 186 prior current review targets: 185 unchanged, #1229 head changed (separate refreshed proposal), #1237/#1238/#1239 new, no disappeared prior IDs. All creation times present. Median current open age 18.31 days, oldest #427 197.35 days, buckets <7 / 7–<30 / 30–<90 / ≥90 = 42 / 88 / 57 / 2. Fourteen delta identities: one unknown, thirteen needs update, all enhanced; thirteen eligible current-head YAMLs checked, one README-only hold. Not gross arrivals, human review or outcome throughput. [Intake evidence](pr-intake-delta-2026-12-25.md). No action or policy activation.

## Subsequent checkpoint, 28 December 13:17 UTC

Complete non-atomic paginated metadata: 196 distinct open, 175 frozen identities + 21 delta proposals. Compared 189 prior current review targets, all unchanged; #1241–#1247 sole additions, no disappeared prior IDs. All creation timestamps present. Median current open age 18.05 days, oldest #427 198.11 days, buckets <7 / 7–<30 / 30–<90 / ≥90 = 46 / 90 / 58 / 2. Twenty-one delta identities: one unknown, twenty needs update, proposed only; twenty eligible current-head YAML candidates checked, one README-only hold. Tuist #1151 contributor asked for review on unchanged head, not a first human review receipt. Not gross arrivals, owner approval or throughput. [Intake evidence](pr-intake-delta-2026-12-25.md). No public action or policy activation.

## Subsequent checkpoint, 29 December 13:08 UTC

Complete non-atomic paginated metadata: 201 distinct open, 175 frozen identities + 26 delta proposals. 195 of 196 prior current targets unchanged, #1143 changed (separate refreshed proposal), #1249/#1250/#1251/#1252/#1254 sole additions, no disappeared prior IDs. All creation timestamps present, median current open age 18.73 days, oldest #427 199.10 days, buckets <7 / 7–<30 / 30–<90 / ≥90 = 43 / 97 / 59 / 2. Twenty-six delta identities: one unknown, twenty-five needs update, proposed only; twenty-five eligible current-head YAML candidates checked, #1236 README-only hold. Not gross arrivals, actual human review or outcome throughput. [Intake evidence](pr-intake-delta-2026-12-25.md). No public action or policy activation.

## Subsequent checkpoint, 29 December 19:07 UTC

203 distinct open, 175 frozen + 28 open delta (29 historical). 200 prior exact heads unchanged, #1255–#1257 new, #1252 submitting account closed unmerged. Median 18.90 days, oldest #427 199.35 days; buckets 40 / 102 / 59 / 2. 26 eligible open delta passed data validation, #1236 README-only, #1255 schema-invalid. No maintainer closure/approval or gross arrival metric inferred. [Intake evidence](pr-intake-delta-2026-12-25.md#29-december--evening-intake-and-contributor-withdrawal-1907-utc).

## Subsequent checkpoint, 30 December 13:04 UTC

207 distinct open; 175 frozen + 31 open listing delta (32 historical) + separate #1259 security maintenance. All previous 203 current heads unchanged, four new #1258/#1259/#1261/#1262. Median open age 19.34 days; oldest #427 200.10 days, buckets 42 / 99 / 64 / 2. New listing dispositions proposed only; #1258 invalid path, #1261 and #1262 data pass. #1259 is not a listing or closure. No maintainer closures/approval or gross intake inference. [Intake evidence](pr-intake-delta-2026-12-25.md#30-december--midday-intake-and-separate-security-review).


## Subsequent checkpoint, 31 December 19:01 UTC

Two complete non-atomic three-page captures independently contained the same 210 distinct open PRs and exact head SHAs; all 210 unchanged from the midday cohort. 174 still-open frozen proposal identities (175 historical), 35 still-open listing deltas (36 historical), and one separate security PR #1259. Median open age 19.79 days; oldest #427 age 201.35 days; buckets <7 / 7–<30 / 30–<90 / ≥90 = 36 / 104 / 68 / 2. 32 open delta candidate-data checks passed at their reviewed heads; three format holds (#1236, #1255, #1258). The existing data checks are not runtime or approval evidence. No new listing or head change, no maintainer disposition, no gross-arrival or human review-throughput inference. [Intake evidence](pr-intake-delta-2026-12-25.md).

## Subsequent checkpoint, 1 January 13:01 UTC

Two complete non-atomic three-page public observations agree on 213 unique open and exact heads. All previous 210 unchanged; #1271/#1272 new listings and #1274 existing listing URL-only correction. 174 still-open original proposal identities, 38 still-open listing delta proposals including correction (39 historical), and separate #1259 security PR. Median age 20.04 days, oldest #427 202.10 days; buckets <7 / 7–<30 / 30–<90 / ≥90 = 36 / 105 / 70 / 2. 35 open delta candidate-data checks passed at their reviewed heads, including one replacement URL-only correction; three format holds remain. No actual maintainer disposition, gross-arrivals or human review-throughput inference. [Intake evidence](pr-intake-delta-2026-12-25.md#1-january--midday-intake-and-editorial-correction).

## Subsequent checkpoint, 1 January 18:57 UTC

Two complete non-atomic three-page public snapshots agree on 214 unique open and exact heads; all 213 prior unchanged, sole addition #1275. 174 still-open original identities, 39 still-open listing deltas (40 historical), separate #1259 security PR. Median age 20.29 days, oldest #427 202.35 days; buckets <7 / 7–<30 / 30–<90 / ≥90 = 36 / 106 / 70 / 2. 36 open delta candidate-data checks passed at reviewed heads, one is a URL-only replacement; three format holds remain. No maintainer disposition, gross arrivals or actual human review-throughput inference. [Intake evidence](pr-intake-delta-2026-12-25.md#1-january--evening-intake).
