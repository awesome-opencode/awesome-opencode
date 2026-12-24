# Compatibility batch 9: external projects (2026-12-24)

**Draft, maintenance branch only.** Seventeen distinct published project IDs. [Structured assessment records](../maintenance/assessments/2026-12-24-project-batch-9.json). Read-only evidence review of pinned source and release metadata, not installs, execution, package-byte verification, upstream accounts, live provider requests or a safety certification.

## Findings

- Thirteen scoped V1 support records, eight scoped V2 support records, one confirmed V1-only current plugin (dotpals), one V2-only current runner (Heym), and eight V2 unknown (three both-major unknown). Kimaki's old V1 release is specifically preserved alongside current V2-only edition.
- Crit, hcom and jailoc implement actual separate native hook generations; jailoc's description needs updating from Docker Compose to its current micro-VM design. Happier's CLI 0.2.28 tag contains generation-aware server adapter and V2 forms, unlike older CLI editions; UI release number alone isn't enough. Heym explicit V2 runner differs from legacy invocation, and GolemBot/eval-harness/Foreman/Forgeo/Ivy Tendril have legacy or generic CLI contracts rather than demonstrated V2 compatibility.
- Hipocampo and Intentic have concrete portable MCP/skill and ACP routes respectively. Handy, herdr-reviewr and current Hexis are generic utilities/terminal/MCP, not proven OpenCode-version integrations; preserve unknown rather than imply incompatibility. Hexis v1.0.0 explicitly changes storage and requires backup for rollback.
- Sensitive account, agent permission, sandbox, network, external messaging/PR, transcript retention and provider usage surfaces require separate enhanced review before promotion.

## Individual evidence

### `crit`

V1: **supported**. Crit v0.25.1 provides actual V1 plugin integration for plan/diff feedback.

V2: **supported**. Same tagged release includes native V2 plugin source, not an inferred port from generic review UI. Live integration and artifact not tested.

Lifecycle: **active**. Active December release and newer source. Review local browser server, shared artifacts, comment dispatch and any network sharing before promotion.

Evidence: [a8e07107 integrations/opencode/plugin/crit.ts](https://github.com/tomasz-tomczyk/crit/blob/a8e071071ca52cc2e8c70e08b22c3380ab709713/integrations/opencode/plugin/crit.ts); [a8e07107 cmd/crit/opencode_install.go](https://github.com/tomasz-tomczyk/crit/blob/a8e071071ca52cc2e8c70e08b22c3380ab709713/cmd/crit/opencode_install.go); [a8e07107 repository-metadata](https://github.com/tomasz-tomczyk/crit/releases/tag/v0.25.1); [a8e07107 integrations/opencode/v2/crit/index.ts](https://github.com/tomasz-tomczyk/crit/blob/a8e071071ca52cc2e8c70e08b22c3380ab709713/integrations/opencode/v2/crit/index.ts); [357ff035 repository-metadata](https://github.com/tomasz-tomczyk/crit).

### `dotpals`

V1: **supported**. Current tagged plugin implements V1 OpenCode activity collection and tests its event transformation.

V2: **unsupported**. The listed OpenCode integration is a legacy V1 callable plugin; V2 requires different plugin contract and no native V2 adapter was found. Generic other-agent functionality is separate.

Lifecycle: **active**. Recent source and November release. Review prompt/tool contents, local web service access, event retention, onboarding writes and configuration backup before recommending.

Evidence: [6fb33272 bridge/adapters/opencode.js](https://github.com/Rikinshah787/dotpals/blob/6fb3327293e0057d759f5590295ece8fcfe814bc/bridge/adapters/opencode.js); [6fb33272 test/opencode.test.js](https://github.com/Rikinshah787/dotpals/blob/6fb3327293e0057d759f5590295ece8fcfe814bc/test/opencode.test.js); [6fb33272 repository-metadata](https://github.com/Rikinshah787/dotpals/releases/tag/v0.13.0); [docs](https://opencode.ai/docs/migrate-v1/); [c3319c82 repository-metadata](https://github.com/Rikinshah787/dotpals).

### `eval-harness`

V1: **supported**. Tagged v0.5.0 implements explicit OpenCode 1.x skill evaluation runner, not just portable grading. Maintainer identifies 1.15.10.

V2: **unknown**. V2 file-based skill compatibility does not verify runner isolation or new event protocol and cost scoring. No V2 qualification; grading prepared evidence remains generic.

Lifecycle: **active**. Unarchived September release and November source. Release warns shell controls are not OS sandbox. Review fixture trust, credential copies, actual spending limits and subprocess isolation; don't advertise hard safety guarantees.

Evidence: [38635c4c scripts/eval/lib/spawn.sh](https://github.com/nano-step/eval-harness/blob/38635c4c25d5a47c42010a2832f134c3490334b5/scripts/eval/lib/spawn.sh); [38635c4c docs/runners.md](https://github.com/nano-step/eval-harness/blob/38635c4c25d5a47c42010a2832f134c3490334b5/docs/runners.md); [38635c4c repository-metadata](https://github.com/nano-step/eval-harness/releases/tag/v0.5.0); [docs](https://opencode.ai/docs/migrate-v1/); [docs](https://opencode.ai/docs/cli/); [706dba76 repository-metadata](https://github.com/nano-step/eval-harness).

### `foreman`

V1: **supported**. Foreman v0.5.1 implements OpenCode 1.x-compatible headless worker invocation and stop/retry. Not an SDK plugin or independent sandbox.

V2: **unknown**. No V2-specific runner or private-server/permission qualification found. Same command name alone doesn't establish V2 worker behavior, stop/retry scope or permission semantics.

Lifecycle: **active**. Unarchived October release/source; future maintenance unknown. Enhanced review of autonomous execution, supervision/model spending, external credentials and worktree permissions.

Evidence: [c3142ef6 src/foreman/workers/opencode.py](https://github.com/thruwire/foreman/blob/c3142ef636617f32f772140125aa310d81ceece9/src/foreman/workers/opencode.py); [c3142ef6 docs/workers.md](https://github.com/thruwire/foreman/blob/c3142ef636617f32f772140125aa310d81ceece9/docs/workers.md); [docs](https://opencode.ai/v1/docs/cli/); [c3142ef6 repository-metadata](https://github.com/thruwire/foreman/releases/tag/v0.5.1); [docs](https://opencode.ai/docs/cli/); [docs](https://opencode.ai/docs/migrate-v1/); [c3142ef6 repository-metadata](https://github.com/thruwire/foreman).

### `forgeo`

V1: **supported**. Forgeo explicitly supports OpenCode-style process invocation, matching V1 CLI. Scope is command adapter, not native integration or safe automatic commits.

V2: **unknown**. Generic CLI process layer may support V2, but current docs don't establish compatible flags, permission handling or V2 isolated-server behavior.

Lifecycle: **active**. Source updated November; September stable release. Review scheduled unattended jobs, automatic commits, repository access and third-party issue backlog credentials.

Evidence: [13f179f7 docs/agent-contract.md](https://github.com/lucaGazzola/forgeo/blob/13f179f7026c6b80a2a25f57f09268d6d1c925ed/docs/agent-contract.md); [e9901cb3 src/forgeo/setup.py](https://github.com/lucaGazzola/forgeo/blob/e9901cb3e83a486d05c89b7b03acbdbbdfb030e8/src/forgeo/setup.py); [13f179f7 src/forgeo/agent.py](https://github.com/lucaGazzola/forgeo/blob/13f179f7026c6b80a2a25f57f09268d6d1c925ed/src/forgeo/agent.py); [docs](https://opencode.ai/v1/docs/cli/); [13f179f7 repository-metadata](https://github.com/lucaGazzola/forgeo/releases/tag/v1.12.1); [docs](https://opencode.ai/docs/cli/); [docs](https://opencode.ai/docs/migrate-v1/); [e9901cb3 repository-metadata](https://github.com/lucaGazzola/forgeo).

### `golembot`

V1: **supported**. Tagged release includes a concrete V1 runner and NDJSON parser, skills/config wiring. Scope legacy CLI, not channel safety.

V2: **unknown**. Portable skills may work, but legacy parser and broad automatic permission config do not establish V2 runtime, tool events or policy behavior. No V2-specific qualification found.

Lifecycle: **active**. Unarchived October release/source, ongoing maintenance not inferred. Enhanced review of agent channel access, credentials, broad permissions, message routing and automatic outbound effects.

Evidence: [aa310a0b src/engines/opencode.ts](https://github.com/0xranx/golembot/blob/aa310a0b28f46a7869acac4df1face2e4285c8fb/src/engines/opencode.ts); [aa310a0b docs/engines/opencode.md](https://github.com/0xranx/golembot/blob/aa310a0b28f46a7869acac4df1face2e4285c8fb/docs/engines/opencode.md); [aa310a0b repository-metadata](https://github.com/0xranx/golembot/releases/tag/v0.52.0); [docs](https://opencode.ai/docs/migrate-v1/); [docs](https://opencode.ai/docs/cli/); [aa310a0b repository-metadata](https://github.com/0xranx/golembot).

### `handy`

V1: **unknown**. General speech-to-text can be useful to OpenCode users but is not an OpenCode V1 integration. Keep generic utility/relevance review separate.

V2: **unknown**. Same generic input utility is neither proven incompatible nor proven V2-specific. No OpenCode-specific source or contract located.

Lifecycle: **active**. Active December release/source. Review generic usefulness, microphone/accessibility permissions and optional post-processing privacy; do not promote as OpenCode integration solely because it types text.

Evidence: [bd77b22e README.md](https://github.com/cjpais/Handy/blob/bd77b22ee33231114da09aff91b37810b9d0e955/README.md); [bd77b22e repository-metadata](https://github.com/cjpais/Handy/releases/tag/v0.10.3); [cbde284e repository-metadata](https://github.com/cjpais/Handy).

### `happier`

V1: **supported**. Exact CLI 0.2.28 tag implements actual V1 server/client paths, separate from remote UI edition.

V2: **supported**. Exact CLI 0.2.28 tag contains V2 route and form adapters. Earlier 0.2.12/0.2.17 limitations in docs do not establish current CLI state. Package artifacts, remote permissions and end-to-end encryption not tested.

Lifecycle: **active**. Active multi-component releases Dec24. Latest UI release is not the CLI release; preserve component version distinction. Review credential broker, remote device handoffs, encryption claims, session privacy and permissions.

Evidence: [df39da7b apps/cli/src/backends/opencode/server/client.ts](https://github.com/happier-dev/happier/blob/df39da7b459933c370fadf6be91bbacbb441002a/apps/cli/src/backends/opencode/server/client.ts); [df39da7b apps/cli/package.json](https://github.com/happier-dev/happier/blob/df39da7b459933c370fadf6be91bbacbb441002a/apps/cli/package.json); [ecaf99ea docs/opencode-feature-matrix.md](https://github.com/happier-dev/happier/blob/ecaf99eaebe3e61304d075364e6a71761cc4212c/docs/opencode-feature-matrix.md); [df39da7b apps/cli/src/backends/opencode/server/openCodeV2Forms.ts](https://github.com/happier-dev/happier/blob/df39da7b459933c370fadf6be91bbacbb441002a/apps/cli/src/backends/opencode/server/openCodeV2Forms.ts); [21f2ad47 repository-metadata](https://github.com/happier-dev/happier/releases/tag/ui-web-v0.2.30); [ecaf99ea repository-metadata](https://github.com/happier-dev/happier).

### `hcom`

V1: **supported**. hcom tag implements native legacy plugin and V1 transcript reader.

V2: **supported**. Same tagged release explicitly adapts V2 event/inbox/plugin host and native transcript schema. Not a live cross-agent message test.

Lifecycle: **active**. November source and October stable release. Review terminal visibility, cross-device relay, spawned agents, messages, session privacy and command authorization.

Evidence: [de33e31a src/opencode_plugin/hcom.ts](https://github.com/aannoo/hcom/blob/de33e31a0cdbba4c5863f7cc050d8b79aa50bcdf/src/opencode_plugin/hcom.ts); [de33e31a src/transcript/opencode.rs](https://github.com/aannoo/hcom/blob/de33e31a0cdbba4c5863f7cc050d8b79aa50bcdf/src/transcript/opencode.rs); [de33e31a src/hooks/opencode.rs](https://github.com/aannoo/hcom/blob/de33e31a0cdbba4c5863f7cc050d8b79aa50bcdf/src/hooks/opencode.rs); [de33e31a repository-metadata](https://github.com/aannoo/hcom/releases/tag/v0.7.31); [47e6d9f9 repository-metadata](https://github.com/aannoo/hcom).

### `herdr-reviewr`

V1: **unknown**. Generic terminal-input feedback path could work with OpenCode V1 but no OpenCode-specific upstream adapter found.

V2: **unknown**. Generic terminal workflow may also work in V2; no V2-specific evidence, do not present as proven integration.

Lifecycle: **active**. Unarchived November release. Review relevance as terminal adjunct, exact-target delivery, external command/pane selection and code/diff privacy.

Evidence: [bb71050c README.md](https://github.com/persiyanov/herdr-reviewr/blob/bb71050caa5d3a0b1a414527783eb7a772447f9f/README.md); [bb71050c tests/send_flow.rs](https://github.com/persiyanov/herdr-reviewr/blob/bb71050caa5d3a0b1a414527783eb7a772447f9f/tests/send_flow.rs); [bb71050c repository-metadata](https://github.com/persiyanov/herdr-reviewr); [bb71050c repository-metadata](https://github.com/persiyanov/herdr-reviewr/releases/tag/v0.52.2).

### `hexis`

V1: **unknown**. Current release is generic MCP with no concrete OpenCode config route inspected. Do not convert prior registry claim into V1 support without historical or current proof.

V2: **unknown**. V2 supports remote MCP generally, but latest Hexis 1.0.0 OpenCode-specific OAuth compatibility not established.

Lifecycle: **active**. Active December 1.0.0 release, upstream reports irreversible storage migration without backup, changed Git/content model. Review new description, workspace secrets/auth, shared resources, proxy and backup before promotion.

Evidence: [9055b0be packages/core-frontend/src/modules/onboarding/agent-clients.ts](https://github.com/Bevel-Software/Hexis/blob/9055b0be7e04b6831512d819b2328d44ba6b4e0c/packages/core-frontend/src/modules/onboarding/agent-clients.ts); [9055b0be packages/hexis-mcp/README.md](https://github.com/Bevel-Software/Hexis/blob/9055b0be7e04b6831512d819b2328d44ba6b4e0c/packages/hexis-mcp/README.md); [9055b0be repository-metadata](https://github.com/Bevel-Software/Hexis/releases/tag/v1.0.0); [docs](https://opencode.ai/docs/migrate-v1/); [442574e3 repository-metadata](https://github.com/Bevel-Software/Hexis).

### `heym`

V1: **unsupported**. Current tag explicitly targets V2 CLI and uses V2-only standalone/model variant invocation. Historical V1 edition not substantiated; do not imply general provider API incompatibility.

V2: **supported**. Tag v0.0.194 contains explicit V2 command builder and tests for V2 flags, with OpenCode Go model gateway integration. Scope actual runner; no account, PR or isolation test executed.

Lifecycle: **active**. Active December release. Enhanced review of provider credentials, paid usage, GitHub PR/commit side effects, sandbox/network and host subprocess permissions.

Evidence: [5e6a4b25 backend/app/services/opencode_runner_service.py](https://github.com/heymrun/heym/blob/5e6a4b259bcb4ad411767566ff910d2810820496/backend/app/services/opencode_runner_service.py); [5e6a4b25 backend/tests/test_opencode_runner_service.py](https://github.com/heymrun/heym/blob/5e6a4b259bcb4ad411767566ff910d2810820496/backend/tests/test_opencode_runner_service.py); [docs](https://opencode.ai/docs/cli/); [5e6a4b25 frontend/src/docs/content/nodes/opencode-go-node.md](https://github.com/heymrun/heym/blob/5e6a4b259bcb4ad411767566ff910d2810820496/frontend/src/docs/content/nodes/opencode-go-node.md); [5e6a4b25 repository-metadata](https://github.com/heymrun/heym/releases/tag/v0.0.194); [6c6e2c65 repository-metadata](https://github.com/heymrun/heym).

### `hipocampo`

V1: **supported**. Tagged release documents and ships OpenCode-specific MCP config plus skill workflow.

V2: **supported**. The same documented MCP/file-based skill contract is supported by V2 legacy config migration. Actual remote memory, embeddings, scoped tools and auth untested; no native plugin claim.

Lifecycle: **active**. Recent release/source with more tools and local embedding defaults described; catalog stale. Review memory retention, embedding provider, injection/security claims, cross-agent writes and credentials.

Evidence: [db602c57 docs/opencode-integration.md](https://github.com/carrasquelalex1/hipocampo/blob/db602c57faf6b7e7a732c46da99903e10722c0fd/docs/opencode-integration.md); [db602c57 SKILL.md](https://github.com/carrasquelalex1/hipocampo/blob/db602c57faf6b7e7a732c46da99903e10722c0fd/SKILL.md); [db602c57 repository-metadata](https://github.com/carrasquelalex1/hipocampo/releases/tag/v6.1.0); [docs](https://opencode.ai/docs/migrate-v1/); [e122f51a repository-metadata](https://github.com/carrasquelalex1/hipocampo).

### `intentic`

V1: **supported**. Explicit OpenCode ACP provider card and adapter match V1 documented stdio ACP command. Not full provider/VM runtime certification.

V2: **supported**. V2 documents same stdio ACP protocol 1; tagged explicit OpenCode ACP card and adapter qualify this limited transport surface. No actual connection, model/permission or sandbox check.

Lifecycle: **active**. Active Dec24 release/source. Review sandbox boundaries, browser/phone control, agent credentials, connected services/network and external effects.

Evidence: [69d785e9 _extensions/acp-agents/intentic-extension.json](https://github.com/intentic/intentic/blob/69d785e9fa30189e1c119b50116aaf993a044d67/_extensions/acp-agents/intentic-extension.json); [69d785e9 _sandbox/sandbox/src/runtimes/acp/acp-adapter.ts](https://github.com/intentic/intentic/blob/69d785e9fa30189e1c119b50116aaf993a044d67/_sandbox/sandbox/src/runtimes/acp/acp-adapter.ts); [70f8517f _extensions/acp-agents/README.md](https://github.com/intentic/intentic/blob/70f8517fde1f8c3abcc99463174072f02e47b921/_extensions/acp-agents/README.md); [docs](https://opencode.ai/v1/docs/cli/); [docs](https://opencode.ai/docs/cli/acp/); [69d785e9 repository-metadata](https://github.com/intentic/intentic/releases/tag/v1.472.0); [70f8517f repository-metadata](https://github.com/intentic/intentic).

### `ivy-tendril`

V1: **supported**. Tagged release has concrete V1 CLI runner/model and event parsing integration.

V2: **unknown**. Legacy installer and variant flags point to V1; no V2 generation detection/adapter found. Some generic CLI paths may work, but V2 model and event behavior unverified.

Lifecycle: **active**. Unarchived September release, November source; extension marked WIP in release despite title. Review worktree isolation, model credentials/usage, memory and remote changes.

Evidence: [f6b1de3d src/Ivy.Tendril.Agents/Providers/OpenCode/OpenCodeCli.cs](https://github.com/Ivy-Interactive/Ivy-Tendril/blob/f6b1de3dc299a4153d44e08409fe3aa6390f542b/src/Ivy.Tendril.Agents/Providers/OpenCode/OpenCodeCli.cs); [f6b1de3d src/Ivy.Tendril.Docs/Docs/06_CodingAgents/04_OpenCode.md](https://github.com/Ivy-Interactive/Ivy-Tendril/blob/f6b1de3dc299a4153d44e08409fe3aa6390f542b/src/Ivy.Tendril.Docs/Docs/06_CodingAgents/04_OpenCode.md); [ae5064be src/Ivy.Tendril.Agents/Providers/OpenCode/OpenCodeEventParser.cs](https://github.com/Ivy-Interactive/Ivy-Tendril/blob/ae5064bed7e7f313b5715219f315c71d3ed00ef2/src/Ivy.Tendril.Agents/Providers/OpenCode/OpenCodeEventParser.cs); [docs](https://opencode.ai/v1/docs/cli/); [f6b1de3d repository-metadata](https://github.com/Ivy-Interactive/Ivy-Tendril/releases/tag/v1.2.4); [docs](https://opencode.ai/docs/migrate-v1/); [docs](https://opencode.ai/docs/cli/); [ae5064be repository-metadata](https://github.com/Ivy-Interactive/Ivy-Tendril).

### `jailoc`

V1: **supported**. Tag ships explicit V1 runtime and TUI notification adapter; no sandbox or notification runtime test.

V2: **supported**. Tag ships separate V2-native TUI notification and runtime path, not generic launch. Source cites 2.2.5. Sandbox safety not verified.

Lifecycle: **active**. Active release December 23. Catalog still describes Docker Compose; current README describes libkrun micro-VM model. Review guest mount/credential and network limits, pinned binary provenance and actual isolation.

Evidence: [13ba0983 plugin/notify-opencode1.mjs](https://github.com/seznam/jailoc/blob/13ba09833db91f194bc55e8c393ee15c06b98287/plugin/notify-opencode1.mjs); [13ba0983 internal/agent/agent.go](https://github.com/seznam/jailoc/blob/13ba09833db91f194bc55e8c393ee15c06b98287/internal/agent/agent.go); [13ba0983 repository-metadata](https://github.com/seznam/jailoc/releases/tag/v2.14.0); [13ba0983 plugin/notify-opencode2.mjs](https://github.com/seznam/jailoc/blob/13ba09833db91f194bc55e8c393ee15c06b98287/plugin/notify-opencode2.mjs); [13ba0983 repository-metadata](https://github.com/seznam/jailoc).

### `kimaki`

V1: **supported**. Preserve historical kimaki@0.31.0 as verified source-level V1 client edition. Current kimaki@1.13.0 is explicitly V2-only; no old binary/reliability guarantee.

V2: **supported**. Current tag requires V2 with explicit minimum 2.0.29 and actual native client/service adapter. Discord, provider login and external effects untested.

Lifecycle: **active**. Active December release; historical V1 edition preserved separately. High-risk remote chat-to-code, provider subscription/credentials, Discord permissions, transcript and execution security; avoid promoting provider subscription workarounds.

Evidence: [d9a48e5c cli/package.json](https://github.com/remorses/kimaki/blob/d9a48e5cac5e20d72bbd49f83a54e0541fca58ca/cli/package.json); [d9a48e5c website/src/docs/docs/remote-access/opencode-server.mdx](https://github.com/remorses/kimaki/blob/d9a48e5cac5e20d72bbd49f83a54e0541fca58ca/website/src/docs/docs/remote-access/opencode-server.mdx); [3f40641a README.md](https://github.com/remorses/kimaki/blob/3f40641a3c98fa4684232369689cecf09a9354a8/README.md); [3f40641a kimaki/src/opencode-server.ts](https://github.com/remorses/kimaki/blob/3f40641a3c98fa4684232369689cecf09a9354a8/kimaki/src/opencode-server.ts); [3f40641a repository-metadata](https://github.com/remorses/kimaki/releases/tag/kimaki@1.13.0); [3f40641a repository-metadata](https://github.com/remorses/kimaki/).

## Combined validation

On exact maintenance parent `d702c9a15d8b1c5826881d546ee81782b1ef8c08`, actual Node v24.24.0 CLI validated 147 distinct assessment records and projected all 200 stable registry IDs exactly once. Views: 104 current V2, 12 confirmed V1 legacy, 16 V1-supported/V2-unverified, 3 archive, 65 unverified (53 unassessed plus 12 assessed unknown). Major slot totals: V1 107 supported, 25 unsupported, 15 unknown; V2 105 supported, 13 unsupported, 29 unknown. One V2-supported record has archival precedence. All 115 existing maintenance regression tests passed. Published README SHA-256 `841325f5952f7bc515765414817dc2518c739669dfa21ef79b9f7a69050e581e` and registry SHA-256 `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75` remain unchanged. No public PR action or publication.
