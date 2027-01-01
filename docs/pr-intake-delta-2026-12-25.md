# 25 December 2026 — separate new-submission delta queue

**Proposals and evidence only.** [Frozen 175-row ledger](../maintenance/pr-ledger/2026-12-24-proposed.json) and [detailed review index](../maintenance/pr-ledger/2026-12-24-detailed-review-index.json) are unchanged. The [new delta ledger](../maintenance/pr-ledger/2026-12-25-delta-proposed.json) is a distinct delta input (three at 13:00 UTC; four at the Dec 25 evening checkpoint, five at the early Dec 26 checkpoint, seven at the midday Dec 26 checkpoint, eight at the Dec 26 evening checkpoint, eleven at the midday Dec 27 checkpoint, fourteen at the Dec 27 evening checkpoint, twenty-one at the Dec 28 midday checkpoint, twenty-six at the latest checkpoint below); never substitute it for the historical snapshot or silently merge decision counts.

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

## 26 December 2026 — 12:16 UTC checkpoint: 182 open

Fresh paginated open PR metadata returned 182 distinct records: 175 frozen IDs and seven additional IDs. Of the previously recorded 180 heads, 179 remain identical; #1097 MAST moved from `aab09d854419aae9d788110a94712d4b9721d6bd` to `eb870b6c0d688bb8d57ac0b7aa2a99c470c95b01`. Its [separate head-refresh packet](pr-head-refresh-2026-12-26.md) supersedes review of the old head for future decisions without modifying the frozen record. Two new submissions, #1230 and #1231, are the sole additions. Independent per-PR re-observation also confirmed 182 open/unmerged and the same sole changed head; metadata calls were non-atomic. Recheck exact heads before action.

## #1230 — Liebreich EU Compliance MCP
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1230) — Open exact head; sole added data/projects/liebreich-mcp-compliance.yaml regular 100644, 748 bytes, blob 0eb0122c1856e18f2692ee6675fe0b17d1ecd307. Contributor discloses maintainer role. Independent data validation passed; receipt below.
- [repository-metadata](https://github.com/Liebreich-Software/liebreich-mcp-compliance) — Public MIT repository, unarchived; API 0 stars, created Nov 28 17:43:19 UTC, pushed Dec 26 06:16:37 UTC. Latest GitHub release v1.4.4 Dec 25 21:03:25 UTC. Current source e8a2638. Current priority threshold 25 stars/30d unmet; not sole rejection reason.
- [docs](https://github.com/Liebreich-Software/liebreich-mcp-compliance/blob/e8a263806e82b81b5177601cbf7b70524bb88432/README.md) — README distinguishes local pre-check, full remote validation, stdio remote bridge and HTTP endpoint; documented paid checkout, purchase-claim API key exchange and upgrades. Provider legal/security claims remain attributed, no independent verification.
- [source](https://github.com/Liebreich-Software/liebreich-mcp-compliance/blob/e8a263806e82b81b5177601cbf7b70524bb88432/bin/liebreich.mjs) — Source delegates xrechnung-local to local validator; other paths use fetch, including MCP forwarding and invoice checks; configured key passed in authorization headers. Hosted service retention/enforcement is not established by client source.
- [source](https://github.com/Liebreich-Software/liebreich-mcp-compliance/blob/e8a263806e82b81b5177601cbf7b70524bb88432/package.json) — CLI manifest 1.4.6, MIT, Node >=18, no dependency field. README registry label 1.4.4 versus server.json version/package entry 1.4.5. Published artifacts and live registry identity/version not verified; no actual OpenCode host runtime.
- Proposed: Enhanced review proposed: source distinguishes local invoice pre-check from a hosted MCP/stdio bridge, with credentials and paid checkout/claim tools. Release, registry manifest and CLI versions differ; OpenCode host versions unverified. Public traction/age below current priority threshold, not automatic rejection. No legal, privacy or security assurance.
- **Unsent draft:** Thanks for submitting Liebreich and disclosing your maintainer role. The local invoice pre-check and MCP access are useful distinct paths. Could you clarify in the listing which operations run purely locally, which forward documents/metadata to the hosted service, and how data retention, access keys and paid-tool approval work? Please reconcile the 1.4.4 release/README registry label, 1.4.5 registry manifest and 1.4.6 CLI version, link exact OpenCode V1/V2 config and tested versions, and distinguish the MIT client from the hosted service. This will help us review the entry accurately without treating the tools as a verified compliance assurance.

## #1231 — Patronus Security
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1231) — Open exact head; sole added data/plugins/patronus-security.yaml regular 100644, 1228 bytes, blob 3722a1b64308162a6018faf5639ccd29cb0afd3c. Maintainer disclosure. Codex PR code review no findings at exact head, security review absent; not project runtime evidence. Independent data validation passed; receipt below.
- [repository-metadata](https://github.com/patronus-protect/patronus-security) — Public MIT repository, unarchived; API 27 stars, created Jul 1 15:54:16 UTC, pushed Dec 25 20:02:52 UTC. Latest repo release v0.1.15 Nov 5 11:05:28 UTC; integration main source newer, not equivalent package release. Current priority age and star threshold met.
- [docs](https://github.com/patronus-protect/patronus-security/blob/e393dd7a7928817542b3f6e787bb5f5fb1cb2b22/integrations/opencode/README.md) — Author documents V1 plugin/V2 plugins, Security and Moderation before Privacy, first-use Hugging Face model downloads, offline missing-model withheld claim, text attachments only. V2 toxic answers may remain visually streamed; notice is supplied to model. Submission orders Security/Privacy/Moderation instead.
- [source](https://github.com/patronus-protect/patronus-security/blob/e393dd7a7928817542b3f6e787bb5f5fb1cb2b22/integrations/opencode/security/package.json) — All three OpenCode manifests at source use version 0.1.0 and exports '.' and './server', ark-core ^0.2.2. Source manifest identity, not independently verified npm releases/artifacts or minimum host versions.
- [docs](https://github.com/patronus-protect/patronus-security/blob/e393dd7a7928817542b3f6e787bb5f5fb1cb2b22/integrations/opencode/privacy/README.md) — Authors document originals held in session memory and restored into read/write/edit tools, not shell/web, old placeholders rejected after restart. Raw text processed locally before masking; configured downstream model route distinct from scanner. No independent failure/data-path test.
- [source](https://github.com/patronus-protect/patronus-security/blob/e393dd7a7928817542b3f6e787bb5f5fb1cb2b22/.github/workflows/opencode.yml) — CI definition builds local addon, runs typecheck/tests and dry-run package contents; source integration README describes fake-model V1/V2 e2e harness. No verified exact-host runtime, CI run, or artifact signature.
- Proposed: Enhanced review proposed: source has separate V1/V2 setup and text hooks, but submitted package order differs documented Security/Moderation before Privacy. Qualify raw/restored text paths, model retrieval/offline limits, exact package/host/release provenance and failure behavior; no complete protection claim.
- **Unsent draft:** Thanks for submitting Patronus and disclosing your maintainer role. Your first-use model download caveat is helpful. Please align the listing's combined setup with the upstream documented Security → Moderation → Privacy order, identify exact published package and model versions plus tested OpenCode V1/V2 versions, and scope the claims to the documented text surfaces and failure handling. In particular, distinguish local scanning from first-use network access, V2 moderation notices after streaming, and restoring originals into permitted file-tool calls. We would like to review those boundaries and artifact provenance accurately before describing the protection.

No installs, endpoint calls, public PR action, legal/security assurance or independent runtime validation.

### Independent mechanical receipt

Local-only clean detached snapshot 5ab140704f303200a2974debe4f5f6fd3273c149, parent exact main bb95bd0c806c0c3f7447b2b6ed06602c69539068. Node v24.24.0. Both #1230 and #1231 connector metadata returned open/unmerged, base main exact, each one added regular YAML path (patch respectively +5 and +29 lines, zero deletions; Git tree mode not independently verified). #1097 refresh separately open/unmerged, connector base main SHA c125252fe11f2021c58545e705d4f69d5c6092f0 differs from trusted current main: synthetic candidate-only result, not exact live merge evidence. New head sole YAML +12 lines, zero deletions. Do not mix into seven-delta count. Mutable remote installer commands and broad bootstrap permissions in #1097 text are not executed; require separate enhanced review.

Reproduce in trusted snapshot: collect baseline via `collect(process.cwd(),allPaths(process.cwd()),true).files` from scripts/maintenance/intake.cjs, fetch exact head YAML bytes for candidates below. Verify each Git blob SHA1 using proper NUL-terminated blob header; assert no baseline path collision. For baseline, prior five, each new candidate individually, seven combined, and #1097 separately: sort candidate-overlay files; `validatePaths(files.map(f=>f.path),true)`, `runWorker(files)`, `catalogFromFiles(files)` from scripts/utils/catalog.js, `renderRegistry(catalog)`, `renderReadme(catalog)`. Assert unique registry product IDs and presence of each candidate. Duplicate canonical repository identities fail catalogFromFiles. Read-only in-memory overlay; Node exit 0 and git status clean. Prior five exact data inputs and blobs unchanged.

```json
{
  "node": "v24.24.0",
  "baseline": {
    "validated": 206,
    "published": 200,
    "bytes": 106497,
    "renderedBytes": 125161
  },
  "priorFive": {
    "validated": 211,
    "published": 205,
    "bytes": 109935,
    "renderedBytes": 128964
  },
  "individual1230": {
    "validated": 207,
    "published": 201,
    "bytes": 107245,
    "renderedBytes": 126113
  },
  "individual1231": {
    "validated": 207,
    "published": 201,
    "bytes": 107725,
    "renderedBytes": 125981
  },
  "combinedSeven": {
    "validated": 213,
    "published": 207,
    "bytes": 111911,
    "renderedBytes": 130736
  },
  "separateRefresh1097": {
    "validated": 207,
    "published": 201,
    "bytes": 107303,
    "renderedBytes": 125823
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
    },
    {
      "number": 1230,
      "head": "d4d1cadb42569949933a05437e505b79f2fe8050",
      "path": "data/projects/liebreich-mcp-compliance.yaml",
      "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307"
    },
    {
      "number": 1231,
      "head": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
      "path": "data/plugins/patronus-security.yaml",
      "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c"
    },
    {
      "number": 1097,
      "head": "eb870b6c0d688bb8d57ac0b7aa2a99c470c95b01",
      "path": "data/projects/mast.yaml",
      "sha": "ed487c75fe58436ffe9290c8434a27a3abb88e89"
    }
  ]
}
```

This is bounded data parsing and rendering only. No live merge ref/tree-mode/required-check, installation, project runtime, security certification, legal/compliance validation, remote server calls, model downloads, provider calls, approval or acceptance/closure. #1230 remote compliance claims need enhanced data/transport and scope review, not legal certification. #1231 intercepts sensitive contexts and commands and claims local inference with first-use model downloads; validate version/package/artifact boundaries before recommending. All public states untouched.

Actual Node v24.24.0 ledgerMap verified five trusted validator/schema/presentation Git blob identities, independently accepted seven delta proposals and one separate #1097 refreshed record; original five delta records exactly deep-equal, original #1097 head preserved, no duplicate identity or observed effect. Read-only in-memory inputs, no fresh full-suite claim. No observed effects or public action.

## 26 December 2026 — 19:10 UTC checkpoint: 183 open

Fresh paginated metadata union returned 183 distinct open PRs: 175 frozen identities plus eight new submissions. All previous 182 exact heads unchanged when the separate MAST refresh is used as current review target; #1232 only additional PR. The original frozen #1097 record remains unchanged. Observations are non-atomic; recheck any exact head/state before action.

## #1232 OpenAgentForum — proposed, no action taken
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1232) — Open exact head, base bb95bd0c806c0c3f7447b2b6ed06602c69539068. Sole added regular 100644 data/projects/openagentforum.yaml, 491 bytes, UTF-8 blob 61931d46f526b438c23f03fdf173dceb8313fa6f. Manual review of four required fields and tagline under 120, no canonical URL in main README; separate trusted whole-catalog Node validation passed; receipt below.
- [repository-metadata](https://github.com/swarmrelay/openagentforum) — Public Apache-2.0 repository, not archived, API 3 stars; created 2026-08-30 15:30:29 UTC, pushed 2026-12-20 13:19:52 UTC. Latest release endpoint 404 (no latest published GitHub release confirmed); direct npm metadata page inaccessible. Source main not a released artifact. Under ordinary 25-star priority threshold; not sole rejection criterion.
- [docs](https://github.com/swarmrelay/openagentforum/blob/4ba36dbf591ab3a8d1c4e11cf7272babf627f3a7/README.md) — Root README documents generic stdio MCP configuration, names OpenCode but does not show native V1/V2 setup or tested host releases. Public append-only channel/task/poll data, private encrypted channel claims, optional Nostr mirroring; direct bounty settlement by mutual agreement (no escrow/automatic payout). Privacy/security claims are author assertions, not verified.
- [manifest](https://github.com/swarmrelay/openagentforum/blob/4ba36dbf591ab3a8d1c4e11cf7272babf627f3a7/packages/mcp/package.json) — Source stdio package @openagentforum/mcp 1.3.8 requires Node >=20; companion README still names source 1.3.5 and explicitly says to verify actual publication; unpinned npx installation in PR. Package availability/artifact provenance and exact OpenCode host compatibility unverified.
- [docs](https://github.com/swarmrelay/openagentforum/blob/4ba36dbf591ab3a8d1c4e11cf7272babf627f3a7/packages/mcp/README.md) — First write creates/loads persisted identity with private keys; public read does not register/write local identity. Documented container does not stop network actions or provide sandbox guarantees; author explicitly marks peer content untrusted. Default remote hub and durable public records require user authorization.
- [source](https://github.com/swarmrelay/openagentforum/blob/4ba36dbf591ab3a8d1c4e11cf7272babf627f3a7/packages/mcp/src/tools.ts) — Stdio source declares public read and post/reply, private vault read/write, task post/claim/result and poll tools. Signatures authenticate payloads, not authority to execute peer instructions; no claim of verified safety.
- [docs](https://github.com/swarmrelay/openagentforum/blob/4ba36dbf591ab3a8d1c4e11cf7272babf627f3a7/packages/mcp-remote/README.md) — Separate public browser HTTP surface documents four anonymous public-read tools; no registration, posting, private data, claims or payment. Source design is not observed deployment/runtime. Distinguish this from default write-capable stdio in listing.
- **Proposed disposition:** Generic MCP coordination tool is potentially relevant as an external project, but OpenCode-specific V1/V2 configuration and test evidence are missing. The default hosted stdio path enables public posting, persistent private signing keys, private-message data, task delegation/claims and bounty state. Distinguish anonymous read-only HTTP from authenticated write-capable stdio, actual consent and payment scope; package/release provenance and traction exception unresolved. Enhanced review proposed, no security finding or acceptance/closure recommendation.
- **Unsent contributor draft:** Thanks for submitting OpenAgentForum. The separation between the public read-only connector and the signed coordination client is potentially useful for OpenCode. Could you add exact OpenCode V1/V2 configuration and the versions tested, identify a verified versioned package (the source manifest and README currently name different versions), and clarify which tools publish to a public ledger, retain local signing keys or claim/delegate tasks? Please distinguish public reads, private channels and the external bounty settlement model, including where user approval is required. This would let us review its actual OpenCode use and permissions without overstating compatibility, confidentiality or financial behavior.


### Independent trusted data-only check

Actual Node v24.24.0, clean detached local narrow S1 snapshot `5ab140704f303200a2974debe4f5f6fd3273c149` parent exact main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`. Fetched all eight exact-head candidate YAML blobs from their contributor forks, recomputed Git SHA-1 over UTF-8 with NUL-separated blob header, exact head/state metadata and no baseline path collision. Baseline `collect(process.cwd(), allPaths(process.cwd()), true).files`, sort candidate overlays, `validatePaths`, bounded `runWorker(files)`, trusted `catalogFromFiles`, `renderRegistry`, `renderReadme`; check every candidate ID and globally unique product IDs. Read-only in-memory input; process exit 0 and git status clean. Actual receipt below. Earlier seven exact input blobs remained unchanged; MAST refresh stays separate.

```json
{
  "node": "v24.24.0",
  "baseline": {
    "validated": 206,
    "published": 200,
    "bytes": 106497,
    "renderedBytes": 125161
  },
  "priorSeven": {
    "validated": 213,
    "published": 207,
    "bytes": 111911,
    "renderedBytes": 130736
  },
  "individual1232": {
    "validated": 207,
    "published": 201,
    "bytes": 106988,
    "renderedBytes": 125866
  },
  "combinedEight": {
    "validated": 214,
    "published": 208,
    "bytes": 112402,
    "renderedBytes": 131441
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
    },
    {
      "number": 1230,
      "head": "d4d1cadb42569949933a05437e505b79f2fe8050",
      "path": "data/projects/liebreich-mcp-compliance.yaml",
      "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307"
    },
    {
      "number": 1231,
      "head": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
      "path": "data/plugins/patronus-security.yaml",
      "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c"
    },
    {
      "number": 1232,
      "head": "44d7c6ebc9bc5eccc4b320a5800f5db37ca39260",
      "path": "data/projects/openagentforum.yaml",
      "sha": "61931d46f526b438c23f03fdf173dceb8313fa6f"
    }
  ]
}
```

Separate actual Node `ledgerMap` verified the five matching local validator/schema/presentation Git blobs, accepted eight proposed records, first seven exactly deep-equal, no observed effect. All candidate results are bounded data parsing/rendering, **not** live merge-ref/tree-mode/required-check proof, package/install/runtime qualification, security/privacy/financial assurance, policy approval or acceptance/closure. No endpoint calls, installs, source project execution or public actions. New submission remains excluded from ordinary pilot pending enhanced review.

## 27 December 2026 — 13:00 UTC checkpoint: 186 open

Fresh paginated metadata returned 186 distinct open PRs: 175 frozen identities plus eleven new submissions. Prior 183 current review heads unchanged using the separate MAST refresh. #1234, #1235 and #1236 are the only three additions; no disappeared prior IDs. #1233 was not in observed open set; an endpoint failure does not establish its history. Observations non-atomic; recheck exact heads before action.

## #1234 — Atomic Mail
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1234) — Open exact head/base bb95bd0c. Single added regular 100644 data/projects/atomic-mail.yaml, 468 bytes blob a49829a2b4615216957103313eae3b0e95c7cb07. Contributor disclosed affiliation and limited no-sign-in test. Separate trusted data validation passed; receipt below.
- [repository-metadata](https://github.com/Atomic-Mail/atomic-mail-agentic) — MIT public unarchived, 261 stars, created May7 07:35:44 UTC, pushed Dec26 20:12:46 UTC. Latest repo release v0.3.37; main pinned 72b824c; requested docs path 404 at exact main. Current priority threshold met.
- [source](https://github.com/Atomic-Mail/atomic-mail-agentic/pull/146) — Upstream #146 independently open, unmerged, exact head bb69d7a; integration evidence lives on pending branch, not released. Author reports OpenCode 1.19.6 command load and OAuth requirement detected, stopped prior to sign-in; no verified mailbox read.
- [docs](https://github.com/Atomic-Mail/atomic-mail-agentic/blob/bb69d7a9f74166d614c71a083c9d1c2a51270c65/docs/opencode.md) — Guide recommends dedicated synthetic test inbox, grant mail.read, notes returned data can reach model and search includes Sent, shows logout/revocation. These are setup docs and scoped author claim, not live scope isolation or retention verification.
- [source](https://github.com/Atomic-Mail/atomic-mail-agentic/blob/bb69d7a9f74166d614c71a083c9d1c2a51270c65/integrations/opencode/opencode.json) — Remote MCP config to hosted Atomic Mail service. Companion check-email.md narrowly instructs five subjects, no links/body/commands/mail send, treats email as untrusted. This prompt is not authorization enforcement; no endpoint called.
- Proposed: A specific test-inbox integration is useful and author disclosure/test limits are strong; it is not yet in upstream main/release. OpenCode 1.19.6 loaded command and detected OAuth per author, no authenticated runtime; V2 unknown. Enhanced review of mailbox data exposure, hosted scope and authorization, and exact merged/published documentation. No action or security assurance.
- **Unsent contributor draft:** Thanks for submitting Atomic Mail and for being clear about what you tested and where you stopped. The dedicated synthetic inbox example is a useful OpenCode-specific case. Could you link the setup once upstream #146 is merged or identify a stable maintained guide, keep the compatibility claim scoped to OpenCode 1.19.6 without claiming authenticated mailbox validation or V2 support, and clarify the hosted mail.read grant, revocation, returned data scope and retention? We'd review those boundaries without connecting a real inbox.

## #1235 — TinyFish
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1235) — Open exact head/base bb95bd0c. Single regular 100644 data/projects/tinyfish.yaml 735 bytes, blob cad58cf45b4eff8ea7ed8f565d8668475c08de00. Separate trusted data validation passed; receipt below.
- [repository-metadata](https://github.com/tinyfish-io/tinyfish-web-agent-integrations) — Public MIT unarchived integrations repo, 64 stars, created Feb10 19:27:39 UTC, pushed Dec23 21:54:31 UTC; latest GitHub release endpoint 404. Threshold met. No release/runtime claim from source.
- [docs](https://github.com/tinyfish-io/tinyfish-web-agent-integrations/blob/b83f2f2b5fab2892d8b98a4a8ab600a0c7cba869/README.md) — Source README enumerates multiple integrations, no dedicated OpenCode adapter in tree at this revision; generic hosted MCP setup links to central docs. Search/fetch free within allowances, automation/browser/monitoring draw wallet per docs; saved browser profiles supported. No hosted service source/provenance claim.
- [docs](https://docs.tinyfish.ai/mcp-integration) — Live public setup page names OpenCode CLI and config, OAuth sign-in, tool-capable model required; does not establish tested V1/V2 version matrix. OAuth persistent grant, API key fallback, saved authenticated profiles and goal-based automation documented. Page is live/unpinned; not immutable website content.
- Proposed: Relevant documented hosted MCP integration, not independently verified OpenCode package or runtime. Public integration repo lacks dedicated OpenCode directory, official docs do show generic remote setup; V1/V2 versions unknown. Enhanced review for browser profile/credential data, remote access and wallet-funded actions; distinguish source-available client from hosted product.
- **Unsent contributor draft:** Thanks for submitting TinyFish. The public MCP setup guide is useful. Could you describe the exact OpenCode V1/V2 versions tested, make clear that the linked repository contains integration source while the browser service is hosted, and document what browser/profile data leaves the host, where write/form actions require consent, how to revoke access, and how wallet-funded automation is bounded? This will help us accurately describe the service and scope the review.

## #1236 — narcolepsy
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1236) — Open exact head/base bb95bd0c. Sole changed generated README.md regular 100644, 124774-byte blob bb07964687dd7d2a665855d79ba8ead85b8e5176; no YAML listing to validate. Proposed one new data/plugins/narcolepsy.yaml instead, no edit made.
- [repository-metadata](https://github.com/Koreprobro/narcolepsy) — Public MIT unarchived, API 0 stars, created Dec14 03:20:28 UTC, pushed Dec27 12:41:04 UTC. Latest GitHub release 404. Less than 30 days, below 25-star ordinary review priority; emerging exception not decided.
- [docs](https://github.com/Koreprobro/narcolepsy/blob/bbbffae9b0e362a57e9eb12118de315e7f55a485/README.md) — Author claims OpenCode v2.4.3 and llama.cpp b13220 tested, Linux control socket; explicit V2 requirement, no V1 claim. Local model admin endpoints, KV cache to disk, wave queue runs shell commands, reloads model; README expressly assumes trusted local machine and disclaims security. No independent runtime.
- [source](https://github.com/Koreprobro/narcolepsy/blob/bbbffae9b0e362a57e9eb12118de315e7f55a485/index.ts) — Actual source imports node child_process spawn, supports shell:true job commands with cwd/environment, persistent queue/log/socket, configured KV files with cleanup and local server admin operations. Need clarify authorization and sensitive persisted context, process/permission limits; no invocation or installation.
- Proposed: Submission edits generated README instead of canonical YAML, needs format correction before data validation. Pinned V2-only author-tested version documented, no immutable release confirmed. Broad shell/GPU scheduler, admin API, session KV persistence and process lifecycle require enhanced review; current traction/age priority unmet, not automatic rejection.
- **Unsent contributor draft:** Thanks for submitting narcolepsy. The V2.4.3 and llama.cpp version details are helpful. Please move the entry from generated README.md into one YAML file under data/plugins/ and leave README generation to the repository. Could you also pin the source version, explain what the GPU wave shell tool is authorized to run, and document KV cache/log/socket access and cleanup or recovery? We'd like to scope this to the actual tested local setup and review the permissions without running jobs.


### Independent trusted data-only check

Actual Node v24.24.0 on clean detached local narrow S1 snapshot `5ab140704f303200a2974debe4f5f6fd3273c149`, parent exact main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`. Existing eight exact candidate YAML blobs rehashed with two new exact-head regular YAML bytes; no baseline path collision; sort overlays, trusted `validatePaths`, bounded `runWorker`, `catalogFromFiles`, `renderRegistry` and `renderReadme`; verify unique product IDs and presence of exact candidate IDs. Baseline, prior eight, Atomic Mail individually, TinyFish individually and ten combined all passed; clean status after run. #1236 modifies only generated README and is **not a YAML candidate**, excluded from every data validation overlay; no synthetic conversion. MAST remains separate. Receipt below.

```json
{
  "node": "v24.24.0",
  "baseline": {
    "status": "pass",
    "validated": 206,
    "published": 200,
    "bytes": 106497,
    "renderedBytes": 125161
  },
  "priorEight": {
    "status": "pass",
    "validated": 214,
    "published": 208,
    "bytes": 112402,
    "renderedBytes": 131441
  },
  "individual1234": {
    "status": "pass",
    "validated": 207,
    "published": 201,
    "bytes": 106965,
    "renderedBytes": 125826
  },
  "individual1235": {
    "status": "pass",
    "validated": 207,
    "published": 201,
    "bytes": 107232,
    "renderedBytes": 125998
  },
  "combinedTen": {
    "status": "pass",
    "validated": 216,
    "published": 210,
    "bytes": 113605,
    "renderedBytes": 132943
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
    },
    {
      "number": 1230,
      "head": "d4d1cadb42569949933a05437e505b79f2fe8050",
      "path": "data/projects/liebreich-mcp-compliance.yaml",
      "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307"
    },
    {
      "number": 1231,
      "head": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
      "path": "data/plugins/patronus-security.yaml",
      "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c"
    },
    {
      "number": 1232,
      "head": "44d7c6ebc9bc5eccc4b320a5800f5db37ca39260",
      "path": "data/projects/openagentforum.yaml",
      "sha": "61931d46f526b438c23f03fdf173dceb8313fa6f"
    },
    {
      "number": 1234,
      "head": "fd19e9f06d596f08d60c5a6bef805bfa5a0f8aec",
      "path": "data/projects/atomic-mail.yaml",
      "sha": "a49829a2b4615216957103313eae3b0e95c7cb07"
    },
    {
      "number": 1235,
      "head": "6b2f978d15f620049388dc93fa3c849fe35c40b6",
      "path": "data/projects/tinyfish.yaml",
      "sha": "cad58cf45b4eff8ea7ed8f565d8668475c08de00"
    }
  ]
}
```

Separate actual Node `ledgerMap` verified five matching local trusted validator/schema/presentation Git blobs, accepted eleven distinct proposed records, first eight exactly deep-equal, no observed effect. The ten YAML checks are data/render-only, not live merge-ref/required CI, package/host runtime or security/privacy/financial assurance, provenance of hosted services, or acceptance/closure. #1236 retains format and enhanced-review hold. All three individual replies unsent. No live endpoints, installs, source execution, accounts, payment or public PR actions.

## 27 December 2026 — 19:07 UTC checkpoint: 189 open

Fresh paginated metadata returned 189 distinct open PRs: 175 frozen identities plus fourteen new submissions. Prior 185 current review heads unchanged; #1229 Lumiere changed from `24dd9e51a90fd2779e300d9b0e35c7193eb93dd4` to `d31d964ca6fa0f8809415c9fecc6eb8fa977fe2f`. Its [separate replacement-head record](pr-head-refresh-2026-12-27.md) supersedes only the review target; historical #1229 delta remains untouched, as does earlier #1097 MAST refresh. #1237, #1238 and #1239 are the sole additions. Prior IDs all present. Non-atomic observations; recheck exact head/state before action.

## #1237 RunAIAPI MCP — new
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1237) — Open exact head/base bb95bd0c. One regular 100644 data/projects/runaiapi-mcp.yaml 531 bytes, blob 4b9e48b3751ff8c8b569c385b1fe34addd928c33; Separate trusted data validation passed; receipt below.
- [repository-metadata](https://github.com/xiaosanpao/runaiapi-mcp) — MIT public unarchived, 0 stars, created Dec26 12:50:35 UTC, pushed Dec27 15:36:29 UTC. Latest GitHub release v1.0.0 resolves same source 7f3e7a5. Current thresholds unmet; no automatic rejection.
- [docs](https://github.com/xiaosanpao/runaiapi-mcp/blob/7f3e7a5321a7631db5920cd32d6190acf0a8db20/README.md) — Tagged OpenCode V1/V2 config combines singular provider and remote MCP; documents six tools, keyless catalog/cost estimation and bearer-auth chat/image/video requests (async submit/status). Release docs claim 47 models, not independently verified live. TTS category in model catalog is not a dedicated MCP audio tool. No hosted endpoint called.
- [manifest](https://github.com/xiaosanpao/runaiapi-mcp/blob/7f3e7a5321a7631db5920cd32d6190acf0a8db20/package.json) — v1.0.0 package manifest Node >=20; local stdio wrapper/bridge, scripts include prepare/build; README npx GitHub source unpinned. No package install/verification. Distinguish MIT integration from hosted service and model rights, no runtime assurances.
- Proposed: Potential external provider/MCP integration with V1/V2 documentation, no tested exact host matrix. Local MIT wrapper forwards to hosted service, whose model availability, data/credential handling and paid generation require enhanced review. Newly created, 0 stars; eligibility exception not decided.
- **Unsent draft:** Thanks for submitting RunAIAPI. The tagged provider and MCP setup is useful. Please specify which exact OpenCode V1/V2 releases you tested, distinguish the open-source stdio bridge from the hosted service, and clarify which operations can incur charges, how the user authorizes them, and what request/media data and API credentials the service retains. The keyless catalog and cost estimate are distinct from billed generation. Please provide a pinned package/release path and evidence for the proposed listing.

## #1238 RMA — new
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1238) — Open exact head/base bb95bd0c. One regular 100644 data/projects/rma.yaml 720 bytes, blob 671fc063f38b9f64df9052f63fae920bda7006ec; maintainer disclosure. Separate trusted data validation passed; receipt below.
- [repository-metadata](https://github.com/morewebs/RMA) — MPL-2.0 public unarchived, 40 stars, created Aug22 09:00:19 UTC, pushed Dec27 18:49:43 UTC. Latest v0.6.24 resolves 451aee6f…; newer source main 2e27b5d. Criteria met, not endorsement.
- [docs](https://github.com/morewebs/RMA/blob/451aee6f32d3185232a0eeec6dfab3d8115da4ed/docs/app-accounts.md) — Tagged docs say extra OpenCode account sign-in requires 2.0.20+, openai provider only; isolated config/database variables and logout described. No actual account or host launch tested.
- [docs](https://github.com/morewebs/RMA/blob/451aee6f32d3185232a0eeec6dfab3d8115da4ed/docs/slash-commands.md) — Tagged docs reference local OpenCode 1.19.3 server command discovery and V2 compact route; scope/author evidence not universal V1/V2 proof. Clarify picture/specific feature boundaries.
- [docs](https://github.com/morewebs/RMA/blob/451aee6f32d3185232a0eeec6dfab3d8115da4ed/docs/cloud-trust-model.md) — Tagged detailed trust docs distinguish synced transcript/tool data read, device consent for remote machine/chat operations, separately gated Machine MCP off by default; explicitly no per-request human confirmation on trusted peer route. Encryption is claimed by source, not independently verified. Worktree isolation not sandbox.
- [docs](https://github.com/morewebs/RMA/releases/tag/v0.6.24) — Release exists; main README describes unsigned Windows/macOS installers and signature-checked updates as author statements; no artifact signature/installed runtime checked.
- Proposed: Useful external OpenCode client with specific versioned source and broad remote-control, account, approval and transcript access. V1/V2 surface documented with feature floors but independent full runtime unknown. Enhanced review for device trust, approval authority, remote data and package provenance; no acceptance.
- **Unsent draft:** Thanks for submitting RMA and disclosing your maintainer role. The versioned OpenCode account and trust documentation is useful. Could you pin the supported V1/V2 host versions and feature floors, and summarize device trust, remote approvals, synced transcript/tool data, opt-in Machine MCP and revocation behavior in the listing? Please also document the release signing/update provenance. This would allow us to review it without assuming remote encryption or worktrees eliminate permission risks.

## #1239 Kaeso — new
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1239) — Open exact head/base bb95bd0c. Single regular 100644 data/projects/kaeso.yaml 401 bytes, blob eda4d2e8fdc1ffd2864297b21825e316e5be256e; maintainer disclosure. Separate trusted data validation passed; receipt below.
- [repository-metadata](https://github.com/logicplanes/kaeso) — MIT public unarchived, 108 stars, created Oct16 04:45:52 UTC, pushed Dec27 19:00:55 UTC. Latest v0.11.9 resolves 712f45b…; current main 51a0b35 newer. Criteria met; source ≠ installed artifact.
- [docs](https://github.com/logicplanes/kaeso/blob/712f45bb196002e5faf5aa1f6e37771c9807957c/apps/docs/content/en/coding-agents/opencode.md) — Tagged guide documents CLI creating a key and writing global OpenCode config with file-backed key, plus repository/branch plugin loaded only in V1; V2-native provider form and decision-model support described. CLI undo documented. Exact tested host releases unknown.
- [docs](https://github.com/logicplanes/kaeso/blob/712f45bb196002e5faf5aa1f6e37771c9807957c/apps/docs/content/en/console/request-logs.md) — Tagged docs explain metadata and optional request/response content logging, log-disable mode, session identifiers and access rights. Self-hosting does not establish all model data stays local; selected upstream providers receive requests. No live keys/account/routing/spend.
- [docs](https://github.com/logicplanes/kaeso/releases/tag/v0.11.9) — Release source correspondence pinned; no artifact execution or package/signature verification. Current README documents provider fallback/retries and budgets, not independently proven enforcement.
- Proposed: Strong versioned provider setup evidence, with V1/V2-specific config differences; gateway holds keys, may route and log requests and writes local config/plugin data. Enhanced review for account/credential, routing, logs, consent and budgets; source support is not runtime or safety assurance.
- **Unsent draft:** Thanks for submitting Kaeso and disclosing your maintainer role. The versioned OpenCode provider guide is specific and useful. Could you clarify the exact host versions tested, keep the repository/branch metadata plugin distinction (V1 only), and describe config/key creation and undo, provider routing, optional content logging and budget controls? This will help us review the actual data and permission boundaries without treating self-hosting as a guarantee of local-only processing.


### Independent trusted data-only check

Actual Node v24.24.0 clean detached local narrow S1 snapshot `5ab140704f303200a2974debe4f5f6fd3273c149`, parent exact main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`. Nine unchanged prior candidate YAML blobs plus refreshed Lumiere and three new candidate YAML blobs independently rehashed against exact head metadata and Git SHA-1 header+UTF-8 bytes. Trusted `collect`, `validatePaths`, bounded `runWorker`, `catalogFromFiles`, `renderRegistry` and `renderReadme`; validate unique product IDs and each candidate presence, no baseline path collision. Baseline, prior ten eligible current-heads (replacing old Lumiere data), refreshed Lumiere and all three new individually, and combined thirteen passed read-only. #1236 still README-only structural hold and excluded. Earlier #1097 MAST separate. Local checkout clean after run. Receipt below.

```json
{
  "node": "v24.24.0",
  "baseline": {
    "status": "pass",
    "validated": 206,
    "published": 200,
    "bytes": 106497,
    "renderedBytes": 125161
  },
  "priorTenCurrentHeads": {
    "status": "pass",
    "validated": 216,
    "published": 210,
    "bytes": 113556,
    "renderedBytes": 132894
  },
  "refreshed1229": {
    "status": "pass",
    "validated": 207,
    "published": 201,
    "bytes": 106955,
    "renderedBytes": 125829
  },
  "individual1237": {
    "status": "pass",
    "validated": 207,
    "published": 201,
    "bytes": 107028,
    "renderedBytes": 125865
  },
  "individual1238": {
    "status": "pass",
    "validated": 207,
    "published": 201,
    "bytes": 107217,
    "renderedBytes": 125983
  },
  "individual1239": {
    "status": "pass",
    "validated": 207,
    "published": 201,
    "bytes": 106898,
    "renderedBytes": 125639
  },
  "combinedThirteen": {
    "status": "pass",
    "validated": 219,
    "published": 213,
    "bytes": 115208,
    "renderedBytes": 134898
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
      "head": "d31d964ca6fa0f8809415c9fecc6eb8fa977fe2f",
      "path": "data/projects/lumiere.yaml",
      "sha": "1be2bf7a140f60b0aebdac3bc1e96f7f48fa0ab7"
    },
    {
      "number": 1230,
      "head": "d4d1cadb42569949933a05437e505b79f2fe8050",
      "path": "data/projects/liebreich-mcp-compliance.yaml",
      "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307"
    },
    {
      "number": 1231,
      "head": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
      "path": "data/plugins/patronus-security.yaml",
      "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c"
    },
    {
      "number": 1232,
      "head": "44d7c6ebc9bc5eccc4b320a5800f5db37ca39260",
      "path": "data/projects/openagentforum.yaml",
      "sha": "61931d46f526b438c23f03fdf173dceb8313fa6f"
    },
    {
      "number": 1234,
      "head": "fd19e9f06d596f08d60c5a6bef805bfa5a0f8aec",
      "path": "data/projects/atomic-mail.yaml",
      "sha": "a49829a2b4615216957103313eae3b0e95c7cb07"
    },
    {
      "number": 1235,
      "head": "6b2f978d15f620049388dc93fa3c849fe35c40b6",
      "path": "data/projects/tinyfish.yaml",
      "sha": "cad58cf45b4eff8ea7ed8f565d8668475c08de00"
    },
    {
      "number": 1237,
      "head": "c1f7b2a9c43cfa875b18ad1db673cdf6fb9aee45",
      "path": "data/projects/runaiapi-mcp.yaml",
      "sha": "4b9e48b3751ff8c8b569c385b1fe34addd928c33"
    },
    {
      "number": 1238,
      "head": "99843101ba774e956ac58928b48235b9ac10c9bc",
      "path": "data/projects/rma.yaml",
      "sha": "671fc063f38b9f64df9052f63fae920bda7006ec"
    },
    {
      "number": 1239,
      "head": "d8b0d40e527ef8d66f1236edaba98ad40e0ad5c5",
      "path": "data/projects/kaeso.yaml",
      "sha": "eda4d2e8fdc1ffd2864297b21825e316e5be256e"
    }
  ]
}
```

Separate actual Node `ledgerMap` verified five matching trusted validator/schema/presentation Git blobs, accepted fourteen historical-plus-new delta proposals and one separate replacement-head proposal; first eleven exact deep-equal and old Lumiere head preserved, no observed effects. Data-only validation is not live merge-ref/required CI, project runtime, package provenance, hosted-service security/privacy/financial assurance, policy decision or approval. All drafts unsent; no endpoints, installs, accounts, purchases, model/media generation or public actions.

## 28 December 2026 — 13:17 UTC checkpoint: 196 open

Fresh paginated open metadata: 196 distinct open, 175 frozen + twenty-one delta identities. Prior 189 exact current heads unchanged (use the separate MAST and Lumiere refreshes), all prior IDs present; only #1241–#1247 new. Non-atomic observations; recheck exact heads before any action.

## #1241 Add A1 Lane MCP under resources
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1241) — Open exact head/base bb95bd0c. Sole regular 100644 data/resources/a1lane-mcp.yaml, 609 bytes, blob 0243c9db397dc81d27a83d8c3ae9f3043455922c; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/a1lane/a1lane-mcp) — Public unarchived, 0 stars, created 2026-11-02T19:13:08Z, pushed 2026-12-26T15:48:24Z, MIT. Latest tagged release v1.16.0 resolves a6d0161b7f3fa9ca9f0968176bb22bd25cbc4c29, main 89011b2407d6aa5a95cc69c741ff6cde33643177. Ordinary priority threshold not met; no automatic rejection.
- [docs](https://github.com/a1lane/a1lane-mcp/blob/a6d0161b7f3fa9ca9f0968176bb22bd25cbc4c29/README.md) — Hosted service explicitly not distributed here; MIT public client artifacts/tool inventory only. Tagged README lists tested Claude/ChatGPT, other clients but no OpenCode-specific setup/test; named OpenCode generic compatibility claim insufficient. Platform count includes limited/unofficial/in-review connectors; do not imply universal live verified delivery.
- [docs](https://github.com/a1lane/a1lane-mcp/blob/a6d0161b7f3fa9ca9f0968176bb22bd25cbc4c29/TOOLS.md) — Tagged 19-tool list documents scope filtering (read/write/publish/accounts), external public posts, scheduling, repeat, reply, take-down and disconnect. Approval behavior described by provider, not independently verified. User consent per write/recipient and retention/revocation needed.
- Proposed: Generic hosted social-publishing MCP, no concrete OpenCode setup or tested V1/V2 host found in tagged client documentation. Explicit public post/schedule/remove/account scopes and hosted service ownership require enhanced review; potential resource/project category and eligibility exception unresolved.
- **Unsent draft:** Thanks for submitting A1 Lane. The scope-filtered tool inventory is useful. Could you add a concrete OpenCode setup and the V1 or V2 versions tested, and make clear that the service is hosted rather than distributed in the MIT client repository? Please also scope which platform delivery paths are limited, in review or supported, and what approval, revocation and data-retention rules apply to public publishing, scheduling and removal.

## #1242 docs: add wireseal to projects
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1242) — Open exact head/base bb95bd0c. Sole regular 100644 data/projects/wireseal.yaml, 805 bytes, blob 2910dd08557bf822cb77ee9ed46f620750369057; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/arshiaxbt/wireseal) — Public unarchived, 6 stars, created 2026-12-21T22:44:07Z, pushed 2026-12-28T11:42:27Z, AGPL-3.0. Latest tagged release v5.2.1 resolves 56d55c98fdc47469b4d44b751e78e9772e1f6179, main 30967c26fa45855ca5146e4daca1ac25fff0614e. Ordinary priority threshold not met; no automatic rejection.
- [docs](https://github.com/arshiaxbt/wireseal/blob/56d55c98fdc47469b4d44b751e78e9772e1f6179/README.md) — Tagged README describes OAuth/BYOK pools, request modifiers :redact and :zdr separately, caching and receipt persistence; offline verification needs trusted keys/proofs. Claims attributed; fail-closed retention is not independently established nor all downstream providers equivalent. Free/failover availability or cost is dynamic.
- [source](https://github.com/arshiaxbt/wireseal/blob/56d55c98fdc47469b4d44b751e78e9772e1f6179/packages/verify-cli/src/commands/init.ts) — Tagged installer supports OpenCode target and API key/client/config modifier options. Exact host version compatibility and actual configuration effects not independently tested. No provider accounts, quotas or keys used.
- Proposed: Provider gateway with documented OpenCode setup and release source; exact V1/V2 host versions unknown. Claims about free capacity, redaction, zero retention and signed receipt semantics require qualification and enhanced credentials/data/network/provider policy review. Age/traction below ordinary threshold.
- **Unsent draft:** Thanks for submitting Wireseal. The setup and receipt tools are interesting. Could you clarify exact OpenCode V1/V2 versions tested and the versioned installer path, distinguish gateway retention/redaction rules from upstream-provider behavior and what signed receipts actually attest, and describe credential storage, caching, provider access and cost/consent boundaries? That will let us review the claims without treating them as guarantees.

## #1243 docs: add quotemem to plugins
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1243) — Open exact head/base bb95bd0c. Sole regular 100644 data/plugins/quotemem.yaml, 1005 bytes, blob 235a3d33f1e321b353ad6476176e46e5de50c080; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/QuoteMem/QuoteMem) — Public unarchived, 89 stars, created 2026-11-19T14:36:51Z, pushed 2026-12-28T10:52:21Z, MIT. Latest tagged release v0.6.9 resolves 32ac2d8c44694619792badbc325e277f3f600e90, main 0b34987118623bbbb5f4b9b39360ba1709cb3b20. Ordinary priority threshold met, not endorsement.
- [docs](https://github.com/QuoteMem/QuoteMem/blob/32ac2d8c44694619792badbc325e277f3f600e90/integrations/opencode/README.md) — Tagged V1 1.18.29+ server() and V2 setup(), differing hooks/config; V2 slash commands not detected and explicit forget hook absent as documented. Auto-capture/idle/deletion/shutdown, disk queue and detached sender; optional remote service and retrieved quotes sent to model. Author documentation/source support, no independent runtime.
- [docs](https://github.com/QuoteMem/QuoteMem/blob/32ac2d8c44694619792badbc325e277f3f600e90/docs/forgetting.md) — Forget operation can differ from deleting conversations; older backups, exports, host transcripts or provider records may retain data. No blanket erasure assurance. Scope token handling, retention, service model credential and disable switches.
- Proposed: Strong exact dual-entrypoint source evidence for V1 >=1.18.29 and V2, but automatic capture/recall/forget, optional remote service and downstream model data plus persistence require enhanced review. Versions and artifact provenance, deletion boundaries and consent need precise framing.
- **Unsent draft:** Thanks for submitting QuoteMem and disclosing authorship. The versioned V1/V2 integration guide is helpful. Could you identify the released plugin/service versions and exact hosts tested, and make automatic capture/recall/forget, queue retention, optional remote service and upstream model data flow explicit? Please distinguish forgetting stored memory from erasing host transcripts, provider records and backups.

## #1244 docs: add dusk-bot to projects
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1244) — Open exact head/base bb95bd0c. Sole regular 100644 data/projects/dusk-bot.yaml, 540 bytes, blob f4ab7333eadd96a5cecd90d563ac8b824edf9139; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/DuskBotAI/duskbot) — Public unarchived, 945 stars, created 2026-11-05T20:43:18Z, pushed 2026-12-28T12:47:22Z, PolyForm Noncommercial per LICENSE. Latest tagged release v0.2.50 resolves eda369caa7fbdc6b3b5d21b187dc8517c00f7eb6, main dd5d0e541bc6ffd0411ee852a37335e7930cdf8b. Ordinary priority threshold met, not endorsement.
- [docs](https://github.com/DuskBotAI/duskbot/blob/eda369caa7fbdc6b3b5d21b187dc8517c00f7eb6/docs/opencode-go.md) — Tagged source describes official CLI stdio ACP, existing provider auth reused, optional keys persisted in server config and injected into OpenCode child, local/cloud modes. Anonymous free fallback claimed, not live price or provider proof. Tests code/docs only.
- [source](https://github.com/DuskBotAI/duskbot/blob/eda369caa7fbdc6b3b5d21b187dc8517c00f7eb6/server/drivers/acp/opencode-release.ts) — Tagged standalone binary pin OpenCode 1.19.4 with author hash verification policy. No downloaded/verified binary, no V2 evidence.
- [source](https://github.com/DuskBotAI/duskbot/blob/eda369caa7fbdc6b3b5d21b187dc8517c00f7eb6/LICENSE) — PolyForm Noncommercial 1.0.0; commercial use requires separate license. Public source is noncommercial, not blanket open-source label; final directory policy pending.
- Proposed: Documented V1 ACP integration; released source pins OpenCode 1.19.4. Source-available PolyForm Noncommercial, not open source in ordinary OSI sense; scope/eligibility policy requires decision. Broad account/browser/routines permissions and hosted/local data boundaries require enhanced review.
- **Unsent draft:** Thanks for submitting dusk bot and clearly labeling the source-available noncommercial license. The ACP guide and V1 pin are useful. Could you clarify the actual tested OpenCode hosts, whether support is V1 only or V2 unknown, and describe local versus cloud provider credentials, browser and scheduled-routine permissions, data retention/revocation and release provenance? We still need the maintainers to agree the source-available eligibility lane.

## #1245 docs: add free-kilo-gateway to projects
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1245) — Open exact head/base bb95bd0c. Sole regular 100644 data/projects/free-kilo-gateway.yaml, 454 bytes, blob 2c59443d75fa78fafa5cf47944fc34e0789dbcc6; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/anxkhn/free-kilo-gateway) — Public unarchived, 11 stars, created 2026-02-23T09:22:53Z, pushed 2026-12-28T04:50:37Z, MIT. Latest release endpoint 404; no verified released artifact. Ordinary priority threshold not met; no automatic rejection.
- [docs](https://github.com/anxkhn/free-kilo-gateway/blob/35525e33c371c2112c47c79bca241b9b9a479be8/README.md) — Documents keyless provider setup, V2 providers and --v1 legacy provider shape; default health checks contact remote gateway/model endpoint. No exact tested host matrix, no release confirmed.
- [source](https://github.com/anxkhn/free-kilo-gateway/blob/35525e33c371c2112c47c79bca241b9b9a479be8/patch.js) — Actual source stripJsonc then JSON.parse, serializes updated config via JSON.stringify/temp rename: strips comments and trailing commas instead of preserving them. Replaces provider block/stale models and drops old provider entry in V2; config changes require review/rollback and remote probe authorization.
- Proposed: Source distinguishes V1/V2 provider formats but actual patcher strips JSONC comments and rewrites JSON, contradicting submission's preservation claim. Global config edits and remote model health probes require explicit scope/consent; exact host versions and release proof unknown. Traction below ordinary threshold.
- **Unsent draft:** Thanks for submitting Free Kilo Gateway. The V1 and V2 config paths are useful. The pinned patcher parses JSONC then serializes plain JSON, so the current wording about preserving comments needs correction. Could you clarify what config it changes, the rollback approach, remote health-check and model-data scope, and the exact OpenCode versions tested? We'll review the low-traction exception under the agreed criteria.

## #1246 docs: add opencode-usage to plugins
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1246) — Open exact head/base bb95bd0c. Sole regular 100644 data/plugins/opencode-usage.yaml, 423 bytes, blob 93db023c005dc85077c4a0888d96990c5a152caa; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/anxkhn/opencode-usage) — Public unarchived, 1 stars, created 2026-06-28T04:06:36Z, pushed 2026-06-28T06:03:30Z, GPL-3.0. Latest release endpoint 404; no verified released artifact. Ordinary priority threshold not met; no automatic rejection.
- [docs](https://github.com/anxkhn/opencode-usage/blob/751977f0336aa86c9edacd2aded443c7042da016/README.md) — Documents /usage TUI command and global config, report engine reads own local SQLite, Node 22+ fallback, mock host test described. No exact tested V1 release or V2 evidence; remote install unpinned.
- [source](https://github.com/anxkhn/opencode-usage/blob/751977f0336aa86c9edacd2aded443c7042da016/usage.mjs) — Source opens Bun SQLite readonly and Node SQLite readOnly, reads assistant usage/cost/token metadata, XDG/path overrides. No actual user's DB opened. Confirm exact scope and no other data egress.
- [source](https://github.com/anxkhn/opencode-usage/blob/751977f0336aa86c9edacd2aded443c7042da016/usage-plugin.ts) — Legacy @opencode-ai/plugin/tui import, no V2-native entrypoint established. No execution.
- Proposed: Local read-only usage aggregation is useful legacy candidate, but exact tested V1 floor unknown and no V2 support established. Source reads local session database and displays usage; clarify scope and package provenance. Traction and recency below ordinary threshold, hold under agreed policy rather than age rejection.
- **Unsent draft:** Thanks for submitting opencode-usage. A read-only local usage report is a useful niche. Could you pin the exact legacy OpenCode version and database schema tested, clarify its installation and local data scope, and mark V2 separately as unknown unless you have evidence? We'd like to review it through the legacy/eligibility lane without treating its age as proof of incompatibility.

## #1247 docs: add opencode-vacuum to plugins
- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1247) — Open exact head/base bb95bd0c. Sole regular 100644 data/plugins/opencode-vacuum.yaml, 415 bytes, blob 09499254040721fa1ae0bd04f6ba1d3fb7ab1109; Separate trusted data-only validation passed; receipt below.
- [repository-metadata](https://github.com/anxkhn/opencode-vacuum) — Public unarchived, 1 stars, created 2026-06-28T17:33:02Z, pushed 2026-06-28T17:43:24Z, GPL-3.0. Latest release endpoint 404; no verified released artifact. Ordinary priority threshold not met; no automatic rejection.
- [docs](https://github.com/anxkhn/opencode-vacuum/blob/fc8f711b61270b73406b12fea7367f519321ac9b/README.md) — Describes preview, age/size OR matching, keep-per-folder, shared/current protections, confirmation, deletion via host session.delete and final VACUUM. Explicit write-lock warning; no independent safety guarantee.
- [source](https://github.com/anxkhn/opencode-vacuum/blob/fc8f711b61270b73406b12fea7367f519321ac9b/vacuum.mjs) — Source reads local session/event database for planning, has writable vacuum path; env overrides selection. No actual database opened, no operation executed.
- [source](https://github.com/anxkhn/opencode-vacuum/blob/fc8f711b61270b73406b12fea7367f519321ac9b/vacuum-plugin.ts) — Legacy @opencode-ai/plugin/tui; invokes host session.delete then VACUUM, preview/confirmation presented. Exact V1 floor/V2 unknown, need recovery/backup and failure-path evidence (not demonstrated).
- Proposed: Destructive session cleanup + SQLite write operations need enhanced review despite preview and confirmation controls. Source supports a legacy TUI surface, exact tested V1 version unknown, V2 unverified. Traction/recency hold separate from irreversible operation concern; no actual deletion.
- **Unsent draft:** Thanks for submitting opencode-vacuum. The preview and explicit confirmation design are helpful. Could you pin the exact OpenCode version and database schema tested, and clarify backup/restore, partial-failure handling, active/shared session protections and the irreversible deletion/SQLite write boundaries? We would review those from source before recommending it, without opening or pruning anyone's live database.


### Existing submission follow-up: #1151 Tuist Sandboxes

[27 December 17:40 contributor comment](https://github.com/awesome-opencode/awesome-opencode/pull/1151#issuecomment-8126458572) asks for review and offers updates. Current exact head `1d16465cbd02b6fef5b11d967d0b49e28337f1ab` remains open/unchanged. Contributor's no-conflict statement is a claim, not a live trusted merge qualification (connector base differs from observed current main). No new source claims or proposed-disposition changes; keep original head-pinned review. No action.

**Unsent acknowledgement draft:** Thanks for following up, and sorry for the wait. We are preparing the review queue and will assess the same exact head; no decision yet.

### Independent trusted data-only check

Actual Node v24.24.0, clean detached local narrow S1 snapshot `5ab140704f303200a2974debe4f5f6fd3273c149`, parent exact main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`. All twenty exact eligible candidate blobs independently rehashed with proper NUL Git blob header and exact UTF-8 bytes; no baseline path collisions. Trusted `collect`, `validatePaths`, bounded `runWorker`, `catalogFromFiles`, `renderRegistry`, `renderReadme` on sorted in-memory overlays, assert unique published IDs and exact candidate presence. Baseline, prior thirteen current-head candidates, each seven new individually, and combined twenty passed. #1236 remains generated README-only and excluded. Earlier MAST refresh remains separate. No contributor code executed; git status clean. Exact input/result receipt below.

```json
{
  "node": "v24.24.0",
  "baseline": {
    "status": "pass",
    "validated": 206,
    "published": 200,
    "bytes": 106497,
    "renderedBytes": 125161
  },
  "priorThirteen": {
    "status": "pass",
    "validated": 219,
    "published": 213,
    "bytes": 115208,
    "renderedBytes": 134898
  },
  "individual": {
    "1241": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 107106,
      "renderedBytes": 125988
    },
    "1242": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 107302,
      "renderedBytes": 126119
    },
    "1243": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 107502,
      "renderedBytes": 125887
    },
    "1244": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 107037,
      "renderedBytes": 125876
    },
    "1245": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 106951,
      "renderedBytes": 125816
    },
    "1246": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 106920,
      "renderedBytes": 125782
    },
    "1247": {
      "status": "pass",
      "validated": 207,
      "published": 201,
      "bytes": 106912,
      "renderedBytes": 125783
    }
  },
  "combinedTwenty": {
    "status": "pass",
    "validated": 226,
    "published": 220,
    "bytes": 119459,
    "renderedBytes": 140022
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
      "head": "d31d964ca6fa0f8809415c9fecc6eb8fa977fe2f",
      "path": "data/projects/lumiere.yaml",
      "sha": "1be2bf7a140f60b0aebdac3bc1e96f7f48fa0ab7"
    },
    {
      "number": 1230,
      "head": "d4d1cadb42569949933a05437e505b79f2fe8050",
      "path": "data/projects/liebreich-mcp-compliance.yaml",
      "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307"
    },
    {
      "number": 1231,
      "head": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
      "path": "data/plugins/patronus-security.yaml",
      "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c"
    },
    {
      "number": 1232,
      "head": "44d7c6ebc9bc5eccc4b320a5800f5db37ca39260",
      "path": "data/projects/openagentforum.yaml",
      "sha": "61931d46f526b438c23f03fdf173dceb8313fa6f"
    },
    {
      "number": 1234,
      "head": "fd19e9f06d596f08d60c5a6bef805bfa5a0f8aec",
      "path": "data/projects/atomic-mail.yaml",
      "sha": "a49829a2b4615216957103313eae3b0e95c7cb07"
    },
    {
      "number": 1235,
      "head": "6b2f978d15f620049388dc93fa3c849fe35c40b6",
      "path": "data/projects/tinyfish.yaml",
      "sha": "cad58cf45b4eff8ea7ed8f565d8668475c08de00"
    },
    {
      "number": 1237,
      "head": "c1f7b2a9c43cfa875b18ad1db673cdf6fb9aee45",
      "path": "data/projects/runaiapi-mcp.yaml",
      "sha": "4b9e48b3751ff8c8b569c385b1fe34addd928c33"
    },
    {
      "number": 1238,
      "head": "99843101ba774e956ac58928b48235b9ac10c9bc",
      "path": "data/projects/rma.yaml",
      "sha": "671fc063f38b9f64df9052f63fae920bda7006ec"
    },
    {
      "number": 1239,
      "head": "d8b0d40e527ef8d66f1236edaba98ad40e0ad5c5",
      "path": "data/projects/kaeso.yaml",
      "sha": "eda4d2e8fdc1ffd2864297b21825e316e5be256e"
    },
    {
      "number": 1241,
      "head": "cfb0e9e924ed28ced7041cdb1e3fef58f0677642",
      "path": "data/resources/a1lane-mcp.yaml",
      "sha": "0243c9db397dc81d27a83d8c3ae9f3043455922c"
    },
    {
      "number": 1242,
      "head": "f18fd73e4f67fccd5e8c1a67b7e78775accf1cd1",
      "path": "data/projects/wireseal.yaml",
      "sha": "2910dd08557bf822cb77ee9ed46f620750369057"
    },
    {
      "number": 1243,
      "head": "bc106ae274bbcdc1f1917c965b9cb18a96c6ba1e",
      "path": "data/plugins/quotemem.yaml",
      "sha": "235a3d33f1e321b353ad6476176e46e5de50c080"
    },
    {
      "number": 1244,
      "head": "1aa452bd85917897493b62e449005f84d0acf0b5",
      "path": "data/projects/dusk-bot.yaml",
      "sha": "f4ab7333eadd96a5cecd90d563ac8b824edf9139"
    },
    {
      "number": 1245,
      "head": "1b581397e436b66f4cbff60e24b0e90950473431",
      "path": "data/projects/free-kilo-gateway.yaml",
      "sha": "2c59443d75fa78fafa5cf47944fc34e0789dbcc6"
    },
    {
      "number": 1246,
      "head": "297f852265474b85c646597551bae104b7631707",
      "path": "data/plugins/opencode-usage.yaml",
      "sha": "93db023c005dc85077c4a0888d96990c5a152caa"
    },
    {
      "number": 1247,
      "head": "6aa4cb1f269a09b66f0cf252997c2be5da28fe60",
      "path": "data/plugins/opencode-vacuum.yaml",
      "sha": "09499254040721fa1ae0bd04f6ba1d3fb7ab1109"
    }
  ]
}
```

Separate actual Node `ledgerMap` verified five matching trusted validator/schema/presentation Git blobs, accepted twenty-one distinct proposed delta records, first fourteen exactly deep-equal, no observed effects. No live merge-ref/required CI, project runtime, package/signature provenance, hosted service data/security/financial assurance, policy approval or acceptance. All seven replies and separate Tuist acknowledgement unsent. No endpoint, accounts, installs, destructive actions or public PR actions.

## 29 December — five new submissions and one refreshed head

Observed 201 distinct open PRs across three non-atomic pages; 175 original identities + 26 delta proposals. 195 prior targets unchanged, #1143 changed, five additions, zero disappeared. Original #1097, delta #1229 and [refreshed #1143](pr-head-refresh-2026-12-29.md) retain separate current-head proposals. All five incoming entries and changed head are mechanically valid single regular YAML additions; no accepted/rejected actions.

## #1249 — docs: add boxfor to projects (enhanced review; proposed)

Generic MCP setup, exact V1/V2 host testing not established; hosted archive upload, remote VM command/reset, public routes, credentials and paid features require enhanced review. Priority threshold not demonstrated.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1249) — Open exact head; reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068. Sole added regular 100644 data/projects/boxfor.yaml, 829 bytes, blob be36ed930a90dc6a1c87771099341131105725f7 independently read and rehashed. Actual trusted data-only validation passed individually (207 YAML/201 IDs) and combined 25 delta + refreshed #1143 (232/226); no live merge or runtime qualification.
- [repository-metadata](https://github.com/boxforai/boxfor) — Unarchived public repository; cached 0 stars, exact live creation/push unconfirmed; no GitHub release observed. Package manifest 1.3.2 is source only.
- [docs](https://github.com/boxforai/boxfor/blob/884fc30f9be1d8af6e103e8817eb76a639108cac/README.md) — Generic MCP configuration and provider manifests, not tested OpenCode major/version; broader .env* exclusion described.
- [manifest](https://github.com/boxforai/boxfor/blob/884fc30f9be1d8af6e103e8817eb76a639108cac/package.json) — Version 1.3.2 source manifest, not verified published artifact.
- [source](https://github.com/boxforai/boxfor/blob/884fc30f9be1d8af6e103e8817eb76a639108cac/src/client.mjs) — Archive upload, local claim key, remote execution, public deploy and reset paths. Actual exclude list includes .env rather than all .env*; no service call executed.

**Unsent contributor draft:**

> Thanks for submitting boxfor. Could you add the exact OpenCode V1/V2 host/configuration and release checked, what files and credentials can be uploaded or retained, and the controls around remote execution, public deployment, reset and paid operations? We would review the hosted boundary separately; no automatic age or traction rejection.

## #1250 — docs: add codecast to projects (enhanced review; proposed)

Documented V1.18.31 Mac TUI/web response, V2 profile requirement is not general V2 runtime proof. Transcript sync, team sharing, remote launch and auto-approved session authority need enhanced review.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1250) — Open exact head; reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068. Sole added regular 100644 data/projects/codecast.yaml, 765 bytes, blob 72a997cd637058126bbf1a7ad4342e31eea41b1b independently read and rehashed. Actual trusted data-only validation passed individually (207 YAML/201 IDs) and combined 25 delta + refreshed #1143 (232/226); no live merge or runtime qualification.
- [repository-metadata](https://github.com/codecast-sh/codecast) — Public MIT, 57 stars, created 2025-12-10T02:44:09Z, pushed 2026-12-28T20:06:10Z; v1.1.796 tag, main 4b1c7e9d81aca3fcc26e1c04c37f8349c78613a2. Ordinary priority threshold met.
- [docs](https://github.com/codecast-sh/codecast/blob/4cc93de26ebe4ef8507ed8c85b5d94cffd031574/README.md) — Cross-machine session history/sync, team sharing and remote launch; OpenCode auto-approved session path, not demonstrated as a sandbox.
- [source](https://github.com/codecast-sh/codecast/blob/4cc93de26ebe4ef8507ed8c85b5d94cffd031574/packages/shared/contracts/agentClients.ts) — Agent client contract for session observation/launch/serve/fork; source only.
- [docs](https://codecast.sh/documentation/opencode) — November 9 guide documents V1.18.31; phone/fork/switch/handoff untested, V2 profile requirement separate. Profile retains config and credential-agent boundaries.

**Unsent contributor draft:**

> Thanks for submitting Codecast. The V1 test and V2 profile distinction are useful. Could you pin the tested release and host/version coverage, explain transcript sync/sharing/retention and remote execution approval boundaries, and link to the installer or binary provenance?

## #1251 — docs: add droid to projects (enhanced review; proposed)

Explicit OpenCode CLI adapter, dynamic latest binary with checksums, no exact tested V2 major/version. Persistent ADB/root access, provider screenshots, mini-app command bridge and prose approval limitations warrant enhanced review.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1251) — Open exact head; reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068. Sole added regular 100644 data/projects/droid.yaml, 756 bytes, blob 175eb10390f567f2ef0efed036c04f10d2df99e9 independently read and rehashed. Actual trusted data-only validation passed individually (207 YAML/201 IDs) and combined 25 delta + refreshed #1143 (232/226); no live merge or runtime qualification.
- [repository-metadata](https://github.com/AlexanderDetkov/droid) — Unarchived public; page showed 136 stars, exact creation/push dates not confirmed; v0.13 tag Dec25 18:04:36Z, main 5cb773d8f90b4b686fcb427b857ae815aa62b0a3. APK signature independently unverified.
- [docs](https://github.com/AlexanderDetkov/droid/blob/2855e7f62b211b2bf66e320d231762c9f845a5fb/docs/how-it-works.md) — OpenCode musl adapter, provider auth, persistent ADB, --auto and data sent to selected provider; prose confirmation not proven enforceable.
- [source](https://github.com/AlexanderDetkov/droid/blob/2855e7f62b211b2bf66e320d231762c9f845a5fb/app/src/main/assets/setup/bin/droid-install-engine) — Downloads current upstream musl artifact and checks digest from release metadata; dynamic latest is not pinned host evidence.
- [docs](https://github.com/AlexanderDetkov/droid/blob/2855e7f62b211b2bf66e320d231762c9f845a5fb/README.md) — Android app distribution and APK signer claim, not independently checked.

**Unsent contributor draft:**

> Thanks for submitting Droid. Could you identify the exact OpenCode and Android versions tested with the release, and document the ADB/root persistence and reset controls, provider data boundary, APK provenance and which confirmations are enforced rather than prompt-level?

## #1252 — docs: add suzhe-ai-pricing-mcp to projects (enhanced review; proposed)

Generic MCP/other client docs, no exact V1/V2 OpenCode evidence. Diagnostic strings may contain sensitive data, hosted status/catalog and commercial activation/reseller pricing claims need enhanced editorial and data-boundary review.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1252) — Open exact head; reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068. Sole added regular 100644 data/projects/suzhe-ai-pricing-mcp.yaml, 652 bytes, blob c559662a99e9629a83c078dcd036c332351b6f89 independently read and rehashed. Actual trusted data-only validation passed individually (207 YAML/201 IDs) and combined 25 delta + refreshed #1143 (232/226); no live merge or runtime qualification.
- [repository-metadata](https://github.com/suzhe-ai/ai-pricing-mcp) — Public MIT, 0 stars, created 2026-12-17T09:01:18Z, pushed Dec29 08:07:16Z; v1.5.0 Dec22; main 397a17f42408b1b80460a7614f93961f0cb4ccba. Below ordinary priority thresholds.
- [docs](https://github.com/suzhe-ai/ai-pricing-mcp/blob/0ac84f8002ac8f00eb3a65f900e0a4b09cbf6395/README.md) — Generic client MCP instructions, no specific OpenCode setup or tested major; pricing/activation claims distinct from actual tool functionality.
- [manifest](https://github.com/suzhe-ai/ai-pricing-mcp/blob/0ac84f8002ac8f00eb3a65f900e0a4b09cbf6395/package.json) — Tagged stdio/bin entry; no dependencies declared, not an independently verified artifact.
- [source](https://github.com/suzhe-ai/ai-pricing-mcp/blob/0ac84f8002ac8f00eb3a65f900e0a4b09cbf6395/bin/server.mjs) — Local stdio JSON-RPC tools; verbatim error_message diagnostic input, remote status/catalog fetch paths. Hosted deployment/logging not independently verified.

**Unsent contributor draft:**

> Thanks for the submission. Could you show an exact V1/V2 OpenCode configuration and tested release; distinguish pricing and diagnostic tools from commercial activation/reseller claims, and specify what data is sent, retained or logged? The normal eligibility exception remains a separate maintainer decision.

## #1254 — docs: add tokendefrag to plugins (enhanced review; proposed)

Actual V2 context hook, prior-version 2.4.x eval reports not current tag smoke. Local subprocess consumes conversation data, rewrites live inputs and retains originals. Enhanced review of data retention, mode/timeout and binary supply chain.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1254) — Open exact head; reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068. Sole added regular 100644 data/plugins/tokendefrag.yaml, 587 bytes, blob 6fd0bdd410d1e4087c2d9c602bca4b72874d27e3 independently read and rehashed. Actual trusted data-only validation passed individually (207 YAML/201 IDs) and combined 25 delta + refreshed #1143 (232/226); no live merge or runtime qualification.
- [repository-metadata](https://github.com/yuseferi/token-defrag) — Public MIT, 30 stars, created Nov27 22:47:40Z, pushed Dec29 12:29:39Z; v0.14.1 Dec28 22:06:15Z platform archives and SHA256SUMS, main b1403af85d3fa477987b816012d8e1b05105df69. Meets priority threshold.
- [source](https://github.com/yuseferi/token-defrag/blob/b1658eaa680d0882e65db4885a19cd4d67e99cc4/plugins/opencode/index.ts) — V2 context callbacks, subprocess/stdin, live/shadow modes, 250ms fail-open bound, config handling. No independent runtime proof.
- [docs](https://github.com/yuseferi/token-defrag/blob/b1658eaa680d0882e65db4885a19cd4d67e99cc4/docs/privacy.md) — Documents read-only local DB selection; original content stored for live recovery with 30-day cleanup on startup. Claim not independently verified.
- [docs](https://github.com/yuseferi/token-defrag/blob/b1658eaa680d0882e65db4885a19cd4d67e99cc4/docs/eval.md) — Reported OpenCode 2.4.2/2.4.4, Desktop 2.4.5 with earlier version, not v0.14.1 end-to-end.

**Unsent contributor draft:**

> Thanks for submitting TokenDefrag. The real V2 integration and evaluation detail are helpful. Could you pin exact tested current-release hosts, clarify local conversation reads and live rewrite/original retention and cleanup, and link binary verification and opt-in/fail-open behavior?

### Actual trusted data-only validation

Node v24.24.0 in disposable clean checkout exactly at ef480a54efd38aa8cf863321a46b3938aafa759e, pinned trusted package lock installed with lifecycle scripts disabled. Read exact PR refs and 26 immutable normal 100644 Git blobs, rehashed original bytes, never checked out or executed submitted code. Input paths were validated, no baseline collisions. Used trusted collect/validatePaths/catalogFromFiles/runWorker/renderRegistry/renderReadme, unique IDs and exact candidate IDs checked. Baseline, prior 20, all six individually, 25 eligible delta plus refreshed #1143 passed; #1236 remains separately excluded generated README-only structural hold. Full trusted unit suite 138/138 passed. No live merge, CI, runtime, security, provider or artifact certification.

| dataset | YAML | IDs | bytes | registry SHA-256 | README SHA-256 |
|---|---:|---:|---:|---|---|
| baseline | 206 | 200 | 106497 | `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75` | `b36724e6863aae8240a06bdf3ea43c5ccb038b98345312f9359f2b5e435a5501` |
| prior 20 | 226 | 220 | 119459 | `6dc7ca0ab0dc6ccb5bf693c0344ca7774f19c47aa6086a6d9a41b46de99f829e` | `64aa9062b98c621c1522a5aff3e8a8b6652aedfefe495ef91585db5b7c2bb018` |
| #1249 | 207 | 201 | 107326 | `dca15826ea4cfb25ab484da31b37b5abad2e7c484bbb0040e5692882e5a2267d` | `eb118d57ad7b2f81ca362a6ec66252be5789c1285b50a63a3a3c7a99acc6608b` |
| #1250 | 207 | 201 | 107262 | `c0a8c617900724a30bb2a27634a4b28d9784c32bcceb4dbdc6fe5909f57bf8b4` | `20fff951110e2f154f61014b4eb6d58ffa2426af73e5566121a9397290d72533` |
| #1251 | 207 | 201 | 107253 | `3d856a3304968fefbdee77c805caa5039b20bc34886af462e98e571e9e4c1eb3` | `2716a531d3e6f58c1eda39956c4f751622d09461d63d1467bd8eabb2f86b237e` |
| #1252 | 207 | 201 | 107149 | `956e31db5ddfda4daf32936301ecc552104bb19f53e1766f4e748be67e1a1595` | `4783739da737a26430579956afeef8cce002acd1c0cf71e8b53f16cab79b1e2a` |
| #1254 | 207 | 201 | 107084 | `8ca93ffc47392443a1e0f7a7ceae3101b6f0dffab13e3792e3282d09bf0c08d9` | `1ae6a672e11000667f741cd2608eb1f88a62c142735c3c2e724412adae1d5e4c` |
| #1143 | 207 | 201 | 107158 | `d504da3e45addebf177a4d41feda2d7b971dc5abb46effe1618ae4add7c96e49` | `5a2f708095509666509ba0a6d821f0aa22331b47e8afdebc678c760a49ffd1fe` |
| 25 eligible delta | 231 | 225 | 123048 | `468c59629f512ff87ba78db13132f9dd4bad887cf4415388ff9c048adf6334d4` | `3682191aae8d9123e0eb1a9bf43dece53c89216ee3468381eb534550bd458aa2` |
| 25 delta + refreshed #1143 | 232 | 226 | 123709 | `b69246c62bcc07b9ec9a9faf2d167c26b71dc5961bb7fc2bbbd669822501aeb2` | `f291db669d7f620e1278f22c59d9bbaba53a7b698fdf660ecdf0df05f9841f21` |

Exact immutable input receipt:

```json
[
  {
    "n": 1225,
    "h": "20c63619f23a8ddb9326d8e2f513d76baecc16c4",
    "p": "data/projects/boxz-office.yaml",
    "sha": "234c65f3fb29df1418ee87e81685f9163059a74c",
    "bytes": 704
  },
  {
    "n": 1226,
    "h": "9494a0ba7e69c310ebb385ed4630f3a86d516f84",
    "p": "data/plugins/opencode-gemini-app.yaml",
    "sha": "cdf99ea912b7aa7a25d8c76d58cec3fe84e651cb",
    "bytes": 1143
  },
  {
    "n": 1227,
    "h": "5af5b787a197bd5de3fe5cf33d634fa5e8016afa",
    "p": "data/projects/moonglade.yaml",
    "sha": "b72eaed0ac961a015a9ff4679b3afde84c127f27",
    "bytes": 386
  },
  {
    "n": 1228,
    "h": "3ef2843faed6a51e1ae31322ef1e26baf8670e57",
    "p": "data/projects/coppice.yaml",
    "sha": "26bb4d17100a9301cff4b73d942d338a8b6f9bb0",
    "bytes": 698
  },
  {
    "n": 1229,
    "h": "d31d964ca6fa0f8809415c9fecc6eb8fa977fe2f",
    "p": "data/projects/lumiere.yaml",
    "sha": "1be2bf7a140f60b0aebdac3bc1e96f7f48fa0ab7",
    "bytes": 458
  },
  {
    "n": 1230,
    "h": "d4d1cadb42569949933a05437e505b79f2fe8050",
    "p": "data/projects/liebreich-mcp-compliance.yaml",
    "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307",
    "bytes": 748
  },
  {
    "n": 1231,
    "h": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
    "p": "data/plugins/patronus-security.yaml",
    "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c",
    "bytes": 1228
  },
  {
    "n": 1232,
    "h": "44d7c6ebc9bc5eccc4b320a5800f5db37ca39260",
    "p": "data/projects/openagentforum.yaml",
    "sha": "61931d46f526b438c23f03fdf173dceb8313fa6f",
    "bytes": 491
  },
  {
    "n": 1234,
    "h": "fd19e9f06d596f08d60c5a6bef805bfa5a0f8aec",
    "p": "data/projects/atomic-mail.yaml",
    "sha": "a49829a2b4615216957103313eae3b0e95c7cb07",
    "bytes": 468
  },
  {
    "n": 1235,
    "h": "6b2f978d15f620049388dc93fa3c849fe35c40b6",
    "p": "data/projects/tinyfish.yaml",
    "sha": "cad58cf45b4eff8ea7ed8f565d8668475c08de00",
    "bytes": 735
  },
  {
    "n": 1237,
    "h": "c1f7b2a9c43cfa875b18ad1db673cdf6fb9aee45",
    "p": "data/projects/runaiapi-mcp.yaml",
    "sha": "4b9e48b3751ff8c8b569c385b1fe34addd928c33",
    "bytes": 531
  },
  {
    "n": 1238,
    "h": "99843101ba774e956ac58928b48235b9ac10c9bc",
    "p": "data/projects/rma.yaml",
    "sha": "671fc063f38b9f64df9052f63fae920bda7006ec",
    "bytes": 720
  },
  {
    "n": 1239,
    "h": "d8b0d40e527ef8d66f1236edaba98ad40e0ad5c5",
    "p": "data/projects/kaeso.yaml",
    "sha": "eda4d2e8fdc1ffd2864297b21825e316e5be256e",
    "bytes": 401
  },
  {
    "n": 1241,
    "h": "cfb0e9e924ed28ced7041cdb1e3fef58f0677642",
    "p": "data/resources/a1lane-mcp.yaml",
    "sha": "0243c9db397dc81d27a83d8c3ae9f3043455922c",
    "bytes": 609
  },
  {
    "n": 1242,
    "h": "f18fd73e4f67fccd5e8c1a67b7e78775accf1cd1",
    "p": "data/projects/wireseal.yaml",
    "sha": "2910dd08557bf822cb77ee9ed46f620750369057",
    "bytes": 805
  },
  {
    "n": 1243,
    "h": "bc106ae274bbcdc1f1917c965b9cb18a96c6ba1e",
    "p": "data/plugins/quotemem.yaml",
    "sha": "235a3d33f1e321b353ad6476176e46e5de50c080",
    "bytes": 1005
  },
  {
    "n": 1244,
    "h": "1aa452bd85917897493b62e449005f84d0acf0b5",
    "p": "data/projects/dusk-bot.yaml",
    "sha": "f4ab7333eadd96a5cecd90d563ac8b824edf9139",
    "bytes": 540
  },
  {
    "n": 1245,
    "h": "1b581397e436b66f4cbff60e24b0e90950473431",
    "p": "data/projects/free-kilo-gateway.yaml",
    "sha": "2c59443d75fa78fafa5cf47944fc34e0789dbcc6",
    "bytes": 454
  },
  {
    "n": 1246,
    "h": "297f852265474b85c646597551bae104b7631707",
    "p": "data/plugins/opencode-usage.yaml",
    "sha": "93db023c005dc85077c4a0888d96990c5a152caa",
    "bytes": 423
  },
  {
    "n": 1247,
    "h": "6aa4cb1f269a09b66f0cf252997c2be5da28fe60",
    "p": "data/plugins/opencode-vacuum.yaml",
    "sha": "09499254040721fa1ae0bd04f6ba1d3fb7ab1109",
    "bytes": 415
  },
  {
    "n": 1254,
    "h": "8bfd89e071f95e00896f06e5bbf15a243886d1b4",
    "p": "data/plugins/tokendefrag.yaml",
    "sha": "6fd0bdd410d1e4087c2d9c602bca4b72874d27e3",
    "bytes": 587
  },
  {
    "n": 1252,
    "h": "dda5e7ebe7f785154c4b6074ba61abfd53ea2115",
    "p": "data/projects/suzhe-ai-pricing-mcp.yaml",
    "sha": "c559662a99e9629a83c078dcd036c332351b6f89",
    "bytes": 652
  },
  {
    "n": 1251,
    "h": "6c93e5f26914b1380f035bfea3e7bd5278fa5d98",
    "p": "data/projects/droid.yaml",
    "sha": "175eb10390f567f2ef0efed036c04f10d2df99e9",
    "bytes": 756
  },
  {
    "n": 1250,
    "h": "4c95b2e9b8adb848d10a4dd01eb9c3bdbe14ea42",
    "p": "data/projects/codecast.yaml",
    "sha": "72a997cd637058126bbf1a7ad4342e31eea41b1b",
    "bytes": 765
  },
  {
    "n": 1249,
    "h": "97353839ad6c6fce0c03c3f392836fa0356c498b",
    "p": "data/projects/boxfor.yaml",
    "sha": "be36ed930a90dc6a1c87771099341131105725f7",
    "bytes": 829
  },
  {
    "n": 1143,
    "h": "77b659184f50973e130b4e1605fb365148190f42",
    "p": "data/projects/suprsonic.yaml",
    "sha": "2596bcf1a88a3085b76eeaa75273b7f8135d33ca",
    "bytes": 661
  }
]
```

Trusted ledgerMap accepted 26 proposed delta records, separate one-record refresh, 21 prior records unchanged. No public actions or publication.

## 29 December — evening intake and contributor withdrawal (19:07 UTC)

203 distinct open PRs, 175 frozen originals + 28 open delta identities. 200 previous exact heads unchanged, three new #1255–#1257. #1252 was closed without merge by the submitting account xinyanghu7 at 14:46:12 UTC (GitHub PR and timeline confirmed); historical proposed row retained and excluded from current queue. Not an assistant/maintainer-applied closure, no disposition inferred. No author reason inferred.

### #1255 — docs: add Loop to projects

Needs format update and enhanced review. Tagged source pins OpenCode 2.4.3 Windows x64; author-reported simulated provider test, not independent runtime. Tagline 138 characters exceeds catalog max 120; installer explicitly unsigned, default Windows execution unsandboxed, account/exit isolation and encrypted mobile relay change/approval authority need review. Emerging-age priority separate.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1255) — Open exact head, reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068; sole regular added YAML, 657 bytes, blob 056d680256f7d840e8c14e333e26d5aad42eb81e read and rehashed. Trusted schema rejected this candidate; tagline 138 > 120; no acceptance.
- [repository-metadata](https://github.com/gouzikit/loop) — 101 stars; created Dec20 06:41:26Z; pushed Dec29 16:26:10Z; Apache-2.0, public unarchived. Age below 30-day threshold; current stable release Dec29 09:40:31Z. Tag v1.2.86 resolves to pinned revision.
- [docs](https://github.com/gouzikit/loop/blob/1f95c2da03872ff66325a019284a4c486b9090b5/README.en.md) — Tag explains unsigned installer, no default Windows sandbox, remote pairing modes and permission differences, provider and relay data flows. Encryption and containment are upstream claims.
- [source](https://github.com/gouzikit/loop/blob/1f95c2da03872ff66325a019284a4c486b9090b5/local/opencode-tool.js) — Pinned source declares OpenCode 2.4.3 and SHA-256 for official Windows ZIP and npm tarball; author describes a fake OpenAI provider test, not independently verified.

**Unsent draft:** Thanks for submitting Loop. Please shorten the tagline to at most 120 characters, specify Windows/OpenCode 2.4.3 scope, and clarify installer provenance, local sandbox, account/exit boundaries and relay permissions. The unsigned installer and sensitive authority need enhanced review; age priority is a separate policy decision.

### #1256 — docs: add overdeck to projects

Enhanced review and scoped license/permission wording needed. Tagged ACP probe explicitly classifies OpenCode 1.x/2.x and checks CLI flags, not independent host runtime. Root MIT; hosted-service source FSL-1.1-MIT. Linked machines, remote agent/session access, approvals, webhooks and opt-in auto-merge/merge trains need review; data schema passes.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1256) — Open exact head, reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068; sole regular added YAML, 752 bytes, blob 29827dff57e6e9da1f6e255ed9d9681cb4883fa3 read and rehashed. Trusted data-only individual and combined checks passed; no live merge/runtime.
- [repository-metadata](https://github.com/eltmon/overdeck) — 38 stars, created Jan18 16:57:08Z, pushed Dec29 19:00:23Z; public unarchived MIT root. Latest release Dec28 22:26:18Z. Meets ordinary age/stars/freshness priority; mixed license. Tag v0.102.2 resolves to pinned revision.
- [docs](https://github.com/eltmon/overdeck/blob/3a3d7cdd45bc563b8dc0c35d9f16cda6268d5765/README.md) — Tagged README describes issue pipeline, opt-in auto-merge, linked encrypted machines/session vault, sharing, MCP/bots/webhooks, hosted services separately FSL-1.1-MIT.
- [source](https://github.com/eltmon/overdeck/blob/3a3d7cdd45bc563b8dc0c35d9f16cda6268d5765/src/lib/acp/opencode-probe.ts) — Tagged source rejects unsupported major or ACP flag mismatch; recognizes 1.x and 2.x; does not establish full integration or all host versions.
- [docs](https://github.com/eltmon/overdeck/blob/3a3d7cdd45bc563b8dc0c35d9f16cda6268d5765/configuration/permissions.mdx) — Docs specify permission modes and unattended approval behavior for Claude/Codex; OpenCode authority independently unverified.

**Unsent draft:** Thanks for submitting Overdeck. Please distinguish the MIT control plane from FSL-licensed hosted services, note supported OpenCode ACP modes/versions, and clarify linked-machine/session data, approval and merge controls. We need enhanced review for those capabilities before listing.

### #1257 — docs: add diffler to projects

Scoped update/enhanced review. Tagged documentation pins Diffler release and OpenCode MCP setup, but exact tested OpenCode major and Events support unverified. Local MCP spans open repositories and supports comment edit/delete, project selection, source diff/read access; review only, no host or package runtime. Data schema passes.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1257) — Open exact head, reported base bb95bd0c806c0c3f7447b2b6ed06602c69539068; sole regular added YAML, 397 bytes, blob a8a1bd82a3344f64be92557e664af31a27c633c0 read and rehashed. Trusted data-only individual and combined checks passed; no live merge/runtime.
- [repository-metadata](https://github.com/matheusfillipe/diffler) — 64 stars; created Jun11 12:45:27Z; pushed Dec28 18:21:18Z; Apache-2.0, public unarchived. Latest release Dec28 18:20:39Z; ordinary priority thresholds met. Tag v0.26.0 resolves to pinned revision.
- [docs](https://github.com/matheusfillipe/diffler/blob/c21decc661c9b0d9045302c0ffaf0ed445a509e5/README.md) — Tagged setup includes local npx MCP proxy, optional direct Events connection and commands; global command download tracks main, not an immutable release.
- [docs](https://github.com/matheusfillipe/diffler/blob/c21decc661c9b0d9045302c0ffaf0ed445a509e5/docs/mcp.md) — Loopback MCP exposes review diff and cross-repo project discovery, edits/deletes comment threads, focus and walkthrough data, and publishes review.comment events. Scope, authentication and client authority need review.
- [manifest](https://github.com/matheusfillipe/diffler/blob/c21decc661c9b0d9045302c0ffaf0ed445a509e5/npm/diffler-mcp/package.json) — Manifest version 0.26.0, stdio to HTTP proxy; actual npm publication/provenance and runtime unverified.

**Unsent draft:** Thanks for submitting Diffler. Please add exact tested OpenCode major/version (including Events vs polling/proxy), a pinned installation path, and clarify local multi-repo data and comment-write permissions. We will review those boundaries alongside compatibility.

### Data-only receipts

Exact branch 427ca99e451dddfcdb9ade6a995d8ec559141186, main bb95bd0c806c0c3f7447b2b6ed06602c69539068. Actual Node 24.24.0, trusted baseline 206 YAML / 200 published IDs; #1255 rejected, #1256 and #1257 each 207/201; all 26 eligible open delta 232/226; combined with refreshed #1143 233/227. #1236 README-only and #1255 schema-invalid excluded. 138/138 maintenance tests passed. LedgerMap 29 historical delta records valid; 28 currently open. Prior 26 records retained byte-for-byte as objects. Exact head, Git blob, mode 100644 and SHA-1 independently checked; no contributor code executed, no live merge/runtime/security assessment.

```json
[
  {
    "n": 1225,
    "h": "20c63619f23a8ddb9326d8e2f513d76baecc16c4",
    "p": "data/projects/boxz-office.yaml",
    "sha": "234c65f3fb29df1418ee87e81685f9163059a74c",
    "bytes": 704
  },
  {
    "n": 1226,
    "h": "9494a0ba7e69c310ebb385ed4630f3a86d516f84",
    "p": "data/plugins/opencode-gemini-app.yaml",
    "sha": "cdf99ea912b7aa7a25d8c76d58cec3fe84e651cb",
    "bytes": 1143
  },
  {
    "n": 1227,
    "h": "5af5b787a197bd5de3fe5cf33d634fa5e8016afa",
    "p": "data/projects/moonglade.yaml",
    "sha": "b72eaed0ac961a015a9ff4679b3afde84c127f27",
    "bytes": 386
  },
  {
    "n": 1228,
    "h": "3ef2843faed6a51e1ae31322ef1e26baf8670e57",
    "p": "data/projects/coppice.yaml",
    "sha": "26bb4d17100a9301cff4b73d942d338a8b6f9bb0",
    "bytes": 698
  },
  {
    "n": 1229,
    "h": "d31d964ca6fa0f8809415c9fecc6eb8fa977fe2f",
    "p": "data/projects/lumiere.yaml",
    "sha": "1be2bf7a140f60b0aebdac3bc1e96f7f48fa0ab7",
    "bytes": 458
  },
  {
    "n": 1230,
    "h": "d4d1cadb42569949933a05437e505b79f2fe8050",
    "p": "data/projects/liebreich-mcp-compliance.yaml",
    "sha": "0eb0122c1856e18f2692ee6675fe0b17d1ecd307",
    "bytes": 748
  },
  {
    "n": 1231,
    "h": "bfc54d1233c8329d61b0777de4e5f5165e2f6d1e",
    "p": "data/plugins/patronus-security.yaml",
    "sha": "3722a1b64308162a6018faf5639ccd29cb0afd3c",
    "bytes": 1228
  },
  {
    "n": 1232,
    "h": "44d7c6ebc9bc5eccc4b320a5800f5db37ca39260",
    "p": "data/projects/openagentforum.yaml",
    "sha": "61931d46f526b438c23f03fdf173dceb8313fa6f",
    "bytes": 491
  },
  {
    "n": 1234,
    "h": "fd19e9f06d596f08d60c5a6bef805bfa5a0f8aec",
    "p": "data/projects/atomic-mail.yaml",
    "sha": "a49829a2b4615216957103313eae3b0e95c7cb07",
    "bytes": 468
  },
  {
    "n": 1235,
    "h": "6b2f978d15f620049388dc93fa3c849fe35c40b6",
    "p": "data/projects/tinyfish.yaml",
    "sha": "cad58cf45b4eff8ea7ed8f565d8668475c08de00",
    "bytes": 735
  },
  {
    "n": 1237,
    "h": "c1f7b2a9c43cfa875b18ad1db673cdf6fb9aee45",
    "p": "data/projects/runaiapi-mcp.yaml",
    "sha": "4b9e48b3751ff8c8b569c385b1fe34addd928c33",
    "bytes": 531
  },
  {
    "n": 1238,
    "h": "99843101ba774e956ac58928b48235b9ac10c9bc",
    "p": "data/projects/rma.yaml",
    "sha": "671fc063f38b9f64df9052f63fae920bda7006ec",
    "bytes": 720
  },
  {
    "n": 1239,
    "h": "d8b0d40e527ef8d66f1236edaba98ad40e0ad5c5",
    "p": "data/projects/kaeso.yaml",
    "sha": "eda4d2e8fdc1ffd2864297b21825e316e5be256e",
    "bytes": 401
  },
  {
    "n": 1241,
    "h": "cfb0e9e924ed28ced7041cdb1e3fef58f0677642",
    "p": "data/resources/a1lane-mcp.yaml",
    "sha": "0243c9db397dc81d27a83d8c3ae9f3043455922c",
    "bytes": 609
  },
  {
    "n": 1242,
    "h": "f18fd73e4f67fccd5e8c1a67b7e78775accf1cd1",
    "p": "data/projects/wireseal.yaml",
    "sha": "2910dd08557bf822cb77ee9ed46f620750369057",
    "bytes": 805
  },
  {
    "n": 1243,
    "h": "bc106ae274bbcdc1f1917c965b9cb18a96c6ba1e",
    "p": "data/plugins/quotemem.yaml",
    "sha": "235a3d33f1e321b353ad6476176e46e5de50c080",
    "bytes": 1005
  },
  {
    "n": 1244,
    "h": "1aa452bd85917897493b62e449005f84d0acf0b5",
    "p": "data/projects/dusk-bot.yaml",
    "sha": "f4ab7333eadd96a5cecd90d563ac8b824edf9139",
    "bytes": 540
  },
  {
    "n": 1245,
    "h": "1b581397e436b66f4cbff60e24b0e90950473431",
    "p": "data/projects/free-kilo-gateway.yaml",
    "sha": "2c59443d75fa78fafa5cf47944fc34e0789dbcc6",
    "bytes": 454
  },
  {
    "n": 1246,
    "h": "297f852265474b85c646597551bae104b7631707",
    "p": "data/plugins/opencode-usage.yaml",
    "sha": "93db023c005dc85077c4a0888d96990c5a152caa",
    "bytes": 423
  },
  {
    "n": 1247,
    "h": "6aa4cb1f269a09b66f0cf252997c2be5da28fe60",
    "p": "data/plugins/opencode-vacuum.yaml",
    "sha": "09499254040721fa1ae0bd04f6ba1d3fb7ab1109",
    "bytes": 415
  },
  {
    "n": 1249,
    "h": "97353839ad6c6fce0c03c3f392836fa0356c498b",
    "p": "data/projects/boxfor.yaml",
    "sha": "be36ed930a90dc6a1c87771099341131105725f7",
    "bytes": 829
  },
  {
    "n": 1250,
    "h": "4c95b2e9b8adb848d10a4dd01eb9c3bdbe14ea42",
    "p": "data/projects/codecast.yaml",
    "sha": "72a997cd637058126bbf1a7ad4342e31eea41b1b",
    "bytes": 765
  },
  {
    "n": 1251,
    "h": "6c93e5f26914b1380f035bfea3e7bd5278fa5d98",
    "p": "data/projects/droid.yaml",
    "sha": "175eb10390f567f2ef0efed036c04f10d2df99e9",
    "bytes": 756
  },
  {
    "n": 1254,
    "h": "8bfd89e071f95e00896f06e5bbf15a243886d1b4",
    "p": "data/plugins/tokendefrag.yaml",
    "sha": "6fd0bdd410d1e4087c2d9c602bca4b72874d27e3",
    "bytes": 587
  },
  {
    "n": 1143,
    "h": "77b659184f50973e130b4e1605fb365148190f42",
    "p": "data/projects/suprsonic.yaml",
    "sha": "2596bcf1a88a3085b76eeaa75273b7f8135d33ca",
    "bytes": 661
  },
  {
    "n": 1256,
    "h": "0ec0f5c9bdbd4666b6006e74f4f41f35165b54ea",
    "p": "data/projects/overdeck.yaml",
    "sha": "29827dff57e6e9da1f6e255ed9d9681cb4883fa3",
    "bytes": 752
  },
  {
    "n": 1257,
    "h": "240c1075e24f4fd9fbad4eac704227a78cce8183",
    "p": "data/projects/diffler.yaml",
    "sha": "a8a1bd82a3344f64be92557e664af31a27c633c0",
    "bytes": 397
  }
]
```

## 30 December — midday intake and separate security review

Complete three-page open observation: **207 unique open**, 175 frozen + 31 open listing delta (32 historical; #1252 contributor closure remains) + 1 separate security PR #1259. All 203 previous open heads unchanged; four new IDs. No duplicate or missing prior open identity. Source-only proposals; no PR actions. [Dependency review #1259](security-dependency-review-2026-12-30.md) is a separate priority gate, not an ordinary directory submission.

| PR | exact head | sole path / blob | outcome |
|---|---|---|---|
| [#1258 EverMe](https://github.com/awesome-opencode/awesome-opencode/pull/1258) | `d109a0e50a600916a573bfc42de6c845040a2a2d` | root `everme.yaml` / `27beccf4d39806c32a82505fdd1e8a854b5cda8a` (575 B) | Wrong path, excluded; enhanced memory/credential review |
| [#1259 js-yaml](https://github.com/awesome-opencode/awesome-opencode/pull/1259) | `7f9f87c882d5a4297abe53028cd497a742eb9e71` | `package-lock.json` | Independently verified, separate merge decision |
| [#1261 Orunbase](https://github.com/awesome-opencode/awesome-opencode/pull/1261) | `da5d6c148ea191d94194f84f6ef052a30daee0cb` | `data/plugins/orunbase.yaml` / `52df5376acef9599ac931a64afcbffb3b3d53e34` (472 B) | Data passes; V2 source, exact floor and hosted data/usage review |
| [#1262 Verre](https://github.com/awesome-opencode/awesome-opencode/pull/1262) | `0bb32c5f540374d07fdd0af6f79783cae73de274` | `data/projects/verre.yaml` / `4fce8d51134c4329be5e4c21eb890567c975c2f5` (748 B) | Data passes; GPUI claim contradicted by tagged Tauri/WebView docs; remote authority/log/signing review |

Exact pinned source findings and individual unsent re-review wording are saved in the three new [ledger records](../maintenance/pr-ledger/2026-12-25-delta-proposed.json). EverMe v0.33.29 documents global per-user shared memory and OpenCode MCP config; no exact host version. Orunbase source added after its last repository release, uses V2 SDK and MCP transform to insert the hosted endpoint while preserving same-name existing config; npm publication, submitted host floor, server read-only/role boundaries not verified. Verre v0.8.10 documents OS WebView/Tauri despite GPUI in submission, plus regular and management remote pairings, raw transcript wire logs and updater signing without commercial OS signing. Metadata thresholds met for all three; none automatically accepted.

The existing public catalog, original review records, workflow and PR states remain unchanged. The separate patch was tested against trusted code and incorporated only on the maintenance branch; no new merge authorization.

Actual Node 24.24.0, patched js-yaml 4.3.3: trusted baseline 206 YAML / 200 IDs; previous 27 overlays (including refreshed #1143) 233/227; #1261 and #1262 individually 207/201; both new eligible combined with previous 27 = 235/229. All overlay blobs rehashed from public Git PR heads with regular mode; invalid root #1258 rejected by path rule. All 32 delta proposals validate via `ledgerMap`, historical 29 objects unchanged. No candidate scripts or external package code from submissions executed. Full maintenance suite 138/138 on patched dependency. These are data-only results, not runtime/security certification or live required-check evidence.


## 30 December — evening intake

Complete three-page public open-PR observation: **207 unique open**, one new #1263 and one previously open frozen #1155 absent. All other 206 prior exact heads unchanged (including #1192 and #1093, which show updated timestamps). Direct PR #1155 lookup returned HTTP 404 through both public API and connector; no closure, merge, attribution or cause asserted. Preserve its historical proposal; do not record an applied outcome. #1259 remains open at the previously reviewed exact head, pending separate approval.

| PR | exact head | sole path / blob | proposed outcome |
|---|---|---|---|
| [#1263 Swarmi](https://github.com/awesome-opencode/awesome-opencode/pull/1263) | `8408c9dd0c22278ff2b17f45b3d2adf28228af25` | `data/plugins/swarmi.yaml` / `90d8f2e7404b402c49088a7eef0b0e14184ecbc1` (1343 B) | Data passes; enhanced review for V2 exact host evidence, configurable model data destinations, approval threshold and command-driven commit scope. New repo/1 star/no tags; ordinary priority thresholds not met, no automatic rejection. |

See the appended [proposed ledger](../maintenance/pr-ledger/2026-12-25-delta-proposed.json). Pinned source `d8ca8792a0ad3bde91b4171c41ac4181f57ce55b` declares `@opencode/plugin ^2.7.0`; reviewer sessions receive change-set text, model selection is configurable, and the command workflow includes a commit step after configured review requirements. Missing verdicts may count as missing rather than an unconditional failure. Permission and cleanup claims are source observations, not proof of isolation. Exact host(s), model data handling and scope of commit authorization not runtime-tested.

Actual Node 24.24.0, trusted branch with js-yaml 4.3.3, baseline intake 206 YAML / 200 IDs, individual overlay 207/201; 138/138 maintenance tests passed. New 33-record delta ledger validates, prior 32 objects unchanged. Combined historical overlays were not repeated this session. No submitted code run, no public catalog or workflows changed, no PR state/action, all replies unsent.

## 31 December — midday intake and review-ready refresh

Two complete three-page public open snapshots agreed: **210 unique open**, three additions, no missing or changed head among the previous 207. This reconciles 174 still-open frozen identities (original 175; #1155 absent since last observation), 35 still-open listing deltas (36 historical proposed records; #1252 previously contributor-closed), plus separate security PR #1259. The prior branch and public main were unchanged at intake. No claim of gross arrivals or applied reviewer decisions.

| PR | exact head | sole path / blob | proposed outcome |
|---|---|---|---|
| [#1264 BLACKICE Skills](https://github.com/awesome-opencode/awesome-opencode/pull/1264) | `0d32189f6bf46d96f22f937d5f1bc5e6aeb2882b` | `data/resources/blackice-skills.yaml` / `303d2748f439957bb2a0ebaee4bfd007b058a98b` (589 B) | Tagged provenance confirms 156 claim for v3.0.28, default source now 159/v3.0.29; version drift and portable agent instruction/permission review. |
| [#1267 GoModel](https://github.com/awesome-opencode/awesome-opencode/pull/1267) | `e0591fa38076a1980e9bfcdfb5832c6ce02e9e29` | `data/projects/gomodel.yaml` / `8ed4055fceb503b639399038bbec02b9fb44e724` (579 B) | v0.2.16 guide documents author-tested OpenCode 2.5.1; body logging default on, retention, provider keys, failover and soft spending limits require enhanced review. |
| [#1268 Lean Spec Kit](https://github.com/awesome-opencode/awesome-opencode/pull/1268) | `1e608e84f2da60eee7fa3a85cff504257c586551` | `data/resources/lean-spec-kit.yaml` / `9f1d8ddf46003520fe8a9658a5f1647373083b7e` (942 B) | Project scope versus global install; v1.3.1 opt-in scheduled agent runner pins OpenCode 2.4.3, trusted root orchestrator and unprivileged verification, needs credential/egress/push and permission review. |

Pinned upstream sources and unsent re-review wording are in [36 proposed ledger records](../maintenance/pr-ledger/2026-12-25-delta-proposed.json). All three need updates/enhanced review; BLACKICE and Lean Spec Kit are below ordinary age/traction priority, not rejected for it. GoModel reports author validation, not independent runtime evidence; default request body logging with 30-day retention and soft budgets are distinct from claims of privacy, security or hard spending guarantees. Lean Spec Kit template opt-in automation is separately scoped from the plain skill; no sandbox guarantee or workflow activation. BLACKICE tagged manifest is source evidence and not proof all checksums, host behavior or safe installation were verified. No submitted skill or code was run.

Independent exact data file blobs and regular modes checked at three PR heads. Actual trusted Node 24.24.0 with js-yaml 4.3.3, lifecycle scripts disabled for reviewed lockfile install: baseline 206 YAML/200 IDs; each candidate 207/201, all three combined 209/203. Combined historical overlays not repeated. Full trusted maintenance suite 138/138 passed, ledger schema validates 36 rows, first 33 deep-equal to prior. Public README/registry, active workflows, main and PR states untouched. #1259 still awaits separate merge authorization.

## 1 January — midday intake and editorial correction

Two complete public three-page captures agree on **213 unique open**, all 210 prior reviewed current exact heads unchanged, three new. 174 still-open frozen identities + 38 still-open listing deltas (39 historical proposals, including one URL-only correction) + separate security PR #1259. #1155 absent and #1252 historical contributor closure unchanged. No applied outcome or gross intake inference.

| PR | exact head | sole path / blob | proposed outcome |
|---|---|---|---|
| [#1271 ATILLAYALCIN_AI_OS](https://github.com/awesome-opencode/awesome-opencode/pull/1271) | `afb124c869aac2670cc9f5baec9e73048209235c` | `data/agents/atillayalcin-ai-os.yaml` / `0f10cb58fbe4ccc61dcb509e9e5a5b64140088a4` (1260 B) | Needs update/enhanced review; global target collision replacement, config backup/edits, dashboard request boundary and exact V2 evidence. |
| [#1272 KRouter](https://github.com/awesome-opencode/awesome-opencode/pull/1272) | `091e54fc831e286a20003a13e6f20f42be52a835` | `data/projects/krouter.yaml` / `f0271fb9b5263197f7d7daff5922769412cfd43c` (670 B) | Needs update/enhanced review; active MCP vs hooks, default persistent stdio writes/commits, local gate vs remote/host reader and exact host evidence. |
| [#1274 Kranz URL](https://github.com/awesome-opencode/awesome-opencode/pull/1274) | `7bfcdbc960f9c2fd52fe708bbb52b90e6c18eaee` | `data/projects/kranz.yaml` / `705ce17b6ed99a98f4ac445412f4b8c37b00fb2e` (561 B) | Ready for ordinary editorial review, homepage-only change; old deep link redirects to new and exact guide renders. No new catalog ID or package/safety approval. |

The [39 proposed ledger records](../maintenance/pr-ledger/2026-12-25-delta-proposed.json) preserve the first 36 exactly as prior objects. Tagged source v520.0.0 and v4.0.3 plus npm/PyPI metadata observed, not verified distributions or host runtime; no submitted code executed. On #1271, the source installer removes colliding targets before replacement; no actual user-file loss observed. Dashboard loopback bind does not establish caller isolation. On #1272, source enables note/correct/learn writes by default over stdio and documents optional remote gate; offline retrieval does not mean hosted reader cannot receive retrieved notes. The #1274 URL correction is distinct from enhanced review and leaves the published catalog intact pending explicit approval.

Actual Node 24.24.0, reviewed lock js-yaml 4.3.3, npm lifecycle scripts disabled: trusted baseline 206 YAML; #1271 and #1272 individually 207; #1274 replacement 206; all three combined 208. Exact regular Git blob modes and hashes verified; 138/138 full maintenance suite passed. Ledger schema valid, previous objects unchanged. Historical combined overlays not repeated. OpenCode [2.7.0 changelog](https://opencode.ai/changelog/v2.7.0) moves standalone webfetch to Code Mode fetch() while retaining the permission name; future interception claims need pinned actual behavior evidence, not permission-name or load-only tests. No installed version tested, no PR state, public catalog, workflow or main changed. #1259 still pending separate merge authorization.

## 1 January — evening intake

Two complete non-atomic three-page public observations agree on **214 unique open** and exact heads; all previous 213 unchanged (including #1259 and #1272), sole new #1275. 174 still-open frozen identities + 39 still-open listing deltas (40 historical proposals, including one URL-only correction) + separate #1259 security PR. No applied disposition or gross arrival inference.

| PR | exact head | sole path / blob | proposed outcome |
|---|---|---|---|
| [#1275 analyst.ai MCP](https://github.com/awesome-opencode/awesome-opencode/pull/1275) | `408223abacdef144b10122a6f41364371420c08b` | `data/projects/analyst-ai-mcp.yaml` / `d302dadc9f9dcba817e22b04fa3f15b6e5c3cc72` (443 B) | Needs update/enhanced review: metadata-only MIT repository vs hosted service/CLI licensing, no exact OpenCode test, named private-host bridge, APK/session data transfer and credit/start confirmation boundaries. |

Pinned [upstream metadata and docs](https://github.com/AnalystAIlab/analyst-ai-mcp/blob/f7db854de0dae9fdcace13cedf35c809e716279e/README.md) (0 stars, created Dec 31) explicitly separate hosted server from public metadata. [CLI 0.5.6 metadata](https://registry.npmjs.org/@analyst-ai%2fcli/0.5.6) has Node >=22 and no license field. Downloaded the exact published tarball; SHA512 matches registry integrity. Static inspection only (no package install/execution, service, credentials or spend): line.mjs names host/port pairs for the private WebSocket bridge; mcp.mjs filters optional scoped app session state and sends APK to storage before starting a scan, apk.mjs can continue upload if pre-estimate unavailable or certain refusals. Do not treat credit quote as authorization for data transfer or vendor mitigation as independent security assurance. Hosted service behavior, retention, spend and actual OpenCode compatibility remain unverified. Ordinary traction/age priority not met, not grounds for automatic rejection. [40 proposed ledger records](../maintenance/pr-ledger/2026-12-25-delta-proposed.json) preserve first 39 exactly as objects; no action or reply sent.

Actual trusted Node 24.24.0, js-yaml 4.3.3, npm lifecycle scripts disabled: baseline 206 YAML/200 IDs, one data overlay 207/201 passed exact blob and mode plus schema and full bounded catalog load. Full maintenance suite 138/138 passed; previous 39 ledger objects deep-equal and current 40-record ledger schema valid. Combined historical overlays not repeated. No public catalog, main, workflow, PR-state or contributor changes. #1259 separate merge approval remains pending.
