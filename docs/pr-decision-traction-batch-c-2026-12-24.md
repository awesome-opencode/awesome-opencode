# PR decision review — traction-screened batch C (2026-12-24)

**Draft, branch-only. No comments sent, PRs closed, merges, approvals or catalog changes.** All 18 original cases were screened for traction. A current threshold failure is not evidence of abandonment, lack of usefulness, reviewer capacity, a security problem or an approved closure. Treat these as individualized review proposals pending maintainer policy (published threshold versus emerging/exception lane). Source/release inspection is not package integrity, live compatibility, account operation or security certification. No candidate code, installs, media retrieval/generation, service requests, outbound actions or private data operated. V1 stays accessible and generic MCP is not native V2 support.

## Head-pinned inventory

All 18 PRs remain open and match the proposed ledger's exact heads. Each changes one intended YAML path with four required fields. Manual tagline range 57–124; #1194 exceeds max 120, other 17 are within. No normalized canonical root or stable ID collision against the original 200-record registry or other initial ledger submissions; does not prove semantic uniqueness. Current public repository metadata: 17 below 25 stars, 13 younger than 30 days (cutoff 2026-11-24), all 18 open public/unarchived with recent pushes. #1195 is age-only, 106 stars. None is a genuinely quantified reviewer-capacity deferral. Versions are pinned to GitHub release source when available; where no GitHub releases were listed, exact default branch source is pinned and package/hosted implementation remains unverified.

| PR | exact open head | candidate path | source scope | stars | created (UTC) |
|---|---|---|---|---:|---|
| [#1169](https://github.com/awesome-opencode/awesome-opencode/pull/1169) | `edbf60285efe0306dd4a426b9ae0e3743394bcfc` | `data/projects/computer-use-mini.yaml` | [v0.10.28](https://github.com/joenayer/computer-use-mini/tree/8825bf9780992fb39345e092403472dd5b853e6b) | 8 | 2026-12-07 |
| [#1170](https://github.com/awesome-opencode/awesome-opencode/pull/1170) | `c8a7145c03bb8d086b5ea49d1c6c8343b4f2286f` | `data/projects/cherry-blossom.yaml` | [v0.8.2](https://github.com/cherryblossomhq/pcb-editor/tree/9b4964f26ab0ab0c035453eef43c6407f1e4b6a6) | 22 | 2026-07-15 |
| [#1175](https://github.com/awesome-opencode/awesome-opencode/pull/1175) | `7d8e213b13183b8fae8cb1f867696628b80c4a6e` | `data/projects/genmagic-plugin.yaml` | [v2026.12.14-workflows](https://github.com/founden-bot/genmagic-plugin/tree/13f3ef6b398a1e774abef1e816c25b4ebf078e7a) | 0 | 2026-11-08 |
| [#1177](https://github.com/awesome-opencode/awesome-opencode/pull/1177) | `a88bcd7fe95b8509e526decf3c58c73bf8317c88` | `data/projects/open-backlink-kit.yaml` | [v3.3.0](https://github.com/Alexanderhe1212/open-backlink-kit/tree/f62d87bee5356a2f042e6f8a3b48698c0c9f3a75) | 0 | 2026-12-07 |
| [#1180](https://github.com/awesome-opencode/awesome-opencode/pull/1180) | `74c4e6ffe1293e7ecda7b8a31ad2b25e0ee96112` | `data/projects/engramkeep.yaml` | [v1.2.4](https://github.com/strangerforge/engramkeep/tree/453e804dc666cb9773a048c17209762bd25d1b59) | 0 | 2026-11-10 |
| [#1182](https://github.com/awesome-opencode/awesome-opencode/pull/1182) | `f1d6880490d6a3cf22d9a05f20f9721ef5afcfcf` | `data/projects/spaces-mcp.yaml` | [default branch source](https://github.com/spacesOS-com/spaces-mcp/tree/d55b2097f6eebb1fc303d646dbf583c4708c71e8) | 0 | 2026-12-03 |
| [#1185](https://github.com/awesome-opencode/awesome-opencode/pull/1185) | `ec207db32c787b20993f89634c9ed4d5a705ab75` | `data/projects/traxy.yaml` | [default branch source](https://github.com/traxy-ai/traxy-plugin/tree/c5f5ab3aa01538ac025459f1831ea31a0a794f1b) | 1 | 2026-12-03 |
| [#1193](https://github.com/awesome-opencode/awesome-opencode/pull/1193) | `291e70aded6db295da001b061ab7d852438beeb6` | `data/projects/bullmodel-mcp.yaml` | [v1.1.0](https://github.com/BullModel/bullmodel-mcp/tree/432b4c2e42b5b9596c5ba92e904880c81501ab31) | 0 | 2026-12-18 |
| [#1194](https://github.com/awesome-opencode/awesome-opencode/pull/1194) | `e6158b526b74038a84aae7817fb82112bc23cb39` | `data/projects/spork.yaml` | [default branch source](https://github.com/spork-run/spork-plugin/tree/fc4e076874358942e0b2159998541740f9d3324b) | 0 | 2026-12-20 |
| [#1195](https://github.com/awesome-opencode/awesome-opencode/pull/1195) | `40b563588d0c36a8e4532ae0452b7d0f73de1107` | `data/projects/anclav.yaml` | [v0.4.1](https://github.com/anclav-dev/anclav/tree/b0c43d71500cae32ca6423c79f14b13fc109a6e7) | 106 | 2026-12-12 |
| [#1196](https://github.com/awesome-opencode/awesome-opencode/pull/1196) | `a8910635a85745561481f85f99833e3b75e9bd6f` | `data/projects/spottable.yaml` | [default branch source](https://github.com/dannolan/spottable-mcp/tree/2773c005433688dfe7c57aa5ea3f611ef9dac085) | 0 | 2026-12-06 |
| [#1199](https://github.com/awesome-opencode/awesome-opencode/pull/1199) | `9e8631f10910b76e87cbf0adc2af2105d5f8f59f` | `data/projects/supaseo-mcp.yaml` | [v0.1.0](https://github.com/Learnmore-smart/supaseo-mcp/tree/83dad1a9e4a8680b770754c4bdca351f301b28fd) | 1 | 2026-12-21 |
| [#1200](https://github.com/awesome-opencode/awesome-opencode/pull/1200) | `ff5e478f516a1a41165200720e82c35e2780dffe` | `data/projects/grasp.yaml` | [v0.6.0](https://github.com/GidiGumDrop/grasp/tree/bd79ff6f2a750d8853e3856973cfff0343244c87) | 2 | 2026-12-19 |
| [#1203](https://github.com/awesome-opencode/awesome-opencode/pull/1203) | `7b861773b63bc59cc3e7b354e5b4e166155fcd63` | `data/plugins/opencode-sync.yaml` | [v0.3.1](https://github.com/zhongpingyong/opencode-sync/tree/d2242388caff91be66ed39b34ba8eb95778d27ee) | 2 | 2026-12-21 |
| [#1206](https://github.com/awesome-opencode/awesome-opencode/pull/1206) | `c5cf3e8a62741991550774e27e4c7caa760fb2e6` | `data/plugins/opencode-fc-additionals.yaml` | [default branch source](https://github.com/Plangto/opencode_fc_additionals/tree/fdd2d4da7f968d8cdf9ce3148b3d162096963497) | 2 | 2026-12-17 |
| [#1212](https://github.com/awesome-opencode/awesome-opencode/pull/1212) | `a6d06b58e7864204af15f4f1c39929f7652d1cbf` | `data/plugins/pr-sidebar.yaml` | [v0.6.0](https://github.com/karczews/opencode-pr-sidebar/tree/c38feb0d708d2cee6dc00b88af2ff177a9fea8ae) | 1 | 2026-11-08 |
| [#1219](https://github.com/awesome-opencode/awesome-opencode/pull/1219) | `ad68bdebe030bd4152c85e52787732bcb700b293` | `data/projects/martllm.yaml` | [default branch source](https://github.com/AL-Global-Org/martllm/tree/e56979dd4f1609522e5bbba917237bd5786e92d7) | 1 | 2026-10-30 |
| [#1223](https://github.com/awesome-opencode/awesome-opencode/pull/1223) | `34b279e740586b273f50202cd020c28269623b1e` | `data/projects/design-guard.yaml` | [v0.3.0](https://github.com/madhav669/design-guard/tree/a76a1444d4ddd02eb2cbe1df0eaf1bff58df2583) | 10 | 2026-12-14 |

## Proposed decision packet

Three explicit emerging-lane candidates (#1170, #1195, #1212) subject to policy and relevant scoped checks; one neutral outreach-policy hold (#1185); fourteen eligibility holds with individualized updates or review boundaries. Zero closure or merge proposals. All 18 need a real eligibility policy disposition before any PR action; no replies sent.

### [#1169](https://github.com/awesome-opencode/awesome-opencode/pull/1169) — docs: add computer-use-mini to projects

**Proposed:** Eligibility hold + enhanced review.  
**Compatibility evidence:** Generic remote MCP, V1-shaped docs; V2 unverified.

[Released client guide](https://github.com/joenayer/computer-use-mini/blob/8825bf9780992fb39345e092403472dd5b853e6b/docs/CLIENTS.md#L95-L100) documents OpenCode, but flat V1 remote MCP configuration rather than [V2's nested server map](https://opencode.ai/docs/mcp-servers/#config); no exact V2 host receipt. [Cargo manifest](https://github.com/joenayer/computer-use-mini/blob/8825bf9780992fb39345e092403472dd5b853e6b/Cargo.toml) identifies MIT OR Apache-2.0; [release README](https://github.com/joenayer/computer-use-mini/blob/8825bf9780992fb39345e092403472dd5b853e6b/README.md) advertises local/remote machine control. A capability link, public tunnels, authenticated browser, desktop/file/shell reach and claimed human takeover represent a high-privilege trust boundary. Do not reproduce tunnel or access-control implementation instructions; require scope, user approval/revocation, transport exposure, audit and secret-handling review. Size and safety claims are not measured.

**Unsent contributor reply:**

> Thanks for the submission, and sorry for our delay. Your repository is currently below the published age and star thresholds, not inactive. We found the OpenCode guide but haven't confirmed V2 support. Could you clarify version-specific evidence and the permission, human-approval, link-revocation and remote exposure boundaries before any further review?


### [#1170](https://github.com/awesome-opencode/awesome-opencode/pull/1170) — docs: add cherry-blossom to projects

**Proposed:** Emerging-lane candidate pending policy; scoped version review.  
**Compatibility evidence:** External ACP integration; generation unspecified.

[v0.8.2 README](https://github.com/cherryblossomhq/pcb-editor/blob/9b4964f26ab0ab0c035453eef43c6407f1e4b6a6/README.md#L122-L145) shows user-owned OpenCode CLI session in desktop app; [ACP registration](https://github.com/cherryblossomhq/pcb-editor/blob/9b4964f26ab0ab0c035453eef43c6407f1e4b6a6/desktop/main/agents/acp.ts#L375-L382) implements the external agent. [Agent manager](https://github.com/cherryblossomhq/pcb-editor/blob/9b4964f26ab0ab0c035453eef43c6407f1e4b6a6/desktop/main/agents/manager.ts) wires ACP drivers. OpenCode V1/V2 not version-gated in evidence. Distinguish desktop AGPL edition/use-own-provider from separate cloud/browser account offering. Clarify model/provider cost, filesystem/project mutation and approval boundaries; design checks not evidence of electrical correctness. The author disclosed 21 stars, now 22, older than 30 days; credible relevance for proposed exception but no automatic eligibility.

**Unsent contributor reply:**

> Thanks for being transparent about the threshold and for a concrete ACP integration; sorry for the wait. The repository's current 22 stars are just below the published rule. The desktop adapter appears relevant, so we'd consider it in the proposed emerging-project lane if approved. Could you identify the OpenCode version tested and separate desktop/provider requirements from the cloud edition and its permissions?


### [#1175](https://github.com/awesome-opencode/awesome-opencode/pull/1175) — docs: add GenMagic MCP & Agent Plugin to projects

**Proposed:** Eligibility hold + hosted scope/compatibility correction.  
**Compatibility evidence:** Remote service docs only; no tested OpenCode major.

[Workflow release README](https://github.com/founden-bot/genmagic-plugin/blob/13f3ef6b398a1e774abef1e816c25b4ebf078e7a/README.md) and connector manifest point to OAuth connector; [current pinned Dec19 source](https://github.com/founden-bot/genmagic-plugin/blob/45bc5d8bd8dbf20ea92eba508847fd47c905f85c/README.md#L3-L22) distinguishes OAuth and bearer-key service routes, lists approximately 450+ model offerings and no explicit OpenCode version. PR claims 460+, a single API-key path and both host versions; qualify as mutable provider claims, not measured. MIT repository contains plugin/skill bundle rather than actual hosted engine. Hosted media/prompt/file handling, spend/credit/billing, third-party model terms, rights and explicit approval need review; no media/files retrieved, generated or played and no service contact.

**Unsent contributor reply:**

> Thanks for the submission, and sorry the queue has taken time. The repository currently has fewer stars than the published threshold. The source distinguishes two authorization routes and documents other hosts; please link an exact OpenCode V1/V2 setup and state the test scope. We'd also like the hosted service distinguished from the MIT bundle, with current pricing, data and rights disclosures rather than fixed promotional counts.


### [#1177](https://github.com/awesome-opencode/awesome-opencode/pull/1177) — docs: add open-backlink-kit to projects

**Proposed:** Eligibility hold + scope/version correction.  
**Compatibility evidence:** Generic stdio MCP source, OpenCode-specific version unverified.

[v3.3.0 manifest](https://github.com/Alexanderhe1212/open-backlink-kit/blob/f62d87bee5356a2f042e6f8a3b48698c0c9f3a75/package.json#L3-L4) and [README](https://github.com/Alexanderhe1212/open-backlink-kit/blob/f62d87bee5356a2f042e6f8a3b48698c0c9f3a75/README.md#L87-L125) describe a 12-point audit and other hosts, not claimed 13-point OpenCode route. [MCP source](https://github.com/Alexanderhe1212/open-backlink-kit/blob/f62d87bee5356a2f042e6f8a3b48698c0c9f3a75/src/mcp-server.mjs) shows local stdio tool surface. New [v3.4.0 README](https://github.com/Alexanderhe1212/open-backlink-kit/blob/d8da2db6088173ccccffc12918df504e98a4e98d/README.md) reframes page/referer review and explicitly distinguishes package, checkout and browser distribution versions. Do not advertise automated outreach/syndication; review permission to inspect sites, network/file effects, external account actions and spam/terms boundaries.

**Unsent contributor reply:**

> Thanks for sending this, and apologies for the wait. Your young project is below the current age and star criteria. The submitted tag documents 12 rather than 13 checks and generic MCP support, while a newer tag has a revised scope. Could you pin the relevant release, clarify OpenCode-specific host evidence, and separate passive page/link auditing from any external publishing or outreach capability?


### [#1180](https://github.com/awesome-opencode/awesome-opencode/pull/1180) — docs: add engramkeep to projects

**Proposed:** Eligibility hold + scoped V1/V2 and privacy correction.  
**Compatibility evidence:** V1-style managed config + portable files; V2 unverified.

[v1.2.4 project manifest](https://github.com/strangerforge/engramkeep/blob/453e804dc666cb9773a048c17209762bd25d1b59/pyproject.toml) and [versioned guide](https://github.com/strangerforge/engramkeep/blob/453e804dc666cb9773a048c17209762bd25d1b59/README.md#L176-L182) identify OpenCode-specific setup and optional MCP/skills. [Installer](https://github.com/strangerforge/engramkeep/blob/453e804dc666cb9773a048c17209762bd25d1b59/src/engramkeep/installer.py#L698-L730) uses flat mcp, incompatible as evidence of V2 nested setup. [Privacy](https://github.com/strangerforge/engramkeep/blob/453e804dc666cb9773a048c17209762bd25d1b59/docs/PRIVACY.md#L47-L68) says redaction is best effort; transcript import is optional and reviewed. Local-first storage is not proof secrets never leak; discuss permissions, memory retention, optional encryption, transcript import and benchmarks as upstream only. No transcript retrieval/content or import.

**Unsent contributor reply:**

> Thanks for the local-first memory contribution, and sorry for the wait. Current stars are below the published rule. The pinned installer writes the V1-style MCP layout; can you separate that path from V2-compatible portable skills or a verified V2 adapter? Please also preserve the privacy guide's best-effort redaction caveat and identify optional transcript import, retention and benchmark scope.


### [#1182](https://github.com/awesome-opencode/awesome-opencode/pull/1182) — Add Spaces (hosted remote MCP server for messaging)

**Proposed:** Eligibility hold + hosted-source/policy review.  
**Compatibility evidence:** Generic remote MCP metadata, native OpenCode version unverified.

[Pinned README](https://github.com/spacesOS-com/spaces-mcp/blob/d55b2097f6eebb1fc303d646dbf583c4708c71e8/README.md#L5-L11) and [server manifest](https://github.com/spacesOS-com/spaces-mcp/blob/d55b2097f6eebb1fc303d646dbf583c4708c71e8/server.json) identify hosted service and message/post tools; MIT licence applies to repository examples. No GitHub releases or hosted implementation in tree. Submitted client-specific page was unavailable to this reviewer; [vendor's generic docs](https://www.spacesos.com/agents) identify remote MCP, current product mentions additional channels not in PR, usage terms may change. Must distinguish no native integration evidence, hosted service source/eligibility, personal messages, outbound actions, account links, consent, human approval, retention and costs. No message, social account or media retrieved, no sign-in or service action.

**Unsent contributor reply:**

> Thanks for the submission, and apologies for the delay. The repository is below the current age/star thresholds, and it appears to publish connector examples rather than server source. Could you identify the exact OpenCode major and documented setup, clarify what's MIT versus hosted, and disclose account linking, message retention, user approvals/revocation and current charged features?


### [#1185](https://github.com/awesome-opencode/awesome-opencode/pull/1185) — feat: add traxy remote MCP server to projects

**Proposed:** Neutral eligibility + outreach-policy hold.  
**Compatibility evidence:** Generic remote OAuth client, no OpenCode-specific version proof.

[Pinned plugin README](https://github.com/traxy-ai/traxy-plugin/blob/c5f5ab3aa01538ac025459f1831ea31a0a794f1b/README.md#L5-L17) and [plugin manifest](https://github.com/traxy-ai/traxy-plugin/blob/c5f5ab3aa01538ac025459f1831ea31a0a794f1b/plugin.json) document 1.6.29 connector and skills, not actual hosted server source; no GitHub releases found. [Official general client guide](https://docs.traxy.ai/integrations/ai-clients) says OAuth, generic compatible hosts, workspace consent and human campaign launch; [ChatGPT-specific package](https://github.com/traxy-ai/traxy-plugin/blob/c5f5ab3aa01538ac025459f1831ea31a0a794f1b/chatgpt/README.md) is a distinct 0.2.1 edition with required approvals; do not generalize that assurance to root connector. npm wrapper claim not established by this source. Neutral policy hold on outbound prospecting/communications, personal data, consent, provider/anti-spam policies, user approval and account scope; do not operationalize campaigns. No data or calls.

**Unsent contributor reply:**

> Thanks for sending the connector, and sorry about the backlog. This young repository is below current admission thresholds and the guide is generic rather than a version-tested OpenCode integration. We also need a policy review before listing outbound workflows. Could you distinguish the public connector from hosted implementation, describe OpenCode-specific support and package provenance, and make consent, workspace scope, user approval and opt-out boundaries clear?


### [#1193](https://github.com/awesome-opencode/awesome-opencode/pull/1193) — docs: add BullModel MCP to projects

**Proposed:** Eligibility hold + factual config correction.  
**Compatibility evidence:** Generic local MCP source, V1-shaped sample; V2 unverified.

[v1.1.0 package](https://github.com/BullModel/bullmodel-mcp/blob/432b4c2e42b5b9596c5ba92e904880c81501ab31/package.json) and [source](https://github.com/BullModel/bullmodel-mcp/blob/432b4c2e42b5b9596c5ba92e904880c81501ab31/src/index.mjs#L359-L365) provide pricing/snapshot logic and an OpenCode-labeled shell environment template, not a drop-in opencode.json provider stanza. Current [Dec20 source](https://github.com/BullModel/bullmodel-mcp/blob/32da7948214238c5fe9549b109d8d50969729c20/src/index.mjs#L359-L365) repeats same template. Submitted MCP sample is flat, not V2 nested per [OpenCode](https://opencode.ai/docs/mcp-servers/#config). Distinguish free pricing query, paid downstream provider, stale snapshot vs live, estimated costs vs actual usage; no API requests, credentials or billing.

**Unsent contributor reply:**

> Thanks for sending this, and apologies for the delay. The current project is below the age/star criteria. Your tagged setup returns a shell template rather than the drop-in JSON described, and the submitted MCP block is V1-style. Could you correct those details, provide V2-specific configuration evidence if available, and distinguish cached pricing estimates from actual billed usage?


### [#1194](https://github.com/awesome-opencode/awesome-opencode/pull/1194) — docs: add spork to projects

**Proposed:** Eligibility hold + YAML format and hosted scope review.  
**Compatibility evidence:** Generic remote MCP, OpenCode version evidence missing.

Manual tagline length 124 exceeds current data/schema.json limit 120. [Pinned bundle manifest](https://github.com/spork-run/spork-plugin/blob/fc4e076874358942e0b2159998541740f9d3324b/plugin.json) version 1.0.2, [README](https://github.com/spork-run/spork-plugin/blob/fc4e076874358942e0b2159998541740f9d3324b/README.md) and remote connector identify hosted service, credit costs and various tools; GitHub release list empty; plugin source is not service implementation. Submitted OpenCode-specific web guide could not be fetched. Shorten tagline, avoid volatile promotional credit figures, state host tested or unknown, separate MIT client/SDK claims from hosted source and tool-specific permission/spend/data restrictions. Review uploaded files, third-party content, site interaction and media rights; no media generation, transcription or source content retrieved.

**Unsent contributor reply:**

> Thanks for the submission, and sorry it has waited. The repository is below the published age/star criteria and the tagline is 124 characters, over our 120-character limit. Could you shorten it, identify version-specific OpenCode documentation, and clearly separate hosted tools/pricing from the open-source connector and SDKs, including permissions and file-data handling?


### [#1195](https://github.com/awesome-opencode/awesome-opencode/pull/1195) — docs: add anclav to projects

**Proposed:** Emerging-lane candidate pending policy + enhanced review.  
**Compatibility evidence:** V1 + V2 credential-layout source; broader runtime claims unverified.

106 stars but created Dec12: solely age-threshold hold, not low traction or abandonment. [v0.4.1 README](https://github.com/anclav-dev/anclav/blob/b0c43d71500cae32ca6423c79f14b13fc109a6e7/README.md#L150-L162) describes VM-based external harness; [credential source](https://github.com/anclav-dev/anclav/blob/b0c43d71500cae32ca6423c79f14b13fc109a6e7/crates/accounts/src/opencode.rs#L1-L8) and [host discovery](https://github.com/anclav-dev/anclav/blob/b0c43d71500cae32ca6423c79f14b13fc109a6e7/crates/store-fs/src/host_provider_discover_opencode.rs#L1-L2) distinguish legacy and V2 data-layout handling, not actual dual-generation execution success. AGPL plus separate commercial licensing. High privilege VM/host bridging, filesystem sync, browser, provider identity handling, external networking and user approvals require enhanced review, not guarantee of fail-closed security. No recommendations for quota/access-control circumvention; no credential values, machines or accounts accessed.

**Unsent contributor reply:**

> Thanks for the substantial integration, and sorry our review took time. With 106 stars but a December 12 creation date, this is an age-only hold under current rules and a candidate for an agreed emerging-project lane. Could you provide exact V1/V2 runtime receipts and explain the credential, host-bridge, sync, network and human-approval boundaries? Source shows version-aware handling, but we haven't verified the VM guarantees.


### [#1196](https://github.com/awesome-opencode/awesome-opencode/pull/1196) — docs: add Spottable MCP to projects

**Proposed:** Eligibility hold + source/licence/hosted-service review.  
**Compatibility evidence:** Hosted read-only Marketplace docs; exact OpenCode major unverified.

[Pinned manifest](https://github.com/dannolan/spottable-mcp/blob/2773c005433688dfe7c57aa5ea3f611ef9dac085/server.json) version 1.1.0 describes remote server; tree has six files, no LICENSE or service implementation and no GitHub releases. [Official MCP page](https://spottableapp.com/mcp/) documents OpenCode guided setup and paid/trial plan; public docs and manifest are not independently tested account access. Vendor claims five primary tools plus pinned README lists account status; avoid exact count or blanket zero risk; distinguish free searches within paid/trial plan from credited analysis. Confirm data provenance/platform permission, privacy, photo and analysis limits, no automatic messages/purchase. No listings, images, social session, user profile or media retrieved.

**Unsent contributor reply:**

> Thanks for sending the Marketplace connector, and apologies for the delay. The repo is currently below the age/star thresholds, and we did find the official OpenCode guide, but not a licence or hosted implementation. Could you clarify what's open source, which OpenCode versions were tested, the paid/trial and credit model, platform data provenance and the read-only privacy boundary?


### [#1199](https://github.com/awesome-opencode/awesome-opencode/pull/1199) — Add SupaSEO MCP to projects

**Proposed:** Eligibility hold + OpenCode version and hosted-layer disclosure.  
**Compatibility evidence:** Generic local MCP with optional cloud; V1/V2 unverified.

[v0.1.0 manifest](https://github.com/Learnmore-smart/supaseo-mcp/blob/83dad1a9e4a8680b770754c4bdca351f301b28fd/package.json), [server](https://github.com/Learnmore-smart/supaseo-mcp/blob/83dad1a9e4a8680b770754c4bdca351f301b28fd/src/server.ts#L217-L297) distinguish local and cloud tools. [Network validation source](https://github.com/Learnmore-smart/supaseo-mcp/blob/83dad1a9e4a8680b770754c4bdca351f301b28fd/src/net/safe-fetch.ts) provides public network safety checks; existence is not audit guarantee. [Pinned guide](https://github.com/Learnmore-smart/supaseo-mcp/blob/83dad1a9e4a8680b770754c4bdca351f301b28fd/README.md) lists other clients rather than specific OpenCode setup. Do not treat local execution as no network; public audited sites receive requests and optional cloud uses API key/billing. Require exact V1/V2 host config/receipt, consent/network limits, cloud data retention; no websites or service operated.

**Unsent contributor reply:**

> Thanks for the contribution, and sorry the queue has been slow. This repo is below current age/star thresholds. The source separates local and cloud audit tools, but we couldn't confirm OpenCode V1/V2 setup from the release guide. Could you add that evidence and clarify network access, cloud credentials, data handling and costs?


### [#1200](https://github.com/awesome-opencode/awesome-opencode/pull/1200) — docs: add grasp to projects

**Proposed:** Eligibility hold; portable-tool candidate after evidence update.  
**Compatibility evidence:** Portable CLI and stdio MCP; no native V2/plugin claim verified.

[v0.6.0 README](https://github.com/GidiGumDrop/grasp/blob/bd79ff6f2a750d8853e3856973cfff0343244c87/README.md#L61-L72) documents optional hook/CI connections and generic MCP tooling; [native MCP source](https://github.com/GidiGumDrop/grasp/blob/bd79ff6f2a750d8853e3856973cfff0343244c87/crates/core/src/mcp.rs#L1-L4) lists OpenCode and exposes deterministic rules/checks. This is not native OpenCode plugin, or proof both generations configured and ran. Rule coverage/guardrail does not establish no defects; note repo instructions and hooks may mutate configuration, and require separately trusted enforcement policies. No scripts, checks, agents or commits executed.

**Unsent contributor reply:**

> Thanks for submitting this, and apologies for the wait. The project is younger and has fewer stars than our current rule. The CLI/MCP source is relevant as a portable tool; could you add exact host setup/test evidence for V1 and V2, and clarify how rule coverage, optional hook/CI changes and trusted enforcement differ from a blanket guarantee?


### [#1203](https://github.com/awesome-opencode/awesome-opencode/pull/1203) — docs: add opencode-sync to plugins

**Proposed:** Eligibility hold + substantive sync/privacy correction.  
**Compatibility evidence:** V2 native server/TUI and experimental GUI; 2.6.6 floor.

[v0.3.1 manifest](https://github.com/zhongpingyong/opencode-sync/blob/d2242388caff91be66ed39b34ba8eb95778d27ee/package.json) pins 2.6.6; [server](https://github.com/zhongpingyong/opencode-sync/blob/d2242388caff91be66ed39b34ba8eb95778d27ee/src/server/index.ts#L8-L13) and [TUI](https://github.com/zhongpingyong/opencode-sync/blob/d2242388caff91be66ed39b34ba8eb95778d27ee/src/tui/index.tsx#L10-L15) native Plugin.define. [README](https://github.com/zhongpingyong/opencode-sync/blob/d2242388caff91be66ed39b34ba8eb95778d27ee/README.md#L99-L110) says no deletion propagation for absent sessions but replacement backs up local and imports newer. [Engine](https://github.com/zhongpingyong/opencode-sync/blob/d2242388caff91be66ed39b34ba8eb95778d27ee/src/core/engine.ts#L25-L36) implements a backup/delete/import replacement and local unsanitized backup handling. So "never delete local sessions" is too absolute; "no vendor cloud" not same as no Git host account/remote data. Explicit optional sanitization, backup, scope/file selection and remote private repo/history/permissions; no real conversation or content sync tested.

**Unsent contributor reply:**

> Thanks for the precise V2 pin, and sorry for the delay. Your source has a real native V2 adapter, but the repo is below age/star thresholds. Could you clarify that absent sessions are not pruned while a newer incoming version can replace a backed-up local session, and distinguish local-only operation from user-selected Git remotes? Please also document optional sanitization, local backups, file modes and privacy limits.


### [#1206](https://github.com/awesome-opencode/awesome-opencode/pull/1206) — Add OpenCode FC Additionals plugin

**Proposed:** Eligibility hold + version/licence/permissions clarification.  
**Compatibility evidence:** Separate native V1 and V2 package source; exact V2.6.4 target.

No GitHub releases fetched; [current root manifest](https://github.com/Plangto/opencode_fc_additionals/blob/fdd2d4da7f968d8cdf9ce3148b3d162096963497/package.json) V1 2.5.7 and [V2 package](https://github.com/Plangto/opencode_fc_additionals/blob/fdd2d4da7f968d8cdf9ce3148b3d162096963497/packages/v2/package.json) 1.7.45, public source not proof npm publication. [Versioned package guide](https://github.com/Plangto/opencode_fc_additionals/blob/fdd2d4da7f968d8cdf9ce3148b3d162096963497/packages/v2/README.md#L7-L20) targets @opencode/plugin/cli 2.6.4 exactly and GUI contract 1.22; [V1 server](https://github.com/Plangto/opencode_fc_additionals/blob/fdd2d4da7f968d8cdf9ce3148b3d162096963497/src/server.ts) and [V2 server](https://github.com/Plangto/opencode_fc_additionals/blob/fdd2d4da7f968d8cdf9ce3148b3d162096963497/src/v2/server.ts#L493) distinct. Preserve both editions, pin tested exact host, no blanket 2.6.x or actual released artifact claim. Enhanced provider/config/global mutations, credentials, costs, account policies and explicit approval review; no provider use.

**Unsent contributor reply:**

> Thanks for documenting two distinct package lanes, and sorry for the delay. The repository is currently below age/star criteria. Source shows V1 2.5.7 and V2 1.7.45 targeting host 2.6.4 and the GUI contract, not every 2.6.x release. Could you pin the published package receipts and exact supported hosts, and describe where provider configuration, credential permissions and account behavior may change?


### [#1212](https://github.com/awesome-opencode/awesome-opencode/pull/1212) — docs: add pr-sidebar to plugins

**Proposed:** Emerging-lane candidate pending policy; next-review quality.  
**Compatibility evidence:** Native V2-only TUI, minimum 2.2.6.

[v0.6.0 manifest](https://github.com/karczews/opencode-pr-sidebar/blob/c38feb0d708d2cee6dc00b88af2ff177a9fea8ae/package.json#L24-L34) identifies TUI entry and min_version; [actual TUI source](https://github.com/karczews/opencode-pr-sidebar/blob/c38feb0d708d2cee6dc00b88af2ff177a9fea8ae/tui.tsx#L545) Plugin.define; [model source](https://github.com/karczews/opencode-pr-sidebar/blob/c38feb0d708d2cee6dc00b88af2ff177a9fea8ae/model.ts) invokes GitHub CLI for PR data, [fixture](https://github.com/karczews/opencode-pr-sidebar/blob/c38feb0d708d2cee6dc00b88af2ff177a9fea8ae/test/tui-register.test.mjs) not run. README distinguishes V2 TUI CLI config, release pin and authenticated gh requirement. No model calls claim source plausible, no account access or authenticated GitHub action. Clearly scoped relevance, good candidate for policy-approved emerging lane despite one star, not automated acceptance. Review private PR/comment scope, clipboard/browser action and package integrity.

**Unsent contributor reply:**

> Thanks for the version pin and read-only scope, and sorry the queue took time. We confirmed the released V2 TUI entry and GitHub CLI dependency, and this is a good candidate for the proposed emerging-project review if the policy is approved. It currently has fewer than the published star threshold. Could you make private PR/comment access, optional browser/clipboard actions and exact package evidence explicit?


### [#1219](https://github.com/awesome-opencode/awesome-opencode/pull/1219) — docs: add martllm to projects

**Proposed:** Eligibility hold + provider/hosted scope review.  
**Compatibility evidence:** V1-shaped provider writer; V2 unverified.

No GitHub release found. [Pinned CLI](https://github.com/AL-Global-Org/martllm/blob/e56979dd4f1609522e5bbba917237bd5786e92d7/sdk/typescript/src/cli/init.mjs) and [provider writer](https://github.com/AL-Global-Org/martllm/blob/e56979dd4f1609522e5bbba917237bd5786e92d7/sdk/typescript/src/cli/tools.mjs#L347-L400) use V1 provider schema and legacy key file; [fixture source](https://github.com/AL-Global-Org/martllm/blob/e56979dd4f1609522e5bbba917237bd5786e92d7/sdk/typescript/src/cli/init.test.mjs#L65-L65) likewise. [Current official setup](https://martllm.com/docs/opencode) still uses V1 provider layout, unlike current [V2 provider docs](https://opencode.ai/docs/providers/#custom). MIT SDK/connector is not proof hosted service open source. Paid account, credential storage, model routing/spend/data retention and separately authorized media workflows require disclosure; no account, API, media or generation operations. No pricing promises or alternative generators endorsed.

**Unsent contributor reply:**

> Thanks for the dedicated host guide, and apologies for the wait. The project remains below our star rule. The pinned provider writer and guide use the V1 schema, so please clarify V2 status and the exact package/release. We also need to distinguish open-source SDKs from hosted paid service and clarify key custody, routing, spending and data/rights boundaries.


### [#1223](https://github.com/awesome-opencode/awesome-opencode/pull/1223) — docs: add design-guard to projects

**Proposed:** Eligibility hold + version/docs scope correction.  
**Compatibility evidence:** Tagged generic MCP; newer V1-style OpenCode guide; V2 unknown.

[v0.3.0 package](https://github.com/madhav669/design-guard/blob/a76a1444d4ddd02eb2cbe1df0eaf1bff58df2583/packages/mcp-server/package.json) and [MCP source](https://github.com/madhav669/design-guard/blob/a76a1444d4ddd02eb2cbe1df0eaf1bff58df2583/packages/mcp-server/src/index.ts#L295-L309) establish stdio design tools. Released README lacks dedicated OpenCode guide; exact submitted later [Dec24 guide](https://github.com/madhav669/design-guard/blob/b7b852e5bbf4bdcad290acf3a900c945d07d1bb1/README.md#L239-L257) adds V1 flat config and enabled field, not V2 nested map. Distinguish package version from later docs/claimed eight framework adapters; source-level MCP tools not proof of every automatic fix or target framework. Explain code/design-token read, file mutation/autofix, project scope/approval and rollback; no codemods, build or MCP calls executed.

**Unsent contributor reply:**

> Thanks for the source link, and sorry our review took time. The project is currently below the age/star criteria. The newer guide documents the V1-style MCP config, while the tagged package predates that guide. Could you pin the compatible package/docs and distinguish V1 from any tested V2 support, and state where automatic fixes can edit files and how users inspect or revert them?

## Handoff

These are proposals, not acceptance, a capacity limitation, rejection or outreach. Freshly recheck each head, threshold, release claims, and trusted data validator before applying any separately approved action. Keep proper records, legacy and reconsideration paths accessible. No runtime, security certification, account, provider, source package, downstream service or whole-catalog candidate test was performed during this source-only pass.
