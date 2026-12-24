# P2 decision batch 6: fifteen additional proposed backlog decisions

**Draft only.** Observed 24 December 2026. All fifteen PRs remain open; exact current heads match the [original proposed ledger](https://github.com/awesome-opencode/awesome-opencode/blob/c211405a804f58e9ff827f854ab19625e9885832/maintenance/pr-ledger/2026-12-24-proposed.json). No code execution, installations, account use, external service calls, media/transcript retrieval, approvals, comments, closures or merges. Compatibility source review is not independently reproduced runtime, security assurance, or endorsement.

All fifteen add one expected YAML file. Four required fields and manually checked tagline length 58–115 against [schema](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/data/schema.json); not full trusted merged-catalog validation. Exact canonical root URLs are absent from [current main catalog](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/README.md), not exhaustive alias detection. Broad feature overlap among clients and memory tools is not a duplicate finding. All 15 historical eligibility checks in [triage TSV](https://github.com/awesome-opencode/awesome-opencode/blob/f71f1a19509fc1deb0793fde2234f5879470dd79/docs/pr-triage-2026-12-24.tsv) met traction/age criteria; public refreshed stars below are cached and approximate. No archive flag observed; current tips recent, not fresh repository creation-date measurements for every entry. No capacity deferrals.

| PR | Exact open head | Contributor | Changed YAML | Refreshed parent-repo stars |
|---|---|---|---|---|
| [#1030](https://github.com/awesome-opencode/awesome-opencode/pull/1030) | `f26531fda287187dec63416d34026a678c2904d1` | AlexDochioiu | `data/projects/sesori.yaml` | [149](https://github.com/sesori-ai/sesori_apps_monorepo) |
| [#1032](https://github.com/awesome-opencode/awesome-opencode/pull/1032) | `4e592df95b3da8888182d65e9824abb81710a6a2` | Vladimir-Human | `data/projects/ru-marketplace-mcp.yaml` | [256](https://github.com/Vladimir-Human/ru-marketplace-mcp) |
| [#1035](https://github.com/awesome-opencode/awesome-opencode/pull/1035) | `a5a75a9f98b0bbd0820532725e9a802639b485a7` | doramirdor | `data/projects/nadirclaw.yaml` | [666](https://github.com/NadirRouter/NadirClaw) |
| [#1040](https://github.com/awesome-opencode/awesome-opencode/pull/1040) | `c123a584eeb67a5c149f35333825158e5c17e378` | dooly6276 | `data/plugins/claude-bulkhead.yaml` | [33](https://github.com/dooly6276/claude-bulkhead) |
| [#1050](https://github.com/awesome-opencode/awesome-opencode/pull/1050) | `5c60c0d3e5db7db7d42b9fcad2ce389db575b751` | qingsongcui | `data/projects/senrelay.yaml` | [102](https://github.com/qingsongcui/ContextCore) |
| [#1051](https://github.com/awesome-opencode/awesome-opencode/pull/1051) | `253b8a6fb99fdec0fc5512b5fc5e16133e657bc0` | zlareb1 | `data/projects/clickhouse-loom.yaml` | [397](https://github.com/ClickHouse/loom) |
| [#1064](https://github.com/awesome-opencode/awesome-opencode/pull/1064) | `cac3bdeee42f1e855d2bd66303167a1f87cee19a` | pushkarsingh32 | `data/plugins/youtube-transcript.yaml` | [42](https://github.com/tubeagentkit/youtube-transcript-skills) |
| [#1069](https://github.com/awesome-opencode/awesome-opencode/pull/1069) | `072c10b32ffd60d6da78947f1b689347f81ec86b` | Rabneba | `data/projects/genex.yaml` | [981](https://github.com/genex-games/genex-desktop) |
| [#1070](https://github.com/awesome-opencode/awesome-opencode/pull/1070) | `cb36afc4f8c346c37c1426594e194bc6f70829a4` | nicktayii | `data/plugins/opencode-vicoa.yaml` | [29](https://github.com/vicoa-ai/opencode-vicoa) |
| [#1071](https://github.com/awesome-opencode/awesome-opencode/pull/1071) | `30ae4700054a1346bd4a63e8256a17cc37d3ba11` | joexk1 | `data/projects/joebro.yaml` | [111](https://github.com/joexk1/JoeBro) |
| [#1072](https://github.com/awesome-opencode/awesome-opencode/pull/1072) | `ce6a750a7b18e2ced320edc0806463109189a3ba` | mvanhorn | `data/agents/last30days.yaml` | [87.3k](https://github.com/mvanhorn/last30days-skill) |
| [#1075](https://github.com/awesome-opencode/awesome-opencode/pull/1075) | `be151217b8511c1fc35fa4e457bc62dbf9862bc8` | mzpkdev | `data/projects/novadeck.yaml` | [106](https://github.com/novadeck-org/novadeck) |
| [#1079](https://github.com/awesome-opencode/awesome-opencode/pull/1079) | `f09847a0934f2e5f7f3ecf9dad6d604fc7b5b3f1` | splashxmoon | `data/projects/friday.yaml` | [174](https://github.com/splashxmoon/friday-code) |
| [#1080](https://github.com/awesome-opencode/awesome-opencode/pull/1080) | `26e9a8a6e9d21bc96f65be00ff89812d2e776ff3` | publora-team | `data/resources/publora-skills.yaml` | [80](https://github.com/publora/skills) |
| [#1082](https://github.com/awesome-opencode/awesome-opencode/pull/1082) | `6d893489e3a8b07e1612a3bd69294785bf1ecbbe` | KarelTestSpecial | `data/projects/maccha.yaml` | [27](https://github.com/KarelTestSpecial/real-agent-setup) |

## Individual proposed decisions and unsent contributor drafts

### #1030 — needs policy / enhanced remote-control review

Sesori is source-available, not presently open source (FSL-1.1-ALv2, future conversion). It honestly states this in PR. Tagged v1.16.0 has bridge/docs and license; current immutable runtime manifest explicitly minimum preinstalled 1.14.0 and managed V2.6.6; completed protocol plan/source handles classic/V2. Distinguish current source from tag; not live session interoperability. User approval prompts, relay account pairing, e2e encryption claims, credentials, auto-update of bridge and access to code/session contents warrant review of identity binding, data handling, authenticated remote actions and revocation. No claim relay sees only ciphertext independently verified. Licensing policy must be decided before admission.

Evidence: [original pinned docs](https://github.com/sesori-ai/sesori_apps_monorepo/blob/f653b4ac70a3eb903e8080965f793f3cb93b0e82/README.md); [observed release tag source v1.16.0](https://github.com/sesori-ai/sesori_apps_monorepo/tree/a1a7218a9b1b848dc7cc0e9d810a038321e9f306); [specific source](https://github.com/sesori-ai/sesori_apps_monorepo/blob/f653b4ac70a3eb903e8080965f793f3cb93b0e82/bridge/sesori_plugin_opencode/lib/src/runtime/open_code_runtime_manifest.dart).

**Unsent draft:** Thank you for disclosing Sesori's source-available license and describing the bridge, and sorry it has waited. Could we pin the app/bridge release and tested host versions and clarify how phone pairing, permissions and revocation work? We also need a consistent source-available policy before deciding the listing.

### #1032 — needs update / enhanced browser and retrieval review

RU Marketplace MCP v3.1.1 source is materially broader than submitted 12 marketplaces, 15 skills and 39-tool profile: tagged security guide identifies 51 connectors/123 tools; tagged README says some use local Chrome and two require sign-in, optional official API credentials. No blanket no-account/no-key claim. OpenCode root guide references generic client shape but no pinned major-specific host verification; V1/V2 unknown rather than unsupported, portable MCP/skills distinction. Require current host configuration, source-dated counts or no numbers, terms/rate limits, read-only authorization scope, privacy of signed-in browser data, and no purchasing or CAPTCHA bypass. No connector/account/browser interaction.

Evidence: [original pinned docs](https://github.com/Vladimir-Human/ru-marketplace-mcp/blob/c1aabaded143fc0eb7c739d53b9b1f4cab0fa56d/README.md); [observed release tag source v3.1.1](https://github.com/Vladimir-Human/ru-marketplace-mcp/tree/ad73bdf87c3ba368a47b9b3ae78bde807cfb955e); [specific source](https://github.com/Vladimir-Human/ru-marketplace-mcp/blob/ad73bdf87c3ba368a47b9b3ae78bde807cfb955e/SECURITY.md).

**Unsent draft:** Thanks for the clearly scoped marketplace submission, and sorry it has waited. Your current release appears much broader than the original entry. Could we refresh the counts or use generic wording, clarify which connectors need browser login/API credentials, and link the specific OpenCode V1/V2 setup? That lets us review the integration without overstating what is anonymous or verified.

### #1035 — needs correction / licensing policy / provider review

NadirClaw release v0.26.1 docs explicitly state custom OpenAI-compatible local provider and author-tested OC1.19.5/2.2.6; current source says source-available PolyForm Noncommercial, not open source as PR claims. License also confirmed in tagged LICENSE and pyproject. Separate hosted service/commercial terms; local classifier doesn't imply model inference stays local; requests may go to configured providers, cost/credentials, optional telemetry, fallback routing and tool-call handling require consent and review. No billing/requests. Correct license and preserve exact tested versions rather than blanket all V2.

Evidence: [original pinned docs](https://github.com/NadirRouter/NadirClaw/blob/d4f45c23c959602f8841e688595db1a219ef5ead/README.md); [observed release tag source v0.26.1](https://github.com/NadirRouter/NadirClaw/tree/34d08dde29b5bf527a9b3cb0d826f8899b8160f5); [specific source](https://github.com/NadirRouter/NadirClaw/blob/34d08dde29b5bf527a9b3cb0d826f8899b8160f5/LICENSE).

**Unsent draft:** Thanks for naming the two tested OpenCode versions, and sorry this has sat. The current tagged license is PolyForm Noncommercial, so we need to correct the opening open-source label and settle eligibility for source-available projects. Please also clarify provider routing and optional tracing so readers understand where prompts and charges can go.

### #1040 — needs enhanced review / legacy compatibility

claude-bulkhead v0.5.3 actual package manifest exports opencode/plugin.mjs; tagged other-agents docs use V1 plugin hook tool.execute.before for bash. V2 unknown, not unsupported merely by hook shape; retain V1 evidence. Process cleanup, command guarding/queueing, git worktree protection, port tests, optional SSH remote and cross-session state have high impact; avoid promising safety guarantee. Review false positives, exceptional/failure behavior, owner gates and cleanup boundaries. Tagged docs show automatic process reaper capability beyond PR description, not tested. No shell/SSH/process changes.

Evidence: [original pinned docs](https://github.com/dooly6276/claude-bulkhead/blob/8e8faa73abe8cc0aa3b1cadb0dd6a68986cb7fb7/README.md); [observed release tag source v0.5.3](https://github.com/dooly6276/claude-bulkhead/tree/e4e30e294a3ba23b4b497047b5aea47deea63340); [specific source](https://github.com/dooly6276/claude-bulkhead/blob/e4e30e294a3ba23b4b497047b5aea47deea63340/docs/other-agents.md).

**Unsent draft:** Sorry we left this waiting. The versioned OpenCode plugin and guard documentation are helpful; we'd like to keep the V1 integration visible. Could you confirm whether V2 has a separate supported entry and explain the scope of automatic cleanup and remote features so we can review guardrail behavior fairly?

### #1050 — needs evidence clarification / enhanced session data review

Senrelay v1.0.0-beta.8 exact source and support matrix explicitly label OpenCode CLI not_run in host-load/live-call matrix. Current README distinguishes configuration wiring, endpoint checks and live model execution; do not promote PR's dual-generation claim as tested. Need documented V1/V2 setup and version-scoped evidence or unknown. Mac app/context relay copies conversations and source-linked memories, edits MCP/provider/skills configuration and uses Keychain; require consent/retention/backup/secret isolation and rollback. No blanket privacy assurance, no opening of linked launch video/captions, no app or bypass of OS install safeguards.

Evidence: [original pinned docs](https://github.com/qingsongcui/ContextCore/blob/1f5ee673af2dc0e9c2077ef56a1253b8185d17b3/README.md); [observed release tag source v1.0.0-beta.8](https://github.com/qingsongcui/ContextCore/tree/8e6d6b7b2bc8c036c0690b6b842607dfb4445060); [specific source](https://github.com/qingsongcui/ContextCore/blob/8e6d6b7b2bc8c036c0690b6b842607dfb4445060/docs/support-matrix.md).

**Unsent draft:** Thanks for the source-linked memory idea, and sorry this has taken so long. Your support matrix is particularly useful because it separates host configuration from live checks. Could we bring that distinction into the listing and specify the exact tested OpenCode major versions, together with the transcript/secret scope?

### #1051 — needs evidence wording correction / enhanced data review

ClickHouse Loom tag v1.4.2 official repo docs explicitly call OpenCode 2.3.0 configuration checked; connectivity unverified. They document native mcp.servers and V1 shape, but no real host connection result. Change 'tested on 2.3.0' to 'configuration documented/checked for 2.3.0; connectivity unverified'. Self-hosted storage and bearer header, namespace permissions, code index/session memory and telemetry are meaningful. Tagged telemetry doc says adoption telemetry enabled by default and opt-out exists. Source release separate from later tip; clarify namespace access and telemetry, no installation or data upload.

Evidence: [original pinned docs](https://github.com/ClickHouse/loom/blob/d24873ab8dd0ad4156f8ba94c018325932d216d6/README.md); [observed release tag source v1.4.2](https://github.com/ClickHouse/loom/tree/40732fbd7c4d0f9cbaadc48eff7cb2f68df96da1); [specific source](https://github.com/ClickHouse/loom/blob/40732fbd7c4d0f9cbaadc48eff7cb2f68df96da1/docs/features/integrations/mcp-clients.md).

**Unsent draft:** Thanks for linking the specific MCP integration documentation, and sorry this has waited. The tagged guide is clear that 2.3.0 configuration was checked but connectivity wasn't verified. Could we use that exact distinction and add the namespace/access and opt-out boundary to the description? Then we can review it without overstating the test.

### #1064 — needs update / enhanced rights, account and cost review

YouTube Transcript is native Agent Skills file integration, not JS plugin. No GitHub release page observed; immutable current skill source and README document OpenCode folder discovery, no explicit host majors/test, V1/V2 runtime unknown. Source docs describe account creation via email/code, storing API key, metered credits and paid transcription when no captions, as well as broad data retrieval. PR 'any video' and 'quote' should not imply unrestricted protected content access; scope to authorized/permitted material, no rights circumvention or protected music fetch/reproduction, explicit user approval for account, external sharing and paid calls. No video, transcripts, audio, account or keys accessed.

Evidence: [original pinned docs](https://github.com/tubeagentkit/youtube-transcript-skills/blob/c56c0ebd0e6f8adf8ba140e1f876ad712cd5b6c6/README.md); [specific source](https://github.com/tubeagentkit/youtube-transcript-skills/blob/c56c0ebd0e6f8adf8ba140e1f876ad712cd5b6c6/skills/youtube-transcript/SKILL.md).

**Unsent draft:** Thanks for the dedicated OpenCode skills instructions, and sorry this has waited. Could we describe it as a native skill, link an exact source version, and make the account, metering and content-rights limitations explicit instead of promising access to any video? That gives us a clean review path.

### #1069 — needs explicit host version / enhanced shipping review

Genex v0.2.17 tagged app manifest and README list OpenCode as one provider/harness, not a precise host integration major or tested version; current release claim vague, V1/V2 unknown. Engine installation, agent process credentials, code/file writes, publicly publishing game builds/repositories, dependency/asset licensing and package signing/updates consequential. Windows preview unsigned per README; don't advise bypassing OS warnings, don't download or execute app. Require precise supported host/version, separate build vs public release approvals, account/provider credentials and safe download verification.

Evidence: [original pinned docs](https://github.com/genex-games/genex-desktop/blob/a639ef064d15106ea8f17ddad846d4c160a00db8/README.md); [observed release tag source v0.2.17](https://github.com/genex-games/genex-desktop/tree/011621b86f9c78e783e7b50e95fc21fd47723042); [specific source](https://github.com/genex-games/genex-desktop/blob/011621b86f9c78e783e7b50e95fc21fd47723042/README.md).

**Unsent draft:** Thanks for bringing a game-development integration to the list, and sorry it's waited. Could you specify the exact OpenCode version and how it connects, plus where engine install and game publication require a human decision? That would make the supported workflow and distribution scope much clearer.

### #1070 — needs enhanced review / viable legacy

Vicoa v0.2.1 tagged package peer @opencode-ai/plugin ^1.18.3 and V1 config; PR explicitly V1, not prove V2 unsupported. Native permission approval, session messaging, remote command execution and authentication/API key routing warrant scoped controls and identity/revocation review. Current source version not independently installed. Keep V1 candidate as potential legacy, not rejection based on age or docs. No remote account or commands.

Evidence: [original pinned docs](https://github.com/vicoa-ai/opencode-vicoa/blob/4925a27bf83dfd25b1e9e5a86a65b8d9c74915a5/README.md); [observed release tag source v0.2.1](https://github.com/vicoa-ai/opencode-vicoa/tree/93d78dde365fef9ff3f900c2e4dc48229f25fc12); [specific source](https://github.com/vicoa-ai/opencode-vicoa/blob/93d78dde365fef9ff3f900c2e4dc48229f25fc12/package.json).

**Unsent draft:** Thanks for clearly labelling V1, and sorry we left it waiting. We'd like to retain useful legacy integrations, and the tagged plugin is a concrete starting point. Could you clarify the permission/command approval and device revocation model, and let us know whether a separate V2 version exists?

### #1071 — needs edition clarification / enhanced remote control

JoeBro v1.8.0 source README points to separate joebro-plugins for linking OpenCode; current repo describes new app versus separate legacy workspace repo, macOS 26 Apple Silicon requirement, app and plugin version not same. Current PR workspace details may describe older edition; V1/V2 host majors unknown. Compare actual current edition and versioned connector source before judging support. Remote iPhone permissions, project-wide shared memory, file access, model endpoint keys, scheduled autonomous task/Night Shift scope need review. Local-first no telemetry author's claim, not independent assurance; no app, account or plugin install.

Evidence: [original pinned docs](https://github.com/joexk1/JoeBro/blob/a29b4cd2f1962c95ecefaf80737245dfe32ce01f/README.md); [observed release tag source v1.8.0](https://github.com/joexk1/JoeBro/tree/8cdc6d223e7c1c268a6ddfbdaa5f325a0ac1f08a); [specific source](https://github.com/joexk1/JoeBro/blob/8cdc6d223e7c1c268a6ddfbdaa5f325a0ac1f08a/README.md).

**Unsent draft:** Thanks for describing the project workspace and phone companion, and sorry it's taken this long. The current repository now distinguishes the new app from the legacy workspace and has a separate plugins repo. Could you point us to the exact edition and connector version that this entry describes, with tested OpenCode host versions and remote-access scope?

### #1072 — needs enhanced retrieval review / native skill major unknown

last30days v5.1.2 tagged source matches current tip and lists OpenCode via generic Agent Skills tooling; no native plugin/major-specific tested evidence. Repo docs now describe many more sources, optional signed-in Reddit and other provider access, local state and a GitHub read-only star check using existing auth; actual star is documented as explicit confirmation only. Do not assume permission for account use or public actions; cite dates/sources, separate engagement from truth, no protected media/transcript retrieval or reproduction, no prediction-market wagering/trading. Scope external data and content rights. No package, service, media or account accessed. Proposed category agents/resource native skill, avoid claiming V2 runtime verified.

Evidence: [original pinned docs](https://github.com/mvanhorn/last30days-skill/blob/d95277f2d684b4004383158cd71772e82dfd5cdb/README.md); [observed release tag source v5.1.2](https://github.com/mvanhorn/last30days-skill/tree/d95277f2d684b4004383158cd71772e82dfd5cdb); [specific source](https://github.com/mvanhorn/last30days-skill/blob/d95277f2d684b4004383158cd71772e82dfd5cdb/README.md).

**Unsent draft:** Thanks for the broad research skill submission, and sorry it's waited. The latest version has expanded sources and some optional account-backed behavior. Could we keep its OpenCode claim scoped to native skills, pin the version, and make authenticated retrieval, source credibility and content-rights boundaries clear? Then we can assess it without implying every source is available or appropriate.

### #1075 — ready for next review / scoped legacy (enhanced review still required)

Novadeck v1.27.25 tag matches current source. Actual versioned frontend chat-contract README and recorded fixture metadata explicitly state OpenCode 1.19.6 in a PTY with fake model and actual Novadeck adapter; this is author-recorded scoped load/tool fixture, not our runtime or real model result. V2 unknown. Preserve V1 legacy; no duplicate canonical root. Real terminal, central prompt handling, cross-harness agents answering asks, remote/server access and credential scope warrant enhanced review before accepting. No tests run, no installer or shell scripts executed.

Evidence: [original pinned docs](https://github.com/novadeck-org/novadeck/blob/0a14777840854c3a4d70c4ab7599cf3750ccd937/README.md); [observed release tag source v1.27.25](https://github.com/novadeck-org/novadeck/tree/0a14777840854c3a4d70c4ab7599cf3750ccd937); [specific source](https://github.com/novadeck-org/novadeck/blob/0a14777840854c3a4d70c4ab7599cf3750ccd937/frontend/chat-contract/README.md).

**Unsent draft:** Thank you for the precise V1 test claim, and sorry it has sat. The recorded 1.19.6 fixture is useful evidence for a narrowly labelled legacy entry. Could we link that exact fixture and clarify how inbox approvals differ from agent-to-agent questions and what remote permissions apply? V2 can remain unknown while we review the current integration.

### #1079 — needs version and policy clarification / enhanced orchestration

Friday v0.4.24 actual contributor docs identify ACP adapters and src/runner/adapters.ts, tagged manifest matches. This establishes OpenCode integration not exact major/host runtime. Current repo lists more than PR's fixed count, optional anonymous usage counts consent and hosted Friday Team separate. Reuse of subscriptions and backup when usage limits hit cannot imply unrestricted account switching or evasion of provider limits; require authorization/terms, bounded model costs, per-agent permission modes and publish/deploy actions explicit. Worktree writes and autonomous scheduling high impact. No auth/account calls.

Evidence: [original pinned docs](https://github.com/splashxmoon/friday-code/blob/3d90096f46ffc1ad0149d638ed8cbc4b4d1eb218/README.md); [observed release tag source v0.4.24](https://github.com/splashxmoon/friday-code/tree/3d90096f46ffc1ad0149d638ed8cbc4b4d1eb218); [specific source](https://github.com/splashxmoon/friday-code/blob/3d90096f46ffc1ad0149d638ed8cbc4b4d1eb218/CONTRIBUTING.md).

**Unsent draft:** Thanks for explaining the ACP integration, and sorry we've kept this waiting. Could we replace the fixed integration count with current versioned wording, specify the OpenCode generations tested, and clarify optional analytics and the user-approved limits for backup tools, deploys and publishing? That makes the team workflow easier to review.

### #1080 — needs enhanced publishing and auth review / V1 documented

Publora v1.2.0 exact tag README documents native skills plus hosted remote OAuth MCP in classic config; contributor reports 1.19.6 checked, V2 unknown. The tagged README lists nine skill files covering more platforms; avoid implying one per platform. Remote service and social accounts can schedule/post publicly, change workspaces/members and settings; review OAuth scope, explicit per-post/account/audience/timing approval, cancellation/preview and metering, data access. MIT skill license not proof hosted platform open source. No service auth, social posting, content creation or media retrieval.

Evidence: [original pinned docs](https://github.com/publora/skills/blob/3c9a565cc675a767b4b681e228e42a2962b5f74a/README.md); [observed release tag source v1.2.0](https://github.com/publora/skills/tree/3c9a565cc675a767b4b681e228e42a2962b5f74a); [specific source](https://github.com/publora/skills/blob/3c9a565cc675a767b4b681e228e42a2962b5f74a/README.md).

**Unsent draft:** Thanks for the dedicated OpenCode setup and for naming V1.19.6, and sorry we've been slow. Could we preserve that versioned scope and clarify which actions can publish, schedule or change account/workspace settings, plus how human approval and billing work? V2 can remain unknown until you have a specific test.

### #1082 — needs update / enhanced system setup and authority review

MACCHA v1.16.0 immutable tag matches current repo. Plain markdown/AGENTS.md, OpenCode instructions and shared file-based skills support portable workflow, no native plugin API needed; V1/V2 exact host tests unknown. Current docs also describe home config changes, startup/closeout hooks, shared memory and external model endpoints/optional Gemini key; user data/credentials/PII handling and backup encryption not verified. User's claim HITL for mail/capital is design instruction, not authority enforcement; no messages/transactions, no capital moves or recruiting. Require explicit file-scope/rollback/host-version evidence, avoid calling setup.sh safe automatically. No local installs or protected audio.

Evidence: [original pinned docs](https://github.com/KarelTestSpecial/real-agent-setup/blob/0da125a61871acc558249ddcc073b1f309565bf7/README.md); [observed release tag source v1.16.0](https://github.com/KarelTestSpecial/real-agent-setup/tree/0da125a61871acc558249ddcc073b1f309565bf7); [specific source](https://github.com/KarelTestSpecial/real-agent-setup/blob/0da125a61871acc558249ddcc073b1f309565bf7/README.md).

**Unsent draft:** Thanks for the file-based approach and explicit human-in-the-loop intention, and sorry it's waited. Could we link documented OpenCode instructions for both generations, describe which home files setup changes and how to undo them, and distinguish policy instructions from enforced authorization? Then we can assess the portable context workflow safely.

## Next step for maintainers

One scoped next-review proposal (#1075), fourteen requests for narrower evidence, updated policy/copy, or enhanced review. The scoped next-review candidate still requires trust and authorization review, not approval or safety certification. Explicitly distinguish a supported legacy version, unknown V2, portable native skills, external API/client compatibility and live runtimes. No capacity deferral or proposed closure in this packet. Decide eligibility for source-available projects before admitting them, revalidate exact heads and policy, validate trusted candidate catalog, and separately approve contributor reply and any public state change.