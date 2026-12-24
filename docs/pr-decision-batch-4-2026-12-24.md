# PR decision review — batch 4 (2026-12-24)

**Draft, branch-only. No comments sent, PRs closed, merges, approvals or data changes.** Source review is not runtime verification or security certification. Legacy projects remain useful; V1 alone is not a reason to decline. Each proposal must be reconsidered if its exact head changes, using trusted whole-candidate validation before any decision. No submitted code, package or account was executed, installed or accessed. Existing enhanced security, eligibility and maintainer-policy gates remain applicable.

## Head-pinned inventory

All 13 PRs were open when checked and had the same head as the proposed backlog ledger. Each touches exactly one intended YAML path. Ten additions have no exact listing ID or normalized upstream repository URL match against the original 200-record registry; the other three are intentional existing-ID corrections. This does not establish semantic uniqueness across all monorepos. Compared with the complete 200 source assessments and the original catalog; no claims of current mergeability, passing required checks or trusted whole-catalog validation. All upstream links below are pinned source commits resolved from public release tags unless otherwise noted.

| PR | observed head | candidate path | reviewed upstream |
|---|---|---|---|
| [#1046](https://github.com/awesome-opencode/awesome-opencode/pull/1046) | `0b41df0a5593e321189d3753d651dcf3a3ddd3f7` | `data/projects/sikemux.yaml` | [v0.6.7](https://github.com/nodelike/sikemux/tree/1db414e930f2dbf39cba97acc805822cb53166a8) |
| [#1057](https://github.com/awesome-opencode/awesome-opencode/pull/1057) | `3ffed03abf0c59b0dd4dc3d07850a8b851977068` | `data/projects/e2e.yaml` | [@e2e-dev/core@0.26.1](https://github.com/e2e-inc/e2e/tree/26eb3231f29b0015bdc1725f648b30086868677d) |
| [#1116](https://github.com/awesome-opencode/awesome-opencode/pull/1116) | `82da251d0fe0bdab905cc3664c3cb4aee77310a8` | `data/projects/and-code.yaml` | [v1.2.78](https://github.com/yuga-hashimoto/and-code/tree/a2dcc79ec6bacf1da0ac93a6657e0e5dddd8e907) |
| [#1135](https://github.com/awesome-opencode/awesome-opencode/pull/1135) | `174a1d26dd77ed9b5ce7cc39a2bf703020e8fcf0` | `data/themes/one-dark-classic.yaml` | [v1.4.0](https://github.com/navarasu/onedark.nvim/tree/8bdecba8ab17ce2736e878631e9b2e2b433998ac) |
| [#1167](https://github.com/awesome-opencode/awesome-opencode/pull/1167) | `60cbbd03d9992c03e0d758681f60c06c25ba35ed` | `data/projects/mnemonic-proxy.yaml` | [v0.3.41](https://github.com/lastreload/mnemonic-proxy/tree/fea5baaf9700b11ffa8eef84649b97b68ac4895d) |
| [#1192](https://github.com/awesome-opencode/awesome-opencode/pull/1192) | `4972cdcea9bdfd1187c5658e7f7da66b7a7857bd` | `data/plugins/claude-note.yaml` | [v2.8.0](https://github.com/crimeacs/claude-note/tree/9e7ab1734b7ed62418084ebe1c4d58bcefec2f9b) |
| [#1204](https://github.com/awesome-opencode/awesome-opencode/pull/1204) | `d8dcf5f7715fcdbc2152b4a791b4ffe629861424` | `data/projects/cutokyo.yaml` | [v0.5.2](https://github.com/lucasbabur/cutokyo/tree/e7c5d75df4dbc63f0736b9ebdfcc8073f6b5faf8) |
| [#1214](https://github.com/awesome-opencode/awesome-opencode/pull/1214) | `19d4d060777e854196dee9f4fc654a57453c86af` | `data/plugins/tokenops.yaml` | [v2.14.0](https://github.com/theagentplane/tokenops/tree/58839a284b758179f10010f74b0eb11168b46e3e) |
| [#1221](https://github.com/awesome-opencode/awesome-opencode/pull/1221) | `544c237cde208a8e9f1e0cbc24672f9a629fcf61` | `data/projects/drawa.yaml` | [v0.20.0](https://github.com/HimalayanNomads/drawa/tree/5e7831c34c73cad2b04ca52a5e190b1d383f87d6) |
| [#1222](https://github.com/awesome-opencode/awesome-opencode/pull/1222) | `a2ef6d8ffb0be20522380ce10794639706e83172` | `data/projects/trstctl.yaml` | [v0.7.5](https://github.com/ctlplne/trstctl/tree/726af431a4f381038702a91a6923a9455cde49f2) |
| [#1164](https://github.com/awesome-opencode/awesome-opencode/pull/1164) | `5924804501b2939d76291390be9a83f3ddf5975b` | `data/projects/agentbox.yaml` | [default source](https://github.com/madarco/agentbox/tree/0dcad10a5aa6dfefd09e538d2713f051c0bedae6) |
| [#1189](https://github.com/awesome-opencode/awesome-opencode/pull/1189) | `3ed5cd60208287e410c6b3a848a9a0a1d6c12708` | `data/projects/codenomad.yaml` | [v2.0.7](https://github.com/NeuralNomadsAI/CodeNomad/tree/b4b502698a0380a0ba8cf65ecda2a654a94683e3) |
| [#1190](https://github.com/awesome-opencode/awesome-opencode/pull/1190) | `149e4ef4b3d3df1bd697fbdd9bfe059ba8b183f2` | `data/projects/vestige.yaml` | [v7.2.3](https://github.com/samvallad33/vestige/tree/5d6c79e24313242788c07dd78e13279b8dde959d) |

## Proposed next steps

| PR | proposal | version scope |
|---|---|---|
| #1046 Sikemux | scoped update | native server/API, V2 source evidence; exact version unestablished |
| #1057 e2e | scoped update | portable skills/MCP; V1 author report, V2 file/config shape only |
| #1116 AndCode | scoped update | V1 on-device; V1/V2 remote client |
| #1135 One Dark Classic | ready for next review | V1 theme files; V2 legacy migration source/data check |
| #1167 Mnemonic Proxy | enhanced review | V1 verified upstream; V2 unknown |
| #1192 Claude Note | enhanced legacy review | explicitly V1 only |
| #1204 Cutokyo | scoped update + enhanced review | V1 tested upstream; transitional API, native V2 unverified |
| #1214 TokenOps | scoped update + enhanced review | V1 only |
| #1221 Drawa | scoped update | V1/V2 documented in code |
| #1222 trstctl | enhanced review | V1 upstream author report; portable MCP, V2 runtime unknown |
| #1164 AgentBox | correction proposed | V1 managed integration |
| #1189 CodeNomad | correction proposed | stable V2 minimum 2.4.2; dev 2.6.7 |
| #1190 Vestige | correction + enhanced review | V1 integration; V2 MCP config only |

One next-review candidate, six scoped updates, three enhanced reviews and three existing-entry corrections (some overlap enhanced review); no automatic closure candidates. No policy judgement based on popularity or backlog age.

## Individual review and unsent contributor replies

### #1046 — Sikemux
[Tagged OpenCode guide](https://github.com/nodelike/sikemux/blob/1db414e930f2dbf39cba97acc805822cb53166a8/docs-site/src/content/docs/each-agent/opencode.mdx) describes per-chat native `opencode serve` rather than solely ACP. [Native driver](https://github.com/nodelike/sikemux/blob/1db414e930f2dbf39cba97acc805822cb53166a8/crates/sikemux-drivers/src/server/chat/native/opencode/mod.rs) uses server API and event stream; [session reader](https://github.com/nodelike/sikemux/blob/1db414e930f2dbf39cba97acc805822cb53166a8/crates/sikemux-agents/src/sessions/opencode.rs) explicitly queries V2 session tables. V2 implementation evidence is not a precise supported version or complete parity test. Current release notes also describe mobile remote controls and desktop platform changes. Update stale ACP-only wording and platform scope. Remote device control, private transcripts, credential/permissions handling and worktree changes warrant targeted review.

> Thank you for submitting Sikemux, and apologies for the delayed review! The native OpenCode server path in v0.6.7 looks materially newer than the initial ACP description. Could we refresh the listing to reflect the current transport and specify which V1/V2 versions you've verified? We'd like to keep the entry useful on both generations, not discard the original V1 support.

### #1057 — e2e
[Skill installer](https://github.com/e2e-inc/e2e/blob/26eb3231f29b0015bdc1725f648b30086868677d/packages/e2e/src/cli/init/agent-skill.ts) explicitly includes OpenCode's shared .agents/skills layout. [MCP reference](https://github.com/e2e-inc/e2e/blob/26eb3231f29b0015bdc1725f648b30086868677d/docs/reference/mcp.mdx) exposes a local server, but [automatic config registration](https://github.com/e2e-inc/e2e/blob/26eb3231f29b0015bdc1725f648b30086868677d/packages/e2e/src/cli/init/mcp-config.ts) writes generic mcpServers/TOML maps, not the submitted OpenCode config shape. The PR's manual local MCP structure is useful, with V1 author report. V2 portable skills/local MCP pattern can be reviewed against official migration, not native plugin support or live V2 validation. Node version range in tagged package is ^22.22.3 or >=24.8.0. Current docs list run_code enabled by default and credential/secret interfaces; do not test actual apps, credentials or external side effects here. Prefer versioned upstream guide/manual setup over unsupported automatic registration or unpinned install instructions.

> Thanks, and sorry for the wait! The shared agent skill and MCP server are a useful fit. Could you point us to current OpenCode-specific setup instructions and confirm whether init writes the OpenCode config or whether that's a manual step? A precise V1 note is welcome, with V2 skill/MCP scope marked separately.

### #1116 — AndCode
v1.2.78 source includes ProtocolDetectingOpenCodeApi.kt dispatching actual V1/V2 client paths and OpenCodeV2ApiClient.kt implementing V2 HTTP/event support. [Local-runtime guide](https://github.com/yuga-hashimoto/and-code/blob/a2dcc79ec6bacf1da0ac93a6657e0e5dddd8e907/docs/LOCAL_RUNTIME.md) pins on-device OpenCode 1.19.6. No V2 on-device verification or native Android execution. Differentiate local V1 versus V1/V2 remote; review connection identity/auth, permissions, logs and PRoot isolation (not a security sandbox).

> Thank you, and apologies for taking so long. The remote V2 client now appears in your released source; could we reflect that separately from the on-device V1 runtime, including the currently tested server versions? We don't want to imply the local runtime is V2 when it isn't.

### #1135 — One Dark Classic
All six pinned JSON files under [extras/opencode](https://github.com/navarasu/onedark.nvim/tree/8bdecba8ab17ce2736e878631e9b2e2b433998ac/extras/opencode) contain all 50 required V1 schema keys and resolve both light/dark values to direct six-digit hex colors. Compared as JSON data against the V2.6.7 [legacy schema](https://github.com/anomalyco/opencode/blob/e78283a2217c8c7501c5b45a4687ab1781f8e8c2/packages/theme/src/tui/v1.ts) and [migration source](https://github.com/anomalyco/opencode/blob/e78283a2217c8c7501c5b45a4687ab1781f8e8c2/packages/theme/src/tui/v1-migrate.ts); actual theme rendering/visual equivalence not tested. Six blobs, in order cool/dark/darker/deep/warm/warmer: 8f1687ae49b94b88c2d868a5492cc43731c21a20, b0298275b4d9e925ae4560399718e71f26c9dc3b, 0d71f716d8d1829d6c1c7cb0a73e84b1108ce200, 2d140bec7791ff3c78cae3b8369baffbad095423, 2ac039075bbf9deb41674c3983627234b1c08b12, d69911be3f2389c5ef49ca1316d5a5b3438a1de2. Ready for next review, explicitly legacy-theme format migrated by V2, not native V2 theme authoring.

> Thank you for sharing these, and sorry about the delay. All six JSON themes match the legacy schema that V2's source can migrate. We'd like to review this as a theme with a clear compatibility note; if you've checked the actual V2 appearance or updated installation instructions, those would be useful too.

### #1167 — Mnemonic Proxy
[Agent guide](https://github.com/lastreload/mnemonic-proxy/blob/fea5baaf9700b11ffa8eef84649b97b68ac4895d/docs/agents.md) explicitly reports V1.19.5 and custom OpenAI-compatible provider without a plugin. V2 provider config resemblance does not verify compaction/recall/protocol behavior. v0.3.41 upstream release reports fixes to conversation scope and branch isolation; those deserve review, not an inference of current vulnerabilities. Proxy stores complete messages and mediates provider traffic; inspect data retention, isolation, egress, authentication and applicable provider terms before recommendation.

> Thanks for the very clear V1 test note, and sorry for the backlog. We'd like to retain legacy support rather than assume V2 works. Because the proxy handles full conversation data, we also need to understand its retention and isolation boundaries. A current tested-version and privacy/setup link would help the next review.

### #1192 — Claude Note
[Tagged OpenCode guide](https://github.com/crimeacs/claude-note/blob/9e7ab1734b7ed62418084ebe1c4d58bcefec2f9b/docs/opencode.md) explicitly identifies V1.19.4 and says V2 incompatible. Its [plugin](https://github.com/crimeacs/claude-note/blob/9e7ab1734b7ed62418084ebe1c4d58bcefec2f9b/src/claude_note/opencode_plugin.mjs) is the legacy event model. Confirmed V1 legacy edition; do not promote as V2. Global plugin captures transcripts and injects retrieved context. Review egress claims, data permissions, embeddings/retention and removal steps. Installation should point to reviewed version instead of moving Git head.

> Thank you, and apologies for the delay. Your V1-only compatibility documentation is helpful. We are planning a separate legacy section, so that isn't a reason to reject it. We'd like to keep the exact version and link to the privacy/uninstall notes, then revisit V2 if a compatible edition appears.

### #1204 — Cutokyo
[Tagged OpenCode guide](https://github.com/lucasbabur/cutokyo/blob/e7c5d75df4dbc63f0736b9ebdfcc8073f6b5faf8/docs/harnesses/opencode.md) reports use of 1.18.28 with legacy/root and transitional /api shapes, but explicitly does not establish native V2 runtime plugin loading. [Setup source](https://github.com/lucasbabur/cutokyo/blob/e7c5d75df4dbc63f0736b9ebdfcc8073f6b5faf8/crates/cutokyo-core/src/adapters/opencode/setup.rs) contains both plugin templates. Keep V1 author-tested, V2 unknown. Review desktop unsigned artifacts/actual platforms (macOS ARM64 only at release), encryption settings and session data privacy. "Nothing leaves the machine" requires qualified evidence; read-only MCP describes tool scope, not entire app.

> Thanks for submitting this, and sorry for the slow review. The dual API work is interesting; the tagged guide is careful about native V2 not being proven yet, so we'd like to preserve that distinction. Could you update the tested platform/version scope and qualify the data/privacy claim against the current release?

### #1214 — TokenOps
[Tagged OpenCode guide](https://github.com/theagentplane/tokenops/blob/58839a284b758179f10010f74b0eb11168b46e3e/integrations/opencode/README.md) explicitly confirms 1.x CLI only, no 2/desktop support. Nested plugin version 0.7.2 differs from parent 2.14.0; don't confuse those with OpenCode versions. Submitted 1.3.11 minimum not independently established. Doctor reads local DB; saver functions can stop calls, affect tool outputs or modify project MCP config; the guide says some savers are on unless turned off, unlike PR's blanket off-by-default claim. Clarify default activation precisely, version floor, cost estimates and consequences; no account/billing/controller test.

> Thanks, and apologies for the wait. The current guide clearly identifies V1, which we can preserve. Could we confirm the minimum OpenCode version and make the doctor versus saver defaults explicit? Some saver features appear enabled unless switched off, so we'd like the entry to reflect what actually happens after installing it.

### #1221 — Drawa
[Tagged backend](https://github.com/HimalayanNomads/drawa/blob/5e7831c34c73cad2b04ca52a5e190b1d383f87d6/internal/opencode/backend.go) distinguishes version 1.18.32 and V2 2.0.18 and reports both tested; [client](https://github.com/HimalayanNomads/drawa/blob/5e7831c34c73cad2b04ca52a5e190b1d383f87d6/internal/opencode/client.go) implements V2 endpoints alongside V1. PR and README lag the code. Update to exact documented versions, not universal V2 support, and review browser token/remote access/project-config trust/tool approvals separately. No client runtime tested.

> Thanks, and sorry about the backlog. The v0.20.0 backend now lists V1.18.32 and V2.0.18, so this appears to have moved beyond the original PR. Could we refresh the description to reflect both tested API versions, and link the current setup instructions?

### #1222 — trstctl
[Released stdio MCP implementation](https://github.com/ctlplne/trstctl/blob/726af431a4f381038702a91a6923a9455cde49f2/internal/cli/mcp_serve.go) and [current default-branch OpenCode guide](https://github.com/ctlplne/trstctl/blob/9e7576e5b55ce16ed53a29d42230ad33259e07eb/docs/cli.md) (not the release tag) document a local MCP configuration and a constrained read-only role. Portable config shape is distinct from native V2 integration; author reports V1. High sensitivity: workload identity, credentials, inventory and permission-controlled write tools; inspect least-privilege defaults and egress/audit limits without accounts or secrets. Scope to documented read-only use, not general authority.

> Thank you, and sorry for taking so long. The local MCP and read-only role are a useful integration. Given the credential and control-plane boundaries, we'd like to review that scope carefully and link a versioned OpenCode guide. V1 support stays relevant; V2 runtime validation would be a separate evidence update.

## Existing catalog corrections — exact proposed editorial YAML, not applied

Each preserves stable ID/repository. The fenced replacements are suggested editorial values only; assess them with the trusted merged-catalog validator and author before applying. No new versions or data changes have been published.

### #1164 — AgentBox (projects/agentbox)
[Prior batch 7 assessment](../maintenance/assessments/2026-12-24-project-batch-7.json) and exact default source 0dcad10a5aa6dfefd09e538d2713f051c0bedae6: [agent spec](https://github.com/madarco/agentbox/blob/0dcad10a5aa6dfefd09e538d2713f051c0bedae6/packages/agent-registry/src/specs/opencode.ts) uses V1 package and legacy activity plugin; [CLI spec](https://github.com/madarco/agentbox/blob/0dcad10a5aa6dfefd09e538d2713f051c0bedae6/packages/agent-opencode/src/cli/cli-spec.ts) does not establish OpenCode session teleport. Cloud/VM docs support broader deployment descriptions. The moving tray-latest release does not demonstrate the managed CLI integration. Neither current nor submitted text establishes “any agent”, isolation/credential guarantees or subscription usage. Replace tagline and description, preserve name/repo:

```yaml
tagline: Run OpenCode V1 and other coding agents in parallel in local or cloud boxes
description: "AgentBox runs supported coding agents in local Docker, macOS VMs or cloud boxes, with per-box terminals and config sync. The managed OpenCode integration targets V1 and uses a legacy activity plugin; V2 support and OpenCode session teleport are not established for this path. MIT."
```

> Thanks for keeping AgentBox's entry current, and apologies for the delay. We'd like to reflect the newer deployment options while avoiding implying that all agents or V2 session teleport are supported. Could you confirm the current OpenCode-specific boundary and the wording above?

### #1189 — CodeNomad (projects/codenomad)
[Prior pilot assessment](../maintenance/assessments/2026-12-24-pilot.json). Stable v2.0.7 [admission source](https://github.com/NeuralNomadsAI/CodeNomad/blob/b4b502698a0380a0ba8cf65ecda2a654a94683e3/packages/server-rs/src/opencode/admission.rs) requires 2.4.2; release recommends 2.6.7. [Development admission source](https://github.com/NeuralNomadsAI/CodeNomad/blob/68c3444ebc19046bf75200979bbad84dfb27f251/packages/server-rs/src/opencode/admission.rs) requires 2.6.7. These are different channels; accept the proposed 2.4.2 stable floor, not 2.1.2 or a premature dev floor. Replace all fields below (retain name/repo); avoid endorsing remote connection security or artifact availability without separate review.

```yaml
tagline: Native Rust desktop, web and mobile client for OpenCode V2
description: "CodeNomad 2.0 is a Rust/Rune workspace with a standalone Rust server on the shared OpenCode service. It includes Missions, paired HTTPS remote control, browser previews and file/Git tools. Stable v2.0.7 requires OpenCode V2 2.4.2 or newer and recommends 2.6.7; current development source requires 2.6.7."
homepage: https://codenomad.neuralnomadsai.org/
min_version: "2.4.2"
tags:
  - desktop
  - mobile
  - web
  - rust
  - gui
  - remote-control
  - multi-agent
installation: |
  See the [v2.0.7 release](https://github.com/NeuralNomadsAI/CodeNomad/releases/tag/v2.0.7) and upstream OpenCode setup guide for the supported platform and paired HTTPS access.
```

> Thanks for the substantial refresh, and sorry about the wait. Your 2.4.2 minimum matches the stable v2.0.7 source, while current development requires 2.6.7. We'd like to retain both distinctions and replace the obsolete npm instructions with the versioned native release guide. Does the concise wording above work?

### #1190 — Vestige (projects/vestige)
[Prior final project assessment](../maintenance/assessments/2026-12-24-project-batch-12.json). [Released V1 integration guide](https://github.com/samvallad33/vestige/blob/5d6c79e24313242788c07dd78e13279b8dde959d/docs/integrations/opencode.md) documents V1.16.2; V2 evidence is portable MCP configuration, not native hook enforcement. v7.2.3 release reports hardening/receipt changes; the proposed deterministic and hard submillisecond claims are not independently verified. [Tagged npm manifest](https://github.com/samvallad33/vestige/blob/5d6c79e24313242788c07dd78e13279b8dde959d/packages/vestige-mcp-npm/package.json) declares vestige-mcp-server 7.2.3; public [PyPI vestige-mcp 7.2.2](https://pypi.org/project/vestige-mcp/7.2.2/) metadata is available, but exact 7.2.3 npm/PyPI pages were not accessible during this check. Do not equate GitHub release with equivalent registry artifacts; do not recommend @latest. Enhanced authorization/privacy/provenance review remains required. Replace tagline, description, tags, version floor and install instructions; retain name/repo/scope/homepage. Drop `min_version: 1.16.2` because observed tested version is not a documented universal minimum.

```yaml
tagline: Local MCP memory, guardrail and audit tools for coding agents
description: "Vestige offers local signed memory and audit records, guardrail tools and proof tooling. The OpenCode integration is a local MCP server documented against V1 1.16.2; V2-compatible scope is MCP configuration, not independently verified hook enforcement. The upstream GitHub release reviewed is v7.2.3."
tags:
  - mcp
  - memory
  - local-first
  - opencode
  - guardrails
  - causal-memory
  - rust
installation: |
  See the [versioned release](https://github.com/samvallad33/vestige/releases/tag/v7.2.3) and [OpenCode integration guide](https://github.com/samvallad33/vestige/blob/5d6c79e24313242788c07dd78e13279b8dde959d/docs/integrations/opencode.md). Verify the matching package release and provenance before installing.
```

> Thanks for the update and apologies for the delay. The revised guardrail and audit scope looks materially different from the original memory-only entry. We'd like to represent the verified OpenCode MCP surface without implying that V2 native hook enforcement or performance guarantees have been independently tested. A matching published package and current scoped support reference would help us finish the review.

## Re-review gate
Re-fetch open state/head/files and compare current catalog and canonical identity, apply the trusted single-entry/full-candidate intake and rendering gates in an approved environment. Author updates, explicit maintainer decision and enhanced authorization review where noted precede any merge or closure. The proposals above are not replies or approvals. No V1-only entry is rejected simply for its generation.
