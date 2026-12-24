# Awesome OpenCode — maintainership roadmap

**Last updated:** 2026-12-24 21:03 UTC
**Working branch:** [maintenance/v2-catalog-triage](https://github.com/awesome-opencode/awesome-opencode/tree/maintenance/v2-catalog-triage)  
**Owner:** Lucas / current maintainers; Dot is a research, engineering and triage assistant, not the sole decision-maker.  
**Goal:** Make Awesome OpenCode a trustworthy, current and sustainable discovery resource without deleting the useful history or punishing people for the existing backlog.

This is the working control document. Update progress here after each meaningful checkpoint; preserve detailed evidence in immutable dated artifacts and track decisions below. Avoid changing a completed claim without explaining why. Every task has an observable completion criterion. PR dispositions are proposed until explicitly reviewed; executing a closure and marking it applied require separate proof.

## Executive scoreboard

| Workstream | State | Verified baseline / next milestone |
|---|---|---|
| S0 Dependency security | DONE | PR #1202 merged independently; main now locks js-yaml 4.3.2 |
| S1 Trusted ingestion & CI | IN PROGRESS | Bounded immutable whole-catalog validation, SHA-bound artifact and literal editorial renderer tested (115/115); staged activation runbook complete. Live runner transport, resource/protection verification and editorial publication review remain open |
| C1 Inventory | FIRST PASS DONE | 200/200 published IDs indexed; 193 readmes, 195 repo/ref timestamps, 18 redirects, 15 older-than-90-day head flags |
| C2 Compatibility evidence | IN PROGRESS | 183/200 individually assessed: 132 current V2, 18 confirmed V1 legacy, 17 V1-supported/V2-unknown, 3 archive, 13 assessed unverified; 17 unassessed. Actual Node v24.24.0 CLI validation passed with exact 200-ID projection; no upstream runtime checks |
| C3 Catalog/data model | FOUNDATION DONE | 29/29 tests of offline assessment/ledger/views planner; integrate with real data safely next |
| C4 Public presentation | NOT STARTED | Review V2-first preview, legacy V1, unverified, archive and stable JSON contract before merge |
| P1 PR intake/backlog | FIRST PASS DONE | 176/176 PRs inventoried; #1202 merged later; current open count must be re-read, not calculated from stale snapshot |
| P2 Reviewed dispositions | PROPOSED LEDGER READY | All 176 prior PR heads re-observed; 175 open proposed records, 1 merged security patch; review each batch before any action |
| P3 Closures/migrations | NOT STARTED | No mass closure approved; no closure messages posted |
| G1 Community governance | NOT STARTED | Draft realistic review rubric and volunteer roles with Lucas and Rhighs |
| G2 Ongoing maintenance | PLANNED | Read-only recurring watch and versioned branch progress; no auto-merge/close by default |

### Existing evidence

- [Initial investigation and design](audit-2026-12-24.md)
- [Published catalog: 200-row snapshot](catalog-audit-2026-12-24.tsv)
- [C2 eleventh project batch: 17 entries](compatibility-project-batch-11-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-project-batch-11.json); 183 combined validated with actual Node v24.24.0 CLI and exact 200-ID projection.
- [C2 final plugin batch 10: 19 entries](compatibility-plugin-batch-10-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-plugin-batch-10.json); 166 combined validated on actual Node v24.24.0 with read-only in-memory inputs, 200-ID projection.
- [C2 ninth project batch: 17 entries](compatibility-project-batch-9-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-project-batch-9.json); 147 combined validated with actual Node v24.24.0 CLI; all 200 IDs retained.
- [C2 eighth plugin batch: 17 entries](compatibility-plugin-batch-8-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-plugin-batch-8.json); 130 combined validated on actual Node v24.24.0 with read-only in-memory inputs, 200-ID projection.
- [C2 seventh project batch: 17 entries](compatibility-project-batch-7-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-project-batch-7.json); 113 combined validated by actual Node v24.24.0 CLI and exact 200-ID projection.
- [C2 sixth plugin batch: 17 entries](compatibility-plugin-batch-6-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-plugin-batch-6.json); 96 combined validated on actual Node v24.24.0 with read-only in-memory inputs, 200-ID projection.
- [C2 fifth agent/resource/theme batch: 16 entries](compatibility-agent-resource-theme-batch-5-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-agent-resource-theme-batch-5.json); all 79 assessments validated with actual Node v24.24.0, exact 200-ID projection.
- [C2 fourth plugin batch: 17 entries](compatibility-plugin-batch-4-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-plugin-batch-4.json); all 63 assessments validated with actual Node 24.24.0 using in-memory inputs, exact 200-ID draft projection.
- [C2 third project batch: 15 entries](compatibility-project-batch-3-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-projects.json); all 46 assessments validated with real Node 24.24.0, exact 200-ID draft projection.
- [C2 second plugin batch: 17 entries](compatibility-plugin-batch-2-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-plugin-batch-2.json); combined 31 records validated in hosted V8 with documented shims.
- [C2 compatibility pilot: 14 entries](compatibility-pilot-2026-12-24.md), [structured records](../maintenance/assessments/2026-12-24-pilot.json); exact offline CLI validation passed.
- [PR queue: 176-row snapshot](pr-triage-2026-12-24.tsv)
- [Offline maintenance foundation](../maintenance/README.md), [test checkpoint f11158a2](https://github.com/awesome-opencode/awesome-opencode/commit/f11158a24f644ae42068d509572c610d84a5b684)
- [Security PR #1202](https://github.com/awesome-opencode/awesome-opencode/pull/1202): merged at [bb95bd0c](https://github.com/awesome-opencode/awesome-opencode/commit/bb95bd0c806c0c3f7447b2b6ed06602c69539068).

## 1. Establish security guarantees for the catalogue infrastructure (S0–S1)

Why first: a public directory receives untrusted data and amplifies links to executable packages. A compromised catalog pipeline or misleading link can affect many users. Reduce the risk to the ingestion system before publishing more entries. The directory cannot guarantee third-party code is free of malware.

- [x] Independently verify affected dependency ranges and actual repository call sites.
- [x] Independently verify official package integrity, validate 206 YAML files, regenerate identical README and 200-item JSON from authenticated source snapshot without contributor lifecycle scripts.
- [x] Merge only reviewed security #1202 at the expected head; re-read main and confirm patch installed in lock. Main bb95bd0c.
- [x] Synchronized maintenance with main at [3466f2a6](https://github.com/awesome-opencode/awesome-opencode/commit/3466f2a62294cf1a276efe57a2d537dbf13a509e); actual two-parent merge verified, only package manifest/lock changed, 29/29 maintenance tests and 206/206 YAML validations passed; regenerated README and 200-item registry byte-identical.
- [x] Prototype and test bounded, structured, data-only local intake with trusted base schema and isolated parser worker; 53/53 tests, restricted parser equals existing parser on 206/206 YAML files, original generated outputs byte-identical. [0dfb4be8](https://github.com/awesome-opencode/awesome-opencode/commit/0dfb4be83ca2b71728312977991fe999475e3793); [boundary and limits](../maintenance/TRUSTED-INTAKE.md). No workflow integration yet.
- [x] Prototype trusted-base event/merge-parent verification, structured Git-object staging of only eligible regular data blobs and explicit human-review exit for mixed or destructive changes. 72/72 tests including 19 synthetic Git fixtures; original outputs unchanged. [ade557f4](https://github.com/awesome-opencode/awesome-opencode/commit/ade557f44152f2a44fdfcd2015120e90a600e144); [boundaries and inert CI example](../maintenance/GIT-OBJECT-INTAKE.md). No active workflow or live PR transport tested.
- [x] Fail closed on category/data errors; share bounded catalog loader, preserve current output, and prototype separate trusted-source producer and offline fixed-file verifier. Exact branch source artifact verified: 96/96 tests, 206/206 YAML inputs and byte-identical generated README/200-item registry. [69b744e3](https://github.com/awesome-opencode/awesome-opencode/commit/69b744e307b8f756a29cbb04ab9bc48c825927a5); [artifact boundary and inert workflow example](../maintenance/PUBLISH-ARTIFACT.md). No actual publish or active workflow.
- [x] Require complete immutable candidate merge catalog validation with global count/byte/deadline budgets, shared parser/URL and duplicate identity rules, and bulk human-review lane. 108/108 tests, unpublished synthetic single addition to exact real baseline validated all 207 YAML / 201 published records in 2.2s; original 206 YAML and 200-item outputs unchanged. [969baecd](https://github.com/awesome-opencode/awesome-opencode/commit/969baecdceca532062a2659d760adf3173b39c12); [updated boundaries](../maintenance/GIT-OBJECT-INTAKE.md). Inert Node24 workflow example only; no live transport, editorial-security or repository-protection certification.
- [x] Test shared literal editorial rendering and fixed URL/badge contexts; 115/115 tests; 200 repo URLs and 196 badges preserved, two embedded description links and one angle placeholder literalized. Private preview changes 83/200 entry blocks; registry byte-identical; existing README untouched. [3ac09afd](https://github.com/awesome-opencode/awesome-opencode/commit/3ac09afd7b850a9074d1e94bfb68028cab4ec1b5). [Activation runbook and precise preview receipt](../maintenance/S1-ACTIVATION.md) covers trusted code landing, read-only pilot, protected workflow identity, bounded transport, independent same-run publisher and rollback. Settings are unknown; no production activation.
- [ ] Review actual workflow permissions, branch protections and expected checks with maintainer access. Read-only GitHub branch protection GET returned HTTP 403; repo rulesets GET returned []; this is not proof of absent branch protection. Settings and required-check enforcement remain unknown.
- [ ] Design a trusted base-version validator that consumes only constrained PR data. Never execute PR code in a privileged context. Use minimally scoped read tokens, do not expose secrets to untrusted content, and keep publish and review separate.
- [ ] Remove interpolation of changed filenames into shell code. Use a structured path list, strict paths and Node argument handling without shell interpolation. Add fixtures for unexpected characters, traversal, symlinks and unexpected categories/files.
- [ ] Bound input file bytes, total files, parse time/memory, document count and unnecessary YAML aliases/merge features. Permit only schema-appropriate data. Introduce deterministic generation with explicit failures, not silent skipped entries.
- [ ] Extend validation triggers to all relevant catalog/schema/script/workflow/lock changes, verify generation on proposed changes and prevent stale outputs. Pin external action dependencies to reviewed versions/commits, and document update process. Follow [GitHub hardening guidance](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).
- [ ] Run dependency-advisory checks and deterministic tests under the intended CI, including malformed and bounded fixtures; never need a harmful payload to demonstrate this improvement.
- [ ] Add private security reporting instructions and contributor-facing boundaries; review with maintainers.

**Exit gate:** exact trusted validator and generation paths pass tests/CI; documented permissions and execution boundaries; security patch retained; no untrusted code execution or unnecessary credentials. Do not claim the entire ecosystem is secure based on this.

## 2. Define meaningful review, rather than an impossible malware guarantee (C2/G1)

Use a review spectrum and an independent lifecycle dimension. The visible label should communicate exactly which checks were completed and on what release. A review is a point-in-time observation, not a guarantee.

| Review level | What an entry earns | Minimum evidence |
|---|---|---|
| Submitted | Not a recommendation | Identified contributor, canonical public source, clear OpenCode relevance and release/install target |
| Metadata checked | Passed mechanical eligibility | Schema, links, duplicates, repo state/age/traction (not sole quality measure), documented target, exact requested paths, no misleading identity |
| Source reviewed | Basic maintainers' review, not security certification | Inspect relevant entrypoint/package manifest and setup, code relevant to claims, available dependency/advisory signals, lifecycle scripts, unexpected process/network/credential actions, permissions and ownership/release provenance |
| Compatibility checked | Documented or reviewed integration | Independent V1/V2 states, version range and pinned evidence. Separate supported claims from actual observed runtime |
| Runtime smoke checked | Optional stronger evidence | Specific pinned release and OpenCode version, isolated credential-free environment, limited resources, named deterministic load/behavior test and observed outcome |
| Enhanced security review | Required manual attention for sensitive integration, not blanket approval | Plugins touching credentials, provider/auth, package scripts, proxy/gateway, filesystem outside scope, permanent background processes or broad network/tool privileges; assess functionality and risk without publishing abuse guidance; decline or defer when evidence insufficient |

- [ ] Create checklists capable of being applied by reviewers and assistants; review evidence levels and names with current maintainers.
- [ ] Define explicit risk flags, scopes, releases and surfaces (server plugin, terminal theme/client plugin, desktop GUI, API/client app, agent/skill, MCP tool, independent project).
- [ ] Do not install arbitrary submissions on a maintainer machine, provide real account tokens, or follow onboarding instructions automatically. If runtime checking is warranted, use pinned artifacts in disposable, no-secret isolation and document exactly what was tested. If such isolation/verification is unavailable, label as unverified. Avoid tests requiring real external access or purchases.
- [ ] Detect ownership transfers, repo redirects, install location/publisher drift, unusual manifest/script changes and published package/security advisories; flag for re-review instead of silently following links.
- [ ] Establish transparent public rubric: why a project belongs, what was actually checked, how to report suspicious material, how to appeal. No endorsement or assurance beyond evidence; use concise labels such as "source-reviewed on [date]" instead of a generic "safe" badge.

**Exit gate:** maintainer-approved rubric, sample review on one from each class, sensitivity escalation and unknown handling demonstrated, no invented pass status. Build a small reviewer pool before attempting blanket runtime review.

## 3. Normalize the catalog (C1–C3)

Why now: old V1 plugin and client contracts do not run unchanged on V2. Other entry types may still work. Preserve useful legacy entries and avoid deciding by submission or commit age alone.

- [x] Enumerate 200 published records and stable IDs, save source triage, canonical redirect flags and upstream observations. First pass is not final assessment.
- [x] Implement separate V1 and V2 states, lifecycle, evidence/date, review status, PR ledger validation and offline deterministic preview tooling. Initial 29/29 tests.
- [ ] Review and freeze metadata schema semantics. Keep existing YAML record paths/IDs and existing dist/registry.json consumers stable. Existing minVersion is ambiguous without an OpenCode generation, so add explicit generation/range semantics. Separate source facts from reviewer judgments.
- [x] Initial compatibility pilot: 14 pinned source assessments and a validated 200-ID dry-run view. [Source evidence and test result](compatibility-pilot-2026-12-24.md); 24/28 major slots source-reviewed; four unknown. Source/tag does not establish package artifact or runtime. Separate dual-entrypoint plugins, file-only skills, versioned external clients and editions.
- [x] Second compatibility batch: 17 published plugins, 9 dual and 8 V2-only current editions, 34/34 major slots source-reviewed. Five old V1 release/branch options separately pinned and reviewed. Cloud Node executor disconnected; hosted V8 validator+views with read-only shims passed combined 31 IDs. [Batch evidence](compatibility-plugin-batch-2-2026-12-24.md).
- [ ] Continue converting first-pass audit to structured assessments with exact source/release revision, observation date, reason and confidence. Never mechanically translate a README regex into supported. Use unverified where insufficient.
- [ ] Canonicalize 18 redirects and inspect transferred/rebranded projects individually; review older head flags and explicitly archived/replaced cases. Preserve valid pin/edition links. Don't equate renamed with obsolete.
- [x] Third compatibility batch: 15 published projects; 13 scoped V1-supported, 12 scoped V2-supported, one explicitly V2-unsupported (Claudexor), OCX preview not verified as published V2, bx author-retired archive. 127 evidence observations; actual Node v24.24.0 CLI validated combined 46 records and exactly 200 stable IDs; 154 unassessed. [Batch evidence](compatibility-project-batch-3-2026-12-24.md).
- [x] Fourth compatibility batch: 17 entries; 10 dual/scoped MCP, 2 V2-only native, 4 V1-only native, 1 both unknown (Godmode). 32/34 major slots source-reviewed. Preserve Aerovato frozen legacy adapter, Codemem beta RC, and distinguish Effect plugins and standalone MCP from native wrappers. All sensitive auth, payment, memory, tool and orchestration surfaces require enhanced review, never implied endorsement. [Batch evidence](compatibility-plugin-batch-4-2026-12-24.md).
- [x] Fifth compatibility batch: 16 entries (six agents, nine resources, one theme collection); 12 scoped V1 support, 10 scoped V2 support, six V2 unknown. 168 observations. Distinguish generic reference/wrapper/MCP from actual OpenCode integration; current V2 theme loader demonstrably migrates legacy color shape, 27/27 data files checked without rendering. Historical NERV/OAK/LWC/DeepSeek editions pinned; risk notes for credential/browser/finance/paid services. Actual Node CLI validated combined 79 records and exactly 200 stable IDs. [Batch evidence](compatibility-agent-resource-theme-batch-5-2026-12-24.md).
- [x] Sixth batch: 17 entries, 12 dual/scoped portable, 2 native V1-only, 3 current native V2-only. 34/34 slots source reviewed at their scoped surface; preserve two separately pinned V1 TUI editions and distinctions for file templates/MCP vs native plugin, V2 beta and temporary V1 adapters. Enhanced finance/auth/provider/proxy/agent/memory boundaries. [Batch evidence](compatibility-plugin-batch-6-2026-12-24.md).
- [x] Seventh batch: 17 published projects, 14 scoped V1 support and 6 V2, one explicit managed V1-only path, ten V2 unknown. 143 evidence observations; distinguish actual V2 server/SQLite generation support from generic MCP, telemetry readers, V1-only plugins, legacy config and experimental Bifrost. Assay source 404 but historical PyPI package indexed; lifecycle unknown. Additional risk review for credential/phone/provider/telemetry/sandbox integrations. Actual Node v24.24.0 CLI verified 113 combined records, 200 stable IDs and 115/115 regression tests. [Batch evidence](compatibility-project-batch-7-2026-12-24.md).
- [x] Eighth plugin batch: 17 entries, 8 dual, 7 V2-only current editions, 2 V1-only; 34/34 scoped source-reviewed slots. Four separate legacy sources, stable vs RC, exact SDK factory and nested package vs root release distinguished. Credential/provider/generation, telemetry, release/signature and shell actions require enhanced review, not endorsement. [Batch evidence](compatibility-plugin-batch-8-2026-12-24.md).
- [x] Ninth project batch: 17 entries, 13 scoped V1 and 8 V2 support, one V1-only current plugin, one V2-only current runner, eight V2 unknown. 150 observations; pinned Kimaki historical V1 and current V2 editions, actual Happier CLI 0.2.28 generation adapters, jailoc distinct V1/V2 TUI adapters and updated micro-VM description. Sensitive agent, account, external effects and sandbox boundaries flagged. Actual Node CLI verified 147 assessments, 200 IDs, 115/115 regression tests. [Batch evidence](compatibility-project-batch-9-2026-12-24.md).
- [x] Final plugin batch 10: 19 new entries; 10 dual/scoped portable, 4 V2-only native, 3 V1-only, 1 V1/V2-canary unknown, 1 both unknown. 35/38 scoped source-reviewed slots, immutable source limitations for external Gist/Gitee/Codeberg documented. Enhanced telemetry/secrets/social/credential and action review. [Batch evidence](compatibility-plugin-batch-10-2026-12-24.md).
- [x] Eleventh project batch: 17 entries, 17 scoped V1, 14 scoped V2, 3 V1-only specific integrations (A2A legacy, Kanban legacy, OrcaReplay capture). 137 observations; actual dual client/DB/TUI generations and separately tagged OpenCode Vim fork editions; no native plugin claim for portable config/ACP/skills. Four uncertain lifecycles, redirect documented. Enhanced review for credential/agent/network/finance and capture surfaces. Actual Node validated 183 assessments and 200 IDs, 115/115 tests. [Batch evidence](compatibility-project-batch-11-2026-12-24.md).
- [ ] Continue auditing current V2 candidates in bounded batches (183 done; adapt to risk and reviewer capacity). Report counts, evidence provenance and unresolved cases; next batch begins where last committed record ends.
- [ ] Audit legacy V1 entries. Preserve confirmed version ranges, actual working releases and historical context; V2 unknown is not V2 unsupported. Add a clear upgrade/legacy path.
- [ ] Review category/relevance duplication beyond exact URL; differentiate native OpenCode functionality vs extensions vs unrelated/general tools. Reclassify rather than delete when applicable.
- [ ] Unify loader, schema and generated views; validate IDs/fields and JSON compatibility with current consumers. Add fixtures for duplicates, V1-only, V2-only, dual support, unknown, inactive still useful, archived and redirects.

**Exit gate:** every published ID has a recorded review disposition and evidence level or explicit unknown; no unexplained disappearance. Report verified counts by generation/status and tests of the actual exports.

## 4. Rebuild discovery and presentation (C4)

- [ ] Draft a V2-first main README with a short official/current setup section, task-oriented navigation, visible compatibility and meaningful descriptions. Replace archived SDK links with current official build/client docs.
- [ ] Generate a linked legacy V1 catalog, unverified/in-review index, and historical archive from the same data. Keep search and older resources accessible; distinguish V1-confirmed/V2-unknown from V1-only.
- [ ] Show what was checked, when and at what source/version; include clear "not a security certification" explanation and a request-review path.
- [ ] Consider an optional searchable catalog frontend only after the core source, data and generated Markdown/JSON are stable. The repo remains useful standalone.
- [ ] Review generated preview against actual published IDs and existing downstream opencode.cafe consumers; review on mobile/readability; then obtain maintainers' approval before publishing to main.

**Exit gate:** deterministic previews and backwards-compatible exports tested; maintainer review of editorial curation and labels; no accidental removal of stable IDs. Separate merge decision.

## 5. Triage the existing backlog, then apply fair policy (P1–P3)

- [x] Snapshot 176 open PRs with proposed dispositions and evidence (prior to merging #1202); read exact current state again before acting.
- [x] Convert original inventory to a dated read-only head snapshot and proposed ledger; 176 prior heads observed, 175 open records and #1202 merged. [Snapshot](../maintenance/pr-ledger/2026-12-24-head-snapshot.json) · [Proposed ledger](../maintenance/pr-ledger/2026-12-24-proposed.json).
- [ ] Review current heads/base, upstream location, matching catalog IDs and exact evidence per candidate batch before approval. Prioritize meaningful corrections/security and ready V2 entries over age. Do not promote proposed classifications automatically.
- [ ] Agree transition policy with Lucas and Rhighs. Consider a notice describing the migration, explaining current eligibility and reviewer availability, how to refresh evidence, or how to seek reopening. Avoid a stale bot that automatically penalizes waiting contributors. No public notice or outreach until approved.
- [ ] Choose pilot batch of reviewed submissions: explicit duplicate with canonical link, source update, format error with correction path, documented obsolete dependency, eligible V2, and viable legacy. Verify each independently.
- [ ] Build a public ledger preview from proposed dispositions; show a contributor-respectful reason and re-review path; protect private reviewer notes and sensitive security details. Publish only reviewed/verified actions as outcomes.
- [ ] Review and approve policy, exact closure/merge candidates and reply messages before applying. First pilot 5–10 decisions, second review larger batch only if pilot is correct. Record approved by/date. Do not infer unsafe, duplicate, or V2 unsupported solely from age, stars, or missing README.
- [ ] For actual closures/merges, recheck PR state/head and evidence, enforce reviewed/approved record, skip drift/unknown, post a clear specific message once, then close/merge and verify result. Log actual timestamp and outcome. Closing for review capacity is a deferral, not rejection. Do not delete contributor branches or history. Reopening or renewed submission is welcome per agreed policy.
- [ ] After migration, implement ongoing intake rate management instead of letting the queue accumulate again; keep unreviewed queue visible without endorsing it. Mechanical validation can automate reports; final quality/security judgments remain reviewable.

**Proposed disposition vocabulary (not final policy):** accept/current; accept/legacy; request changes with exact criteria; supersede duplicate with canonical link; obsolete with evidence; defer for insufficient evidence/capacity (not rejection); enhanced security review; maintainer issue/bug; unknown. No automatic unsupported assumption.

**Sample closure language (draft only, no messages sent):**

> Thanks for submitting this, and I'm sorry it's taken us so long to get to your PR. We're moving Awesome OpenCode to a version-aware catalog and working through a substantial backlog. [Specific evidence-based reason for this decision.] This is [a deferral / superseded by #N / a request for an updated submission], not a judgement about the value of your project. [Concrete reopening/re-review path.] Thanks for your patience and for building for the ecosystem.

Adapt wording to the real disposition; a currently active but not reviewed project must not be described as abandoned. Avoid posting canned boilerplate repeatedly without specific reasons.

**Exit gate:** every original PR has a verified current state, reviewed decision or explicit open/unreviewed status; all applied actions have receipts and fair messages; no unjustified closures. backlog trend and throughput sustainable.

## 6. Grow maintainership and keep the directory healthy (G1–G2)

Two maintainers cannot provide comprehensive continuous security assurance for hundreds of independent projects. Build a community review system with small scopes and clear evidence.

- [ ] Ask Lucas and Rhighs to align on reviewer expectations, contributor rules, escalation and commit/merge rights. Draft an open call for reviewers after they approve it; no unsolicited outreach.
- [ ] Create contribution/review templates, a public review guide and small scoped queue (compatibility verification, doc/link corrections, category expertise, security-sensitive review).
- [ ] Offer contributor/reviewer recognition and lightweight beginnings: comment with verifiable source evidence or test receipts, triage issues/PRs; do not hand out broad write rights or credentials merely for participation. Maintainers retain final merging and policy ownership.
- [ ] Track new PR and backlog inflow, reviewed/week, time to first real review, median queue age, unresolved compatibility, outdated evidence, actual harmful reports, and reviewer load. Use aggregate data, not public contributor rankings. Revisit traction thresholds to avoid disadvantaging new legitimate projects; curated emerging section or proof-based exceptions if approved.
- [ ] Schedule low-noise ongoing read-only scans for new PRs, releases, transfers, advisories and drift; use a dated checkpoint and existing assessments. Update the roadmap when meaningful work completes. A meaningful blocker or decision gets a short update, not repeated "nothing happened" notifications.
- [ ] Every release major transition: re-evaluate compatibility rules, update official links, triage drift. Do not equate a new patch version with all third-party packages supporting it.

**Exit gate:** two maintainers can review at a sustainable cadence; recurring check is reliable and does not automate risky state changes. Reviewers can see prior decisions and reopen criteria. At that point move from migration to regular care.

## Decision log

| Date | Decision | Evidence / why | State |
|---|---|---|---|
| 2026-12-24 | Separate audit and implementation branch | Lucas requested staged design and no early closure of backlog | Implemented |
| 2026-12-24 | Synchronize security baseline without losing audit history | Actual Git merge, exact parent ancestry and tree verified; js-yaml 4.3.2 lock matches main; tests and generated outputs unchanged | Complete, [3466f2a6](https://github.com/awesome-opencode/awesome-opencode/commit/3466f2a62294cf1a276efe57a2d537dbf13a509e) |
| 2026-12-24 | Keep legacy V1 accessible | Lucas explicitly wants separate searchable legacy catalog; V2 new APIs | Agreed, views prototype only |
| 2026-12-24 | Start with security #1202 | Reviewed advisories, integrity match, 206 YAML validated and unchanged generated artifacts; Lucas approved merging | Merged independently, main bb95bd0c |
| 2026-12-24 | Bound and isolate candidate YAML intake before schema validation | Exact paths/regular files, byte/count/depth limits, no aliases/merge maps, trusted base validation and worker timeout; 53/53 tests. No CI activation or third-party code execution | Local prototype tested, [0dfb4be8](https://github.com/awesome-opencode/awesome-opencode/commit/0dfb4be83ca2b71728312977991fe999475e3793) |
| 2026-12-24 | Check exact merge identity and data Git objects without candidate checkout | Local synthetic Git-object tests passed; unexpected paths/modes/deletions require human review; inert workflow pinned read-only actions; transport pack bounds and protected workflow publication not verified | Prototype only, [ade557f4](https://github.com/awesome-opencode/awesome-opencode/commit/ade557f44152f2a44fdfcd2015120e90a600e144) |
| 2026-12-24 | Render once from a clean trusted SHA and verify same-run fixed output artifact | Shared parser, fail-closed categories, producer/lock/source/hash and verifier checks; exact same tree tested from freshly fetched branch SHA; separate publisher example performs no repo/artifact scripts or push | Local prototype tested, [69b744e3](https://github.com/awesome-opencode/awesome-opencode/commit/69b744e307b8f756a29cbb04ab9bc48c825927a5); activation separate |
| 2026-12-24 | Validate entire immutable merged catalog before ordinary PR intake | Global bounded tree, stable ID and repository URL identity, conservative monorepo paths, explicit bulk review, 108/108 tests. Live runner transport/protections and editorial safety still open | Prototype, [969baecd](https://github.com/awesome-opencode/awesome-opencode/commit/969baecdceca532062a2659d760adf3173b39c12) |
| 2026-12-24 | Render editorial data literally and define staged activation | 115/115 tests, 83 preview entry blocks changed deliberately while all 200 repo URLs, 196 badges and registry preserved. Actual production workflow settings inaccessible; explicit read-only pilot and rollback prerequisites | Prototype/runbook, [3ac09afd](https://github.com/awesome-opencode/awesome-opencode/commit/3ac09afd7b850a9074d1e94bfb68028cab4ec1b5) |
| 2026-12-24 | Treat source-reviewed compatibility as major-version and edition-specific | 14-pilot records and controls verify dual hooks, portable files, external version gates, four unknown slots and archive precedence. No release artifact/runtime or security certification | [Pilot](compatibility-pilot-2026-12-24.md), [fc8ba81f](https://github.com/awesome-opencode/awesome-opencode/commit/fc8ba81f1e5e4dfef15aa7d18e22a2fb7a806dd2) |
| 2026-12-24 | Preserve V1 legacy editions even while current product is V2-only | Second batch 17 source-reviewed plugins, five explicit old V1 release/branch paths; 31 total records and 200-ID projection validated in hosted V8 with shims, no Node rerun yet | [Batch 2](compatibility-plugin-batch-2-2026-12-24.md) |
| 2026-12-24 | One stable canonical catalog; separate projections | Current 200-item JSON and generated README are useful contracts; don't break downstream consumers | Proposed, implementation review |
| 2026-12-24 | Record unknown vs unsupported, separate lifecycle and review strength | Avoid misrepresenting projects; age and stars not conclusive | Dry-run foundation implemented |
| 2026-12-24 | Distinguish project editions and file/CLI/API integration | 15 pinned project assessments, combined 46 true Node CLI validation; preserve archived bx, frozen OCX V1, and separate V1/V2 offerings; actual permissions GET 403 and rulesets empty, effective protection unknown | [Batch 3](compatibility-project-batch-3-2026-12-24.md) |
| 2026-12-24 | Keep sensitive integration compatibility separate from risk/authorization review | 17 new source assessments; 63 combined validated using actual Node v24.24.0 and read-only in-memory inputs, 200 IDs retained. V2 Effect adapters count; portable MCP config is scoped support, not direct native plugin or live account test. | [Batch 4](compatibility-plugin-batch-4-2026-12-24.md) |
| 2026-12-24 | Review versioned agent/resource/theme evidence separately from plugin claims | 16 assessments, 168 observations, exact combined 79-record real Node CLI; generic wrappers and uncompiled targets unknown; actual V2 legacy theme migration source, all 27 data files checked | [Batch 5](compatibility-agent-resource-theme-batch-5-2026-12-24.md) |
| 2026-12-24 | Distinguish portable skills/MCP from native plugins, preserve V1 editions and scope sensitive providers | Batch6 17 new records, 96 combined validated using exact Node v24.24.0 CLI logic with read-only in-memory inputs. Source-only compatibility is not approval for any commerce, account or tool operation. | [Batch 6](compatibility-plugin-batch-6-2026-12-24.md) |
| 2026-12-24 | Preserve pinned legacy editions, distinguish provider/SDK/RC and nested package surfaces | Batch8 17 new records, 130 combined validated using actual Node v24.24.0 exact CLI logic with read-only in-memory inputs. Source compatibility does not authorize account usage, image generation, public releases or shell effects. | [Batch 8](compatibility-plugin-batch-8-2026-12-24.md) |
| 2026-12-24 | Treat external source provenance and preview/canary compatibility conservatively | Final 19 plugin records, 166 combined validated using exact Node v24.24.0 CLI logic and read-only in-memory inputs; immutable Gist/Gitee source access limited, Codeberg source unavailable, OrgX V2 canary not runtime proof. | [Batch 10](compatibility-plugin-batch-10-2026-12-24.md) |
| 2026-12-24 | Close only reviewed, evidence-backed and approved batches | Lucas wants transparent reasons with apology and re-review path; policy not yet settled | No closures; draft policy |
| 2026-12-24 | Basic security review, not a malware-free guarantee | Public catalog is a trust amplifier; factual risk disclosure and limited-scope review | Proposed, review with maintainers |
| 2026-12-24 | Involve more reviewers without granting broad permissions | Lucas and Rhighs currently carry curation; sustainable scoped review model needed | Proposed, no outreach |

## How to update progress

At each work session: read branch HEAD and this document; choose the next unblocked task (security first), scope from evidence, work on the maintenance branch, run relevant tests, verify exact committed artifacts; record updated counters, checkboxes and one decision/outcome with link. Maintain chronological audit evidence. Do not mark tests, decisions, removals or merges that weren't performed. Update this document only as progress changes; preserve historical snapshots. Stop and ask Lucas only for a genuine policy/approval decision or unavoidable blocker. No production changes beyond the independently authorized security patch until their separate review.

| 2026-12-24 | Qualify external runtime generation, project lifecycle and sensitive integrations | Batch7 17 new project assessments; 113 combined actual Node CLI validation, 200-ID projection, 115/115 existing tests. Assay repository unavailable (lifecycle unknown), Bifrost native V2 experimental, legacy database readers unverified for V2. No account or upstream code operation. | [Batch 7](compatibility-project-batch-7-2026-12-24.md) |

| 2026-12-24 | Review generation-specific external clients and portable integrations without conflating generic tools | Batch9 17 new assessments, 147 combined actual Node CLI validation, 200-ID projection and 115/115 tests; historical Kimaki preserved, Happier exact CLI tag distinguished from UI release, jailoc new guest architecture identified. No account/public/external effects. | [Batch 9](compatibility-project-batch-9-2026-12-24.md) |

| 2026-12-24 | Distinguish actual dual-generation transports, fork editions and legacy-only capture/server integrations | Batch11 17 new project assessments, 183 combined actual Node CLI validation, 200-ID projection, 115/115 tests. No account, provider, external operations or public actions. | [Batch 11](compatibility-project-batch-11-2026-12-24.md) |

**Next actionable checkpoint:** continue bounded C2 evidence batches and plan preview projection from all assessed records; review S1 implementation and activation runbook with maintainers, verify actual settings and hard resource boundaries in an approved isolated runner. No active workflow, publication or public PR actions before separate approval.


### 21:00 UTC — Head-pinned backlog decision queue (proposal only)

Re-read every original PR through the read-only API: 176 exact head SHAs, 175 open and #1202 merged; no newly open PR IDs in the ascending/descending inventory at that instant. The initial source triage is retained as evidence, not recertified as a maintainer decision. The proposed ledger contains 175 open items: 35 ready for review (including legacy), 30 need updates, 57 unknown/insufficient evidence, 52 tentative capacity deferrals, one duplicate proposal. Deferrals are **not approved**, not obsolete findings and not automatic closure candidates. The final disposition and outreach policy remains undecided. Each proposal has an exact observed PR head, reason and re-review path; the snapshot separately retains the successful security merge.

Actual Node v24.24.0 from the trusted maintenance checkout validated both JSON records. The dry-run planner returned 176 rows: 175 review_required, one already_merged, zero closure candidates. No PR comments, merges or closures beyond the previously authorized #1202. Recheck fresh head and policy before any action. [Snapshot commit](https://github.com/awesome-opencode/awesome-opencode/commit/7268f6a70765dcd50137fc9b8f59525dbf70be41) · [Proposed ledger commit](https://github.com/awesome-opencode/awesome-opencode/commit/c211405a804f58e9ff827f854ab19625e9885832).
