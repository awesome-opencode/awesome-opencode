# C2 compatibility batch 10: final plugin batch, 19 entries

**24 December 2026 · branch-only source review.** [Structured records](../maintenance/assessments/2026-12-24-plugin-batch-10.json) preserve stable catalog IDs and original URLs. GitHub records carry exact source/release-tag revision; non-GitHub evidence limits are explicit. The 16 fetched GitHub repositories were observed unarchived. No upstream code, installer, command, account, telemetry service, social API, media, secret data, payment or protected resource was used. Compatibility is not safety certification or host-runtime validation.

| Catalog ID | Assessed source | V1 | V2 | Scope / follow-up |
|---|---|---|---|---|
| opencode-swarm | v7.208.4 tag | supported | supported | Same-repo rename. Actual dual shared-core adapter; V1 >=1.18.29 recommended; author reports V2 2.0.29 host smoke, not our test. Orchestration/tool gates review. |
| opencode-system-prompt-logger | v2.1.0 tag | unsupported | supported | V2 Effect Plugin.define, >=2.2.7 documented. System prompt logging is privacy-sensitive. |
| opencode-telemetry | v0.3.0 tag | supported | supported | Same repo ID despite owner redirect; independently review trust/publisher. V1 >=1.18.29, author reports 2.1.3 V2. SQLite/session/cost telemetry review. |
| opencode-update-notifier | v0.4.0 tag | supported | supported | V1 backend plus actual separate V2 TUI; server V2 setup inert intentionally. Registry check and config scope review. |
| opencode-usage-monitor | v3.1.0 tag | unsupported | supported | V2 >=2.0.32; author reports 2.1.2. Older v2.0.1 separate V1 TUI source pinned. Account/token and quota endpoint review. |
| orgx-opencode-plugin | v0.1.0-alpha.22 tag | supported | unknown | Production uses stable V1 hook factory; V2 beta canary inspects host context, not V2 runtime proof. Gateway protocol versions distinct. Remote dispatch, workspace state and attention/answer authorization review. |
| plannotator | v0.29.53 nested package tag source | supported | supported | Separate V1 main and V2 exports. No feature parity or binary/package proof; inbox/attachments/remote UI and AI provider scopes review. |
| rehydra | v0.17.0 tag | supported | supported | Actual dual adapter, V1 >=1.18.29. Author explicitly acknowledges a V1 scrubbing coverage gap. Credential/proxy/redaction review; no prevention guarantee. |
| ring-a-bell-example | Public Gist code page | supported | unsupported | Actual V1 event-hook example. Raw link includes revision, but immutable raw URL unavailable. Not a modern V2 entrypoint. Legacy example; no audio played. |
| simple-memory | v2.0.0 tag | supported | supported | Same-repo rename. V1 >=1.18.29, earlier V1 needs older major; not separately assessed. Project memory data/write/retention review. |
| sonarqube | 2.9.0 default-source | unsupported | supported | Native V2 skill/command setup; separate CLI/MCP not native V1 evidence. Hosted scans, credentials and guardrail limits review. |
| superpowers | v7.1.0 tag | supported | supported | Actual dual native entry, source annotations V1 1.18/1.19 and V2 >=2.0.4. Portable skills distinct. Agent control and tool boundaries review. |
| systematic | Semantically released default-source | supported | supported | Actual separate V1/V2 adapters, >=1.18.29 and >=2.4.2 documented. Manifest placeholder not actual release version. Role/permission enforcement review. |
| telemetry-dev-opencode | Nested 0.2.14 default-source | supported | unsupported | Actual legacy V1 id/server, >=1.15.11 documented, no V2 setup. Prompt/tool data capture by default according to docs; privacy, masking, collector and retention review. |
| toon-config | 0.1.3 default-source | unsupported | supported | Explicit V2-only Plugin.define; project rules trust boundary. |
| typeui | 0.7.1 default-source | supported (MCP format) | supported (MCP format) | Current docs/source remote MCP configuration, not native plugin. Old 0.7.1 tag predates current manifests. Hosted account/project/design data and publishing review. |
| ul-opencode-event | Public Gitee master, manifest 0.1.58 | supported | unsupported | Displayed old V1 factory and id/server, no setup. Exact file-change/repo-tip link metadata captured but immutable pages require login/unavailable. External notifications, credentials, recipient/account and session-data review. |
| unmoji | Codeberg source unavailable | unknown | unknown | Author's original submission corroborates purpose; source and exact API generation unavailable. No lifecycle inference; review output/Markdown mutation scope later. |
| xquik | v2.8.1 tag | supported (portable MCP/skill) | supported (portable MCP/skill) | Hosted MCP manifest and portable Agent Plugins package, not native OpenCode hook. No live service, account, paid/read access or scraping. Social data, privacy, credential and monetary authority review. |

## Counts and controls

19 records, 38 major slots: 28 supported and seven unsupported with source-reviewed evidence; three unknown (OrgX V2, UNMOJI both). Ten dual or scoped cross-generation, four current V2-only native, three V1-only, one V1 with V2 unknown, one unresolved both. The two source-reviewed external entries have weaker pin provenance than GitHub because immutable fetches were unavailable. Do not infer that inaccessible Codeberg/Gitee sources are abandoned or malicious.

Portable connection configuration and skills are not equivalent to native OpenCode plugin behavior. Official [V2 migration guidance](https://opencode.ai/docs/migrate-v1/) distinguishes those surfaces. [TypeUI's OpenCode guide](https://www.typeui.sh/docs/guides/opencode) documents the standard remote MCP configuration; it does not establish actual authenticated service or generation success. Xquik's v2.8.1 actual manifest independently establishes its hosted MCP shape, not successful social-network data access or paid operations.

Enhanced review before recommendation is particularly warranted for secrets and system prompts, telemetry exports, usage dashboards, remote workflow/answer handling, plan attachments, social data, credential/account and paid-service access. Do not treat a security tool's name, README or interface compatibility as proof of coverage: Rehydra documents a gap; telemetry-dev documents default prompt/tool-data capture. No bypass of access restrictions, login, or private data collection.

## Verification

Actual Node v24.24.0 ran exact maintenance CLI, validator, presentation logic and schemas at `8d9bda83dbd6f7f68b574e9e1d79972db213d404` against read-only in-memory registry identity and assessment inputs. All prior 147 fetched from that exact ref, no duplicates against 19 new. Individual and combined validator true for **166 unique assessments / 200 distinct published IDs**.

Combined draft groups: **118 current V2, 15 confirmed V1 legacy, 17 V1-supported/V2-unknown, 3 archive, 47 unverified** (34 individually unassessed plus 13 assessed unresolved), 601,814-character preview. No production catalog publication, main change, public PR comment/closure, upstream runtime/install or artifact certification.
