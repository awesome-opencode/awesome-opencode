# C2 compatibility batch 8: 17 published plugins

**24 December 2026 · branch-only source review.** [Structured records](../maintenance/assessments/2026-12-24-plugin-batch-8.json) preserve existing stable IDs and URLs; each carries separate major-version assessments, lifecycle, pinned actual source/tag, evidence and risk context. All 17 repositories reported unarchived. No upstream extension, account, credential, model, image generation, release action, notification, installer or binary was invoked. A source-reviewed adapter is not a runtime, published distribution, security or provider-policy certification.

| Catalog ID | Assessed source | V1 | V2 | Scope / review required |
|---|---|---|---|---|
| opencode-failover | v3.0.0 tag | unsupported | supported | Current V2-only, separate pinned legacy v2.0.7 V1 source. Credential rotation and rate-limit/provider policy require enhanced review; no restriction-bypass endorsement. |
| opencode-github-release | v0.6.0 tag | supported | supported | Actual dual, V1 >=1.18.29. Public release/tag, account/repo authority and rollback require separate review. |
| opencode-goopspec | Nested 1.0.0 source | supported | supported | Same-repo rename; callable V1 function augmented with actual V2 setup, no independent loader verification. Workflow gates, configuration writes and background jobs reviewed separately. |
| opencode-gpt-imagegen | v1.2.7 tag | supported | supported | V1 >=1.18.29 and V2 >=2.0.0 documented; actual separate adapters. Provider login/supported route, generation availability, billing and content permissions unverified. No provider use or image generation. |
| opencode-litellm | v1.14.0 tag | supported | supported | V1 >=1.18.29 documented; V2 author reports 2.0.19. Credentials, proxy endpoint/model routing and content require enhanced review. |
| opencode-mem | v3.2.1 tag | unsupported | supported | V2-only, migration doc explicitly removes V1 in 3.0. Memory, embedding endpoints, databases, web exposure and auto-update scopes. |
| opencode-models-discovery | v2.7.0-rc.2 tag | supported | supported | RC source actual dual adapter; V1 >=1.18.29, V2 >=2.2.6 advertised. Separate stable-version v2.6.1 tag also has dual source. No package artifact verification. Credential and provider discovery scope. |
| opencode-ntfy.sh | v1.2.3 tag | unsupported | supported | Backend delegates to exact dependency notification SDK v2.0.1, separately inspected V2-only Plugin.define factory. Topic/destination credential and session-detail privacy. |
| opencode-openai-compact | v1.4.0 tag | supported | unsupported | V1 >=1.18.7 documented, author tested 1.18.23. Old server hook only, no V2 adapter. Model credentials, request content, session transfer and costs. |
| opencode-openwork | Nested 0.2.0 dev source | unsupported | supported | V2 integration/provider/MCP APIs required, author reports 2.0.26. Diverged root v0.2.0 tag not proof of nested plugin release. Organization, connections and remote-session account scope. |
| opencode-plugin-otel | v2.1.0 tag | unsupported | supported | V2 >=2.0.0 documented, separate V1 branch pinned with actual V1 source. Telemetry destination/content/minimization review. |
| opencode-pr-signature | 1.2.2 source | supported | supported | Legacy root function + actual dual ./server. Public attribution, PR/issue/commit mutation and shell/MCP scopes review. |
| opencode-review | v0.2.0 tag | supported | unsupported | V1 hook function, no V2 setup. Auto-review/autofix and code-write boundaries. |
| opencode-short-term-memory | v1.4.0 tag | supported | supported | Actual dual server/setup, no exact host floor or feature parity proof. Persistent instruction/memory, data and model calls review. |
| opencode-skills-tui | v1.2.4 tag | unsupported | supported | V2 server/TUI adapter, separate v0.4.4 V1 TUI source. Skill load-state UI not proof of instructions retained. |
| opencode-snip | v3.0.2 tag | unsupported | supported | V2-only; legacy v2.0.0 V1 source verified separately. Shell rewriting/output visibility and external executable review. |
| opencode-snippets | v3.7.0 tag | supported | supported | Actual dual. Global/project snippet expansion, shell substitutions and replay side-effect scopes. |

## Counts and evidence limitations

17 new records, 34/34 major-version slots source reviewed, 25 supported and nine unsupported for the specific assessed edition. Eight dual, seven current V2-only, two native V1-only. Separate legacy source for failover, OTel, skills TUI and snip preserves older V1 choices; do not treat current V2-only status as deletion of viable legacy editions. The notification backend delegates actual API compatibility through an exact pinned SDK. Models Discovery release candidate/stable-version source distinction and OpenWork app-root versus nested plugin publication distinction are explicit.

A dual provider or auth plugin does not establish that an account route is authorized or service-policy compliant. No attempts to use credentials, subscriptions, model/image routes, provider APIs, release tools, telemetry services or shell wrappers. Enhanced review should precede recommendation for sensitive surfaces: account credentials, paid and rate-limited provider actions, content/telemetry/memory exposure, remote destinations, source code writes, shell and tool permissions, public release/signature effects. No independent runtime checks or malware assurance. V1-only entries follow the [official V2 migration contract](https://opencode.ai/docs/migrate-v1/) for native plugin APIs.

## Verification

Actual Node v24.24.0 executed exact branch maintenance CLI, validator, presentation logic and schemas at `0ee2974012a3689ac6c2a529c755442b13ed3278` with read-only in-memory registry identity and assessment inputs. All 113 previous records fetched at that ref; no duplicate with 17 new. Validation true on 17/17 and combined **130 unique assessments / 200 distinct published IDs**.

Combined dry-run groups: **96 current V2, 11 confirmed V1 legacy, 11 V1-supported/V2-unknown, 3 archive, 79 unverified** (70 individually unassessed plus nine unresolved). Preview 483,727 characters. No actual runtime or artifact verification, no main changes, public comments, PR closures, live workflows, or production publication.
