# Compatibility batch 7: external projects (2026-12-24)

**Draft, branch-only.** 17 distinct published project IDs. Assessment records are in [batch 7 JSON](../maintenance/assessments/2026-12-24-project-batch-7.json). Read-only pinned-source review, not installs, package-byte verification, provider API calls, account access, safety certification, or live compatibility tests. A supported state applies only to the described surface; unverified means evidence is missing, not proven broken. A project's own version number is unrelated to OpenCode's major.

## Results

- Six scoped V2 support records; fourteen scoped V1 support records; one explicit V1-only managed path; ten V2 unknown (three both-major unknown).
- Agent Teams, AgentGlass and Caprock have explicit V2 runtime-specific paths; Agent Harness and CallMe have portable file/MCP surfaces; Bifrost is explicitly experimental in the official V2 docs.
- Sensitive account/proxy/credentials, monitoring, phone, sandbox, permissions, finance and telemetry integrations need an additional editorial/security review before promotion. A compatible integration is not permission to operate it.
- Assay source URL returns 404 while a historical PyPI release remains indexed; preserve the stable ID, leave current lifecycle unknown, investigate source provenance. This is not a confirmed deletion or an automatic archive.
- The published README and registry remain unchanged; assessment records and this report are maintenance branch drafts only.

## Individual evidence

### `ag-local-bridge`

V1: scoped support. Source documentation provides an explicit V1-style OpenCode provider configuration. Scope is config/protocol mapping, not evidence of provider authorization, reliability, or a verified request. High-risk bridge: independent provider terms, credential handling, privacy and quota/security review before any promotion.

V2: unknown. V2 migrates legacy provider configuration, but this undocumented third-party upstream bridge's V2 tool streaming and request behavior are not established. Do not endorse or expose provider subscription workarounds.

Lifecycle: **active**. Recent source observed; no GitHub release observed. Keep security-sensitive bridge in editorial review instead of advertising subscription circumvention.

Evidence: [40cf5177 README.md](https://github.com/marcodiniz/ag-local-bridge/blob/40cf5177a4820ce8b6fa774cc38f877845524aa3/README.md); [docs](https://opencode.ai/v1/docs/providers/); [docs](https://opencode.ai/docs/migrate-v1/); [40cf5177 repository-metadata](https://github.com/marcodiniz/ag-local-bridge).

### `agent-harness`

V1: scoped support. Agent-harness v2.1.1 (its own version) has a concrete OpenCode file adapter, not a native plugin runtime.

V2: scoped support. Existing OpenCode agent/command/skill file layouts are supported by V2 migration. The tagged file adapter supports this limited portable surface; arbitrary imported assets/plugins and native V2 config not certified.

Lifecycle: **active**. Repository is unarchived with September tagged release and later source; recent activity evidence is modest, not a maintenance guarantee.

Evidence: [dc2aeacf src/host-adapters/opencode.ts](https://github.com/ar27111994/agent-harness/blob/dc2aeacfc7bf3a9d75216d9e2ecf6f461bd4939a/src/host-adapters/opencode.ts); [dc2aeacf docs/reference/hosts/opencode.md](https://github.com/ar27111994/agent-harness/blob/dc2aeacfc7bf3a9d75216d9e2ecf6f461bd4939a/docs/reference/hosts/opencode.md); [dc2aeacf repository-metadata](https://github.com/ar27111994/agent-harness/releases/tag/v2.1.1); [docs](https://opencode.ai/docs/migrate-v1/); [79e4db95 repository-metadata](https://github.com/ar27111994/agent-harness).

### `agent-teams`

V1: scoped support. Agent Teams AI v2.19.0 actively manages V1 runtime generation, with OpenCode teammate startup fixes reported in release. Provider/account compatibility is route-specific.

V2: scoped support. Tagged generation-specific V2 provider plan and packaged E2E definition establish actual V2 integration. Scope is selected runtime and supported provider paths, not every provider or permission route; no execution or CI result verified.

Lifecycle: **active**. Active source and v2.19.0 release. Additional review: multi-agent execution, credential management, external notification and worktree permission boundaries.

Evidence: [2a4e1c29 README.md](https://github.com/777genius/agent-teams-ai/blob/2a4e1c2938923826cb1555e8fb894a3fdbb4447e/README.md); [2a4e1c29 docs/plans/opencode-provider-generation-compatibility-2026-11-01.md](https://github.com/777genius/agent-teams-ai/blob/2a4e1c2938923826cb1555e8fb894a3fdbb4447e/docs/plans/opencode-provider-generation-compatibility-2026-11-01.md); [2a4e1c29 repository-metadata](https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0); [2a4e1c29 .github/workflows/opencode-v2-cold-dashboard-e2e.yml](https://github.com/777genius/agent-teams-ai/blob/2a4e1c2938923826cb1555e8fb894a3fdbb4447e/.github/workflows/opencode-v2-cold-dashboard-e2e.yml); [407f1513 repository-metadata](https://github.com/777genius/agent-teams-ai).

### `agentbox`

V1: scoped support. Current source implements actual OpenCode 1.x launch, config/credential sync and activity reporter; OpenCode 1.19.6 cited by maintainer. Sandbox/credential isolation and advertised teleport not independently verified.

V2: unsupported. Managed install and bundled V1 event plugin do not implement V2 runtime contract. Generic shell launch of manually installed V2 might exist, but this registered OpenCode workflow is V1-only in source.

Lifecycle: **active**. Active source, latest GitHub release is a moving tray-only tag from private app source, not a verified release of the audited public CLI. Sensitive config/auth sync requires additional review.

Evidence: [0dcad10a packages/agent-registry/src/specs/opencode.ts](https://github.com/madarco/agentbox/blob/0dcad10a5aa6dfefd09e538d2713f051c0bedae6/packages/agent-registry/src/specs/opencode.ts); [0dcad10a packages/sandbox-docker/scripts/opencode-agentbox-plugin.js](https://github.com/madarco/agentbox/blob/0dcad10a5aa6dfefd09e538d2713f051c0bedae6/packages/sandbox-docker/scripts/opencode-agentbox-plugin.js); [0dcad10a packages/agent-opencode/src/cli/cli-spec.ts](https://github.com/madarco/agentbox/blob/0dcad10a5aa6dfefd09e538d2713f051c0bedae6/packages/agent-opencode/src/cli/cli-spec.ts); [docs](https://opencode.ai/docs/migrate-v1/); [0dcad10a repository-metadata](https://github.com/madarco/agentbox); [1a6395fb repository-metadata](https://github.com/madarco/agentbox/releases/tag/tray-latest).

### `agentdeals`

V1: unknown. Current endpoint is a generic MCP service, but no OpenCode-specific installation contract or version evidence found in current upstream source. V1 supports remote MCP in principle; do not imply service connection or offer validity.

V2: unknown. Generic MCP interoperability is plausible, not a verified OpenCode V2 integration. Do not treat service claims, discounts or referral offers as endorsed.

Lifecycle: **active**. Recent source and available service landing page observed. Catalog endpoint and tool count need update; public offers/referrals/terms/telemetry require editorial review.

Evidence: [5a435aa0 AGENT_README.md](https://github.com/robhunter/agentdeals/blob/5a435aa068222fb92b736f067869c282acded8fc/AGENT_README.md); [5a435aa0 .mcp.json](https://github.com/robhunter/agentdeals/blob/5a435aa068222fb92b736f067869c282acded8fc/.mcp.json); [docs](https://opencode.ai/v1/docs/mcp-servers/); [docs](https://opencode.ai/docs/migrate-v1/); [5a435aa0 repository-metadata](https://github.com/robhunter/agentdeals); [7578e326 repository-metadata](https://github.com/robhunter/agentdeals/releases/tag/v0.3.1).

### `agentglass`

V1: scoped support. AgentGlass v1.1.1 implements V1 plugin integration for monitoring/tool policy. This is source evidence, not safety/approval assurance.

V2: scoped support. Tag implements a separate V2 private-server permission path; explicit maintainer measurements on 2.1.4. Legacy plugin should not be advertised as migrated, and entire approval, quota and monitoring workflows remain unverified.

Lifecycle: **active**. Unarchived at recent November release. Review approval-policy reliability, usage API/account privacy, session history and remote-control exposure before promoting.

Evidence: [7fd98de3 hooks/opencode-plugin.js](https://github.com/SirAllap/agentglass/blob/7fd98de3412862dc4922d00abf70f05a0ff4dc7b/hooks/opencode-plugin.js); [7fd98de3 repository-metadata](https://github.com/SirAllap/agentglass/releases/tag/v1.1.1); [7fd98de3 server/src/agents/opencodeserve.ts](https://github.com/SirAllap/agentglass/blob/7fd98de3412862dc4922d00abf70f05a0ff4dc7b/server/src/agents/opencodeserve.ts); [7fd98de3 server/src/opencodeapi.ts](https://github.com/SirAllap/agentglass/blob/7fd98de3412862dc4922d00abf70f05a0ff4dc7b/server/src/opencodeapi.ts); [docs](https://opencode.ai/docs/migrate-v1/); [7fd98de3 repository-metadata](https://github.com/SirAllap/agentglass).

### `agenttrace`

V1: scoped support. Tag v0.11.0 parses first-generation OpenCode session databases and current source retains historic JSON storage import. Scope log analysis, not live editing.

V2: unknown. Reader targets legacy database tables. No V2-native schema or migrated session reader established; legacy records may still be readable but new V2 sessions not verified.

Lifecycle: **active**. Recent December release and source. Review local session logs/privacy and cost estimates before editorial promotion.

Evidence: [93ee51ed crates/agenttrace-core/src/sqlite_sessions.rs](https://github.com/luoyuctl/agenttrace/blob/93ee51ed02714d010586c0fe68155c1a88a088e3/crates/agenttrace-core/src/sqlite_sessions.rs); [6cf0d8d4 crates/agenttrace-core/src/parser.rs](https://github.com/luoyuctl/agenttrace/blob/6cf0d8d46e73552508a38bc2686dc33194af816c/crates/agenttrace-core/src/parser.rs); [93ee51ed repository-metadata](https://github.com/luoyuctl/agenttrace/releases/tag/v0.11.0); [docs](https://opencode.ai/docs/migrate-v1/); [6cf0d8d4 repository-metadata](https://github.com/luoyuctl/agenttrace).

### `aionui`

V1: scoped support. Tagged September product names OpenCode, and current source documents OpenCode-specific legacy skill paths and ACP mode types. Scope is file-based skill interoperability and documented legacy integration; actual AionCore launch was not inspected.

V2: unknown. V2 supports ACP protocol 1 but actual AionUi core launch/permission/runtime integration was not inspected. AionUi version v2 does not prove OpenCode V2 support; preserve uncertainty.

Lifecycle: **active**. September release and November source observed; installer now external per release. Review bundled dependencies, remote interface, session and credential privacy.

Evidence: [6744099b readme.md](https://github.com/iOfficeAI/AionUi/blob/6744099b279b991c17e31c243f0920477bd31cb6/readme.md); [e108b6b5 docs/prds/conversations/acp/agent-skill-discovery.md](https://github.com/iOfficeAI/AionUi/blob/e108b6b56b1a6eb99a00904878d0582f657b2908/docs/prds/conversations/acp/agent-skill-discovery.md); [e108b6b5 packages/desktop/src/common/types/platform/acpTypes.ts](https://github.com/iOfficeAI/AionUi/blob/e108b6b56b1a6eb99a00904878d0582f657b2908/packages/desktop/src/common/types/platform/acpTypes.ts); [6744099b repository-metadata](https://github.com/iOfficeAI/AionUi/releases/tag/v2.2.2); [docs](https://opencode.ai/docs/cli/acp/); [e108b6b5 repository-metadata](https://github.com/iOfficeAI/AionUi).

### `assay`

V1: unknown. Historical package author claims OpenCode skill integration, but actual source/skill no longer accessible, so neither version can be substantiated.

V2: unknown. Portable skill path would be plausible in V2; historical docs do not establish current package/source or safe browser side effects. No execution.

Lifecycle: **unknown**. Listed source URL unavailable; a historical package page remains indexed but current edition and lifecycle unknown. Keep in unverified, investigate alternate canonical source or package provenance rather than deleting.

Evidence: [docs](https://pypi.org/project/assay-ui/0.3.0/); [http-result](https://github.com/awss1i/assay); [repository-metadata](https://github.com/RoggeOhta/awesome-codex-cli/issues/385); [docs](https://opencode.ai/docs/migrate-v1/).

### `ax`

V1: scoped support. Tagged local telemetry SQLite reader supports legacy OpenCode schema and skill events; hook adapter also exists but not independently exercised.

V2: unknown. No evidence of V2-native session schema ingestion or migrated experimental hooks, and V2 has a different plugin/config contract. Old records might remain readable.

Lifecycle: **unknown**. Unarchived, latest release October 2 and tip October 7; continuing maintenance uncertain, no explicit retirement.

Evidence: [c2aef9b8 apps/axctl/src/ingest/opencode.ts](https://github.com/Necmttn/ax/blob/c2aef9b876dcd96d8115f4be4a6b3c0da6d42a77/apps/axctl/src/ingest/opencode.ts); [fca259c0 apps/axctl/src/hooks/providers/opencode.ts](https://github.com/Necmttn/ax/blob/fca259c0f7accfdac756ac323924bde8732fd9c0/apps/axctl/src/hooks/providers/opencode.ts); [c2aef9b8 repository-metadata](https://github.com/Necmttn/ax/releases/tag/v0.44.4); [docs](https://opencode.ai/docs/migrate-v1/); [fca259c0 repository-metadata](https://github.com/Necmttn/ax).

### `bifrost`

V1: scoped support. Tagged OpenCode gateway configuration establishes V1-compatible provider route, not actual model/auth validation.

V2: scoped support. Official OpenCode V2 docs explicitly include Bifrost; native route is experimental and gateway mode/credentials differ by edition. Scope is documented gateway and legacy-config migration, not verified model calls.

Lifecycle: **active**. Active source and December release metadata. Review virtual keys, request logs, model terms and costs; do not conflate OSS/enterprise behavior.

Evidence: [c093d440 docs/cli-agents/opencode.mdx](https://github.com/maximhq/bifrost/blob/c093d44063eaa4b0123cb709c6fa8839a3eafece/docs/cli-agents/opencode.mdx); [c093d440 repository-metadata](https://github.com/maximhq/bifrost/releases/tag/ent-v2.9.2-base); [docs](https://opencode.ai/docs/providers/#bifrost); [docs](https://opencode.ai/docs/migrate-v1/); [ecd9f593 repository-metadata](https://github.com/maximhq/bifrost).

### `brood-box`

V1: scoped support. Tagged product supplies an OpenCode guest image recipe and legacy MCP adapter. Historical V1-compatible config/image contract, not proof today’s unpinned download or VM isolation works.

V2: unknown. Image follows mutable upstream latest archive and no V2 guest qualification found. Legacy MCP config can migrate, but that does not establish V2 binary, guest launch or sandbox guarantees.

Lifecycle: **active**. Recent release and source. Independent security review of VM image provenance, egress, guest credentials and sandboxing needed.

Evidence: [20b61d77 images/opencode/Dockerfile](https://github.com/stacklok/brood-box/blob/20b61d774b1096664764cbd5ec151322f6651c10/images/opencode/Dockerfile); [20b61d77 pkg/clients/opencode/mcp.go](https://github.com/stacklok/brood-box/blob/20b61d774b1096664764cbd5ec151322f6651c10/pkg/clients/opencode/mcp.go); [20b61d77 repository-metadata](https://github.com/stacklok/brood-box/releases/tag/v0.0.28); [docs](https://opencode.ai/docs/migrate-v1/); [446c70d0 repository-metadata](https://github.com/stacklok/brood-box).

### `call-me`

V1: scoped support. The documented remote MCP binding explicitly targets OpenCode 1.x. Scope configuration only; no phone call or personal data shared.

V2: scoped support. V2 supports the documented legacy remote MCP shape via config migration. Hosted service connection, pairing, privacy and delivery not tested; this is not a V2 plugin.

Lifecycle: **active**. Recent source with older plugin-specific release. Update catalog mobile scope; review consent, phone pairing, recording/retention, communications permissions and pricing.

Evidence: [52590722 README.md](https://github.com/radres/call-me/blob/525907222ef2e7ff322aa2727d03657461549b00/README.md); [49cff039 README.md](https://github.com/radres/call-me/blob/49cff039ece28ad4f7b853d4bd811f9952d2d72c/README.md); [docs](https://opencode.ai/v1/docs/mcp-servers/); [docs](https://opencode.ai/docs/migrate-v1/); [49cff039 repository-metadata](https://github.com/radres/call-me); [52590722 repository-metadata](https://github.com/radres/call-me/releases/tag/plugin-v1.0.1).

### `calyx`

V1: scoped support. Calyx v0.54.0 has concrete V1 native macOS terminal integration: monitoring plugin and cross-pane MCP. No app/runtime test.

V2: unknown. Cross-pane MCP/config may be portable, but the advertised OpenCode activity monitor is still a V1 plugin. No V2 port or full V2 supervision verified; avoid claiming V2 support from generic terminal launching.

Lifecycle: **active**. Fresh December release. Review cross-pane messaging, local token/IPC and command permission boundaries before promotion.

Evidence: [05b37629 Calyx/Features/AgentMonitor/OpenCodePluginManager.swift](https://github.com/yuuichieguchi/Calyx/blob/05b3762995b63c66f76a653c7af71b244095aa46/Calyx/Features/AgentMonitor/OpenCodePluginManager.swift); [05b37629 Calyx/Features/IPC/OpenCodeConfigManager.swift](https://github.com/yuuichieguchi/Calyx/blob/05b3762995b63c66f76a653c7af71b244095aa46/Calyx/Features/IPC/OpenCodeConfigManager.swift); [05b37629 repository-metadata](https://github.com/yuuichieguchi/Calyx/releases/tag/v0.54.0); [docs](https://opencode.ai/docs/migrate-v1/); [05b37629 repository-metadata](https://github.com/yuuichieguchi/Calyx).

### `caprock`

V1: scoped support. Caprock v0.243.0 implements V1 command flags/database reader explicitly with recorded version fixtures. Scope local sessions and reported costs.

V2: scoped support. Tag implements V2-specific flags and dual schema reader, including migrated database deduplication; maintainer fixture covers 2.0.26. No independent runtime or cost accuracy assurance.

Lifecycle: **active**. Active release December 24. Update description to distinguish both majors; review transcript handling, optional remote/team sync and actual data exposure.

Evidence: [bc4cd43f internal/agents/opencode.go](https://github.com/dspv/caprock/blob/bc4cd43fa4ae38af92aa93e3f24dbbbdfcbffef5/internal/agents/opencode.go); [bc4cd43f internal/opencode/ingest.go](https://github.com/dspv/caprock/blob/bc4cd43fa4ae38af92aa93e3f24dbbbdfcbffef5/internal/opencode/ingest.go); [bc4cd43f docs/agents.md](https://github.com/dspv/caprock/blob/bc4cd43fa4ae38af92aa93e3f24dbbbdfcbffef5/docs/agents.md); [bc4cd43f repository-metadata](https://github.com/dspv/caprock/releases/tag/v0.243.0); [bc4cd43f repository-metadata](https://github.com/dspv/caprock).

### `clawmetry`

V1: scoped support. Tagged compatibility docs explicitly identify legacy OpenCode SQLite beta adapter, with current source detection and directory. Scope V1 history only; actual collector not run.

V2: unknown. No V2-native database schema reader established; documented beta targets legacy tables. V2 runtime probe alone is not proof of ingest.

Lifecycle: **active**. Very recent release/source. Paid plan and sensitive telemetry/transcript collection require explicit editorial and privacy review.

Evidence: [9733737f docs/compatibility.md](https://github.com/vivekchand/clawmetry/blob/9733737f9b6a9c37ba8cb85ff6dcb24957fb9bbe/docs/compatibility.md); [cd69b4b2 clawmetry/runtime_probe.py](https://github.com/vivekchand/clawmetry/blob/cd69b4b2280a35db6a9454c529a60df1dc7f0d2d/clawmetry/runtime_probe.py); [cd69b4b2 README.md](https://github.com/vivekchand/clawmetry/blob/cd69b4b2280a35db6a9454c529a60df1dc7f0d2d/README.md); [9733737f repository-metadata](https://github.com/vivekchand/clawmetry/releases/tag/v0.12.974); [docs](https://opencode.ai/docs/migrate-v1/); [cd69b4b2 repository-metadata](https://github.com/vivekchand/clawmetry).

### `cli-proxy-api`

V1: unknown. Core proxy has OpenCode session-header awareness and links third-party integrations but no version-specific OpenCode provider configuration or checked interoperability. Treat as generic gateway with ancillary support.

V2: unknown. No demonstrated V2 provider/credential route or V2 port of separately maintained discovery plugin. Version 8.1.37 refers to proxy, not OpenCode. Provider terms and credential/traffic security are separate from compatibility.

Lifecycle: **active**. Active release and source. High-risk proxy/credential bridge; review provider authorization, API keys, logging and quota behavior; do not advertise subscription loopholes.

Evidence: [8dbe34fb README.md](https://github.com/router-for-me/CLIProxyAPI/blob/8dbe34fb595ef135f4b025807eb35d9c857e0dba/README.md); [8dbe34fb config.example.yaml](https://github.com/router-for-me/CLIProxyAPI/blob/8dbe34fb595ef135f4b025807eb35d9c857e0dba/config.example.yaml); [8dbe34fb repository-metadata](https://github.com/router-for-me/CLIProxyAPI/releases/tag/v8.1.37); [docs](https://opencode.ai/docs/migrate-v1/); [8dbe34fb repository-metadata](https://github.com/router-for-me/CLIProxyAPI).


## Combined validation

On the exact maintenance parent `371d6f0068ecd41222624dd38ce39e6bd19dc37b`, the actual Node v24.24.0 maintenance CLI validated the full combined 113 assessment records and projected all 200 stable registry IDs exactly once. 81 current V2, 9 confirmed V1 legacy, 11 V1-supported/V2-unknown, 3 archive, and 96 unverified (87 unassessed plus 9 assessed unknown). The scoped slot totals are V1 84 supported, 17 unsupported, 12 unknown; V2 82 supported, 10 unsupported, 21 unknown. One V2-supported record is historically archived, so the current V2 view is smaller than the V2 slot total. All 115 existing maintenance regression tests passed; published README SHA-256 `841325f5952f7bc515765414817dc2518c739669dfa21ef79b9f7a69050e581e` and registry SHA-256 `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75` remain unchanged. No publication or PR action.
