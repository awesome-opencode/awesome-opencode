# C2 compatibility batch 4: 17 published plugins

**24 December 2026 · branch-only evidence review.** [Structured records](../maintenance/assessments/2026-12-24-plugin-batch-4.json) have the exact catalog identity, pinned source or tag, source evidence, independent V1/V2 states and lifecycle. All 17 upstream repositories are currently unarchived. This is a compatibility source review, not install advice, malware assurance, an independent runtime pass, certification of permissions or compliance, or a grant of access to accounts. No third-party code was run or installed.

| Catalog ID | Version reviewed | V1 | V2 | Distinction / review needed |
|---|---|---|---|---|
| aerovato-operator-memory | Separate V1 1.1.1 and V2 2.5.0 source adapters | supported (legacy) | supported | V1 is explicitly frozen; separate V2 adapter. Persistent project context and helper scopes. |
| agy-auth | 1.6.4 source | unsupported | supported | Documented V2 >=2.4.0, agy >=1.5.10. Provider subprocess/bridge and globally installed helper warrant credential, permissions and policy review. |
| aidevops | v3.39.474 tag | supported (rollback) | supported | Separate host implementations, V2 default. Broad orchestration/auth/tool policy/managed-service scopes require enhanced review, not parity claim. |
| antigravity-auth | v2.1.2 tag | supported | supported | V1 >=1.18.29, V2 >=2.1.2; V2 lacks legacy recovery. Sensitive credential/account/provider integration; no restriction-bypass endorsement. |
| basemind | 0.35.0 nested package source | unsupported | supported | Native entry V2 only; independent MCP not equivalent to native V1 plugin. Code/document indexing and context sharing. |
| caspian-opencode-plugin | 0.1.7 nested package source | supported | unsupported | Native V1 hook factory, no V2 adapter. Separate MCP not proof native V2 support. Inbox and external communications require authorization review. |
| cc-safety-net | v2.11.1 tag | supported | supported | V1 server plus actual V2 **Effect** adapter. Safety-sensitive guard functionality unverified. |
| chisle | v3.14.2 tag | supported | supported | Distinct local V1 and V2 hook adapters. Tool-output rewriting/truncation and installer scope review. |
| codemem | v0.52.0-rc.5 tag | supported | supported (beta) | Release-candidate source, V1 >=1.18.29; author reports V2 2.6.4. Context capture, sharing, retention and remote access need enhanced review. |
| command-inject | v1.3.1 tag | supported | unsupported | Native V1 hook function only; portable commands are not native injection proof. Prompt trust boundary. |
| contextstream | 1.0.210 source | supported (MCP config only) | supported (MCP config only) | Standard OpenCode MCP registration source and official config migration contract. Live service/OAuth not tested, not native plugin; candidate reclassification. Remote context privacy review. |
| deja | v0.26.3 tag | supported | supported | Separate package legacy entrypoint and dual /server; actual session DB layout compatibility is independent. Private-history index, optional sync and retention review. |
| dodo-payments | v0.8.0 tag | supported | unsupported | Native V1 config hook, no V2 setup; separate MCP and skill can be assessed independently. Sensitive payment/refund and customer-data operations require exact consent and scope review. |
| flowdeck | 0.8.0 source | supported | supported | V1 >=1.18.29 source and V2 setup; event/guard parity not implied. Tool gating, shell, orchestration and MCP permissions review. |
| forloop-planner | v2.2.29 tag | supported | unsupported | V1 function + hook map, no V2 native adapter. Standalone CLI/assets separate. Remote file upload, execution and paid requests require enhanced review. |
| gemini-auth | v2.0.1 tag | supported | supported | Separate legacy entry and V2 /server, V2 2.0.14 API target; scope differences documented. Credentials and provider policy review. |
| godmode | v2.0.0 tag | unknown | unknown | Custom JSON plugin manifest and installer symlinks were inspected, but neither major's actual native loader/integration established. Ordinary Markdown skills can be portable; don't infer full workflow or hook support. |

## Counts and controls

- 17 new entries, 34 major slots: 26 supported, 6 unsupported, 2 unknown. 32/34 source-reviewed; both unknown slots are Godmode. Ten dual or scoped cross-generation, two V2-only native, four V1-only native, one unknown.
- The presence of older SDK types, helper wrappers or source files alone is not evidence of V1 support. We inspected actual entrypoints. A V2 Effect adapter is a valid integration form separate from Promise setup (CC Safety Net).
- For MCP-only tooling, the [official migration guide](https://opencode.ai/docs/migrate-v1/) retains supported MCP configuration; do not conflate this with an independent native plugin or authenticated live service check. ContextStream is scoped to its actual MCP registration source. Dodo, Caspian and Basemind have alternative integration surfaces; their assessed current native wrapper still has version restrictions.
- Assess auth/provider, security guard, payments, memory/privacy, sync and remote execution surfaces with enhanced review before recommendation. Compatibility does not approve any provider-policy workaround, paid operation, message send, disclosure or tool permission. Source docs' qualification claims are not independently reproduced.
- Source tags are immutable revision evidence, not proof that the same npm package was published or is installed. Preserve old V1 editions and beta/RC distinctions, and don't treat dependencies as tested minimums.

## Exact verification

Node v24.24.0 executed the actual maintenance validator, CLI views, presentation utility and all three schemas at branch ref `05b032514db0278f1b7fb8f175738f5bd8e3582b`. Read-only in-memory registry and assessment input; no install or execution of third-party extensions. Existing 46 records were fetched at that exact ref; no overlapping identity in new 17. Batch-only and combined **validation true**, 17/17 and 63/63 unique records, 200 distinct published identities retained.

Combined draft groups: **50 current V2, 6 confirmed V1 legacy, 2 V1 supported/V2 unknown, 3 archive, 139 unverified** (137 individually unassessed plus two unresolved assessments). Generated preview 238,281 characters. Node run used in-memory file inputs to exact reviewed code and real WHATWG URL/parser/presentation logic, not a third-party runtime test.

No public comments, PR closures, main changes, production catalog publishing or actual account operations.
