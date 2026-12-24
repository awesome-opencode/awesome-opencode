# P2 pilot: ten proposed backlog decisions

**Decision packet, not authorization.** Re-observed on 24 December 2026. Every PR remains open; all exact heads match the [prior proposed head-pinned ledger](https://github.com/awesome-opencode/awesome-opencode/blob/c211405a804f58e9ff827f854ab19625e9885832/maintenance/pr-ledger/2026-12-24-proposed.json). No comments, closes, merges, approvals or contributed code execution. Proposed messages below are **unsent**. A closure for duplicate or capacity is not a rejection; insufficient evidence is not abandonment. A V1-specific contribution may still be useful, and no compatibility finding is a security endorsement.

## Exact snapshot

| PR | Head SHA | Contributor | Changed paths (all one file) | State |
|---|---|---|---|---|
| [#1019](https://github.com/awesome-opencode/awesome-opencode/pull/1019) | `6e5f4baa1f01ddabb88145d2aa239610186b6b89` | linjz3376 | `README.md` | open |
| [#1066](https://github.com/awesome-opencode/awesome-opencode/pull/1066) | `62fcb9429be39e403a37c7a1c082ee2e9345f0ca` | linjz3376 | `data/plugins/opencode-qqbot.yaml` | open |
| [#1026](https://github.com/awesome-opencode/awesome-opencode/pull/1026) | `467e4411ae526376c5a5f85f469b43a8d81aae59` | vshulcz | `README.md` | open |
| [#1037](https://github.com/awesome-opencode/awesome-opencode/pull/1037) | `f479afc8a8c3d41aa4cd9389fabe0e3ebc70f69c` | ddopplereffekt | `README.md` | open |
| [#1119](https://github.com/awesome-opencode/awesome-opencode/pull/1119) | `4af431aec02f610133fdc385057d86454dfa3e55` | TomK32 | `README.md` | open |
| [#1058](https://github.com/awesome-opencode/awesome-opencode/pull/1058) | `698643a4b928a3e1055c4605c45b22cb76e95a45` | azmartone67 | `data/resources/dc-hub.yaml` | open |
| [#1158](https://github.com/awesome-opencode/awesome-opencode/pull/1158) | `f0ef00332725e0570c86d75c34cf5f78914584fc` | william-ricchiuti | `data/plugins/opencode-goal-plugin.yaml` | open |
| [#1029](https://github.com/awesome-opencode/awesome-opencode/pull/1029) | `1786382c04bd02a587d4646a7958fb33f04ca0f9` | Blind-Striker | `data/projects/opencode-sdk-dotnet.yaml` | open |
| [#1113](https://github.com/awesome-opencode/awesome-opencode/pull/1113) | `ecd78d23651e1265807d36e0150a391d9290accb` | warc0s | `data/plugins/opencode-permission-reviewer.yaml` | open |
| [#1009](https://github.com/awesome-opencode/awesome-opencode/pull/1009) | `aa4e00b24fb7a4ae8317326af869d11e1465fd34` | vincentkoc | `data/plugins/tokenjuice.yaml` | open |

Current policy from [contributing.md at main bb95bd0c](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/contributing.md): add valid YAML rather than edit generated README; repo unarchived with commit within 90 days; 25 stars and 30-day age guideline. Prior same-day triage found #1066/#1019 and #1058 below traction threshold and #1158/#1029/#1113/#1009 above both age and stars threshold. Recheck exact live metrics at eventual decision; current GitHub metadata lookup verified source identity/tip, but not exact count. Historical threshold is not an approved exception/closure policy. Do not change a contributor's branch or history without authorization.

All six candidate new YAML entries have the four required fields and tagline length 59–93 (max 120); observed patches each add just the one expected path. This is static field/path screening, **not** a trusted merged-catalog validation pass or a content/security approval. The published 200-item registry has none of the candidate new entries, but does contain deja's unchanged description. Verify complete candidate merged tree and fresh identity/relevance/artifact evidence before acceptance.

## #1019 and #1066 — one contribution, retain the YAML PR

**Proposed:** #1019 duplicate/supersede by #1066, with one closure only if explicitly approved; #1066 remains open for enhanced review / possible policy exception (not accepted, rejected, or closed).

Both by linjz3376 and exact same repo/npm package; #1019 hand-edits generated README, #1066 is the actual one-record data/plugins submission. [Source v0.3.33 README](https://github.com/linjz3376/opencode-qqbot/blob/9e7bf1ad14e39dde3db50047d641d50dc6c7b27a/README.md), [native V2 entry](https://github.com/linjz3376/opencode-qqbot/blob/9e7bf1ad14e39dde3db50047d641d50dc6c7b27a/src/plugin-entry.ts), [manifest](https://github.com/linjz3376/opencode-qqbot/blob/9e7bf1ad14e39dde3db50047d641d50dc6c7b27a/package.json). Current source specifically targets OpenCode V2 and official QQ bot API. It exposes mobile prompts, permission approvals, file/voice/document transport and autonomous process/watchdog actions. No verification of actual auth, user separation, approval semantics, file boundaries, or distribution artifact. No safe/service-compliant guarantee. Prior traction under 25; recheck and apply agreed policy before deciding whether to invite a narrower listing or leave pending. The duplicate can be consolidated without prejudice to #1066.

**Unsent #1019 draft, conditional on approval to consolidate:**

> Thanks for submitting QQ Bot, and sorry for the long wait. You also submitted the same project in #1066, which uses the source YAML we generate the README from. We'd like to keep the discussion and review together there so neither submission is lost. This is a request to supersede the duplicate, not a rejection of the project or a decision on #1066.

**Unsent #1066 draft:**

> Thanks for taking the time to submit the YAML version, and sorry we've left this waiting. The V2 integration is relevant. Because it bridges chat, files and permission approvals outside OpenCode, we'd like a more focused description of its supported version and documented access boundaries, and then to review it under the updated catalogue criteria. We can keep this PR as the canonical submission; please let us know if the install/release target has changed.

## #1026 — preserve author correction by porting to source

**Proposed:** needs_update, maintainer-owned source correction or invite author revision; don't close as duplicate/obsolete before a real port lands.

The current [deja source YAML](https://github.com/awesome-opencode/awesome-opencode/blob/0a26e78d9285d7b63893d5eabf1eb857b26d21fc/data/plugins/deja.yaml) still describes five named agents plus fifteen more. PR body initially said 43, [author follow-up](https://github.com/awesome-opencode/awesome-opencode/pull/1026#issuecomment-7215254442) says 53; actual README patch says five named plus forty-seven more (52 if read literally). The [current pinned upstream README](https://github.com/vshulcz/deja-vu/blob/4ca8d1f436eaae3103004ce87e24b36d587deb35/README.md) says 55 supported harnesses, with the explicit caveat one encrypted transcript source does not provide transcript ingestion. The [current integration source](https://github.com/vshulcz/deja-vu/blob/4ca8d1f436eaae3103004ce87e24b36d587deb35/extensions/opencode/server.js) supports both host adapters; audit already distinguishes privacy of cross-agent history. Recommend unnumbered or explicitly dated "supports 55 harnesses with varying ingestion support", no unqualified claim all transcripts are ingested; update description of network/embedding optional features separately. README-only edits will be overwritten by generator.

**Unsent draft:**

> Sorry this update has been sitting for so long, and thanks for coming back with a newer count. The README comes from data/plugins/deja.yaml, so we'd like to carry your correction into that source instead of merging a generated-file edit. The upstream README now lists 55 harnesses, with an ingestion caveat for one of them. A description that points to your current support matrix will age better than a hard-coded number. We can port that or review a revised YAML submission here; your contribution hasn't been lost.

## #1037 and #1119 — real shared generator bug

**Proposed:** needs_update / maintainer fix, consolidate as two reports of one bug once the generator repair is reviewed and deployed; retain attribution and recognition, don't close while only a branch prototype exists.

[Main template at bb95bd0c](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/scripts/utils/template.js) interpolates raw multiline descriptions into an HTML block. Both diffs remove the raw blank lines (#1037 also indents several continuation lines); #1037 eight hunks, #1119 fifteen. [Maintenance template](https://github.com/awesome-opencode/awesome-opencode/blob/0a26e78d9285d7b63893d5eabf1eb857b26d21fc/scripts/utils/template.js) calls [literal renderer](https://github.com/awesome-opencode/awesome-opencode/blob/0a26e78d9285d7b63893d5eabf1eb857b26d21fc/scripts/utils/presentation.js) with multiline mode, which substitutes explicit line breaks and escapes editorial values. Actual Node ran both exact trusted template functions using four published registry descriptions as in-memory data, not PR code:

| Entry | Main blank lines | Maintenance blank lines | Repository href preserved |
|---|---:|---:|---|
| deja | 3 | 0 | yes |
| CommandCode | 1 | 0 | yes |
| LiteLLM | 1 | 0 | yes |
| RAG | 1 | 0 | yes |

This verifies output shape and link preservation, not live GitHub visual rendering. Existing branch renderer addresses the cause; actual activation, production README publication, and visual link check remain separate. No reason to ask both contributors to do our generator repair again.

**Unsent #1037 draft:**

> Thanks for tracing the broken links to the blank lines, and sorry the fix has been waiting. You're right about the underlying rendering issue. The README is generated, so the lasting fix needs to live in the template rather than in each generated entry. We have a branch repair and verified that the affected descriptions no longer emit blank lines into the blockquote while preserving their links. We'll review and check the published view before treating this as resolved. Your report is useful and we're tracking it alongside #1119.

**Unsent #1119 draft:**

> Thank you for finding the escaped blockquote entries, and apologies for the delay. This matches the underlying generator bug reported in #1037. We've reproduced the bad output and have a branch-level repair that preserves the links without the blank lines. We'll still check the live rendered README when the generator change is ready. There's no need for you to re-edit the generated file just to preserve this fix.

## #1058 — canonical source moved, service not declared obsolete

**Proposed:** needs_update, source relocation and scope clarification; keep open. Do not infer dead project from archived GitHub mirror.

[Archived GitHub README at 753bcd66](https://github.com/azmartone67/dchub-mcp-server/blob/753bcd66890ba3cc4000a8199c2f762f28c7c035/README.md) explicitly points to [GitLab project](https://gitlab.com/azmartone671/dchub-mcp-server) (observed project ID 89688555) which is public and [current main README](https://gitlab.com/azmartone671/dchub-mcp-server/-/raw/main/README.md) documents the live service. GitLab immutable source/release pin not established through the available public views. General MCP registration appears relevant; don't infer V2-only from submitted config without separate proof. Current service docs describe optional credential creation, paid actions, introductions/data sharing, distinct licensing and telemetry. No service endpoint called, account made, or data pulled. Prior GitHub star threshold was below; moving hosts may invalidate simple GitHub star evaluation, and repo created date should not erase original history. Review policy exception and current canonical license/host/version evidence separately.

**Unsent draft:**

> Thanks for the submission and your follow-up, and sorry for leaving it unanswered. I see the GitHub copy has now been archived and the source moved to GitLab. We'd like to review the current project rather than mark it obsolete. Could you update this YAML to the new canonical repository and link a current versioned OpenCode setup plus a short note on which features are read-only versus account- or payment-dependent? That will let us review the resource and its access requirements on the same basis as the rest of the catalogue.

## #1158 — useful niche beyond built-in goal; revise before review

**Proposed:** needs_update / priority review as current specialized niche with maintenance status, not an obsolete closure.

Submission already discloses built-in /goal as of [OpenCode v2.2.1](https://github.com/anomalyco/opencode/releases/tag/v2.2.1). [Tagged v0.11.4 source](https://github.com/william-ricchiuti/OpenCode-goal-plugin/blob/1ae8144a503dfdc8574694cd7ad9e4b5554280d2/src/goal-plugin.js) binds V1 server and V2 setup. [Tagged docs](https://github.com/william-ricchiuti/OpenCode-goal-plugin/blob/1ae8144a503dfdc8574694cd7ad9e4b5554280d2/README.md) describe specialty multi-goal/limits, independent verifier and default collision with built-in command. [Current upstream source docs](https://github.com/william-ricchiuti/OpenCode-goal-plugin/blob/ea07e7e504f44a797f21dfcec3e868c07ec6a523/README.md) explicitly clarify independent verifier is opt-in/off by default. Therefore make it visible as maintenance-only alternative with opt-in independent verification; never imply that installing guarantees verified completion, and mention overlapping command behavior. Autonomous continued work, costs, verifier permissions and limits need enhanced review. Prior admission criteria met. Author reports host tests, no independent runtime.

**Unsent draft:**

> Thanks for explaining the built-in /goal overlap up front, and sorry we've kept this waiting. The verifier, limits and goal sequencing make a useful niche even after the native command arrived. Could we make two points clearer in the listing: independent verification is optional/off by default, and the plugin can overlap the native /goal command? That would let us review it as a maintained-for-fixes alternative without confusing new V2 users. We appreciate the explicit maintenance disclosure.

## #1029 — strongest straightforward current project candidate

**Proposed:** ready_for_review; first acceptance candidate after trusted merged-catalog validation, identity/policy check and maintainer approval. Not yet approved or merged.

[Source v2.1.1 actual hosting implementation](https://github.com/opencode-dotnet/opencode-sdk-dotnet/blob/6b140040b684a45659f6991f42fcff1d020ec913/src/OpenCode.Sdk/Hosting/OpenCodeServer.cs) and [tag README](https://github.com/opencode-dotnet/opencode-sdk-dotnet/blob/6b140040b684a45659f6991f42fcff1d020ec913/README.md) support unofficial typed external V2 server SDK. [NuGet observed version 2.1.1](https://www.nuget.org/packages/OpenCodeDotNet.Sdk/2.1.1) docs correspond to OpenCode 2.4.3 pin; [extensions observed version 2.1.0](https://www.nuget.org/packages/OpenCodeDotNet.Sdk.Extensions/2.1.0) uses 2.4.1. [Current source README](https://github.com/opencode-dotnet/opencode-sdk-dotnet/blob/87cca2ab2b9e0c775ebd3c7a5495cc292fae7816/README.md) now pins 2.6.7 and [version support docs](https://github.com/opencode-dotnet/opencode-sdk-dotnet/blob/87cca2ab2b9e0c775ebd3c7a5495cc292fae7816/docs/guide/versioning-and-support.md) specify one upstream release per SDK release, broader compatibility not independently guaranteed. No NuGet binaries downloaded/installed. YAML accurately states V2-only and unofficial; retain variant-specific version note or avoid numeric stale claims. SDK permissions, PTY and server-launch contracts need scoped review (not open-source security endorsement).

**Unsent draft:**

> Thanks for the .NET SDK submission, and sorry about the wait. The V2 server API focus and unofficial status are clear, and the listing is in the right YAML shape. We've also found the versioned NuGet packages. Since the SDK tracks particular OpenCode releases, we'll keep the text focused on V2 and its documented release-specific pin rather than promise that every V2 version works. This is ready for the next maintainer review after the remaining validation checks.

## #1113 — sensitive permission reviewer, enhanced review first

**Proposed:** needs_update / enhanced review, not routine ready-to-merge and not rejection. Obtain explicit maintainer decision on catalog policy for permission-modifying agents.

[Tagged v2.6.1 README](https://github.com/warc0s/opencode-permission-reviewer/blob/68bac1c144b04421fbc029a740d79c435b4aaadb/README.md) documents V1 >=1.18.29 <2 and V2 >=2.0.3 <3 (author reports 1.19.6/2.5.1), [actual dual entrypoint](https://github.com/warc0s/opencode-permission-reviewer/blob/68bac1c144b04421fbc029a740d79c435b4aaadb/src/index.ts) binds native server/setup. Documentation describes a reviewer that may convert a pending human ask into allow/deny/escalate, with bounded context, provider integration and audit. This is specifically authority-bearing, not a neutral UI. Author documents decision parsing, trust precedence, failure behavior and manual default; those claims need enhanced independent review. Assess when auto-allow permitted, escalation/failure behavior, policy provenance, preserving explicit user denial, visibility and data sent to reviewer, provider trust/cost, out-of-scope behavior. Do not publish abuse examples or imply permission policy may be bypassed. No credentials or model requests used.

**Unsent draft:**

> Thanks for submitting this, and sorry we haven't got back to you sooner. We can see the V1/V2 integrations in the current source. Because the plugin reviews and may resolve human permission prompts, we want to give it a more careful review than an ordinary extension. Could you point us to the version-pinned docs/tests for policy precedence, the cases requiring human approval, failure behavior, and what session evidence is sent to the reviewer? That's about getting the scope and representation right, not a rejection of the project.

## #1009 — unusually good version-specific submission

**Proposed:** ready_for_review after same trusted candidate validation and scoped tool-output review. The contributor transparently stated where their tests did not demonstrate V2 support, which is precisely the sort of version evidence a curated list should reward.

[Tagged 0.11.2 V2 integration contract](https://github.com/vincentkoc/tokenjuice/blob/899a154135eea93f85bcf3257eba22fa978099b7/docs/opencode-v2-integration.md), [V1 fixture source](https://github.com/vincentkoc/tokenjuice/blob/899a154135eea93f85bcf3257eba22fa978099b7/scripts/opencode-e2e.mjs) and [V2 fixture source](https://github.com/vincentkoc/tokenjuice/blob/899a154135eea93f85bcf3257eba22fa978099b7/scripts/opencode-v2-e2e.mjs) inspected (not run). Contributor reports V1.19.6 and V2.0.18 passing with local model endpoint, while V2.4.2 installed but failed to compact delivered model output. [Tagged 0.11.3 support docs](https://github.com/vincentkoc/tokenjuice/blob/e07ec80caf62dcb3b59c77a7f843a04a4992f83d/docs/opencode-v2-integration.md) still pin 2.0.18. [Current default-source support docs](https://github.com/vincentkoc/tokenjuice/blob/66865a8f4d9e24db69464d881740031411e97462/docs/adapter-support-matrix.md) report CI at 2.6.6 but that is not proof of current published 0.11.3 behavior. Keep listing's existing precise host qualification until a new matching release is established; optionally replace unpinned install command with exact verified package revision if appropriate. Tool-output transformation and failed/raw/exact output guarantees require separate review, even with strong author-supplied evidence.

**Unsent draft:**

> Thank you for including the actual model-delivery test results, especially the V2.4.2 case that didn't compact despite being installed. Sorry this has waited so long. The narrow 2.0.18 claim is much more useful than a blanket V2 badge, and the versioned sources still support that wording. We can see newer compatibility work on main too; we'll keep the published release claim separate until that has a matching package/test receipt. This looks ready for the next maintainer review.

## Decisions needed from Lucas / maintainers

1. Agree the threshold/exception policy, especially for #1066/#1058, and explicit enhanced-review policy for extensions that can send messages, approve permissions, change files, run autonomous sessions, move money, or export prompt/session data.
2. Approve specific contributor messages and any exact resulting mutations before posting or acting. This packet contains drafts and proposals only. Close #1019 as duplicate only with #1066 kept as canonical open review; delay #1026 and #1037/#1119 closure until the actual credited fix lands, with fresh evidence and contributor clarity.
3. #1029 and #1009 are strongest initial ready-for-review acceptance candidates. Review the exact current heads in trusted full-catalog validator, current policy and source/artifact identity; then separately approve merge. #1158, #1058, #1113 and #1066 need concrete updates/review, not mass closure.
4. Maintain ledger reason and reopening path; if head/state/evidence changed, skip and re-review. No contributor-facing claim that implementation was tested, secure, accepted or published unless supported.

## Governance calibration: traction is not reviewer capacity

The proposed ledger has 52 records with `reason_code: review_capacity`; all 52 derive from the earlier `DEFER_TRACTION` classification. This is not independent evidence of unavailable reviewer time, nor an obsolete-project finding. Hold every such record pending an explicit maintainer decision on whether traction thresholds and exceptions should remain, and separate any future genuinely capacity-based decision from this historical bucket. Do not silently relabel these as reviewed or approved, or automate closure on this basis.

An instructive calibration is [#427](https://github.com/awesome-opencode/awesome-opencode/pull/427), exact observed head `834471582f7229858e19419d5c718486f8ccf97e`, the older June submission for CLAUDE.md integration. Its [pinned upstream README](https://github.com/uwuclxdy/opencode-claude-md/blob/4dc3ce485e14cdd4c2306bec51cad7c9a8668070/README.md) was read during initial triage and now describes OpenCode V2 as a requirement. Prior traction deferral does not make it obsolete, nor does V2 support make it accepted. This is a separate policy calibration case, not an eleventh completed pilot review; recheck source, eligibility, head and current contributor-facing evidence before any decision.
