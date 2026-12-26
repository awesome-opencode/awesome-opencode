# 25 December 2026 — separate new-submission delta queue

**Proposals and evidence only.** [Frozen 175-row ledger](../maintenance/pr-ledger/2026-12-24-proposed.json) and [detailed review index](../maintenance/pr-ledger/2026-12-24-detailed-review-index.json) are unchanged. The [new delta ledger](../maintenance/pr-ledger/2026-12-25-delta-proposed.json) is a distinct delta input (three at 13:00 UTC; four at the Dec 25 evening checkpoint, five at the Dec 26 checkpoint below); never substitute it for the historical snapshot or silently merge decision counts.

At the **13:00 UTC checkpoint**, two full descending open-PR pages were read at the start and re-read before the branch checkpoint: **178 open**, all original 175 still open at exactly their frozen heads, zero head drift or disappearances; three newcomers (#1225–1227), no newer arrivals at the recheck. All new rows are exact-head single added regular 100644 YAML paths, required fields and tagline length manually checked, source and repo metadata observed, with no exact stable ID or normalized repository URL collision in the existing 200 registry entries or other proposed upstream ledger references. This is not a claim of semantic uniqueness, production mergeability or acceptance. Each fresh public upstream is unarchived, at least 25 stars, older than 30 days, and recently pushed within 90 days. All meet current public metadata thresholds; that is not proof of runtime compatibility or safety. No public PR action or contributor communication.

| PR | exact open head | added file | exact Git blob | stars | reviewed source edition | schema decision |
|---|---|---|---|---:|---|---|
| [#1225](https://github.com/awesome-opencode/awesome-opencode/pull/1225) | `20c63619f23a8ddb9326d8e2f513d76baecc16c4` | `data/projects/boxz-office.yaml` | `234c65f3fb29df1418ee87e81685f9163059a74c` | 27 | default source | unknown (proposed) |
| [#1226](https://github.com/awesome-opencode/awesome-opencode/pull/1226) | `9494a0ba7e69c310ebb385ed4630f3a86d516f84` | `data/plugins/opencode-gemini-app.yaml` | `cdf99ea912b7aa7a25d8c76d58cec3fe84e651cb` | 592 | v1.21.0 | needs_update (proposed) |
| [#1227](https://github.com/awesome-opencode/awesome-opencode/pull/1227) | `5af5b787a197bd5de3fe5cf33d634fa5e8016afa` | `data/projects/moonglade.yaml` | `b72eaed0ac961a015a9ff4679b3afde84c127f27` | 31 | v0.6.0 | needs_update (proposed) |

## #1225 — BoxZ Office: enhanced review

[Exact default source](https://github.com/Atomheart-Father/BOXZ-Office/tree/402f494ebad3f24e8288386209bd7942545ba811), no latest GitHub release observed; [host guide](https://github.com/Atomheart-Father/BOXZ-Office/blob/402f494ebad3f24e8288386209bd7942545ba811/office/tools/HOSTS.en.md) explicitly identifies OpenCode 2, global plugin, idle wake and active-turn message steering, shared resource management. The README describes local service and cross-harness work records, Telegram access, macOS 14+, and preview distribution ad-hoc signed/not notarized. Native permission preservation is upstream's claim, not a validation. Enhanced reviewer lane: identity and authority of incoming messages, work/role data destination and retention, persistent configuration and removal, opt-out/wake controls, native permission checks, exact release provenance and remote controls. The schema proposal is unknown/insufficient evidence pending enhanced review, not obsolete or rejected.

**Unsent contributor draft:**

> Thanks for submitting BoxZ Office. The documented OpenCode 2 integration is relevant. Because the tool installs a global plugin, can wake idle sessions and handles work records across harnesses, we'd like to confirm the installation/removal scope, what data is stored or sent, and how recipients control the authority of incoming messages before listing it. Could you point us to those boundaries, including the current preview release and wake controls, in the docs?

## #1226 — opencode-gemini-app: scoped update and enhanced provider-policy review

[Released source v1.21.0](https://github.com/ShawTim/gemini-app2api/tree/3579842653462bb12d8e6ef6dad826aafd90386b) contains [OpenCode guide](https://github.com/ShawTim/gemini-app2api/blob/3579842653462bb12d8e6ef6dad826aafd90386b/extensions/opencode/README.md) with explicit V1/V2 support and the important Gemini **consumer App** data destination: explicit models need History enabled and coding prompts, source, files and tool output may enter account history; temporary chat is not a guarantee of zero retention. [Tagged package manifest](https://github.com/ShawTim/gemini-app2api/blob/3579842653462bb12d8e6ef6dad826aafd90386b/extensions/opencode/package.json) version 0.1.31, not independently verified npm artifact. [Upstream disclaimer](https://github.com/ShawTim/gemini-app2api/blob/3579842653462bb12d8e6ef6dad826aafd90386b/DISCLAIMER.md) acknowledges third-party client, automation and multi-account routing may create plan/terms and enforcement risks. Not an independent finding of violation, abuse or malware. [Google privacy information](https://support.google.com/gemini/answer/13594961) provides primary context. Keep as needs_update/fix_submission; no recommendation or operational help before independent authorization and compliance review. Do not test provider accounts, authentication, media features, quota behavior or alternate access. Ask for the legitimate, authorized product scope and distinguish App history from Developer API. Source compatibility only.

**Unsent contributor draft:**

> Thanks for the submission. The upstream docs explain that explicit models use Gemini App chats with History enabled, where coding prompts, source files and tool outputs may be retained. Could you add that distinction (Gemini App rather than Gemini Developer API), the data destination and the temporary-chat limitation so users can make an informed choice? We'd also like to verify the published package, account authorization and intended compliant usage as part of our enhanced-review lane.

## #1227 — Moonglade: scoped update and enhanced native review

[Stable source v0.6.0](https://github.com/ixjosemi/Moonglade/tree/ecd9d512f48321f07f6dec1a4996eac1ffcab339), MIT, 31 observed stars. [Plugin source](https://github.com/ixjosemi/Moonglade/blob/ecd9d512f48321f07f6dec1a4996eac1ffcab339/Sources/MoongladeCore/Resources/opencode/moonglade.js) implements native OpenCode V2 event subscription and local session-state writes; [upstream test source](https://github.com/ixjosemi/Moonglade/blob/ecd9d512f48321f07f6dec1a4996eac1ffcab339/Tests/OpenCodePlugin/moonglade_test.mjs) tests stand-in V2 setup and event stream. V1 is explicitly unsupported for this plugin; exact tested V2 host version and runtime/platform combination not independently established. No Mac runtime or package loaded.

[README](https://github.com/ixjosemi/Moonglade/blob/ecd9d512f48321f07f6dec1a4996eac1ffcab339/README.md) describes notch/pill status and user-triggered terminal focus, but also expanded inline actions including ending a process or closing an identified terminal/pane. [Privacy guide](https://github.com/ixjosemi/Moonglade/blob/ecd9d512f48321f07f6dec1a4996eac1ffcab339/PRIVACY.md) describes local process, project and terminal metadata, optional focused-window geometry, background Ghostty enumeration through Automation, and uninstall leaving a configuration backup; upstream claims no network/telemetry, not independently certified. [Security guide](https://github.com/ixjosemi/Moonglade/blob/ecd9d512f48321f07f6dec1a4996eac1ffcab339/SECURITY.md) documents same-user state spoofing boundary and self-signed, non-notarized Apple Silicon releases. No evidence of current exploit or malicious behavior. Review binary provenance, global integration modification/removal, macOS Automation, metadata and exact-target/explicit authorization of termination. Scope listing to both status observation and wider explicit controls; avoid treating process focus as a sandbox or validated no-telemetry guarantee.

**Unsent contributor draft:**

> Thanks for submitting Moonglade. The released V2 plugin and status event tests are useful evidence. Could you add the exact OpenCode/macOS versions you've checked and mention the global integration, local metadata, Automation permissions and optional terminate/close actions? We'd also like a clear release-provenance and uninstall link since the app isn't notarized. That will let us review the native app fairly without confusing the status indicator with broader controls.

## Actual trusted candidate-data validation

Read-only execution in existing cloud environment, with Node v24.24.0, js-yaml 4.3.2, AJV 8.17.1 and ajv-formats 3.0.1. No installs; every required existing dependency manifest version matched trusted lock. Exact source/data trust root [ce34cc10fc0af987f4744491e8d5bc4ebb9aec81](https://github.com/awesome-opencode/awesome-opencode/tree/ce34cc10fc0af987f4744491e8d5bc4ebb9aec81): verified 219 actual local trusted file Git blob hashes from that tree (data/example schema, safe intake/worker/catalog/presentation modules and template, package/lock). Local scratch HEAD differed; actual loaded files matched exact trust root. Fetched only each regular proposed YAML at exact head; file-list SHA, tree SHA and recomputed Git blob SHA-1 all matched. No candidate checkout/execution.

Actual trusted bounded parser worker and catalog validator ran on full baseline + individual overlays, then on all three together after each passed. Actual registry/README render functions produced in-memory strings, not public artifacts. Actual `node scripts/maintenance/intake.cjs --root . --all` separately validated baseline 206 YAML records/106497 bytes with exit 0. Synthetic result is not live merge event, real runner/permission check, package integrity audit or project runtime certification.

| dataset | validated YAMLs | published IDs | bytes | registry SHA-256 | rendered README SHA-256 |
|---|---:|---:|---:|---|---|
| baseline | 206 | 200 | 106497 | `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75` | `b36724e6863aae8240a06bdf3ea43c5ccb038b98345312f9359f2b5e435a5501` |
| #1225 | 207 | 201 | 107201 | `9c034454eac5f6ba088bb9e10c001f61b58d901794890f0f291322a5862b7d6a` | `3007173e0e65c53af30fe4634debb8851c43d91f13bc6091510596de6a965c2b` |
| #1226 | 207 | 201 | 107640 | `11518a03d09f62e8a4924406361dfb642dfccccdafa8c4757c6779072aa360e2` | `40d9fa2bfefbd1a5d2e32bef271df5c4c62cfe7481d3064e72990fd65da76616` |
| #1227 | 207 | 201 | 106883 | `6c88f205903007e5f0904dd17bfbdc90c1eb8ec8eafeddcfeec9bcac99c096a5` | `8404398f5f290a6a362abbabe2310d314833a7f85dd7175b6949ebbfe3856138` |
| all 3 together | 209 | 203 | 108730 | `768c86fd1d5524fa0d10437b7cfa2756aede9e16bbc9a1cdfc77d991e260cc45` | `9a3b84cf720687521a399deb6fb66ac2be8abaf9ab7733a8fb680aa4e0826735` |

**3/3 individual and combined PASS** with no restricted parser/schema/link/unique product ID/canonical repository identity rejection. Schema-compatible separate delta ledger validated with actual trusted Node ledgerMap (3 distinct proposed rows, no observed effects). The old fixture limitations persist: `/tmp`, `/var/tmp` and scratch workspace remain read-only/unwritable. No attempt to bypass; previous historical test results unchanged, no new full fixture suite claimed. No actual PR acceptance, closure or workflow approval.

Next: recheck exact heads, approved policy and independent review gates before applying any decision. Retain original frozen 175 denominator and separate delta.

## 19:00 UTC checkpoint: one new submission, 179 open

Date-partitioned current open search returned 179 unique PRs, all original 175 IDs present and four delta IDs. Updated-since-13:00 search returned only #1228; this is not a fresh refetch of every prior exact head. Recheck any head before action. New candidate below is proposed only.

## #1228 — Coppice: scoped update and enhanced authorization review

Open exact head `3ef2843faed6a51e1ae31322ef1e26baf8670e57` (bahung1221), sole added [data/projects/coppice.yaml](https://github.com/bahung1221/awesome-opencode/blob/3ef2843faed6a51e1ae31322ef1e26baf8670e57/data/projects/coppice.yaml), UTF-8 Git blob `26bb4d17100a9301cff4b73d942d338a8b6f9bb0`; visually valid required fields/tagline, no exact canonical repository URL collision in the existing catalog or ledgers. Live tree mode and merge-ref verification remain open. Independent actual Node trusted worker data-only validation passed on this exact blob, individually and with the other three candidates. Canonical public [fertile-org/coppice](https://github.com/fertile-org/coppice), unarchived, observed 185 stars; [release history](https://github.com/fertile-org/coppice/releases) shows Nov 14 release, but exact creation and push timestamp not independently captured by this reviewer. Default pin `5d19d23224d64b88416aa686f11187ada253eadb`, [tag v0.1.20](https://github.com/fertile-org/coppice/tree/1f2dc7e0c002fd6bd2842292b2eb89479b34c836), Apache-2.0 source license. [Tagged OpenCode guide](https://github.com/fertile-org/coppice/blob/1f2dc7e0c002fd6bd2842292b2eb89479b34c836/docs/providers/opencode.md) records V1 HTTP/SSE and V2 ACP/CLI paths, scoped author tests 1.19.0 and 2.0.20, limitations in read-only/tool/network authority; [security design](https://github.com/fertile-org/coppice/blob/1f2dc7e0c002fd6bd2842292b2eb89479b34c836/docs/milestones/M13-security-and-sandbox.md) documents limited existing isolation and future work, not proof proposed controls are active. Plan approval is not necessarily a filesystem/tool/model authorization gate; a git worktree is not a sandbox. Request qualified wording, current enforcement and provider/data/cost boundaries, exact app package/release provenance. No app/CLI install, source execution, account test or independent runtime. Proposed needs_update/fix_submission + enhanced review, not acceptance, rejection or closure.

**Unsent draft:** Thanks for submitting Coppice. Your versioned OpenCode integration is useful. Could you include the specific V1/V2 versions and connector paths checked, and clarify the difference between plan approval and actual filesystem/tool authorization, including the current isolation limits? This would let us review the workflow and release provenance without overstating what is enforced.

**Independent narrow S1 candidate validation:** actual Node v24.24.0, exact-main plus 31-path code-only allowlist verified against 255 Git blobs; all four exact delta YAMLs passed individually (207 inputs/201 published per candidate) and together (210 YAMLs/204 IDs). [Full receipt and immutable input hashes](S1-NARROW-ROLLOUT-MANIFEST.md). This supplements the earlier three-case receipt; not live merge-ref, required CI, project runtime, package provenance or safety verification. Actual trusted Node `ledgerMap` separately accepted all four expanded proposed records, with the first three deep-equal to the prior committed ledger and no observed effect. Combined four-case set is a bulk human-review lane. No closures, merges, contributor messages or publication.

## 26 December 2026 — 04:43 UTC checkpoint: 180 open

Fresh paginated open-PR metadata returned 180 unique records; all 175 frozen IDs and all four previous delta IDs retain their recorded head SHAs, and #1229 is the sole additional row. This is metadata re-observation, not fresh source or runtime review of the original 179 rows. Recheck exact head before any action.

### #1229 — Lumiere (proposed; no action taken)
- [Submission](https://github.com/awesome-opencode/awesome-opencode/pull/1229): open exact head `24dd9e51a90fd2779e300d9b0e35c7193eb93dd4`, target main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`; aduverger submitted one regular data-only file `data/projects/lumiere.yaml` (mode 100644, 507 bytes, UTF-8 blob `301ac846ebe93766737116532aaf1c394e546414`). Trusted separate validator: 206 YAML / 200 catalog IDs baseline; Lumiere individually 207 / 201; five candidates combined 211 / 205, no exact duplicates. This is data validation only.
- [Repository](https://github.com/aduverger/lumiere): MIT, unarchived, 44 stars on public repository page, main `f328b66273c504e3cbb483181ff3c51778930872` committed Dec 25 21:02:50 UTC. Earliest surfaced release v0.1.0 Nov 26 16:00:24 UTC; latest [v0.4.11](https://github.com/aduverger/lumiere/releases/tag/v0.4.11) on Dec 25 16:30:50 UTC. Repository creation timestamp unavailable; 30-day age gate unestablished (no rejection for age alone). Annotated tag resolves to `abbf5c7280575d8d07e56e27ff681c3f662e490a`; release asset metadata is published, not verified binary/package provenance. [Cargo.toml](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/Cargo.toml) identifies lumiere-cli 0.4.11; no install or artifact comparison.
- External review CLI, not native plugin. [Embedded skill](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/skill/SKILL.md) and [setup source](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/skill/mod.rs) show shared home/project skill path and potential replacement of differing existing SKILL.md. [ACP implementation](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/review/agent/acp.rs) uses opencode acp over stdio and explicitly addresses V1/V2 config key migration; exact host versions and terminal-versus-ACP validation unestablished. Do not claim native V2 adapter or independent runtime support.
- Enhanced review: [agent routing](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/review/agent/mod.rs) sends comments/selected code to the attached session, whose configured provider may receive it. [ACP path](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/review/agent/acp.rs) explicitly auto-approves OpenCode/Vibe permission requests in Auto mode; read-only is scoped policy, not demonstrated filesystem/network isolation. [Persistence](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/review/store.rs) retains threads under XDG state; [GitHub integration](https://github.com/aduverger/lumiere/blob/abbf5c7280575d8d07e56e27ff681c3f662e490a/src/diff/github.rs) can use authenticated gh, including viewed-file changes. Clarify scope and consent. No real accounts, installs, runs or sample code were executed.
- Proposed disposition: needs_update / fix_submission, enhanced review. Useful tool, source evidence only; not acceptance, rejection, malware finding, or closure.
- **Unsent contributor draft:** Thanks for submitting Lumiere. The terminal-based review workflow and built-in OpenCode skill look useful. Could you clarify which OpenCode V1 and V2 versions you have tested, both with terminal attachment and headless ACP, and document what review context is sent to the agent, what is stored locally, and what the default Auto/read-only permission modes allow? Please also identify the versioned release/install path and when authenticated GitHub actions occur. That would let us review this accurately as an external project without overstating compatibility or isolation.

**Independent candidate-data receipt:** Local-only clean detached snapshot 5ab140704f303200a2974debe4f5f6fd3273c149, parent exact main bb95bd0c806c0c3f7447b2b6ed06602c69539068. Node v24.24.0. Source code trusted S1 narrow package; baseline data unmodified. GitHub PR metadata open, unmerged, main base exact, head 24dd9e51a90fd2779e300d9b0e35c7193eb93dd4, contributor repo aduverger/awesome-opencode. One changed file, 4 additions, zero deletions. Candidate YAML fetched exact head and Git blob independently recomputed from raw UTF-8; no contributor code, account, external service, install, or workflow execution.

```json
{
  "node": "v24.24.0",
  "baseline": {
    "validated": 206,
    "published": 200,
    "bytes": 106497,
    "renderedBytes": 125161
  },
  "individual": {
    "validated": 207,
    "published": 201,
    "bytes": 107004,
    "renderedBytes": 125878
  },
  "combined": {
    "validated": 211,
    "published": 205,
    "bytes": 109935,
    "renderedBytes": 128964
  },
  "blobs": [
    {
      "number": 1225,
      "head": "20c63619f23a8ddb9326d8e2f513d76baecc16c4",
      "path": "data/projects/boxz-office.yaml",
      "sha": "234c65f3fb29df1418ee87e81685f9163059a74c"
    },
    {
      "number": 1226,
      "head": "9494a0ba7e69c310ebb385ed4630f3a86d516f84",
      "path": "data/plugins/opencode-gemini-app.yaml",
      "sha": "cdf99ea912b7aa7a25d8c76d58cec3fe84e651cb"
    },
    {
      "number": 1227,
      "head": "5af5b787a197bd5de3fe5cf33d634fa5e8016afa",
      "path": "data/projects/moonglade.yaml",
      "sha": "b72eaed0ac961a015a9ff4679b3afde84c127f27"
    },
    {
      "number": 1228,
      "head": "3ef2843faed6a51e1ae31322ef1e26baf8670e57",
      "path": "data/projects/coppice.yaml",
      "sha": "26bb4d17100a9301cff4b73d942d338a8b6f9bb0"
    },
    {
      "number": 1229,
      "head": "24dd9e51a90fd2779e300d9b0e35c7193eb93dd4",
      "path": "data/projects/lumiere.yaml",
      "sha": "301ac846ebe93766737116532aaf1c394e546414"
    }
  ]
}
```

This is mechanical trusted-data validation and rendering, not live merge ref verification, Git tree mode verification, required-check evidence, package installation, project runtime, security review, policy approval, or acceptance/closure. No remote writes/public actions. Actual Node v24.24.0 ledgerMap accepted all five proposed records after verifying five trusted validator/schema/presentation Git blob identities; exact first-four deep equality, no observed effects. Read-only in-memory inputs, no full suite rerun. All prior rows remain unchanged. No actual acceptance/closure, contributor communication, publication or workflow activation.
