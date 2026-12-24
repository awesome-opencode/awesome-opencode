# PR decision review — batch 9 (2026-12-24)

**Draft, branch-only. No comments sent, PRs closed, merges, approvals or catalog changes.** Source/release inspection is not package integrity, runtime or security certification. These explicitly proposed decisions require maintainer approval, exact head recheck and trusted whole-catalog validation before actions. No contributor scripts, upstream code, accounts, model sessions, data, cookies, browser actions or package installations were executed. Legacy projects remain accessible; V1 alone is not grounds to reject. Stars and age are priority evidence, not capacity or safety proof.

## Head-pinned inventory

All 16 PRs are open and match the 21:00:14 UTC proposed ledger. Each changes one intended YAML path with name/repo/tagline/description; manually checked taglines (55–112 chars), file ID and expected category; no trusted candidate parser or whole-catalog integration tests. Compared normalized repository roots and IDs with original 200-record registry on main security baseline bb95bd0c and other submissions in the initial ledger: no exact collisions. Similar-name existing LiteLLM and Claude memory entries are independent projects, not duplicates. All 16 original age/traction checks passed; fresh metadata has 26+ stars, unarchived. This is not eligibility/security approval. All current source links below are pinned commits from released source unless stated otherwise.

| PR | exact open head | candidate path | upstream source | refreshed stars |
|---|---|---|---|---:|
| [#1183](https://github.com/awesome-opencode/awesome-opencode/pull/1183) | `e3ce429d2d2c41979b64110828f252bd255cdb91` | `data/projects/litellm.yaml` | [v1.115.0](https://github.com/BerriAI/litellm/tree/ef506e3adba5ac880e315514593d6fa479cfe146) | 65763 |
| [#1186](https://github.com/awesome-opencode/awesome-opencode/pull/1186) | `cebcc69415fe965ed59b9fde7077a077b910248f` | `data/projects/mnemoverse.yaml` | [v0.22.0](https://github.com/mnemoverse/mcp-memory-server/tree/aede5e1ff4916744878e924ea8aa74b8a23541c6) | 31 |
| [#1187](https://github.com/awesome-opencode/awesome-opencode/pull/1187) | `41ade90ed4f7c4140bf4c6fc52590616aaec52fd` | `data/projects/reevesagents.yaml` | [v2.11.0](https://github.com/EschatiaLabs/reevesagents/tree/99b624de664e3e88836154008641e2904a5f7967) | 414 |
| [#1197](https://github.com/awesome-opencode/awesome-opencode/pull/1197) | `1d4debd365d8e515f25a802d33b2a0c3e8f66735` | `data/plugins/wildcrane-opencode.yaml` | [plugin-v0.1.29](https://github.com/wildcrane-ai/wildcrane/tree/18b5a4b65c064baca936e887763ab9960d673861) | 53 |
| [#1198](https://github.com/awesome-opencode/awesome-opencode/pull/1198) | `28d0034264d0e966aad3efae5b7430cdef1e4c06` | `data/plugins/gleann.yaml` | [v1.29.4](https://github.com/tevfik/gleann/tree/341dae9adef8cc643cde13dba7a7e6d38d187ffe) | 51 |
| [#1201](https://github.com/awesome-opencode/awesome-opencode/pull/1201) | `1dad07efbece109cee1555d2e346925f1abb4051` | `data/resources/engineer.yaml` | [v1.17.0](https://github.com/swingerman/engineer/tree/32947ebf315ad3ce8ef4bdb83bbf5e11b49d7a53) | 173 |
| [#1205](https://github.com/awesome-opencode/awesome-opencode/pull/1205) | `c5db4e60c3009b28b74ea25c97a6b75e24960bf5` | `data/projects/olivares-ai.yaml` | [1.0.5](https://github.com/olivaresai/olivares/tree/19905e7d3c0b5fdd226585215f3ab8a5d7d0e50c) | 26 |
| [#1207](https://github.com/awesome-opencode/awesome-opencode/pull/1207) | `8b46f1a610af9d2a91721d0340463ca7658cfc0f` | `data/projects/onecli.yaml` | [v3.5.1](https://github.com/onecli/onecli/tree/15daf080ca0a53a34abb5670aa4fe5582716c702) | 3719 |
| [#1208](https://github.com/awesome-opencode/awesome-opencode/pull/1208) | `827a43749d5f3f990753358c39196b8a615f0db5` | `data/projects/ccdeck.yaml` | [v4.24.49](https://github.com/BarganConstantin/ccdeck/tree/21f98df98103457a5cafb40a91aca53bae1d9fc3) | 44 |
| [#1210](https://github.com/awesome-opencode/awesome-opencode/pull/1210) | `fb3ab2af3261500a6c53b46c93affcd9d59efa78` | `data/projects/meridian.yaml` | [v1.12.0](https://github.com/Undermove/meridian-browser/tree/47f7e21094c41f45f3309ef0703838e7ae9e2d66) | 67 |
| [#1211](https://github.com/awesome-opencode/awesome-opencode/pull/1211) | `96c79dc4ecd2abb4e14965cda1f35546b4c834a1` | `data/projects/threadlines.yaml` | [v0.15.2](https://github.com/Threadlines/threadlines/tree/70031e0c1bd9b5b157e9f8185a67b3f060911a45) | 66 |
| [#1213](https://github.com/awesome-opencode/awesome-opencode/pull/1213) | `826f7dd45af14efdb8db907901f6649f24654502` | `data/projects/claude-mem.yaml` | [v17.18.1](https://github.com/thedotmack/claude-mem/tree/4e68cae8bef99984aeb44fea2e7a7d85d44276ad) | 124039 |
| [#1215](https://github.com/awesome-opencode/awesome-opencode/pull/1215) | `8e023d1af0033adac604e394a27473b2e4a93228` | `data/projects/imcodes.yaml` | [android-v1.1.9423-d7580c8](https://github.com/im4codes/imcodes/tree/d7580c897abd1f5fd2d8304e992b5b92ae0d41c6) | 901 |
| [#1216](https://github.com/awesome-opencode/awesome-opencode/pull/1216) | `3058ed4cce11cb315e560c0efcb353fcd325d037` | `data/projects/mudroom.yaml` | [v0.7.3](https://github.com/Kernel-Hunter/mudroom/tree/68217f9844740fb97e9812db4184a6d3c32961fc) | 26 |
| [#1217](https://github.com/awesome-opencode/awesome-opencode/pull/1217) | `6b522653e96840b297989217e3204f5028362790` | `data/projects/diting.yaml` | [v0.18.5](https://github.com/yinnho/diting/tree/32665bb827b9ed624488468e76e08635e429b973) | 29 |
| [#1220](https://github.com/awesome-opencode/awesome-opencode/pull/1220) | `6eecd3037bca5a55b5fa1cb1695db31c1b7a6186` | `data/projects/evo-agents.yaml` | [v0.91.0](https://github.com/maycuatroi1/evo-agents/tree/a7b12d977581f09db35c00c1f33aab90c5c5d75e) | 122 |

## Proposed decision packet

2 next-review candidates (#1201,#1211); 12 scoped updates/clarifications or enhanced risk reviews; 2 neutral maintainer policy holds (#1208,#1215). Zero closure or merge proposals in this packet. All drafts are unsent; no claims of approval, full safety, or verified runtime.

### [#1183](https://github.com/awesome-opencode/awesome-opencode/pull/1183) — Add LiteLLM (AI Gateway & Company SSO for OpenCode)

**Proposed:** Request scoped correction / enhanced review.  
**Compatibility evidence:** V2 current provider integration; Enterprise SSO version-specific.

The gateway is a distinct repository from existing [opencode-litellm](https://github.com/yuseferi/opencode-litellm), which catalogues a model-discovery plugin rather than the gateway. [Pinned LICENSE](https://github.com/BerriAI/litellm/blob/ef506e3adba5ac880e315514593d6fa479cfe146/LICENSE#L3-L6) excludes enterprise-licensed code from the ordinary MIT grant. [Vendor’s December 18 official setup](https://docs.litellm.ai/blog/opencode-company-sso) explicitly requires OpenCode 2.6.0+ and LiteLLM 1.112.0+ for company JWT sign-in and identifies this as Enterprise; distinguishes the non-enterprise route. Stable v1.115.0 source, LTS v1.108.35 (a different branch), and 1.116.0 RC are not interchangeable. Rust involvement is not independently measured. Remove marketing tracking query params, distinguish MIT core/enterprise and provider vs gateway, avoid equating company SSO with free/open functionality and qualify provider-count language. Enhanced review of model traffic, key custody, user identity, logs/spend and data flow; no live authentication, billing or routing tested.

**Unsent contributor reply:**

> Thanks for submitting LiteLLM, and sorry our review has taken time. This is distinct from the existing model-discovery plugin. Could you separate the MIT gateway from the Enterprise company-JWT sign-in path (and specify OpenCode 2.6.0+ / LiteLLM 1.112.0+) and use the clean guide URL? We'd also like a short summary of credentials, prompt/log data and spending boundaries rather than a blanket free/open feature claim.


### [#1186](https://github.com/awesome-opencode/awesome-opencode/pull/1186) — docs: add Mnemoverse Memory to OpenCode V2 projects

**Proposed:** Request scoped hosted-service disclosure / enhanced review.  
**Compatibility evidence:** V2 remote MCP configuration docs, not live OAuth.

[Pinned README](https://github.com/mnemoverse/mcp-memory-server/blob/aede5e1ff4916744878e924ea8aa74b8a23541c6/README.md#L32) identifies the MIT connector rather than the hosted engine; default cloud service, optional agreement-based enterprise deployment. [Official setup](https://mnemoverse.com/docs/api/install-by-host#opencode) matches V2 nested server configuration and explicitly warns against overwrite. The author explicitly says no live OAuth was run. The release v0.22.0 adds history/event-time fields; not proof of cloud service version. Read/write and long-lived authorization, private project decisions and shared room scope need clear data-retention/deletion and revocation disclosure. The package describes account domains as namespaces rather than permission boundaries. Do not issue requests to service or ask for broad scopes as part of review.

**Unsent contributor reply:**

> Thanks for returning with a V2-specific guide and a clear no-live-OAuth disclosure; sorry for the delay. Could you clarify that the MIT repository is the connector to a hosted memory engine, not a fully self-hostable engine by default? Please also link retention/deletion, room-sharing and authorization/revocation documentation so users can understand where their project context goes.


### [#1187](https://github.com/awesome-opencode/awesome-opencode/pull/1187) — docs: add reevesagents to projects

**Proposed:** Request scoped legacy clarification / enhanced review.  
**Compatibility evidence:** V1 host integration; V2 not established.

[Tag v2.11.0 installer](https://github.com/EschatiaLabs/reevesagents/blob/99b624de664e3e88836154008641e2904a5f7967/src/surfaces/mcp/installer.ts#L28-L81) reads global JSON, refuses invalid JSON/JSONC, writes and checks flat MCP entry under mcp rather than V2 mcp.servers. [Host docs](https://github.com/EschatiaLabs/reevesagents/blob/99b624de664e3e88836154008641e2904a5f7967/docs/mcp.md) identify orchestration and explicit session approval operations. The upstream tool’s 2.11 version is not OpenCode V2 support. V1 1.19 is author-reported; keep as legacy/V2 unknown. Enhanced review of inter-agent prompts, termination, permission operations, tool scope, remote UI exposure, ownership and audit logging; no operational setup or account use.

**Unsent contributor reply:**

> Thanks for the detailed submission, and apologies for the wait. I found the released OpenCode adapter still uses the V1 configuration layout; your stated 1.19 test is useful, so we can preserve that as a legacy candidate. Could you explicitly mark V2 as unverified and summarize the permissions, host ownership and remote UI security boundary for agent-to-agent steering?


### [#1197](https://github.com/awesome-opencode/awesome-opencode/pull/1197) — docs: add WildCrane to plugins

**Proposed:** Request scoped update / enhanced review.  
**Compatibility evidence:** Released native V2 plugin, claimed minimum 2.2.7.

[Package manifest](https://github.com/wildcrane-ai/wildcrane/blob/18b5a4b65c064baca936e887763ab9960d673861/plugins/opencode/package.json) identifies wildcrane-opencode 0.1.29, [source](https://github.com/wildcrane-ai/wildcrane/blob/18b5a4b65c064baca936e887763ab9960d673861/plugins/opencode/index.mjs#L83-L105) supplies native V2 setup and a permission assertion. [Plugin README](https://github.com/wildcrane-ai/wildcrane/blob/18b5a4b65c064baca936e887763ab9960d673861/plugins/opencode/README.md) requires Node.js 24+, OpenCode 2.2.7+, a WildCrane login/projects/billing and downloads a runner on first use. Source release pin is not npm artifact integrity/runtime verification. High-level cloud task/Runner operation, provider authentication and possible billing deserve explicit boundaries; avoid promoting mutable @latest as only option.

**Unsent contributor reply:**

> Thanks for sending this, and sorry it has been in the queue. The tagged native V2 plugin is real; can you add the Node 24+ requirement, WildCrane login/billing and first-use Runner download, and distinguish the local plugin from the hosted coordination service? A pinned package/release reference and the documented permission/data boundary would help us review it.


### [#1198](https://github.com/awesome-opencode/awesome-opencode/pull/1198) — docs: add gleann to plugins

**Proposed:** Request scoped update / enhanced review.  
**Compatibility evidence:** V2-only native hook/instructions plus local MCP; claimed 2.0.0 floor.

[Tagged generated plugin](https://github.com/tevfik/gleann/blob/341dae9adef8cc643cde13dba7a7e6d38d187ffe/cmd/gleann/install_opencode_plugin.go#L327-L501) includes Plugin.define, keyed instructions, context/compaction and tool hooks, command transform; [configuration code](https://github.com/tevfik/gleann/blob/341dae9adef8cc643cde13dba7a7e6d38d187ffe/cmd/gleann/install_opencode_config.go#L151) builds the V2 nested MCP map, and [fixture source](https://github.com/tevfik/gleann/blob/341dae9adef8cc643cde13dba7a7e6d38d187ffe/cmd/gleann/opencode_wave2_test.go) checks config merge. This supports native+MCP scope, not claimed runtime results or oldest exact compatibility. Some release features need optional builds; concise description and link to pinned docs, identify local indexing vs model/data calls, retention, excluded paths and config/AGENTS edits. No live index, provider, package or generated script run.

**Unsent contributor reply:**

> Thanks for the substantial V2 evidence, and sorry our review took a while. The tagged plugin and MCP installer really do use V2 interfaces. Could you shorten the catalog copy, link the pinned version, and describe what the installer writes, what repository content is indexed or retained and when external model/embedding services are involved? Please distinguish the stated 2.0.0 minimum from a test across every version.


### [#1201](https://github.com/awesome-opencode/awesome-opencode/pull/1201) — docs: add engineer to resources

**Proposed:** Next review candidate (legacy-tested, portable skills).  
**Compatibility evidence:** V1.18.18 author-tested only; V2 unknown.

The latest stable tag v1.17.0 is from September and does not contain the dedicated OpenCode guide. The submitted master instructions point to newer source: exact [Dec 23 guide](https://github.com/swingerman/engineer/blob/3195a155c439ce146fbd9546207485adeefcc062/docs/opencode.md#L3-L5) explicitly says 30 skills only (no other host-specific mods or agents), Python 3 and discovery test on 1.18.18. Git tree of that exact commit contains 30 distinct SKILL.md under dist/engineer. Portable instructions are not native plugin or inferred V2 runtime. Keep author’s honest version wording; label source commit vs release. Skill/script contents can shape tool behavior; review scope, source integrity, permissions, and config before publication.

**Unsent contributor reply:**

> Thank you for documenting the OpenCode 1.18.18 test and skills-only scope, and sorry for our backlog. This looks like a sensible legacy-tested resource for the next review stage. Could you link the exact source commit for the 30-skill edition and leave V2 unverified unless you have specific evidence? We have not run the scripts or published it.


### [#1205](https://github.com/awesome-opencode/awesome-opencode/pull/1205) — docs: add olivares-ai to projects

**Proposed:** Request scoped version and edition update / enhanced review.  
**Compatibility evidence:** V1 + released V2 qualification/fixtures, actual session behavior unverified.

Contrary to V1-only YAML, [tag 1.0.5 qualification manifest](https://github.com/olivaresai/olivares/blob/19905e7d3c0b5fdd226585215f3ab8a5d7d0e50c/cmd/olivares/internal/toolinstall/qualified/opencode.json) explicitly points to 2.4.5 Linux distributions. [V2 test source](https://github.com/olivaresai/olivares/blob/19905e7d3c0b5fdd226585215f3ab8a5d7d0e50c/modules/sessions/opencode2_launch_test.go#L17-L43) covers distinct 2.x launch and app loopback handling, with author measurement comments. [Supported-tools matrix](https://github.com/olivaresai/olivares/blob/19905e7d3c0b5fdd226585215f3ab8a5d7d0e50c/docs-site/src/content/docs/reference/supported-tools.md#L36) confirms ACP. [Licensing](https://github.com/olivaresai/olivares/blob/19905e7d3c0b5fdd226585215f3ab8a5d7d0e50c/LICENSING.md) distinguishes AGPL Community, Apache SDK/client and commercial modules not public. 1.18.34 floor submitted, not independently tested. Explain kernel/version/per-tool confinement limits, permission mode, credential storage and session exposure without implying all user interactions are necessarily contained. No installation or live kernel test.

**Unsent contributor reply:**

> Thanks, and apologies for the time in the queue. Your 1.0.5 source qualifies OpenCode 2.4.5 and includes V2 launch tests, so the V1-only copy may undersell the released adapter. Could you distinguish the two generations, Community and paid editions, and what the kernel confinement and supervised approvals do and do not cover? A short credential/session-data statement would help.


### [#1207](https://github.com/awesome-opencode/awesome-opencode/pull/1207) — docs: add onecli to projects

**Proposed:** Request scoped clarification / enhanced review.  
**Compatibility evidence:** V1 documented generic wrapper; V2 not evidenced.

[v3.5.1 README](https://github.com/onecli/onecli/blob/15daf080ca0a53a34abb5670aa4fe5582716c702/README.md#L128-L131) lists OpenCode as a supported CLI. [Official setup guide](https://onecli.sh/docs/guides/coding-agents/opencode) documents session-based gateway with no OpenCode config mutation by run, but does not establish a native plugin or precise V2 check. [Edition docs](https://onecli.sh/docs) distinguish one-person Apache edition and additional hosted/team features. Credential vault, authorization tokens, permissions and network coverage are material; security review should verify what traffic is mediated, exposed secrets, revocation, user approvals, local files, provider terms and cloud/self-host details. No vault, auth, proxy or credentials accessed.

**Unsent contributor reply:**

> Thanks for submitting, and sorry for the delay. The released project appears to be a gateway wrapper rather than a native plugin. Could you preserve the V1 wording, state V2 as unverified unless you have specific evidence, clarify the Apache versus hosted/team scope, and describe credential custody, network coverage, revocation and approval limits? We don't want to equate a proxy with complete isolation.


### [#1208](https://github.com/awesome-opencode/awesome-opencode/pull/1208) — docs: add ccdeck to projects

**Proposed:** Neutral policy hold / enhanced review.  
**Compatibility evidence:** Dual native V1/V2 source adapters; monitoring scope not whole-product endorsement.

PR pins v4.24.49. [Adapter source](https://github.com/BarganConstantin/ccdeck/blob/21f98df98103457a5cafb40a91aca53bae1d9fc3/src/server/opencode-plugin-body.mjs#L13-L35) emits both server and setup, forwards prompt/tool input/output through a bounded queue; [fixture source](https://github.com/BarganConstantin/ccdeck/blob/21f98df98103457a5cafb40a91aca53bae1d9fc3/src/web/__tests__/opencode-plugin-forward.test.ts) covers event mapping with fakes, not live named host. Latest release [v4.24.59](https://github.com/BarganConstantin/ccdeck/releases/tag/v4.24.59) source [same plugin body](https://github.com/BarganConstantin/ccdeck/blob/470daa7640b1a7dcc3784c690b6dd7c6c517128f/src/server/opencode-plugin-body.mjs) still contains both entry points. Broader product docs describe account management and transfers near service limits, optional terminal engine under distinct licensing, network pairings and reporting. Neutral maintainer policy hold to consider acceptable scope; do not enable, recommend or provide procedural detail for account-limit bypass. For strictly OpenCode session monitoring, require clear transcript/tool payload destinations, retention, opt-out, local vs remote deck and package provenance.

**Unsent contributor reply:**

> Thank you for linking the exact dual-generation adapter, and apologies for the wait. We can verify the source structure and mocked event tests, not live forwarding. Given that the wider dashboard also handles accounts and permissions, we need a maintainer policy review first. Could you clarify the strictly OpenCode monitoring scope, prompt/tool data destinations and retention, opt-out, and which components are separately licensed?


### [#1210](https://github.com/awesome-opencode/awesome-opencode/pull/1210) — docs: add meridian to projects

**Proposed:** Request scoped update / enhanced review.  
**Compatibility evidence:** V2 in-app Ask distinct; external MCP installer V1-shaped.

[Released browser README](https://github.com/Undermove/meridian-browser/blob/47f7e21094c41f45f3309ef0703838e7ae9e2d66/README.md#opencode) documents local stdio integration. [Ask patch](https://github.com/Undermove/meridian-browser/blob/47f7e21094c41f45f3309ef0703838e7ae9e2d66/chromium/patches/0247-Meridian-Ask-with-OpenCode-2.x-runs-on-its-own-serve.patch) separately adds in-app OpenCode 2.x private serve behavior. [External Connect patch](https://github.com/Undermove/meridian-browser/blob/47f7e21094c41f45f3309ef0703838e7ae9e2d66/chromium/patches/0250-Meridian-Connect-OpenCode-in-Settings-AI-and-the-fir.patch#L308-L315) still targets flat mcp and backs up JSON; external OpenCode V2 compatibility not established by Ask path. [Official V2 config](https://opencode.ai/docs/mcp-servers/#config) requires nested map, different enable/disable property. Browser access to logged-in tabs, page actions, screenshots and third-party models need explicit user control, permissions, data flow/revocation, and package provenance; no browser or accounts touched.

**Unsent contributor reply:**

> Thanks for submitting Meridian, and sorry our queue took time. The release shows a V2 in-app Ask integration, but the separate Connect installer still appears to use the V1 config shape. Could you distinguish those paths and give release-specific V2 remote-control evidence? We'd also like clear approval, logged-in-tab access, screenshot/data handling and revocation boundaries before listing a browser-control integration.


### [#1211](https://github.com/awesome-opencode/awesome-opencode/pull/1211) — docs: add threadlines to projects

**Proposed:** Next review candidate (V2 external GUI; ordinary plus risk gate).  
**Compatibility evidence:** V2.0.20+ stable source floor and author-reported live suite.

[Stable v0.15.2 source](https://github.com/Threadlines/threadlines/blob/70031e0c1bd9b5b157e9f8185a67b3f060911a45/apps/server/src/provider/opencode/OpenCodeServer.ts#L43-L46) defines 2.0.20 minimum and states live suite tested it. [Driver](https://github.com/Threadlines/threadlines/blob/70031e0c1bd9b5b157e9f8185a67b3f060911a45/apps/server/src/provider/Drivers/OpenCodeDriver.ts) and [manager](https://github.com/Threadlines/threadlines/blob/70031e0c1bd9b5b157e9f8185a67b3f060911a45/apps/server/src/provider/opencode/OpenCodeServerManager.ts) manage private OpenCode 2 server, event subscription, and persisted sessions; [opt-in live test](https://github.com/Threadlines/threadlines/blob/70031e0c1bd9b5b157e9f8185a67b3f060911a45/apps/server/src/provider/opencode/OpenCodeLive.test.ts#L5) is source present, not this reviewer running it. [Official site](https://www.threadlines.dev/agents/opencode) confirms 2.x and provider usage billed separately. Existing current nightly builds not equivalent to stable distribution. Good next reviewer candidate; clean tracking URL; preserve project category, separate account/provider cost, auth, GitHub CI/worktree actions and telemetry before publication.

**Unsent contributor reply:**

> Thanks for the clear V2 minimum and for linking an external-app integration; sorry for the delay. The stable release's server driver matches the 2.0.20 floor, so this is ready for a further review stage. Could you remove the referral query parameter and link the stable release and the privacy/permission description? We've read the live test source but have not run it.


### [#1213](https://github.com/awesome-opencode/awesome-opencode/pull/1213) — docs: add claude-mem to projects

**Proposed:** Request scoped version/security update / enhanced review.  
**Compatibility evidence:** Dual native V1/V2 source; optional MCP instructions V1-shaped.

Distinct from existing [opencode-claude-memory](https://github.com/kuitos/opencode-claude-memory), a separate Markdown-compatible memory plugin. [Submitted tag entry](https://github.com/thedotmack/claude-mem/blob/4e68cae8bef99984aeb44fea2e7a7d85d44276ad/src/integrations/opencode-plugin/index.ts#L11-L34) provides server/setup and claims 1.3.4 floor; [installer](https://github.com/thedotmack/claude-mem/blob/4e68cae8bef99984aeb44fea2e7a7d85d44276ad/src/services/integrations/OpenCodeInstaller.ts#L46-L52) encodes same floor, not independent test. Optional YAML MCP examples are flat legacy shape with enabled; V2 official [nested config](https://opencode.ai/docs/mcp-servers/#config) differs. Newer [17.20.4 release](https://github.com/thedotmack/claude-mem/releases/tag/v17.20.4) advertises additional secret redaction fixes and [same dual entry point](https://github.com/thedotmack/claude-mem/blob/73f066c00861697b5c6be0fff92d8a2a1d440121/src/integrations/opencode-plugin/index.ts); do not suggest the old pin as recommended secure release. [17.18.1 README](https://github.com/thedotmack/claude-mem/blob/4e68cae8bef99984aeb44fea2e7a7d85d44276ad/README.md#L148-L150) describes opt-in cloud sync and opt-out analytics; clarify observer model/API use, data retention, redaction limitations and local/hosted distinctions. Benchmark promotional claims not independently reproduced. No transcribed content, model calls, package or account used.

**Unsent contributor reply:**

> Thanks for the exact plugin pin and benchmark context, and sorry the backlog delayed review. The dual native adapter is real. The optional MCP blocks are in the V1 layout, and the newer 17.20.4 release reports secret-redaction fixes, so could you update version-specific examples and the release reference? Please distinguish the installer’s stated minimum from tested versions, local memory from optional cloud/observer services, and explain retention, telemetry and redaction limitations.


### [#1215](https://github.com/awesome-opencode/awesome-opencode/pull/1215) — docs: add imcodes to projects

**Proposed:** Neutral policy hold / licensing and enhanced review.  
**Compatibility evidence:** CLI + SDK, source has legacy & current transport paths; platform build scope not independently tested.

[Android release tag](https://github.com/im4codes/imcodes/releases/tag/android-v1.1.9423-d7580c8) pins source used for inspection, not proof every platform or server build shares that revision. [Transport types](https://github.com/im4codes/imcodes/blob/d7580c897abd1f5fd2d8304e992b5b92ae0d41c6/shared/agent-types.ts) name CLI/SDK; [SDK](https://github.com/im4codes/imcodes/blob/d7580c897abd1f5fd2d8304e992b5b92ae0d41c6/src/agent/providers/opencode-sdk.ts) and [legacy compat](https://github.com/im4codes/imcodes/blob/d7580c897abd1f5fd2d8304e992b5b92ae0d41c6/src/agent/providers/opencode-v1-compat.ts) have distinct version-specific paths. [LICENSE](https://github.com/im4codes/imcodes/blob/d7580c897abd1f5fd2d8304e992b5b92ae0d41c6/LICENSE#L12-L55) is BSL 1.1 with restricted production-use grant and future Apache change date; not MIT or ordinary open-source for current edition. [README](https://github.com/im4codes/imcodes/blob/d7580c897abd1f5fd2d8304e992b5b92ae0d41c6/README.md) describes account allocation around service limits and wide remote-machine operations; no promotion or operational guidance for those features. Maintainers must decide source-available eligibility, policy and narrowly scoped OpenCode relevance; authorization/remote access/credential and audit boundaries required.

**Unsent contributor reply:**

> Thanks for the source and for being explicit about BSL, and apologies for the delay. The CLI and SDK paths are visible, but the current source-available licence and wider remote-machine/account features need a policy review. Could you identify the version-specific OpenCode support in each transport, the exact published component, any production-use licence restrictions, and the permission and data boundaries? We won't imply that all platform releases were tested.


### [#1216](https://github.com/awesome-opencode/awesome-opencode/pull/1216) — docs: add Mudroom to projects

**Proposed:** Request scoped version/isolation clarification / enhanced review.  
**Compatibility evidence:** V1 package path; V2 unverified.

[Tagged base image](https://github.com/Kernel-Hunter/mudroom/blob/68217f9844740fb97e9812db4184a6d3c32961fc/images/agent-base/Containerfile#L12-L13) installs unpinned opencode-ai (V1 package lane), [AgentPreset](https://github.com/Kernel-Hunter/mudroom/blob/68217f9844740fb97e9812db4184a6d3c32961fc/Sources/MudroomCore/AgentPreset.swift#L55) exposes a generic CLI, not an adapter proving V2. [README](https://github.com/Kernel-Hunter/mudroom/blob/68217f9844740fb97e9812db4184a6d3c32961fc/README.md) distinguishes hardware-backed VM on Apple Silicon, container alternatives, network modes, provider sign-in. [Privacy](https://github.com/Kernel-Hunter/mudroom/blob/68217f9844740fb97e9812db4184a6d3c32961fc/PRIVACY.md) discloses network/version and agent/provider effects. Keep V1 lane and mark V2 unknown, exact image package pin if possible, not all backends offer same level of confinement; require clarity on mount/credential/network/changes review. No image build, credentials or VM run.

**Unsent contributor reply:**

> Thanks for describing the actual isolation approach, and sorry our queue has been slow. The release's image installs the V1 package without an exact version pin; we haven't verified the V2 CLI. Could you label the V1/V2 test status and distinguish the VM and container boundaries, network settings, credential custody and what gets copied back? That avoids promising equivalent isolation across platforms.


### [#1217](https://github.com/awesome-opencode/awesome-opencode/pull/1217) — docs: add diting to projects

**Proposed:** Request scoped compatibility and claim update / enhanced review.  
**Compatibility evidence:** Local standard MCP, released installer V1-shaped; V2 connection unknown.

[v0.18.5 setup code](https://github.com/yinnho/diting/blob/32665bb827b9ed624488468e76e08635e429b973/crates/diting-browser/src/setup_cli.rs#L298-L318) creates flat mcp and enabled property. [Current host config](https://opencode.ai/docs/mcp-servers/#config) requires nested servers and disabled semantics. Standard local MCP server is visible in [mcp.rs](https://github.com/yinnho/diting/blob/32665bb827b9ed624488468e76e08635e429b973/crates/diting-browser/src/mcp.rs); possible portable interoperability not proof V2 shipped setup. 16 tools documented at this release. WPT and footprint benchmark are upstream claims not independently reproduced; no website access or browsing via project. Security review of untrusted pages, network and downloads, browser sessions/auth, private-address policy, file effects and recent reported security fixes. No operational instructions for bypassing network or website protections.

**Unsent contributor reply:**

> Thanks for the Rust/V8 project, and sorry the review has taken a while. The latest released installer writes the V1 MCP shape, so the dual-generation claim needs distinct V2 evidence or an explicit unverified label. Could you link versioned compatibility docs, qualify the benchmark figures as your measurements, and explain the network, authenticated-browser and download/file-access boundaries?


### [#1220](https://github.com/awesome-opencode/awesome-opencode/pull/1220) — docs: add Evo Agents to projects

**Proposed:** Request scoped authorization disclosure / enhanced review.  
**Compatibility evidence:** V1 1.18.34 minimum source + author-reported fixture passes; V2 unverified.

[Exact adapter](https://github.com/maycuatroi1/evo-agents/blob/a7b12d977581f09db35c00c1f33aab90c5c5d75e/evo_agents/worker/runtimes/opencode.py#L46-L61) states V1 minimum and uses V1-shaped HTTP/event path; [source worker docs](https://github.com/maycuatroi1/evo-agents/blob/a7b12d977581f09db35c00c1f33aab90c5c5d75e/docs/workers.md#L55-L104) describe owner-equivalent machine permissions, agent headless execution, hub/worker tokens and boundary limitations. Worktree separation is not sandboxing. [Worker README](https://github.com/maycuatroi1/evo-agents/blob/a7b12d977581f09db35c00c1f33aab90c5c5d75e/README.md#L55) describes rerunning verification and push; [verify source](https://github.com/maycuatroi1/evo-agents/blob/a7b12d977581f09db35c00c1f33aab90c5c5d75e/evo_agents/worker/step/verify.py) available, not executed. Separate agent claims, tool execution, test command verification and human approval. Require machine trust, credential/project scope, who approves execution & pushes, test command risk and V2 status; no launch or hosted use.

**Unsent contributor reply:**

> Thank you for the careful V1 floor, fixture-only test and V2-unverified disclosure, and sorry for our wait. This is useful evidence. Because the worker can execute reported commands with the machine owner's authority and push worktree changes, could you surface that distinction from sandboxing alongside approval, token and remote-dispatch limits? We can keep the verified scope without implying a live model test.

## Handoff

Do not treat a proposed correction request as a received contributor reply or eventual closure authority. Recheck heads, docs, exact package/edition and policy; do not apply any changes or activate workflows until separately approved. No tests outside source/metadata/manual inspection were executed. Preserve the original proposal ledger and previous receipts.
