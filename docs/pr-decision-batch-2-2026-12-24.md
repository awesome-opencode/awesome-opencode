# P2 decision batch 2: twelve previously labelled REVIEW_V2 submissions

**Draft decision packet, not approval.** Observed 24 December 2026. All twelve PRs are open; every exact current head equals the prior [proposed ledger](https://github.com/awesome-opencode/awesome-opencode/blob/c211405a804f58e9ff827f854ab19625e9885832/maintenance/pr-ledger/2026-12-24-proposed.json). No public changes, comments, closures, contact, installs, authentication, or submitted code execution. No security endorsement or runtime verification. Re-review on changed head, policy, upstream release or eligibility.

## Snapshot and common checks

Current catalog main [bb95bd0c](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/README.md): no exact root repo URL appeared for any of the 12, including submitted subdirectory links. This is a canonical-URL comparison, not proof of absence of every alias or overlapping feature. Superpowers remains independently listed; feature overlap is not duplicate identity. All twelve changed exactly one new YAML file in the expected category, with the four required fields and visually bounded tagline; no direct README changes. Manual structure inspection only, not the trusted full-catalog validator. Initial dated [TSV](https://github.com/awesome-opencode/awesome-opencode/blob/f71f1a19509fc1deb0793fde2234f5879470dd79/docs/pr-triage-2026-12-24.tsv) recorded all twelve as meeting historical star/age thresholds. Current source commits were recent, no source archive flag found. A refreshed public repository page indicated the approximate star counts below; pages may be cached, counts can change, and the unusual REA figure should not be repeated without independent corroboration. No fresh repository-creation date endpoint was available; rely on original dated check, release dates where apparent, and recheck before action. Subdirectory submissions use parent-repo traction, not standalone package adoption.

| PR | Head | Contributor | Changed file | Public parent repo traction observation |
|---|---|---|---|---|
| [#1010](https://github.com/awesome-opencode/awesome-opencode/pull/1010) | `e1f09699cfe7a592721eb56318c467c6e05f3628` | Fmarzochi | `data/projects/egc.yaml` | [77](https://github.com/Fmarzochi/EGC) |
| [#1021](https://github.com/awesome-opencode/awesome-opencode/pull/1021) | `67eda1e32db896c67478129a3f21f905593be681` | fatwang2 | `data/plugins/opencode-pulse-ticker.yaml` | [131](https://github.com/fatwang2/Pulse) |
| [#1031](https://github.com/awesome-opencode/awesome-opencode/pull/1031) | `f1eb6e01a5b5ba9c1dd97b31e6e505186cd32723` | somewherelostt | `data/projects/orchestrator.yaml` | [16.2k (rounded)](https://github.com/OrchestratorInc/agent-orchestrator) |
| [#1033](https://github.com/awesome-opencode/awesome-opencode/pull/1033) | `de1ad657c9353b1e3e2c34481c77e03abacaa734` | prashanthgit19 | `data/plugins/homie.yaml` | [25](https://github.com/prashanthgit19/homie) |
| [#1056](https://github.com/awesome-opencode/awesome-opencode/pull/1056) | `a2302d049d7109f66e7fbe39b4369a39bc6cd300` | NahumLitvin | `data/plugins/prismantis.yaml` | [589](https://github.com/NahumLitvin/prismantis) |
| [#1060](https://github.com/awesome-opencode/awesome-opencode/pull/1060) | `77ac1d6bcfdce49d6184fdf536fff15456bcb524` | morluto | `data/projects/rea.yaml` | [above threshold; reported count unusually high, do not quote exact](https://github.com/morluto/rea) |
| [#1061](https://github.com/awesome-opencode/awesome-opencode/pull/1061) | `956accfad25362f81d127a41afd85b8e6ce139eb` | aosama | `data/plugins/astronomical.yaml` | [33](https://github.com/aosama/astronomical) |
| [#1065](https://github.com/awesome-opencode/awesome-opencode/pull/1065) | `cc568721c7791dfed46b3e019e656fac278c809c` | sametcelikbicak | `data/agents/opencode-team.yaml` | [76](https://github.com/sametcelikbicak/opencode-team) |
| [#1068](https://github.com/awesome-opencode/awesome-opencode/pull/1068) | `1a9bdbe2ad7f7a75558eff48d3391e2c87e4f9ff` | Mrsandman327 | `data/projects/oc-manager.yaml` | [54](https://github.com/Mrsandman327/OC-Manager) |
| [#1076](https://github.com/awesome-opencode/awesome-opencode/pull/1076) | `01c2d663e173e4a310a9dd9144289a31034ff796` | duanhongyi | `data/plugins/omagents.yaml` | [329](https://github.com/omagents/omagents) |
| [#1085](https://github.com/awesome-opencode/awesome-opencode/pull/1085) | `dbeade51d31bf71f68fb0044ac88c6c6ba127a57` | kwent | `data/resources/rootly-opencode.yaml` | [45](https://github.com/rootlyhq/rootly-mcp-server) |
| [#1093](https://github.com/awesome-opencode/awesome-opencode/pull/1093) | `5c840d5c3e8d5a43ae13524b6d60e416dd4d6d53` | kochetkov-ma | `data/projects/brewpage-mcp.yaml` | [43](https://github.com/kochetkov-ma/claude-brewcode) |

## Evidence and proposed dispositions

### #1010 — needs update / enhanced review

EGC is a cross-host context system, not just a memory extension. v1.1.25 source describes V2 setup and V1 server hooks (1.18.29+), MCP config, file-write/command checks, command output transformation, shared bus and per-call system context. Source proves documented wiring, not encryption assurance, no-egress claim or installed behavior. Later default tip differs from prior ledger; pin release. The PR resubmits #459 in correct YAML. Current wording “nothing leaves machine” is a consequential absolute; narrow to documented local data handling, account for multi-host propagation and tool/provider traffic, and assess installer/config mutation/guardrail limitations.

Evidence: [original source-doc pin](https://github.com/Fmarzochi/EGC/blob/96deeed557a4cb87549fcb2602f6f6e8183e9563/README.md); [observed tag v1.1.25](https://github.com/Fmarzochi/EGC/tree/02c41a592078ca1b262e9b412057a33753390739); [specific source](https://github.com/Fmarzochi/EGC/blob/02c41a592078ca1b262e9b412057a33753390739/docs/spec/integration-tiers.md). Later default-branch tip [ebbe074f](https://github.com/Fmarzochi/EGC/commit/ebbe074f3b24ff2f472e93caf543acfa9b8ba246) differs from the original pin; no claim it is published. 

**Unsent draft:** Thank you for resubmitting EGC in YAML, and sorry we left it waiting. The dual-host integration and session mesh look relevant. Could we pin the supported release and qualify the local-data claim, with a short explanation of what the Guardian changes and which configuration is written? That would give us a clean path to enhanced review.

### #1021 — ready for next review (package identity outstanding)

Pulse is a TUI-only companion as distinct from the parent macOS stock app. The prior/current pinned OpenCode README explicitly says v1.15+ and V2, while the OpenCode manifest at that same revision names 0.2.1 and exports ./tui. The parent v0.15.1 GitHub release does not contain the OpenCode README at the expected path: not plugin-package evidence. The npm page could not be read, so request registry/source mapping. Public Yahoo/Binance quotes and network activity are display only as described, not trading; check no credentials, transparent refresh and stale data indication, no financial advice framing.

Evidence: [original source-doc pin](https://github.com/fatwang2/Pulse/blob/6ee9b5a16f915da036c974a1ffe32e33f5f5d881/opencode/README.md); [observed tag v0.15.1](https://github.com/fatwang2/Pulse/tree/6653c53507051d633cf9310ab376b02560cbc60d); [specific source](https://github.com/fatwang2/Pulse/blob/6ee9b5a16f915da036c974a1ffe32e33f5f5d881/opencode/package.json). 

**Unsent draft:** Sorry for the long wait on Pulse. The separate OpenCode TUI integration and dual configuration instructions are clear. Could you add the current package version to the installation evidence so we don't confuse the app release with the plugin? Then we can put this through the next catalogue review.

### #1031 — needs update / enhanced review

Release v0.16.2 source README lists separate classic and V2 OpenCode harnesses. The PR's documented local executable reuse and worktree/CI loop fit Projects; no identical catalog repo. External app differs from LoopTroop by identity even where workflow overlaps. Release telemetry doc says builds can collect installation ID/GitHub username and account identifiers, with opt-out, while source-only builds have no default PostHog key. Auth reuse, executable resolution, unattended review/CI actions, Git worktree mutations and network data merit explicit review/clear permissions, not a blanket safety claim. Website docs/user claims are not a runtime test.

Evidence: [original source-doc pin](https://github.com/OrchestratorInc/agent-orchestrator/blob/498b61bcf1d9f660b3de1db08e2b0e3a34f11115/README.md); [observed tag v0.16.2](https://github.com/OrchestratorInc/agent-orchestrator/tree/d3eb90a81d179d9814e5ad280face59c8a16aed4); [specific source](https://github.com/OrchestratorInc/agent-orchestrator/blob/d3eb90a81d179d9814e5ad280face59c8a16aed4/docs/telemetry.md). Later default-branch tip [c56bd439](https://github.com/OrchestratorInc/agent-orchestrator/commit/c56bd439dfe3a3831a3e9c8b0d40b3496d8cf0c3) differs from the original pin; no claim it is published. 

**Unsent draft:** Thanks for spelling out your involvement and the two OpenCode harnesses; sorry for leaving this so long. Could we add a release-specific configuration link and briefly describe what approvals govern PR/CI actions and hosted telemetry? This is a good project fit, and those details will let us review it on its own merits.

### #1033 — ready for next review (package identity outstanding)

Homie resubmits #829 after the contributor reports reaching the published threshold; refreshed public repo page shows exactly 25 stars so no comfortable margin. Source 0.4.0 manifest points to .opencode/plugins/homie.mjs; actual module exposes async setup, command transform and system-context hook. V2 source supported; no GitHub release observed or npm verification. Description's “same code” is intended behavior not guaranteed by prompt transformations; clarify goal rather than guarantee. Prompt insertion can influence model outputs or permission messages; review fixed policy and off switch.

Evidence: [original source-doc pin](https://github.com/prashanthgit19/homie/blob/ef29266d74421741a47ebe2502d2ea496e0decc5/README.md); [specific source](https://github.com/prashanthgit19/homie/blob/ef29266d74421741a47ebe2502d2ea496e0decc5/package.json). 

**Unsent draft:** Thanks for coming back after the earlier backlog closure, and sorry this resubmission waited. The pinned V2 source integration is clear and the repo is at the stated traction threshold. Could we include the exact published package version and describe voice-only behavior as the design goal, rather than a guarantee? We can then review the current version without repeating the earlier deferral.

### #1056 — ready for next review (strong pinned source)

Prismantis has precise GitHub-subdirectory installation at v0.48.1; tag source manifest confirms version and server/TUI exports; same tagged OpenCode README requires 2.2.5+ and describes chart/figure rendering. This is strong version-specific source evidence. A newer v0.58.0 release page exists, but no need to silently replace the contributor's explicit pin; re-evaluate more recent source if desired. V2-only claim matches tagged docs. Rendering code and session note warrant ordinary review for handling untrusted text and prompt perturbation, not execution of demo or source.

Evidence: [original source-doc pin](https://github.com/NahumLitvin/prismantis/blob/7422bf9b211bf13a8c9bf986254bc5f436352f26/README.md); [observed tag v0.48.1](https://github.com/NahumLitvin/prismantis/tree/707384fc703884dc6b639503f591fa528568c96e); [specific source](https://github.com/NahumLitvin/prismantis/blob/707384fc703884dc6b639503f591fa528568c96e/opencode/README.md). 

**Unsent draft:** Thanks for including a pinned subdirectory install and the supported V2 minimum, and sorry it has taken so long. That makes the entry much easier to verify. We can review this exact version; if you want to use the newer release instead, please update the source pin and feature count together.

### #1060 — needs update / enhanced review

REA is a binary/application analysis MCP/CLI integration. Contributor reports published REA 6.9.0 connected in isolated OpenCode 2.0.28; do not claim reproduced. Observed latest GitHub tag is rea-agents-7.2.0 (not necessarily the same distribution as REA 6.9.0); its pinned client config guide explicitly explains classic V1 config and native V2 mapping, and cautions that client permission names and setup do not sandbox runtime. Need precise REA release identity + versioned setup, safe local artifact selection and authorized binaries only; don't run any binaries, decompilation, or side-effectful tools for review. Scope probes and permissions, no broad claim all analysis is read-only.

Evidence: [original source-doc pin](https://github.com/morluto/rea/blob/0c90bf96c5a188a9115cdee2f9a8dfb74a94668f/docs/getting-started/client-configuration.md); [observed tag rea-agents-7.2.0](https://github.com/morluto/rea/tree/b945c9c83362fc49e12082378d09f77b2a386544); [specific source](https://github.com/morluto/rea/blob/b945c9c83362fc49e12082378d09f77b2a386544/docs/getting-started/client-configuration.md). Later default-branch tip [1b3a468f](https://github.com/morluto/rea/commit/1b3a468f91f3e33a8ed099eed085aba12b66801c) differs from the original pin; no claim it is published. 

**Unsent draft:** Thanks for the unusually specific isolated connection report, and sorry this waited. The V1/V2 setup guide is useful. Could you link the matching REA 6.9.0 distribution and summarize the safe local artifact/permission setup, so the entry reflects the tested component instead of a different REA package? Then we can complete the scoped tool review.

### #1061 — ready for next review (local provider scope)

Astronomical v0.2.176 app tag contains plugin manifest v0.2.0; explicit peer >=2.3.0 <3 with server/TUI entrypoints. Thus source evidence for V2 plugin, distinct app/package version and local Apple Silicon prerequisite. npm distribution not independently observed, so don't assert current package version as shipped. Local model provider periodically reads model capabilities; verify local-only endpoint scope, configurable remote destinations if any, credential/host exposure, avoid private-data guarantee and note OS/hardware.

Evidence: [original source-doc pin](https://github.com/aosama/astronomical/blob/04b91702a00e9264553f9f9e782486b5fd3431a1/integrations/opencode/README.md); [observed tag v0.2.176](https://github.com/aosama/astronomical/tree/6138c1147bbcb5e802c83035fbda72109347bd7a); [specific source](https://github.com/aosama/astronomical/blob/6138c1147bbcb5e802c83035fbda72109347bd7a/integrations/opencode/package.json). 

**Unsent draft:** Thanks for the dedicated OpenCode provider docs and sorry for the delay. The 2.3+ peer range and Apple silicon requirement are clear; could you pin the npm version corresponding to the source and keep the local endpoint limitation explicit? We can then review this as a scoped provider integration.

### #1065 — needs update / edition and enhanced review

OpenCode Team tag v2.0.1 README explicitly targets V2, author-tested 2.2.5; root package manifest at that tag says 2.0.0, so tag version is not installed package proof. Also explicitly points V1 users to separate release v1.0.0—do not classify whole project V2-only; current edition V2, retained legacy edition separate. PR says approval gates; global installer/default orchestrator and broad DevOps/launch roles require review of actual authority enforcement rather than agent prompting alone. Verified source not runtime. Clarify gate meaning, overwrites/rollback and scope.

Evidence: [original source-doc pin](https://github.com/sametcelikbicak/opencode-team/blob/02f9845682369d3435660bfee8b448168fd83268/README.md); [observed tag v2.0.1](https://github.com/sametcelikbicak/opencode-team/tree/f835388a1020d64c0b6e68c8dc66e12133e2935a); [specific source](https://github.com/sametcelikbicak/opencode-team/blob/f835388a1020d64c0b6e68c8dc66e12133e2935a/README.md). 

**Unsent draft:** Sorry we let this one sit. The tagged docs make the V2 edition clear and the older V1 release is useful context for our legacy list. Could we specify the exact CLI package version, and clarify whether the global approval gates are enforced by the host or by agent instructions? That would give us a fair basis to review the default-team changes.

### #1068 — needs update / enhanced review

OC Manager tag v1.9.6 README (Chinese source) explicitly supports V1/V2 and describes bundled OpenCode executable selection, portable config/data/cache/state, browser HTTP UI and downloads. Current source claim of session credentials stored beside executable is consequential; scoped local UI, network bind/auth, token/credential storage on USB, executable provenance, updates, terminal/Git controls and safe defaults need clarification. Project V1/V2 support documented, not independently verified on named versions or machines. No exact catalog repo; earlier external clients not duplicates.

Evidence: [original source-doc pin](https://github.com/Mrsandman327/OC-Manager/blob/59429a85544aaef3e9f1c0ebc85b21fe0f38d4d2/README.md); [observed tag v1.9.6](https://github.com/Mrsandman327/OC-Manager/tree/8ac049d2175e974ea62427206e1af020c14bf429); [specific source](https://github.com/Mrsandman327/OC-Manager/blob/8ac049d2175e974ea62427206e1af020c14bf429/README.md). 

**Unsent draft:** Thank you for the detailed portable-workflow submission, and sorry it's waited. Supporting both generations is valuable; we'd like to name the exact tested V1/V2 versions and explain how the portable credentials and browser connection are protected. Please add that scoped guidance or link the release documentation so we can finish the review.

### #1076 — needs update / enhanced review

OmAgents tagged 0.25.4 README and workspace package manifest support both hosts, with separate V2 native subagents and V1 integration. Latest source says 31 skills (16+15), not submitted 34 (19+15). Docs state future V1 retirement from first release on/after 2027-05-01, not now. Superpowers standalone listing already exists but OmAgents is distinct bundled toolkit. Root workspace private package is not distributed artifact; workspace manifest 0.25.4 is source-only, npm unavailable. Shared board state, MCP provider/network routing, Python environments, fallback/search defaults and installer changes including default websearch toggle merit explicit review; no endorsement of provider access. Update counts or use nonnumeric wording.

Evidence: [original source-doc pin](https://github.com/omagents/omagents/blob/fe42db107d78d8bb7852ba2cb91afdab56bf4eb3/README.md); [observed tag v0.25.4](https://github.com/omagents/omagents/tree/d4732ea624f584fa0cb489e39359caf9ef14b0b0); [specific source](https://github.com/omagents/omagents/blob/d4732ea624f584fa0cb489e39359caf9ef14b0b0/packages/opencode/package.json). 

**Unsent draft:** Thanks for explicitly distinguishing OmAgents from Superpowers, and sorry the submission sat. The newer tagged source now has 31 skills and states a future V1 retirement policy, so let's update the wording and pin the package release. Please also make the search/config defaults and shared Job Board scope clear; that will make our enhanced review much more useful.

### #1085 — needs update / enhanced read-only data review

Rootly's exact current main has dedicated OpenCode V2 guide, per-user OAuth, seven skills setup, incident workflow and hosted MCP config. Observed v3.0.0 tagged server README documents optional read-only connection parameter, restricted key roles and write-tool controls; tagged source does not include the same dedicated OpenCode guide. Therefore title must distinguish the scoped hosted read-only endpoint vs general write-capable server and clarify API permission guarantee; current main docs vs release not equivalent, hosted deployment version unknown. Author reports actual OpenCode 2.4.2 authenticated read-only test, not our verification. Incident data may be private; no live auth or service calls.

Evidence: [original source-doc pin](https://github.com/rootlyhq/rootly-mcp-server/blob/82937aea7841568817da5d2d2f4b6afd516aa659/README.md); [observed tag v3.0.0](https://github.com/rootlyhq/rootly-mcp-server/tree/03dd58f953ac6bb8e59302b35f937cde5dc06d10); [specific source](https://github.com/rootlyhq/rootly-mcp-server/blob/82937aea7841568817da5d2d2f4b6afd516aa659/README.md). 

**Unsent draft:** Thanks for the specific V2.4.2 read-only test, and sorry we kept you waiting. The guide is relevant; can we ensure its read-only connection and credential role are explicit, and distinguish the hosted deployment from the general server release? We want reviewers to understand incident-data access without suggesting unrestricted permissions.

### #1093 — needs update / enhanced external-publishing review

BrewPage parent v6.16.1 tag contains OpenCode V1 and native V2 MCP setup; setup notes point out actual server source in separate brewpage-openapi repo. Hosted service closed-source per PR; local MIT package separately versioned (tag README states npm 3.4.0, no independent registry receipt), not equivalent to hosted behavior. Parent repo traction is not independent package adoption. Publication yields externally shareable links, includes files/static sites/data and update/delete, no signup. Clarify explicit user permission before external publishing, data retention/visibility/deletion, revocation, no secrets, distinct licenses and endpoint scope. No live call or generated content.

Evidence: [original source-doc pin](https://github.com/kochetkov-ma/claude-brewcode/blob/7ece47bf2dd3aff5dec2c8d29ab03f80efede283/mcp/brewpage/README.md); [observed tag v6.16.1](https://github.com/kochetkov-ma/claude-brewcode/tree/ae24aad97822d50afc9c095f2093325cc4dca2d6); [specific source](https://github.com/kochetkov-ma/claude-brewcode/blob/ae24aad97822d50afc9c095f2093325cc4dca2d6/mcp/brewpage/README.md). 

**Unsent draft:** Thanks for disclosing which part is open source, and sorry we've taken this long. The V1/V2 MCP instructions are useful. Could we link the separately versioned client source and make the hosted service's sharing and retention boundary explicit? That will let us review it as a publishing integration rather than imply content is private or local.

## Approval and follow-through

Four proposals move to the next review queue (#1021, #1033, #1056, #1061), not acceptance; eight seek narrowly scoped changes or enhanced review. Existing policy and full-catalog validation must still be confirmed. Preserve viable V1 editions and distinguish parent app tags, package versions, hosted services and current source. Online npm metadata could not be read, and contributor runtime evidence remains attributed. Validate current PR heads before any mutation; obtain maintainer decision on every reply, merge, close, exception or listing update. No automatic actions.