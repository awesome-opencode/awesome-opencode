# Open PR review index — 24 December 2026

**Proposed only.** This index covers the 175 PRs open at the original exact-head snapshot (security PR #1202 merged separately). Every case has an evidence packet and an unsent contributor reply. No maintainer approval, public PR state change, installation, independent runtime validation or malware-free assurance is implied. The public catalog remains unchanged. Recheck heads and policy before any action. The source packets are authoritative; this summary is not input to the action planner.

[Roadmap](MAINTENANCE-ROADMAP.md) · [Maintainer policy proposal](MAINTAINER-POLICY-PROPOSAL.md) · [Machine-readable index](../maintenance/pr-ledger/2026-12-24-detailed-review-index.json) · [Original snapshot](../maintenance/pr-ledger/2026-12-24-head-snapshot.json)

## Proposed disposition counts

| Category | Count | Meaning |
|---|---:|---|
| Candidate for next review | 21 | Source evidence justifies another review stage, not approval; six are conditional emerging-lane suggestions. |
| Scoped changes requested | 68 | Specific documentation, compatibility, metadata, packaging or scope changes needed; secondary gates may apply. |
| Enhanced review required | 34 | Additional permission, privacy, provenance, cost, external-effect or safety review before advancing. |
| Policy / eligibility hold | 43 | Unresolved admission, provider access, license, traction or other policy question. Not an abandonment or capacity finding. |
| Existing listing correction | 5 | Proposed edit to an existing catalog item; no edit applied. |
| Generator/source fix | 3 | Generated-output complaint should be resolved at source or generator, retaining contributor credit. |
| Duplicate proposal | 1 | Proposed duplicate disposition only; canonical review remains open. |

All 52 initially traction-screened submissions (including the pilot's canonical #1066) were individually reviewed. A traction flag is not a reviewer-capacity determination or reason to automatically close. Six next-review rows in the traction packets depend on the proposed emerging exception lane; additional conditional candidates remain policy holds. Mixed review flags are retained separately in JSON and in the detailed packets. These counts are mutually exclusive primary proposed labels, not final dispositions.

## Candidate for next review

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#427](https://github.com/awesome-opencode/awesome-opencode/pull/427) · `83447158` | V2-native source and author fixture support emerging review; instruction file/context boundaries require separate scrutiny. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#852](https://github.com/awesome-opencode/awesome-opencode/pull/852) · `1acddae8` | Tagged V2 TUI v0.2.0 pins SDK/author-tested host 2.0.27; keep beta-version and storage scope explicit. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1009](https://github.com/awesome-opencode/awesome-opencode/pull/1009) · `aa4e00b2` | Transparent version-specific evidence; preserve limits. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1012](https://github.com/awesome-opencode/awesome-opencode/pull/1012) · `110635f4` | Tagged portable style resource includes OpenCode instructions configuration supported in V2 schema, but host loading is unverified. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1021](https://github.com/awesome-opencode/awesome-opencode/pull/1021) · `67eda1e3` | Pulse TUI integration distinct from parent release; package identity outstanding. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1029](https://github.com/awesome-opencode/awesome-opencode/pull/1029) · `1786382c` | Strong current project candidate; trusted validation before acceptance. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1033](https://github.com/awesome-opencode/awesome-opencode/pull/1033) · `de1ad657` | Homie V2 setup source; published npm identity and threshold recheck. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1056](https://github.com/awesome-opencode/awesome-opencode/pull/1056) · `a2302d04` | Prismantis v0.48.1 pinned subdirectory, explicit V2.2.5+. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1061](https://github.com/awesome-opencode/awesome-opencode/pull/1061) · `956accfa` | Astronomical V2.3+ local Apple Silicon provider; npm pin outstanding. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1075](https://github.com/awesome-opencode/awesome-opencode/pull/1075) · `be151217` | Scoped V1.19.6 author fixture; enhanced review remains required. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1087](https://github.com/awesome-opencode/awesome-opencode/pull/1087) · `ead21c98` | Dedicated OpenCode portable files, not runtime test. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1111](https://github.com/awesome-opencode/awesome-opencode/pull/1111) · `c328deb9` | Scoped skills support; V2 not runtime verified. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1131](https://github.com/awesome-opencode/awesome-opencode/pull/1131) · `66f0f1ff` | Explicit standalone OpenCode skill; V1/V2 file scope; ordinary review only. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1134](https://github.com/awesome-opencode/awesome-opencode/pull/1134) · `abc92ed5` | Explicit local stdio MCP and CLI; supported config both majors; optional cloud needs data review. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1135](https://github.com/awesome-opencode/awesome-opencode/pull/1135) · `174a1d26` | Six legacy JSON themes fit V2 migration source/data schema. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1137](https://github.com/awesome-opencode/awesome-opencode/pull/1137) · `bba87c3e` | OpenCode-specific skill documented; portable V1/V2, review authorized dependency and project edits. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1170](https://github.com/awesome-opencode/awesome-opencode/pull/1170) · `c8a7145c` | Tagged external ACP adapter is relevant despite 22 stars; clarify exact host edition, provider/cloud and project mutation scope. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1195](https://github.com/awesome-opencode/awesome-opencode/pull/1195) · `40b56358` | 106 stars, age-only hold; legacy/V2 credential-layout source supports candidate status, not dual runtime or VM/host trust guarantees. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1201](https://github.com/awesome-opencode/awesome-opencode/pull/1201) · `1dad07ef` | V1.18.18 documented skills-only test; V2 unknown. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1211](https://github.com/awesome-opencode/awesome-opencode/pull/1211) · `96c79dc4` | Stable V2 floor 2.0.20 source and upstream test. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1212](https://github.com/awesome-opencode/awesome-opencode/pull/1212) · `a6d06b58` | Tagged V2-only TUI requires 2.2.6+ and authenticated GitHub CLI; legitimate niche candidate with private PR and action boundary review. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |

## Scoped changes requested

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#777](https://github.com/awesome-opencode/awesome-opencode/pull/777) · `748bf402` | V2-shaped MCP output and legacy inventory differ; clarify host evidence, credential redaction, network probes and symlink writes. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1007](https://github.com/awesome-opencode/awesome-opencode/pull/1007) · `f9d60cf7` | Old async V1 plugin and relay privacy scope. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1010](https://github.com/awesome-opencode/awesome-opencode/pull/1010) · `e1f09699` | EGC dual-host hooks; pin release and qualify Guardian/config data claims. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1011](https://github.com/awesome-opencode/awesome-opencode/pull/1011) · `913c2886` | Portable CLI and skill lack a specific OpenCode integration; correct plugin category and provide versioned host example. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1024](https://github.com/awesome-opencode/awesome-opencode/pull/1024) · `94b51ddf` | V2 session database reader; V1 unknown. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1031](https://github.com/awesome-opencode/awesome-opencode/pull/1031) · `f1eb6e01` | Separate classic/V2 harnesses; telemetry and PR/CI authorization. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1032](https://github.com/awesome-opencode/awesome-opencode/pull/1032) · `4e592df9` | Marketplace and retrieval/account scope. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1034](https://github.com/awesome-opencode/awesome-opencode/pull/1034) · `14cc6677` | Distinguish desktop, CLI and upstream engine releases. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1039](https://github.com/awesome-opencode/awesome-opencode/pull/1039) · `2d0a1483` | Server-cost stats fall back to whole-session cost by last activity; correct exact billing and date-window claims. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1042](https://github.com/awesome-opencode/awesome-opencode/pull/1042) · `c806f8b9` | Native permission helper binary and approval scope. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1046](https://github.com/awesome-opencode/awesome-opencode/pull/1046) · `0b41df0a` | Native server/API evidence; exact supported version unestablished. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1047](https://github.com/awesome-opencode/awesome-opencode/pull/1047) · `02385547` | Hosted service implementation and OC relevance unproven. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1050](https://github.com/awesome-opencode/awesome-opencode/pull/1050) · `5c60c0d3` | Tagged host matrix explicitly not\_run. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1051](https://github.com/awesome-opencode/awesome-opencode/pull/1051) · `253b8a6f` | Configuration is not connectivity evidence. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1052](https://github.com/awesome-opencode/awesome-opencode/pull/1052) · `06686e2f` | V1 native and V2 manual skill path; legal claims not certified. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1053](https://github.com/awesome-opencode/awesome-opencode/pull/1053) · `dcc42bd2` | Format and V2 platform/version, Git writes. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1055](https://github.com/awesome-opencode/awesome-opencode/pull/1055) · `3e524403` | Qualified V1 SDK/server pins 1.19.6 support legacy consideration after model-plan, CI credential and PR-effect corrections. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1057](https://github.com/awesome-opencode/awesome-opencode/pull/1057) · `3ffed03a` | Shared skills and MCP, not automatic OpenCode registration. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1058](https://github.com/awesome-opencode/awesome-opencode/pull/1058) · `698643a4` | Canonical source moved; archived mirror not proof of obsolete service. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1059](https://github.com/awesome-opencode/awesome-opencode/pull/1059) · `d822f4c6` | V2-only macOS scope and persistent service. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1060](https://github.com/awesome-opencode/awesome-opencode/pull/1060) · `77ac1d6b` | REA tested component 6.9.0 differs from 7.2.0 tag; permission/artifact scope. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1064](https://github.com/awesome-opencode/awesome-opencode/pull/1064) · `cac3bdee` | Rights and account/cost boundaries. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1065](https://github.com/awesome-opencode/awesome-opencode/pull/1065) · `cc568721` | OpenCode Team current V2 and separate V1 edition; approval gates. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1068](https://github.com/awesome-opencode/awesome-opencode/pull/1068) · `1a9bdbe2` | OC Manager portable credentials, bundled executable and browser auth. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1069](https://github.com/awesome-opencode/awesome-opencode/pull/1069) · `072c10b3` | Explicit host version and shipping evidence. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1071](https://github.com/awesome-opencode/awesome-opencode/pull/1071) · `30ae4700` | Edition and remote-control scope clarification. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1073](https://github.com/awesome-opencode/awesome-opencode/pull/1073) · `1094d9ad` | V2 native macOS microphone/provider scope. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1076](https://github.com/awesome-opencode/awesome-opencode/pull/1076) · `01c2d663` | OmAgents 31 skills vs 34, future V1 retirement, shared jobs. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1078](https://github.com/awesome-opencode/awesome-opencode/pull/1078) · `559e1b25` | Tagged three-skill vs current five-skill scope and ambient instruction edits need clear version and safety boundaries. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1082](https://github.com/awesome-opencode/awesome-opencode/pull/1082) · `6d893489` | System setup and authority boundaries. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1085](https://github.com/awesome-opencode/awesome-opencode/pull/1085) · `dbeade51` | Rootly hosted read-only V2 scope vs broader server permissions. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1092](https://github.com/awesome-opencode/awesome-opencode/pull/1092) · `71b05c9a` | V1/V2 service adapter; update scope. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1093](https://github.com/awesome-opencode/awesome-opencode/pull/1093) · `5c840d5c` | BrewPage dual MCP setup, separately versioned local package and hosted publishing. | [Packet](pr-decision-batch-2-2026-12-24.md) |
| [#1095](https://github.com/awesome-opencode/awesome-opencode/pull/1095) · `d88c34fa` | OpenCode-specific installer transforms a Cursor skill mirror, but exact tested host and global mutation/automation scope need clarification. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1100](https://github.com/awesome-opencode/awesome-opencode/pull/1100) · `3181f529` | Model-specific stale copy needs update. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1105](https://github.com/awesome-opencode/awesome-opencode/pull/1105) · `2724691f` | Bundled 2.6.1-derived fork in beta, not stock support. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1115](https://github.com/awesome-opencode/awesome-opencode/pull/1115) · `4afd59e1` | Dual plugin source newer than V1-only copy. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1116](https://github.com/awesome-opencode/awesome-opencode/pull/1116) · `82da251d` | V1 on-device; V1/V2 remote client support. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1122](https://github.com/awesome-opencode/awesome-opencode/pull/1122) · `52ff4646` | Data and side-effect boundaries need review. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1124](https://github.com/awesome-opencode/awesome-opencode/pull/1124) · `5ccc74b9` | V1 ACP floor not V2 proof; paid features scope. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1126](https://github.com/awesome-opencode/awesome-opencode/pull/1126) · `232e0fa0` | Dedicated OpenCode setup absent from reviewed docs. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1129](https://github.com/awesome-opencode/awesome-opencode/pull/1129) · `46dcf262` | V2 shell enforcement limitations need explicit wording. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1138](https://github.com/awesome-opencode/awesome-opencode/pull/1138) · `2e06f875` | Pin actual dual adapter release separately from 0.9.0 scanner, remove raw HTML, state direct-edit limits. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1140](https://github.com/awesome-opencode/awesome-opencode/pull/1140) · `0ae62610` | License and tool-control scope correction. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1142](https://github.com/awesome-opencode/awesome-opencode/pull/1142) · `c9117aff` | Orchestration authorization needs review. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1151](https://github.com/awesome-opencode/awesome-opencode/pull/1151) · `1d16465c` | Credential/file/billing boundaries. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1157](https://github.com/awesome-opencode/awesome-opencode/pull/1157) · `2d340689` | Correct URL and dedicated OpenCode setup. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1158](https://github.com/awesome-opencode/awesome-opencode/pull/1158) · `f0ef0033` | Revise specialized goal feature and maintenance scope. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1161](https://github.com/awesome-opencode/awesome-opencode/pull/1161) · `258cc743` | Current Verovo tree/docs lack claimed OpenCode parser; request exact source/tag/fixture. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1176](https://github.com/awesome-opencode/awesome-opencode/pull/1176) · `eed6ba36` | V1 cited retention behavior, installed generation unprobed; V2 unknown; separate report from cleanup. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1178](https://github.com/awesome-opencode/awesome-opencode/pull/1178) · `44235de6` | Autonomous execution scope requires review. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1183](https://github.com/awesome-opencode/awesome-opencode/pull/1183) · `e3ce429d` | Separate MIT gateway and Enterprise JWT V2.6.0+. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1186](https://github.com/awesome-opencode/awesome-opencode/pull/1186) · `cebcc694` | Distinguish MIT connector and hosted engine. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1187](https://github.com/awesome-opencode/awesome-opencode/pull/1187) · `41ade90e` | V1 flat MCP installer; V2 not established. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1197](https://github.com/awesome-opencode/awesome-opencode/pull/1197) · `1d4debd3` | V2 plugin; clarify Node requirement, account/billing/runner. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1198](https://github.com/awesome-opencode/awesome-opencode/pull/1198) · `28d00342` | V2 interfaces; version and indexed context/data boundaries. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1204](https://github.com/awesome-opencode/awesome-opencode/pull/1204) · `d8dcf5f7` | V1 tested; transitional API not native V2 proof. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1205](https://github.com/awesome-opencode/awesome-opencode/pull/1205) · `c5db4e60` | Tagged qualification V2.4.5; edition-specific scope needed. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1207](https://github.com/awesome-opencode/awesome-opencode/pull/1207) · `8b46f1a6` | Session gateway not proven native V2. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1209](https://github.com/awesome-opencode/awesome-opencode/pull/1209) · `b0e7ae87` | Package provenance and mobile permissions. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1210](https://github.com/awesome-opencode/awesome-opencode/pull/1210) · `fb3ab2af` | In-app V2 Ask vs V1-shaped external MCP installer. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1213](https://github.com/awesome-opencode/awesome-opencode/pull/1213) · `826f7dd4` | Dual adapter, V1 MCP examples and newer privacy fixes. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1214](https://github.com/awesome-opencode/awesome-opencode/pull/1214) · `19d4d060` | V1 only; saver default discrepancy. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1216](https://github.com/awesome-opencode/awesome-opencode/pull/1216) · `3058ed4c` | V1 package unpinned; VM/container boundary. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1217](https://github.com/awesome-opencode/awesome-opencode/pull/1217) · `6b522653` | V1 config shape; benchmark and browser scope. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1220](https://github.com/awesome-opencode/awesome-opencode/pull/1220) · `6eecd303` | V1 adapter; owner-equivalent worker authority. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1221](https://github.com/awesome-opencode/awesome-opencode/pull/1221) · `544c237c` | V1/V2 source differs from outdated V1 description. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1224](https://github.com/awesome-opencode/awesome-opencode/pull/1224) · `6e04ca4b` | Browser/data/spend boundaries need review. | [Packet](pr-decision-batch-3-2026-12-24.md) |

## Enhanced review required

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#1040](https://github.com/awesome-opencode/awesome-opencode/pull/1040) · `c123a584` | Legacy compatibility and risk review. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1043](https://github.com/awesome-opencode/awesome-opencode/pull/1043) · `2f4f0393` | V2 paired client can steer sessions and change Git; distinguish release/host versions and operator authorization. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1066](https://github.com/awesome-opencode/awesome-opencode/pull/1066) · `62fcb942` | Canonical YAML remains open for enhanced review and possible exception. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1070](https://github.com/awesome-opencode/awesome-opencode/pull/1070) · `cb36afc4` | Viable legacy with enhanced review. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1072](https://github.com/awesome-opencode/awesome-opencode/pull/1072) · `ce6a750a` | Native skill major unknown; retrieval review. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1080](https://github.com/awesome-opencode/awesome-opencode/pull/1080) · `26e9a8a6` | V1 documented; publishing/auth review. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1083](https://github.com/awesome-opencode/awesome-opencode/pull/1083) · `e141f59b` | Generic MCP audit server lacks OpenCode-specific host proof; clarify authorized-target network scope and avoid clearance guarantees. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1084](https://github.com/awesome-opencode/awesome-opencode/pull/1084) · `2ef65205` | V2 local MCP shape; sensitive research data. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1086](https://github.com/awesome-opencode/awesome-opencode/pull/1086) · `18c225a8` | V1 plugin; shared memory and V2 unknown. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1089](https://github.com/awesome-opencode/awesome-opencode/pull/1089) · `05d63874` | V2-shaped tagged vault adapter includes a raw-key entry path; review secret isolation, external authorization and scope before any guarantee. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1090](https://github.com/awesome-opencode/awesome-opencode/pull/1090) · `dab64ca4` | Dual client source and private import/permission control. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1091](https://github.com/awesome-opencode/awesome-opencode/pull/1091) · `cce349eb` | V1.19.2 contract, no V2 enforcement proof. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1096](https://github.com/awesome-opencode/awesome-opencode/pull/1096) · `e6f9d68f` | Terminal MCP supports broader write operations than listing. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1101](https://github.com/awesome-opencode/awesome-opencode/pull/1101) · `39f59a19` | Dual CLI planner/runner; worktrees not security sandbox. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1106](https://github.com/awesome-opencode/awesome-opencode/pull/1106) · `d5a3624f` | Tagged dual API reads session history and sends analysis to an LLM; disclose Bun, provider, costs and cache/report privacy. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1107](https://github.com/awesome-opencode/awesome-opencode/pull/1107) · `51b95b2b` | Tagged/current dual hooks accompany a hosted MCP connector; clarify exact edition, account/data/indexing consent and limits. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1113](https://github.com/awesome-opencode/awesome-opencode/pull/1113) · `ecd78d23` | Permission reviewer needs explicit policy and scoped update. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1118](https://github.com/awesome-opencode/awesome-opencode/pull/1118) · `29ea5726` | Dual config management; credentials/gateway scope. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1120](https://github.com/awesome-opencode/awesome-opencode/pull/1120) · `be4a3767` | Remote device MCP authorization/data risk. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1128](https://github.com/awesome-opencode/awesome-opencode/pull/1128) · `6a1472cf` | V1/V2 MCP, memory privacy and category; old CI approval not authorized. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1136](https://github.com/awesome-opencode/awesome-opencode/pull/1136) · `6f783511` | V1 adapter source, V2 native incompatible; context and blocking hooks need scope and privacy boundary. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1145](https://github.com/awesome-opencode/awesome-opencode/pull/1145) · `7e8bc132` | Both major configs documented; hosted OAuth workspace/automation mutation and scope need review. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1146](https://github.com/awesome-opencode/awesome-opencode/pull/1146) · `1f458a04` | CLI backend exists but generation-specific tests missing; child execution authorization/cost boundaries. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1153](https://github.com/awesome-opencode/awesome-opencode/pull/1153) · `158afca2` | Native V2 guard can deny/rewrite tools and save raw results; confirm coverage and retention. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1162](https://github.com/awesome-opencode/awesome-opencode/pull/1162) · `1364bd95` | Rename to ecx; V1 hook injects cross-agent data, require consent/scope and retention. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1163](https://github.com/awesome-opencode/awesome-opencode/pull/1163) · `30773def` | MCP config portable, session-history generation unproven; separate data consent and refresh/write. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1167](https://github.com/awesome-opencode/awesome-opencode/pull/1167) · `60cbbd03` | Proxy retention and isolation; upstream V1 only established. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1171](https://github.com/awesome-opencode/awesome-opencode/pull/1171) · `66804e0d` | Official MCP setup, but live email/bulk/account changes require explicit authorization scope. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1172](https://github.com/awesome-opencode/awesome-opencode/pull/1172) · `b8a68c01` | V2 source and simulated test only; screening occurs after action, partial coverage; clean HTML. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1173](https://github.com/awesome-opencode/awesome-opencode/pull/1173) · `490fb75d` | Separate session DB/status adapters, V2 chat; remote terminal and session authorization scope. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1174](https://github.com/awesome-opencode/awesome-opencode/pull/1174) · `b7293534` | ACP adapter source but V1/V2 full support unknown; separate provider terms and handoff data. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1181](https://github.com/awesome-opencode/awesome-opencode/pull/1181) · `6d08cd67` | Explicit dual schemas, compaction mutates DB; confirm backup/closed-host safeguards and markup. | [Packet](pr-decision-batch-8-2026-12-24.md) |
| [#1192](https://github.com/awesome-opencode/awesome-opencode/pull/1192) · `4972cdce` | V1-only global memory plugin; data/egress review. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1222](https://github.com/awesome-opencode/awesome-opencode/pull/1222) · `a2ef6d8f` | V1 documented; sensitive control plane, V2 MCP configuration only. | [Packet](pr-decision-batch-4-2026-12-24.md) |

## Policy / eligibility hold

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#1025](https://github.com/awesome-opencode/awesome-opencode/pull/1025) · `bf08d317` | Tagged V2 routing exists; provider policy/credential boundaries, GUI host scope and cost/fallback claims require neutral hold. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1030](https://github.com/awesome-opencode/awesome-opencode/pull/1030) · `f26531fd` | Remote-control policy and permission review. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1035](https://github.com/awesome-opencode/awesome-opencode/pull/1035) · `a5a75a9f` | Source-available mislabel and provider-policy review. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1036](https://github.com/awesome-opencode/awesome-opencode/pull/1036) · `04f3b368` | No routine listing of advertised quota/provider access circumvention. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1045](https://github.com/awesome-opencode/awesome-opencode/pull/1045) · `90613f6a` | Booking/payment/escrow boundaries and threshold. | [Packet](pr-decision-batch-5-2026-12-24.md) |
| [#1079](https://github.com/awesome-opencode/awesome-opencode/pull/1079) · `f09847a0` | Clarify version and orchestration policy. | [Packet](pr-decision-batch-6-2026-12-24.md) |
| [#1094](https://github.com/awesome-opencode/awesome-opencode/pull/1094) · `2a0ed527` | Commons Clause source-available; dual transport. | [Packet](pr-decision-batch-7-2026-12-24.md) |
| [#1097](https://github.com/awesome-opencode/awesome-opencode/pull/1097) · `aab09d85` | Broad bootstrap's MCP count/release identity and V2 evidence do not align; hold for narrowly bounded authorized scope. | [Packet](pr-decision-traction-batch-a-2026-12-24.md) |
| [#1104](https://github.com/awesome-opencode/awesome-opencode/pull/1104) · `4841a3e5` | Scope and policy decision pending. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1108](https://github.com/awesome-opencode/awesome-opencode/pull/1108) · `9e1f7190` | Tagged accounting connector lacks host proof; distinguish local/cloud licence, private financial data, drafts vs irreversible postings. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1112](https://github.com/awesome-opencode/awesome-opencode/pull/1112) · `b90d6dc4` | Public job search differs from authenticated recruiting/application actions; require exact host evidence and personal-data scope. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1114](https://github.com/awesome-opencode/awesome-opencode/pull/1114) · `27489ce5` | Pin v3.1.0 capability/package and host evidence; edit/browser/log/handoff functions require authorization boundaries. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1117](https://github.com/awesome-opencode/awesome-opencode/pull/1117) · `72a656be` | Portable podcast workflow lacks host-version proof; disclose authorized content, external provider/export and billing scope. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1121](https://github.com/awesome-opencode/awesome-opencode/pull/1121) · `4e9a1047` | Desktop 2.6.x source vs tagged 2.5-era GUI edition; precise niche eligible for possible exception only after artifact and scope review. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1123](https://github.com/awesome-opencode/awesome-opencode/pull/1123) · `261498bc` | Tagged docs interface differs from spend-capable hosted wallet; exact package and financial authority required. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1130](https://github.com/awesome-opencode/awesome-opencode/pull/1130) · `6b23b5d7` | Bundled engine major remains unvalidated; disclose remote/browser/Git actions and app/package provenance. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1143](https://github.com/awesome-opencode/awesome-opencode/pull/1143) · `251e2ddc` | Generic hosted data/media service lacks dedicated OpenCode setup; qualify commercial terms and external data rights. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1144](https://github.com/awesome-opencode/awesome-opencode/pull/1144) · `8067129f` | V1-shaped MCP setup is not V2 proof; distinguish quotes from paid physical mail/email dispatch, address and approval boundaries. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1147](https://github.com/awesome-opencode/awesome-opencode/pull/1147) · `cb078d63` | Metered hosted media generation lacks exact host/release proof; scope model rights, user content, credentials and spending. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1149](https://github.com/awesome-opencode/awesome-opencode/pull/1149) · `42fff99d` | Tagline 146 exceeds 120; generic local audit CLI/MCP needs host proof and sensitive scanner-output scope. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1152](https://github.com/awesome-opencode/awesome-opencode/pull/1152) · `67395a83` | Portable business workflows need exact host proof and distinct permissions for sends, HR, deletion and payments. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1155](https://github.com/awesome-opencode/awesome-opencode/pull/1155) · `5e88376a` | Educational clinical resources lack host test; distinguish local calculator and remote data privacy without clinical guarantees. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1156](https://github.com/awesome-opencode/awesome-opencode/pull/1156) · `1527da1d` | Desktop 2.6+ source vs tagged older V2 GUI edition; precise composer-only niche candidate if exception approved, verify UI events. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1160](https://github.com/awesome-opencode/awesome-opencode/pull/1160) · `a83af0c9` | Tagged V2-only claimed interception/compression can send user files to provider; need explicit media, privacy and billing boundaries. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1165](https://github.com/awesome-opencode/awesome-opencode/pull/1165) · `bc5262a4` | 128 stars; historical age-only hold, hosted device/lease service distinct from open docs, verify authority, cost and release boundaries. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1166](https://github.com/awesome-opencode/awesome-opencode/pull/1166) · `f3ad735e` | V1 provider config documented, V2 unknown; clarify authorized forwarding, credential, rate-limit, logging and spend scope. | [Packet](pr-decision-traction-batch-b-2026-12-24.md) |
| [#1169](https://github.com/awesome-opencode/awesome-opencode/pull/1169) · `edbf6028` | V1-shaped remote MCP guide is not V2 proof; machine, browser and shell access need scoped authorization and revocation review. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1175](https://github.com/awesome-opencode/awesome-opencode/pull/1175) · `7d8e213b` | Hosted OAuth/bearer connector differs from media engine; mutable model/count claims, rights, data and spend require clarification. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1177](https://github.com/awesome-opencode/awesome-opencode/pull/1177) · `a88bcd7f` | Tagged generic MCP audit count/edition differs from PR; require host evidence and authorized network/outreach scope. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1180](https://github.com/awesome-opencode/awesome-opencode/pull/1180) · `74c4e6ff` | Flat V1 managed installer and portable files lack V2 proof; optional import/redaction and memory retention scope need disclosure. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1182](https://github.com/awesome-opencode/awesome-opencode/pull/1182) · `f1d68804` | Remote messaging metadata is not hosted source or host proof; review private messages, outbound actions, consent, accounts and cost. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1185](https://github.com/awesome-opencode/awesome-opencode/pull/1185) · `ec207db3` | Generic OAuth connector lacks OpenCode proof; keep neutral outreach hold pending consent, data, provider policy and approval boundaries. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1193](https://github.com/awesome-opencode/awesome-opencode/pull/1193) · `291e70ad` | OpenCode-labeled environment template is not native provider config; distinguish V1 shape, pricing snapshot and actual downstream costs. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1194](https://github.com/awesome-opencode/awesome-opencode/pull/1194) · `e6158b52` | Tagline 124 exceeds 120; hosted bundle and volatile credit claims require edition, service-source and tool/data-rights review. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1196](https://github.com/awesome-opencode/awesome-opencode/pull/1196) · `a8910635` | Hosted marketplace guide and manifest lack implementation/licence and host proof; clarify source, data provenance and paid/trial scope. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1199](https://github.com/awesome-opencode/awesome-opencode/pull/1199) · `9e8631f1` | Generic local MCP plus optional cloud has no OpenCode-specific version proof; disclose authorized site requests, cloud data and billing. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1200](https://github.com/awesome-opencode/awesome-opencode/pull/1200) · `ff5e478f` | Portable CLI/MCP checks are not native plugin or dual-host proof; scope hook/config mutation and avoid guardrail assurances. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1203](https://github.com/awesome-opencode/awesome-opencode/pull/1203) · `7b861773` | Native V2 2.6.6 sync can replace sessions and retains unsanitized backup; qualify deletion, sanitization and remote repo permissions. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1206](https://github.com/awesome-opencode/awesome-opencode/pull/1206) · `c5cf3e8a` | Separate V1 and exact V2.6.4 package sources need edition/artifact, licence, credential and global/provider mutation clarification. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1208](https://github.com/awesome-opencode/awesome-opencode/pull/1208) · `827a4374` | Remote dashboard handling accounts/permissions. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1215](https://github.com/awesome-opencode/awesome-opencode/pull/1215) · `8e023d1a` | BSL and remote-machine/account scope. | [Packet](pr-decision-batch-9-2026-12-24.md) |
| [#1219](https://github.com/awesome-opencode/awesome-opencode/pull/1219) · `ad68bdeb` | V1 provider writer and legacy key file lack V2 proof; disclose hosted scope, credential/routing, cost and data boundaries. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |
| [#1223](https://github.com/awesome-opencode/awesome-opencode/pull/1223) · `34b279e7` | Tagged MCP package predates flat-config OpenCode guide; verify major, framework claims and code/autofix scope/approval. | [Packet](pr-decision-traction-batch-c-2026-12-24.md) |

## Existing listing correction

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#1023](https://github.com/awesome-opencode/awesome-opencode/pull/1023) · `07ac7878` | Propose existing source correction and pricing/auth wording. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1109](https://github.com/awesome-opencode/awesome-opencode/pull/1109) · `ace3cf9c` | Android and hosted payment/setup caveats. | [Packet](pr-decision-batch-3-2026-12-24.md) |
| [#1164](https://github.com/awesome-opencode/awesome-opencode/pull/1164) · `59248045` | AgentBox managed V1 path, no V2 teleport proof. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1189](https://github.com/awesome-opencode/awesome-opencode/pull/1189) · `3ed5cd60` | CodeNomad stable minimum 2.4.2 vs dev 2.6.7. | [Packet](pr-decision-batch-4-2026-12-24.md) |
| [#1190](https://github.com/awesome-opencode/awesome-opencode/pull/1190) · `149e4ef4` | Vestige source release not matching registry proof; MCP only. | [Packet](pr-decision-batch-4-2026-12-24.md) |

## Generator/source fix

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#1026](https://github.com/awesome-opencode/awesome-opencode/pull/1026) · `467e4411` | Preserve author correction by porting source; no closure before actual fix. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1037](https://github.com/awesome-opencode/awesome-opencode/pull/1037) · `f479afc8` | Shared generator issue; repair before consolidation. | [Packet](pr-decision-pilot-2026-12-24.md) |
| [#1119](https://github.com/awesome-opencode/awesome-opencode/pull/1119) · `4af431ae` | Shared generator issue; repair before consolidation. | [Packet](pr-decision-pilot-2026-12-24.md) |

## Duplicate proposal

| PR | Proposed reason | Evidence / draft |
|---|---|---|
| [#1019](https://github.com/awesome-opencode/awesome-opencode/pull/1019) · `6e5f4baa` | Superseded README-only proposal; retain canonical YAML #1066. | [Packet](pr-decision-pilot-2026-12-24.md) |

## Before acting

1. Agree on eligibility and source-available/hosted-provider, security and exception policies with maintainers.
2. Recheck each exact PR head, canonical identity, candidate YAML and relevant current source; stale heads return to review.
3. Complete security and validation prerequisites on trusted infrastructure, with separate publication approval.
4. Review individualized contributor replies, including the apology for delayed reviews; send/close/merge only authorized batches with receipts.
5. Preserve reopen paths and legacy V1 access. Never use age or low stars as evidence of abandonment.
