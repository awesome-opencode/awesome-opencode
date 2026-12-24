# C2 compatibility batch 6: 17 published plugins and portable integrations

**24 December 2026 · branch-only source review.** [Structured records](../maintenance/assessments/2026-12-24-plugin-batch-6.json) retain original catalog IDs and URLs, pinned actual source/release tag, major-version state, review evidence, and lifecycle. Reclassification suggestions do not mutate the catalog. All 17 repos observed unarchived. No upstream installer, extension, wallet, provider, account, media, or service was used; no independent runtime validation or security certification.

| Catalog ID | Assessed source | V1 | V2 | Scope / follow-up |
|---|---|---|---|---|
| internet-court | Pinned SKILL.md source | supported (file discovery only) | supported (file discovery only) | Host-independent skill pack, no OpenCode-specific native integration. Financial/wallet/authorization and third-party effects require enhanced review and applicable consent; not an endorsement or proof of a working transaction workflow. |
| kibi-opencode | Nested 3.7.1 package source | supported | supported | Actual dual definition with distinct V2 transforms; retain versioned package identity; governance hooks and state access review. |
| lemma | v0.21.1 tag | supported (MCP registration) | supported (MCP registration) | Generic stdio MCP server; no claim that every host automatically injects memories. Storage, deletion/restore and private context review. |
| llm-proxy | v1.14.1 tag | supported | supported | V1 server + V2 setup. Credential routing, proxy binding/access, service policy, request privacy and costs need enhanced review. |
| magic-context | v0.49.164 tag | supported | supported | Same-repo redirect; actual dual source and V2 server build. Context replacement, session data, remote history/embedding model calls and costs need enhanced review. |
| mem0 | Nested 0.4.1 package source | supported | unsupported | Current native V1 hook factory only; separate generic MCP and skills are not native V2 proof. Memory/telemetry/account privacy review. |
| neuralyzer | Nested 0.1.1 package source | supported | unsupported | Native V1 server and message transform, no V2 setup. Context removals/guardrail scope need enhanced review. |
| oh-my-cassette | v0.8.0 tag | supported (MCP registration) | supported (MCP registration) | Source OpenCode config launches a separate app's MCP. Account/app/tool behavior unverified; media/data/actions/cost privacy review. No media accessed. |
| oh-my-opencode-slim | v3.0.10 tag | unsupported | supported | Current source explicitly requires OpenCode >=2.6.0, no V1 runtime. Old internal V1 types not evidence of V1 support. Broad tool/process/orchestration scope review. |
| open-plan-annotator | v1.13.2 tag | supported | supported | Dual API; V1 >=1.18.29 legacy server is temporary. Plan UI/state visibility review separately. |
| opencode-agents-sidebar | v3.1.0 tag | unsupported | supported | V2 >=2.0.32, earlier v1.0.8 separately verified V1 TUI source. Agent config visibility and actions review. |
| opencode-boffin | v1.1.0 tag | supported (ordinary file/config discovery) | supported (ordinary file/config discovery) | Template source installs skills/agents/commands and instructions, not a native plugin. Reclassification candidate; no contract-effectiveness or installer test. |
| opencode-claude-code-plugin | v0.86.3 tag | supported | supported | Actual dual adapter to separate authenticated Claude Code CLI. Account, subprocess, tool permissions, provider service terms, and costs require enhanced review, not bypass endorsement. |
| opencode-cmd-provider | v2.5.1 tag | supported | supported | Actual distinct V1/V2 native entrypoints. Auth/billing, tools, and account scope review; TUI/desktop parity not tested. |
| opencode-cursor | 0.2.0 source | supported | supported (beta) | Separate legacy root and V2 /server. V2 beta explicitly documented; service authentication, proxy, subscription use and terms review. No restriction-bypass endorsement. |
| opencode-dir-tree-tui | v1.0.6 tag | unsupported | supported | V2 TUI Plugin.define; v0.5.1 separately verified V1 TUI source. File action and write scope review. |
| opencode-ensemble | v0.23.0 tag | supported | supported | Dual definition and distinct V2 initialization; V1 >=1.18.29. Multi-agent tools, data/state storage and optional dashboard exposure review. |

## Counts and policy controls

17 new records / 34 major slots: 29 scoped supported, 5 unsupported, zero unknown at the **assessed scope**. Twelve cross-generation entries, of which four are only portable Markdown/MCP/file-config surfaces; two current native V1-only and three current native V2-only. Historical V1 source tags of Agents Sidebar and Dir Tree remain separately identified. No package distribution was independently checked; do not treat source tag as a published artifact.

The official [V1 migration guide](https://opencode.ai/docs/migrate-v1/) preserves supported MCP and Markdown/config features but changes native plugin APIs. Host-independent file or MCP compatibility is not full workflow compatibility, nor independent proof that an account/service works. Reclassify such resources before publishing; do not award generic current native-plugin badges. Compatibility assessments do not endorse subscription workarounds or pre-authorize financial/third-party actions. Enhanced review includes credentials, provider scope/terms, payments, wallet authority, network/proxy access, data sharing/retention and tool/write privileges.

## Verification

Actual Node v24.24.0 executed the exact branch maintenance CLI/validator/presentation logic and schemas at `e8081f5`, receiving read-only in-memory registry identity and assessment inputs. All existing 79 records fetched at that ref, no duplicate IDs with new 17. Validation true both batch-only and combined **96 unique assessed / 200 distinct published IDs**.

Combined dry-run groups: **75 current V2, 8 confirmed V1 legacy, 4 V1-supported/V2-unknown, 3 archive, 110 unverified** (104 unassessed plus six assessed unresolved). 364,002-character preview. No upstream extension runtime or install. No production catalog mutation, public PR actions or main changes.
