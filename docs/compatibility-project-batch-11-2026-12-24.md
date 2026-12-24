# Compatibility batch 11: external projects (2026-12-24)

**Draft, maintenance branch only.** 17 distinct published project IDs; [structured evidence](../maintenance/assessments/2026-12-24-project-batch-11.json). Read-only source/release evidence, not execution, dependency installation, account/credential access, runtime certification, security certification or public changes.

## Findings

- 17 scoped V1 support, 14 scoped V2 support, and three identified V1-only integration paths: A2A's legacy upstream server adapter (A2A SDK V2 is not OpenCode V2), OpenCode Kanban's legacy status API (repository redirects to TomCC7), OrcaReplay's legacy plugin capture path.
- LoopTroop, Octto, Orkas, OpenCode Mobile, P4OC and OpenTab have concrete generation-specific transport, hooks, CLI or database adapters. OpenClient current source has both API generations; no GitHub release observed. Distinguish source scope from an independently tested mobile binary.
- OpenCode Vim's GitHub latest endpoint returns a V1 release, but separately listed stable V2.3.0 tag is real and its source contains native V2 manifest and Vim tests. Separate fork editions, not a plugin.
- Kranz, NextProb, OCP, Open Walnut, Parallel Code and PPT Design Skill have scoped portable config/file, ACP or terminal integration, not guaranteed whole-product parity. OCP, Kanban, OrcaReplay and PPT Design Skill lifecycle stays unknown due older source/unverified release continuity, not automatic archive.
- Enhanced security/editorial review is required for provider credentials, API capture/traces, sandbox/network/remote control, lifecycle mutations, automation and financial or external effects. No such operation performed. Compatibility does not imply authorization or safety.

## Individual evidence

### `kranz`

V1: **supported**. Tagged Kranz provides explicit OpenCode V1 MCP configuration, skill files and tool backend.

V2: **supported**. Official V2 compatibility includes legacy local MCP configuration and file skills. Scope portable contract; no service lifecycle, authorization or runtime checks performed.

Lifecycle: **active**. Active recent release/source. Enhanced review of service start/stop/restart, logs, scope and authorization boundaries; no operational instructions executed.

Evidence: [4642a953 docs/guide/mcp.md](https://github.com/kranz-org/kranz/blob/4642a953d8aeb557d6854d6df18d0e4c243fd401/docs/guide/mcp.md); [4642a953 skills/kranz-services/SKILL.md](https://github.com/kranz-org/kranz/blob/4642a953d8aeb557d6854d6df18d0e4c243fd401/skills/kranz-services/SKILL.md); [4642a953 internal/mcp/lifecycle_tools.go](https://github.com/kranz-org/kranz/blob/4642a953d8aeb557d6854d6df18d0e4c243fd401/internal/mcp/lifecycle_tools.go); [4642a953 repository-metadata](https://github.com/kranz-org/kranz/releases/tag/v0.22.1); [docs](https://opencode.ai/docs/migrate-v1/); [f5d9b385 repository-metadata](https://github.com/kranz-org/kranz).

### `looptroop`

V1: **supported**. LoopTroop v0.6.5 explicitly maintains a V1 transport and version-specific fixture.

V2: **supported**. Distinct native V2 transport and CI fixture are present in exact release. Test definitions/pins do not prove execution or all permission recovery flows.

Lifecycle: **active**. Active Dec24 source, November release. Enhanced review of unattended agent permissions, retries, worktree resets, provider/model spend, GitHub effects; don't equate worktrees with OS sandbox.

Evidence: [10eb9fcc server/opencode/v1Transport.ts](https://github.com/looptroop-ai/LoopTroop/blob/10eb9fcce706d1a964a254bc6c77c234b440cd56/server/opencode/v1Transport.ts); [10eb9fcc scripts/ci-tools/opencode-v1/package.json](https://github.com/looptroop-ai/LoopTroop/blob/10eb9fcce706d1a964a254bc6c77c234b440cd56/scripts/ci-tools/opencode-v1/package.json); [10eb9fcc repository-metadata](https://github.com/looptroop-ai/LoopTroop/releases/tag/v0.6.5); [10eb9fcc server/opencode/v2Transport.ts](https://github.com/looptroop-ai/LoopTroop/blob/10eb9fcce706d1a964a254bc6c77c234b440cd56/server/opencode/v2Transport.ts); [10eb9fcc scripts/ci-tools/opencode-v2/package.json](https://github.com/looptroop-ai/LoopTroop/blob/10eb9fcce706d1a964a254bc6c77c234b440cd56/scripts/ci-tools/opencode-v2/package.json); [c5622ce2 repository-metadata](https://github.com/looptroop-ai/LoopTroop).

### `nextprob`

V1: **supported**. NextProb tag explicitly supports OpenCode terminal use plus portable file skill. Scope file discovery/terminal integration, not notebook code execution safety.

V2: **supported**. Tag supplies actual file skill and explicit OpenCode terminal route; V2 supports same file-based definitions and root terminal command. Full Electron runtime and each extension untested.

Lifecycle: **active**. Unarchived October release/source. Review extension marketplace, HTML/script sandboxing, workspace changes, external publishing and secrets.

Evidence: [4f3324f8 README.md](https://github.com/NextProb/nextprob/blob/4f3324f81f759bcf1b96b20b1b59e95f991f89f5/README.md); [4f3324f8 bundled-skills/nextprob/SKILL.md](https://github.com/NextProb/nextprob/blob/4f3324f81f759bcf1b96b20b1b59e95f991f89f5/bundled-skills/nextprob/SKILL.md); [docs](https://opencode.ai/v1/docs/cli/); [4f3324f8 repository-metadata](https://github.com/NextProb/nextprob/releases/tag/v0.5.0); [docs](https://opencode.ai/docs/migrate-v1/); [docs](https://opencode.ai/docs/cli/); [188b9220 repository-metadata](https://github.com/NextProb/nextprob).

### `ocp`

V1: **supported**. Tagged OCP profile manager explicitly operates V1 config filesystem location, not runtime.

V2: **supported**. V2 uses same supported config locations and legacy fields, so config-file switching is scoped portable evidence; arbitrary profile plugin/tool/version compatibility remains separate.

Lifecycle: **unknown**. Unarchived; March stable release, June source, no recent maintenance proof. Review Git profile trust, file/symlink changes, backups and secrets; lifecycle uncertain.

Evidence: [c4477e19 src/main/java/com/github/alvarosanchez/ocp/service/ProfileService.java](https://github.com/alvarosanchez/ocp/blob/c4477e195cac6949dbc1c72a6d4cea89da4d4e3c/src/main/java/com/github/alvarosanchez/ocp/service/ProfileService.java); [c4477e19 site/src/content/docs/concepts/repositories-and-profiles.mdx](https://github.com/alvarosanchez/ocp/blob/c4477e195cac6949dbc1c72a6d4cea89da4d4e3c/site/src/content/docs/concepts/repositories-and-profiles.mdx); [c4477e19 repository-metadata](https://github.com/alvarosanchez/ocp/releases/tag/v1.0.0); [docs](https://opencode.ai/docs/migrate-v1/); [95cd30ea repository-metadata](https://github.com/alvarosanchez/ocp).

### `octto`

V1: **supported**. Tagged Octto explicitly supports V1 >=1.18.29 via legacy server factory.

V2: **supported**. Same tag native V2 host implementation and reported V2 stub-model E2E tier; no independent test run.

Lifecycle: **active**. Active November release/source. Review browser endpoints, interactive answers, model probes, parallel branches, generated data and network permissions.

Evidence: [b4e3ed92 src/index.ts](https://github.com/vtemian/octto/blob/b4e3ed92087568aaba63de1e7e119835d8979c76/src/index.ts); [b4e3ed92 src/host/v1.ts](https://github.com/vtemian/octto/blob/b4e3ed92087568aaba63de1e7e119835d8979c76/src/host/v1.ts); [b4e3ed92 repository-metadata](https://github.com/vtemian/octto/releases/tag/v0.5.0); [b4e3ed92 src/host/v2.ts](https://github.com/vtemian/octto/blob/b4e3ed92087568aaba63de1e7e119835d8979c76/src/host/v2.ts); [b4e3ed92 repository-metadata](https://github.com/vtemian/octto).

### `open-walnut`

V1: **supported**. Tag concretely implements OpenCode ACP engine and maintainer-reported legacy probe, not generic unsupported CLI mapping.

V2: **supported**. Official V2 CLI exposes equivalent ACP protocol 1; tagged specific OpenCode descriptor and worker route support this scoped transport. Other remote, session control and V2-only features unverified.

Lifecycle: **active**. Active December release/source. Review self-hosted web and remote control, provider auth, session transcripts, SSH and permission boundaries.

Evidence: [59a9a9fd src/core/agents/engine-registry.ts](https://github.com/EvanZhang008/open-walnut/blob/59a9a9fdccd155c0d44d96eb391021e3a7c20a45/src/core/agents/engine-registry.ts); [59a9a9fd src/providers/agent-command-map.ts](https://github.com/EvanZhang008/open-walnut/blob/59a9a9fdccd155c0d44d96eb391021e3a7c20a45/src/providers/agent-command-map.ts); [59a9a9fd docs/plan/agent-provider-platform.md](https://github.com/EvanZhang008/open-walnut/blob/59a9a9fdccd155c0d44d96eb391021e3a7c20a45/docs/plan/agent-provider-platform.md); [59a9a9fd repository-metadata](https://github.com/EvanZhang008/open-walnut/releases/tag/v0.6.53); [docs](https://opencode.ai/docs/cli/acp/); [878e9bae repository-metadata](https://github.com/EvanZhang008/open-walnut).

### `openclient`

V1: **supported**. Exact current source implements real legacy HTTP client paths. No GitHub release observed; app distribution/runtime not independently verified.

V2: **supported**. Exact source explicitly has V2 probe and session/forms/config adapters, including released route handling. Some preview and future features remain distinct; no verified App Store binary or device test.

Lifecycle: **active**. Recent November source; no GitHub release observed. Review remote connectivity, permissions, Keychain/credential import, native device tools/bridges and App Store edition provenance.

Evidence: [f9f391d7 OpenCodeIOSClient/API/OpenCodeAPIClient.swift](https://github.com/ntoporcov/openclient/blob/f9f391d7b29078e2807a6a6bcd4be34dccfcb840/OpenCodeIOSClient/API/OpenCodeAPIClient.swift); [f9f391d7 docs/opencode-v2-feature-roadmap.md](https://github.com/ntoporcov/openclient/blob/f9f391d7b29078e2807a6a6bcd4be34dccfcb840/docs/opencode-v2-feature-roadmap.md); [f9f391d7 OpenCodeIOSClient/API/OpenCodeAPIClient+V2Configuration.swift](https://github.com/ntoporcov/openclient/blob/f9f391d7b29078e2807a6a6bcd4be34dccfcb840/OpenCodeIOSClient/API/OpenCodeAPIClient+V2Configuration.swift); [f9f391d7 repository-metadata](https://github.com/ntoporcov/openclient).

### `opencode-a2a`

V1: **supported**. Tag v1.4.0 implements actual V1 upstream server/client integration. Release's A2A SDK V2 task lifecycle is a different protocol.

V2: **unsupported**. Current upstream client uses legacy root server routes. OpenCode V2's breaking server API requires a different adapter; A2A SDK V2 migration does not provide it.

Lifecycle: **active**. Active October release. Review network ingress/peer calls/auth, agent identity, remote execution and session privacy; production readiness not certified.

Evidence: [5f684d5b src/opencode_a2a/opencode_upstream_client.py](https://github.com/Intelligent-Internet/opencode-a2a/blob/5f684d5bfc9ae32487312b01bc7dc8b6acbc9c1e/src/opencode_a2a/opencode_upstream_client.py); [5f684d5b README.md](https://github.com/Intelligent-Internet/opencode-a2a/blob/5f684d5bfc9ae32487312b01bc7dc8b6acbc9c1e/README.md); [5f684d5b repository-metadata](https://github.com/Intelligent-Internet/opencode-a2a/releases/tag/v1.4.0); [docs](https://opencode.ai/docs/migrate-v1/); [5d470020 repository-metadata](https://github.com/Intelligent-Internet/opencode-a2a).

### `opencode-kanban`

V1: **supported**. Tagged Rust Kanban integrates legacy OpenCode server/session status and tmux workflows.

V2: **unsupported**. Advertised integrated session/status path calls V1 root endpoints with no V2 transport identified. Generic tmux launch might work, not full V2 Kanban.

Lifecycle: **unknown**. Listed qrafty-ai URL resolves to TomCC7/opencode-kanban with stable GitHub ID. Latest August release/source; no proof ongoing maintenance. Keep stable catalog ID; review worktree/terminal actions.

Evidence: [a4b331ee src/opencode/status_server.rs](https://github.com/TomCC7/opencode-kanban/blob/a4b331ee0671a12bc09f2f1f8519fa2b0699c20b/src/opencode/status_server.rs); [a4b331ee src/opencode/server.rs](https://github.com/TomCC7/opencode-kanban/blob/a4b331ee0671a12bc09f2f1f8519fa2b0699c20b/src/opencode/server.rs); [a4b331ee repository-metadata](https://github.com/TomCC7/opencode-kanban/releases/tag/v0.6.3); [docs](https://opencode.ai/docs/migrate-v1/); [a4b331ee repository-metadata](https://github.com/qrafty-ai/opencode-kanban).

### `opencode-mobile`

V1: **supported**. Tagged app explicitly detects V1 API and retains legacy shape.

V2: **supported**. Tag implements real V2 API detection and wire translation, not inferred mobile support. Actual device/package/approval check not performed.

Lifecycle: **active**. Active December release, release metadata reports staged Google Play rollout rather than full availability. Review remote server auth, signing, network privacy and permission control.

Evidence: [99259663 src/lib/api-detect.ts](https://github.com/dzianisv/opencode-mobile/blob/99259663816ccadc0b205c9ab27d00099b3610bb/src/lib/api-detect.ts); [99259663 src/lib/v2-shape.ts](https://github.com/dzianisv/opencode-mobile/blob/99259663816ccadc0b205c9ab27d00099b3610bb/src/lib/v2-shape.ts); [99259663 repository-metadata](https://github.com/dzianisv/opencode-mobile/releases/tag/v0.4.36); [1c6ae451 repository-metadata](https://github.com/dzianisv/opencode-mobile).

### `opencode-vim`

V1: **supported**. Fork has separate V1 edition v1.19.6-ocv.4.14, not a plugin.

V2: **supported**. Separate exact stable V2.3.0-ocv.4.15 release and source manifest, Vim integration test definitions. GitHub latest endpoint pointing V1 doesn't imply no V2; package signatures/distribution not checked.

Lifecycle: **active**. Separate V1/V2 distributions active November; preserve both. Review fork upstream security fixes, package provenance, installer and migration differences.

Evidence: [3a5d6edd packages/opencode/package.json](https://github.com/leohenon/opencode-vim/blob/3a5d6edd8f18f2d55b83d25b81afd4b9a76d247e/packages/opencode/package.json); [3a5d6edd README.md](https://github.com/leohenon/opencode-vim/blob/3a5d6edd8f18f2d55b83d25b81afd4b9a76d247e/README.md); [3a5d6edd repository-metadata](https://github.com/leohenon/opencode-vim/releases/tag/v1.19.6-ocv.4.14); [e226122b packages/cli/package.json](https://github.com/leohenon/opencode-vim/blob/e226122b66ff81bc54e7e8e01aab922d6c52d2f5/packages/cli/package.json); [e226122b packages/tui/test/cli/tui/prompt-vim-integration.test.tsx](https://github.com/leohenon/opencode-vim/blob/e226122b66ff81bc54e7e8e01aab922d6c52d2f5/packages/tui/test/cli/tui/prompt-vim-integration.test.tsx); [e226122b repository-metadata](https://github.com/leohenon/opencode-vim/releases/tag/v2.3.0-ocv.4.15); [92ca7bc7 repository-metadata](https://github.com/leohenon/opencode-vim).

### `opentab`

V1: **supported**. OpenTab tag implements legacy SQLite history/usage backend.

V2: **supported**. Tag has native V2 schema detection and read-only compatibility views; release notes explicitly fix V2.4+ row layout. No live DB or cost accuracy test.

Lifecycle: **active**. Active December release/source. Review transcript storage/privacy, cost estimate limits and provider/source provenance.

Evidence: [2b6fca40 src/opentab/stores/opencode.py](https://github.com/hamidi-dev/opentab/blob/2b6fca40fcbeeffcfd1de79908185c36e0206a77/src/opentab/stores/opencode.py); [2b6fca40 src/opentab/stores/opencode_v2.py](https://github.com/hamidi-dev/opentab/blob/2b6fca40fcbeeffcfd1de79908185c36e0206a77/src/opentab/stores/opencode_v2.py); [2b6fca40 repository-metadata](https://github.com/hamidi-dev/opentab/releases/tag/v1.37.1); [2b6fca40 repository-metadata](https://github.com/hamidi-dev/opentab).

### `orcareplay`

V1: **supported**. Current OpenCode adapter uses legacy plugin/API capture path; source inspection only. Highly sensitive capture of model traffic and traces; do not endorse or execute.

V2: **unsupported**. Current recording adapter requires V1 hook interface; no V2 native migration observed. Generic replay tooling is separate. No operational capture or credential handling performed.

Lifecycle: **unknown**. October source; no GitHub latest release observed. Enhanced independent security review of interception, consent, provider authorization, redaction, tokens and trace retention. Current maintenance unclear.

Evidence: [a9178ca2 packages/adapters/src/opencode-capture.ts](https://github.com/Continuum-AI-Corp/OrcaReplay/blob/a9178ca26af95cfd3231b8eb2da4ae11dbbd0a84/packages/adapters/src/opencode-capture.ts); [a9178ca2 docs/opencode-capture.md](https://github.com/Continuum-AI-Corp/OrcaReplay/blob/a9178ca26af95cfd3231b8eb2da4ae11dbbd0a84/docs/opencode-capture.md); [a9178ca2 packages/adapters/src/opencode.ts](https://github.com/Continuum-AI-Corp/OrcaReplay/blob/a9178ca26af95cfd3231b8eb2da4ae11dbbd0a84/packages/adapters/src/opencode.ts); [docs](https://opencode.ai/docs/migrate-v1/); [a9178ca2 repository-metadata](https://github.com/Continuum-AI-Corp/OrcaReplay).

### `orkas`

V1: **supported**. Tag includes OpenCode V1-specific subprocess invocation and event mapping.

V2: **supported**. Same tag explicitly adapts V2 flags and isolates per-run server, with version-specific event mapping. No app, model or permission checks performed.

Lifecycle: **active**. Active December release/source. Review autonomous agents, scheduled jobs, broad permission modes, finance/trade capabilities, local key handling, and external writes; no financial or tool operation endorsed.

Evidence: [c344e987 src/main/features/local_agents/backends/opencode.ts](https://github.com/Orkas-AI/Orkas/blob/c344e98709fc54b5eae650721e9754bd787a62f9/src/main/features/local_agents/backends/opencode.ts); [c344e987 repository-metadata](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.11); [24ab1dbe repository-metadata](https://github.com/Orkas-AI/Orkas).

### `p4oc`

V1: **supported**. Tagged P4OC legacy HTTP API path implements V1 mobile client.

V2: **supported**. Tag includes distinct V2 session/chat implementation and explicitly rejects unsupported operations. No device/permission/auth testing.

Lifecycle: **active**. Active December release/source. Review server exposure, Android signing, terminal access, remote auth and permission confirmation.

Evidence: [90419d9f app/src/main/java/dev/blazelight/p4oc/core/network/OpenCodeApi.kt](https://github.com/theblazehen/P4OC/blob/90419d9f6b55edbd139ef4b37818f5c934d652c3/app/src/main/java/dev/blazelight/p4oc/core/network/OpenCodeApi.kt); [90419d9f repository-metadata](https://github.com/theblazehen/P4OC/releases/tag/v0.16.1); [90419d9f app/src/main/java/dev/blazelight/p4oc/core/network/V2SessionOpenCodeApi.kt](https://github.com/theblazehen/P4OC/blob/90419d9f6b55edbd139ef4b37818f5c934d652c3/app/src/main/java/dev/blazelight/p4oc/core/network/V2SessionOpenCodeApi.kt); [90419d9f repository-metadata](https://github.com/theblazehen/P4OC).

### `parallel-code`

V1: **supported**. Explicit OpenCode command descriptor and documented worktree terminal workflow match legacy CLI.

V2: **supported**. Same named plain terminal command is official V2 entrypoint. Scope basic launch in separate worktree, not native V2 status, exact session resume or orchestration parity.

Lifecycle: **active**. Active December release. Review multi-agent worktree merge behavior, command/permission settings, provider auth, session resume and remote operations.

Evidence: [d3328507 electron/ipc/agents.ts](https://github.com/johannesjo/parallel-code/blob/d3328507749d652a3c17524c841172f0947a2fc2/electron/ipc/agents.ts); [d3328507 README.md](https://github.com/johannesjo/parallel-code/blob/d3328507749d652a3c17524c841172f0947a2fc2/README.md); [docs](https://opencode.ai/v1/docs/cli/); [d3328507 repository-metadata](https://github.com/johannesjo/parallel-code/releases/tag/v7.2.0); [d3328507 electron/shared/session-resume.ts](https://github.com/johannesjo/parallel-code/blob/d3328507749d652a3c17524c841172f0947a2fc2/electron/shared/session-resume.ts); [docs](https://opencode.ai/docs/cli/); [3f0be4ee repository-metadata](https://github.com/johannesjo/parallel-code).

### `ppt-design-skill`

V1: **supported**. Explicit OpenCode-targeted installer config and actual skill files support V1 discovery contract.

V2: **supported**. V2 migration preserves skill file/discovery contract; scope skill availability only, not presentation quality or script/provider execution.

Lifecycle: **unknown**. Unarchived September source; no latest GitHub release observed. Review external image provider credentials/cost, file/script operations, asset/license provenance, unverified speed/style claims and current lifecycle.

Evidence: [cbf7ef13 installer/platforms/opencode.json](https://github.com/sunchaokun/PPT-Design-Skill/blob/cbf7ef1324a026b29e2b77b71e2034554ddd3e22/installer/platforms/opencode.json); [cbf7ef13 skill/SKILL.md](https://github.com/sunchaokun/PPT-Design-Skill/blob/cbf7ef1324a026b29e2b77b71e2034554ddd3e22/skill/SKILL.md); [docs](https://opencode.ai/docs/migrate-v1/); [cbf7ef13 repository-metadata](https://github.com/sunchaokun/PPT-Design-Skill).

## Combined validation

On exact maintenance parent `0a26e78d9285d7b63893d5eabf1eb857b26d21fc`, actual Node v24.24.0 CLI validated 183 distinct assessments and projected all 200 stable registry IDs exactly once. Views: 132 current V2, 18 confirmed V1 legacy, 17 V1-supported/V2-unverified, 3 archive, 30 unverified (17 unassessed + 13 assessed unknown). Major slot totals V1 138 supported, 29 unsupported, 16 unknown; V2 133 supported, 19 unsupported, 31 unknown. One V2-supported record is under archival precedence. All 115 existing maintenance regression tests passed. Published README SHA-256 `841325f5952f7bc515765414817dc2518c739669dfa21ef79b9f7a69050e581e` and registry SHA-256 `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75` unchanged. No public publication or upstream runtime operation.
