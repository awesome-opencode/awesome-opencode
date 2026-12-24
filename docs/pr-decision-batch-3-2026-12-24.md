# P2 decision batch 3: twelve proposed backlog decisions

**Draft only, 24 December 2026.** No approvals, closures, merges, comments, outreach, runtime execution, installs, external account use or protected media access. Current exact heads and open state compared to the existing [proposed ledger](https://github.com/awesome-opencode/awesome-opencode/blob/c211405a804f58e9ff827f854ab19625e9885832/maintenance/pr-ledger/2026-12-24-proposed.json). Source and tag review is not runtime evidence or security certification.

All 12 have exactly one changed YAML path; ten add a listing in the expected directory, two modify existing catalog entries. Required fields and taglines manually inspected against the [schema](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/data/schema.json), not full trusted merged-catalog validation. Exact canonical root URLs compared with [current main catalog](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/README.md): no matches for ten new submissions, intentional matches for #1023 and #1109. This is not exhaustive alias/feature overlap detection. Initial [triage TSV](https://github.com/awesome-opencode/awesome-opencode/blob/f71f1a19509fc1deb0793fde2234f5879470dd79/docs/pr-triage-2026-12-24.tsv) marked all 12 as meeting traction/age thresholds; source tips remain recent and no archive flag was observed. Refreshed public parent repo pages show stars below (cached values; no fresh creation date for all, Android current star count missing). Repo traction is not proof of plugin-level use. None is a capacity-based deferral; no closure policy has been adopted.

| PR | Exact observed head | Contributor | Changed path | Public star observation |
|---|---|---|---|---|
| [#1023](https://github.com/awesome-opencode/awesome-opencode/pull/1023) | `07ac787854647814d9d2dd3f8899a7d0bbc1c4c8` | yuji-hatakeyama | `data/plugins/opencode-gpt-imagegen.yaml` | [134](https://github.com/yuji-hatakeyama/opencode-gpt-imagegen) |
| [#1100](https://github.com/awesome-opencode/awesome-opencode/pull/1100) | `3181f5296616c3307ccd89928b5af8887565bc1d` | NB-Corp | `data/resources/gpt-with-taste.yaml` | [1.2k](https://github.com/NB-Corp/gpt-with-taste) |
| [#1104](https://github.com/awesome-opencode/awesome-opencode/pull/1104) | `4841a3e562d31f7548176adaaba9c6114ad68ff8` | Go1c | `data/projects/lgui.yaml` | [198](https://github.com/LumioGames/LGUI) |
| [#1109](https://github.com/awesome-opencode/awesome-opencode/pull/1109) | `ace3cf9c2cfb11a20e76584c6bd8e93403f0f5cd` | radres | `data/projects/call-me.yaml` | [59](https://github.com/radres/call-me) |
| [#1111](https://github.com/awesome-opencode/awesome-opencode/pull/1111) | `c328deb9e7463ea0b9b871475e9fb8ada6693fe9` | ysskrishna | `data/plugins/ai-agent-skills.yaml` | [38](https://github.com/ysskrishna/ai-agent-skills) |
| [#1122](https://github.com/awesome-opencode/awesome-opencode/pull/1122) | `52ff4646fad5fc94fcbae410c0733c2245834623` | mpetazzoni | `data/plugins/traversal.yaml` | [27](https://github.com/InteractionLabs/traversal-plugins) |
| [#1140](https://github.com/awesome-opencode/awesome-opencode/pull/1140) | `0ae626107dc4abe0714a694e8a23cc71fa29b325` | ejcho-sure | `data/plugins/dvera.yaml` | [27](https://github.com/SuresoftTechnologies/dvera-plugin) |
| [#1142](https://github.com/awesome-opencode/awesome-opencode/pull/1142) | `c9117affaa442ae40d75a26d1cf9d61e4dfa8467` | al3x4kov | `data/projects/teleharness.yaml` | [44](https://github.com/al3x4kov/teleharness) |
| [#1151](https://github.com/awesome-opencode/awesome-opencode/pull/1151) | `1d16465cbd02b6fef5b11d967d0b49e28337f1ab` | pepicrft | `data/plugins/tuist-sandboxes.yaml` | [5.9k](https://github.com/tuist/tuist) |
| [#1178](https://github.com/awesome-opencode/awesome-opencode/pull/1178) | `44235de645eb0a6881699f1810c305d8a5d7435a` | PerrinYong | `data/plugins/crewbee.yaml` | [25](https://github.com/CrewBeeLab/CrewBee) |
| [#1209](https://github.com/awesome-opencode/awesome-opencode/pull/1209) | `b0e7ae8714a04e21f64cb315b7852cce840b6d46` | Zar-Manah | `data/projects/opencode-android-apk.yaml` | [not refreshed](https://github.com/Zar-Manah/opencode-android-apk) |
| [#1224](https://github.com/awesome-opencode/awesome-opencode/pull/1224) | `6e04ca4b2527e325501f5bee2c744f8d5d384b59` | JuampiHernandez | `data/plugins/opencode-firecrawl.yaml` | [109](https://github.com/firecrawl/opencode-firecrawl) |

## Ten new submissions — evidence, draft dispositions and unsent replies

### #1100 — needs update (model-specific stale copy)

GPT with Taste is a native instructions/skill resource, not a native plugin. v2.2.0 tag exactly matches current tip and describes GPT-6.3 adaptation, while submission title/tagline and description still say GPT-6.2. Pinned harness guide explicitly supports both OpenCode generations via instructions and standalone skills. The rules influence model response/permissions presentation; they do not enforce authorization. Avoid promising read-only or tests as guarantees. Use model-agnostic language or precise version; review any instruction that suppresses reporting versus important verification gaps.

Evidence: [original pinned docs](https://github.com/NB-Corp/gpt-with-taste/blob/0cb207321cb2478fe0e9f0c055278603a18a1e9b/README.md); [tag v2.2.0 source](https://github.com/NB-Corp/gpt-with-taste/tree/0cb207321cb2478fe0e9f0c055278603a18a1e9b); [specific source](https://github.com/NB-Corp/gpt-with-taste/blob/0cb207321cb2478fe0e9f0c055278603a18a1e9b/docs/harnesses/opencode.md).

**Unsent draft:** Thanks for submitting this, and sorry it has waited. The current release now targets a newer model, and the native instructions/skills integration is useful. Could we make the description model-agnostic or version it explicitly, and describe the read-only behavior as instructions rather than a host-enforced guarantee? Then we can review it accurately.

### #1104 — needs policy decision / scope update

LGUI source reports v0.6.0 (no public GitHub release tag verified); English README and pinned license corroborate portable Agent Skills + JSON CLI and separate V1/V2 config, not JS plugin. PolyForm Shield plus additional permission is source-available, not generally open source. Current proposal already discloses license; do not punish author for that. Maintainers should decide whether source-available submissions are eligible, with explicit category/label if allowed. Node/browser/Unity/PuerTS prerequisites, project scaffolding and executable CLI checks are documented, not run. Review local writes, dependencies/licenses and no external assets without user authorization.

Evidence: [original pinned docs](https://github.com/LumioGames/LGUI/blob/89962da4da4e98aec1d17f848e84836c3696945d/README.md); [specific source](https://github.com/LumioGames/LGUI/blob/89962da4da4e98aec1d17f848e84836c3696945d/README.en.md).

**Unsent draft:** Thank you for clearly disclosing the license and the dedicated OpenCode workflow; sorry it's been waiting. We need to settle how our directory handles source-available projects, rather than imply this is open source. Could we pin the versioned setup and preserve the exact license wording while that policy is decided?

### #1111 — ready for next review (scoped native skills, V2 not runtime verified)

Thinking Methods v1.5.4 tag and plugin manifest match; native SKILL.md discovery supports host-neutral usage separate from JS plugin. Author explicitly reports V1.18.34 tested, V2.0.4+ documented but not tested. Tagged OpenCode setup spells out changed config key. Keep the uncertainty in the listing; don't label verified V2. Prefer native skills guidance first, avoid unpinned global plugin install and check installer exact source. Existing feature overlap with Superpowers does not mean duplicate. Review prompt-influence risk and avoid false model claims.

Evidence: [original pinned docs](https://github.com/ysskrishna/ai-agent-skills/blob/9ba083134779a81b6d41d4af7e874a04a4cdf745/README.md); [tag v1.5.4 source](https://github.com/ysskrishna/ai-agent-skills/tree/f5cf8a924fe36c36ca60ada87c0af7bae398ba0e); [specific source](https://github.com/ysskrishna/ai-agent-skills/blob/f5cf8a924fe36c36ca60ada87c0af7bae398ba0e/docs/opencode-setup.md).

**Unsent draft:** Thanks for being candid that V2 setup is documented but untested, and sorry this took so long. That distinction is exactly what the new catalog needs. Could we keep native skill discovery prominent and pin the package/source version? This looks suitable for the next review without claiming a V2 runtime result.

### #1122 — needs update / enhanced data and action review

Traversal native V2 source manifest current 0.1.1 depends on @opencode/plugin 2.2.5; actual src/index.ts uses setup, transforms MCP configuration and supports OAuth or API-key headers with configurable endpoint. Observed repository v0.1.2 tag is not verified to contain that OpenCode directory/manifest; don't equate repo release and plugin published package. Remote production incident data, access credentials, report sharing and incident actions must be explicitly scoped; require permission for external sharing and documented read/write separation. No endpoint called. Current star margin only 27.

Evidence: [original pinned docs](https://github.com/InteractionLabs/traversal-plugins/blob/0e25de1ecf532746e0482f41d226b40ffca43582/README.md); [tag v0.1.2 source](https://github.com/InteractionLabs/traversal-plugins/tree/9980649e14f351943c2d0639e7faec43e455d752); [specific source](https://github.com/InteractionLabs/traversal-plugins/blob/0e25de1ecf532746e0482f41d226b40ffca43582/plugins/opencode/package.json).

**Unsent draft:** Thanks for the native V2 integration and for explaining how users sign in; sorry for the wait. Could you pin the published OpenCode package/version and clarify which production data and share/report actions are available under which scopes? We can then review it with appropriate boundaries instead of promising that all incident work is read-only.

### #1140 — needs update / license and controlled tool review

DVERA current source documents V2 global skill installation, optional MCP server, licensed CT dependency. Observed v0.1.5 release README does not contain the same exact V2 wording; tie claim to current pinned source rather than tag. MIT covers repository skill/docs/MCP, not CT itself; do not imply free commercial CT. Privacy policy says server itself doesn't send telemetry but CT may access external services and AI host/provider can receive selected project code/settings. Functional-safety tests are aids, not compliance guarantee. V1 unknown, not V2-only; portable skill format distinct from plugin. Review authorized tests only and limit project source to agreed tools.

Evidence: [original pinned docs](https://github.com/SuresoftTechnologies/dvera-plugin/blob/4ff3bb1b05f10bd01e982c5f3502293c88b43213/README.md); [tag v0.1.5 source](https://github.com/SuresoftTechnologies/dvera-plugin/tree/128b9cd82c621a5a744fec5ccf9e05955658f406); [specific source](https://github.com/SuresoftTechnologies/dvera-plugin/blob/4ff3bb1b05f10bd01e982c5f3502293c88b43213/README.md).

**Unsent draft:** Thanks for the clear CT prerequisite and OpenCode skills instructions, and sorry this sat. Could we link the release that includes the V2 setup and clarify that the MIT license covers the integration, not the proprietary CT product? We'd also like the optional MCP and project-data boundary visible before the next review.

### #1142 — needs update / enhanced orchestration review

Teleharness v2.27.8 tagged README contains V2 launcher path and claims broad firewall/sandbox/approval mechanisms; current source also states V2 tests at 2.2.6+/2.3.0. Separate V1/V2 launcher integration documented, but no independent execution. Claim of self-hosted is not proof of security: web PTY, session/provider auth, multiuser OS sandbox, Git/CI actions, cross-provider quota relay, Telegram notifications and automated recovery/resume can transfer data or spend resources. Require scoped deployment/read-write permission and costs; don't endorse evasion of platform rate limits. Catalog overlap with other external clients does not make it duplicate.

Evidence: [original pinned docs](https://github.com/al3x4kov/teleharness/blob/c9ec0fe94872da399b86308cfac0c91a359b71fb/README.md); [tag v2.27.8 source](https://github.com/al3x4kov/teleharness/tree/4c06ed818a622ccbb583b474ad07db3ba38ad95d); [specific source](https://github.com/al3x4kov/teleharness/blob/4c06ed818a622ccbb583b474ad07db3ba38ad95d/ops/opencode/serve-v2.sh).

**Unsent draft:** Thanks for describing both the web and mobile use cases, and sorry we took this long. Could we pin the tested OpenCode versions and add deployment/authentication guidance, especially around remote PTY, notification data, automatic workflows and cross-provider handoff? That will help us review this as a powerful control plane, not just another client.

### #1151 — needs update / enhanced credentials, files and billing review

Tuist sandbox source docs cover V1.18.29+ and V2, replacing core tool execution while preserving V2 schemas/permissions as described. Monorepo latest tag returned Helm 0.718.0, unrelated to npm plugin; source package manifest at pinned revision gives placeholder 0.0.0, not release proof. Hosted sandbox account token/credential reuse, file transfer, remote commands, Linux/macOS compute charges, session creation/cleanup and local credential claim warrant review. Do not promote unrestricted remote shell; no auth, account creation, running commands or paid resource calls. Parent repository star count says little about plugin adoption.

Evidence: [original pinned docs](https://github.com/tuist/tuist/blob/856f26bf3a17fc73935f7210cd0229935cc07e11/opencode-sandbox/README.md); [specific source](https://github.com/tuist/tuist/blob/856f26bf3a17fc73935f7210cd0229935cc07e11/opencode-sandbox/package.json).

**Unsent draft:** Thanks for disclosing your role and the separate package, and sorry for the wait. Could you link the exact published sandbox plugin release and summarize file transfers, account permissions, session cleanup and compute charges? The dual host interface is promising; those details are necessary to review it safely.

### #1178 — needs update / enhanced autonomous execution review

CrewBee v0.2.0 tag and manifest match. Versioned V2 port document precisely scopes V1.18.29+ and V2.2.0+, dual server/setup, deterministic fixtures and author-reported isolated host loading; packed V1 smoke only, V2 behavioral fixtures, not real model or full UX proof. Current PR displays min_version 1.18.29 without explicit V2 minimum beyond body; preserve both version scopes. At exactly 25 stars, not reason to reject if current threshold met; recheck. Installer may install host and mutate user config, multi-agent parallelism adds model/token spend and write permissions; review user-approved defaults, bounded worker actions and re-review path.

Evidence: [original pinned docs](https://github.com/CrewBeeLab/CrewBee/blob/ada0fb35727baa08d25d6ba1b6a97a58cf324195/README.md); [tag v0.2.0 source](https://github.com/CrewBeeLab/CrewBee/tree/4bb1e971929fc52e86f8b6898284cbd2c8c22443); [specific source](https://github.com/CrewBeeLab/CrewBee/blob/4bb1e971929fc52e86f8b6898284cbd2c8c22443/docs/developer/opencode-v2-port.md).

**Unsent draft:** Thanks for the unusually concrete V1/V2 compatibility notes, and sorry we've kept this waiting. Could we add the V2.2.0 minimum and exact 0.2.0 release to the listing, along with what the installer changes and how worker access/cost is scoped? We can then complete the enhanced review without overstating the test coverage.

### #1209 — needs update / enhanced package provenance and mobile permissions review

Unofficial Android APK tag v5.0.5 resolves to a source commit; README ties Rune client with native 2.5.1 musl server, independent Android wrapper and arm64 support. Current source tip differs, no APK bytes/signature/asset checksum/reproducible build verified. Manifest declares network and storage permissions, PR additionally describes voice dictation, screen capture and persistent context. Treat capture/mic/storage/API credentials as substantial sensitive access; explicit activation, disclosure, retention/deletion and safe defaults needed. No installation or device permission grants. Verify asset provenance, checksum/signing, upstream license and actual distributed APK before recommending install. Current stars could not be refreshed; prior threshold was met, not proof today.

Evidence: [original pinned docs](https://github.com/Zar-Manah/opencode-android-apk/blob/39a698ccd75951dcf0bd5cdd15faa5780fbde1c4/README.md); [tag v5.0.5 source](https://github.com/Zar-Manah/opencode-android-apk/tree/86b94d4afd232b5dc917ff0b81d10031d607b842); [specific source](https://github.com/Zar-Manah/opencode-android-apk/blob/86b94d4afd232b5dc917ff0b81d10031d607b842/app/src/main/AndroidManifest.xml).

**Unsent draft:** Thank you for being clear that this is an unofficial port, and sorry this has waited. Could we pin the exact APK release, SHA/signature provenance and upstream versions, and document when microphone, screen capture and storage permissions are used? We'd like to review those specifics before listing a mobile executable.

### #1224 — needs update / enhanced browser, data and spend review

Firecrawl source current package 1.4.0 manifest and dedicated README list V1.18.29+ and V2, with both SDK dependencies; no GitHub release observed and registry artifact not verified. Distinguish keyless developer index, Alexandria data, external CLI browser/auth and paid API functionality; unpinned noninteractive CLI installer in PR is not a safe automatic recommendation. Scraping/crawling/interacting with websites may transmit user data, perform external actions and incur credits; require data limits, permissions, provider auth and billing scope, no account/CLI/website actions in review. Source license separate from service terms.

Evidence: [original pinned docs](https://github.com/firecrawl/opencode-firecrawl/blob/9d28c802770c90a8cea7ec98b8ca96722105e64f/README.md); [specific source](https://github.com/firecrawl/opencode-firecrawl/blob/9d28c802770c90a8cea7ec98b8ca96722105e64f/package.json).

**Unsent draft:** Thanks for the team disclosure and dual-generation package information, and sorry we've been slow. Could we pin the published plugin and CLI versions, and distinguish the keyless tools from authenticated or metered web actions? That makes the permission and cost boundary much clearer for reviewers and users.

## Existing record corrections — proposed diffs only

### #1023 — propose source correction with stricter pricing/auth wording

[Current catalog YAML](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/data/plugins/opencode-gpt-imagegen.yaml) contains obsolete generic account sign-in and planned API-key support claims. [Tag v1.2.1 source](https://github.com/yuji-hatakeyama/opencode-gpt-imagegen/tree/2f50707b45d9c9725ac4e6df2fe2a6ed5186878e) package and README establish documented V1.18.29+ and V2.0.0+; [current pinned README](https://github.com/yuji-hatakeyama/opencode-gpt-imagegen/blob/fd90f0a8712d621e4181e9874fff78b3841dd014/README.md) says generic ChatGPT account sign-in does not work for images with V2 and API key support paused. The author describes Codex OAuth and subscription processing, but we cannot independently establish supported authorization, account eligibility, limit/cost terms or provider approval. Avoid promoting a particular credential workaround or claiming "no API cost" in a catalog. User-supplied reference images may be transmitted to external services, and provider terms/permissions apply; no actual images authored/accessed or accounts tested.

Suggested **editorial diff, not applied** (agreed description revision only after review):
```diff
--- a/data/plugins/opencode-gpt-imagegen.yaml
+++ b/data/plugins/opencode-gpt-imagegen.yaml
@@ -1,14 +1,14 @@
 name: GPT Imagegen
 repo: https://github.com/yuji-hatakeyama/opencode-gpt-imagegen
-tagline: gpt-image-2 in OpenCode — no API cost when using your ChatGPT subscription
+tagline: GPT Image 2 image generation and editing integration for OpenCode
-description: Brings gpt-image-2 (ChatGPT Images 2) image generation to OpenCode. When you sign into OpenCode with your ChatGPT account, generations are billed against your existing Plus / Pro / Business plan — no per-image API cost. An OpenAI API key path is also planned. Supports reference images for style guidance and edits.
+description: An unofficial GPT Image 2 integration whose maintainer documents OpenCode V1 and V2 support from version 1.2.1. Supports reference images, editing and transparent backgrounds. The current implementation uses Codex OAuth; availability, authorization, usage limits and billing depend on the applicable provider terms. API key support is on hold.
 tags:
   - openai
   - gpt-image-2
   - gpt-image
   - image-generation
   - image-editing
   - text-to-image
   - chatgpt
   - chatgpt-images
   - chatgpt-oauth
```

**Unsent reply:** Thank you for coming back to correct the original entry, and sorry this has waited. The versioned compatibility and API-key correction are useful. We would also like to remove the old pricing promise from the tagline and describe authorization and billing more cautiously, so the listing does not promise account behavior we haven't verified. Could we agree that wording for the existing record?

### #1109 — propose correction with Android, paid hosted service and current setup caveat

[Current YAML](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/data/projects/call-me.yaml) is iPhone-only. [Pinned current README](https://github.com/radres/call-me/blob/49cff039ece28ad4f7b853d4bd811f9952d2d72c/README.md) confirms both mobile OSes, paid subscription, endpoint and hosted closed-source service with MIT client source. [Google Play listing](https://play.google.com/store/apps/details?id=com.serdaroztetik.callmeai) independently visible, with paid auto-renew subscription and declared audio/messages data sharing; Apple direct store page inaccessible during review, but source links iPhone store. Source explains calls/text content is sent to service and speech/transcription processors; text transcripts retained while number exists, deletion via app; service is not self-hostable. This matters when agent sends real private conversation or triggers phone call. Direct MCP tool can't itself unblock already-stopped host permission, no claim it overrides approval. No call, microphone access, subscription, live connection or model interaction. Tag plugin-v1.0.1 is not hosted deployment version. Current upstream OpenCode example and PR retain V1-shaped config, but [official V2 docs](https://opencode.ai/docs/mcp-servers/) distinguish `mcp.servers`; do not repeat current example as verified native V2 support. Proposed edit preserves V1 example explicitly as such and points users to official V2 docs pending author tested guide. Avoid sending phone number into logs or arbitrary agent context.

Suggested **editorial diff, not applied**:
```diff
--- a/data/projects/call-me.yaml
+++ b/data/projects/call-me.yaml
@@ -1,28 +1,32 @@
 name: /call-me
 repo: https://github.com/radres/call-me
-tagline: Let OpenCode ring your iPhone, read you a question and return your spoken answer
+tagline: Let OpenCode ring your iPhone or Android phone and return your spoken answer
-description: A hosted remote MCP server for OpenCode. The agent can ring your iPhone, read a question or status update aloud, and get your spoken reply back as text, or send you a text and wait for your answer. Useful when a long session needs a decision while you are away from the keyboard. Needs the /call-me iPhone app, which gives you the number the agent calls.
+description: A hosted, closed-source remote MCP service with MIT-licensed client code. It can send approved calls or texts to your iPhone or Android phone and return spoken replies as text. Requires a paid phone-app subscription; message and speech data are processed by the hosted service and its providers. See the project's privacy and retention terms.
 scope:
   - global
   - project
 tags:
   - mcp
   - phone
   - notifications
   - human-in-the-loop
   - ios
+  - android
 homepage: https://callmemcp.com
 installation: |
-  Install the /call-me iPhone app and open My Number. Then add the remote MCP server to `opencode.json` (or `~/.config/opencode/opencode.json`):
+  Install the paid /call-me app (iPhone: https://callmemcp.com/go/readme, Android: https://play.google.com/store/apps/details?id=com.serdaroztetik.callmeai) and open My Number. The endpoint is https://callmemcp.com/mcp. See the project's privacy policy at https://callmemcp.com/privacy before sharing messages or voice data.
+
+  OpenCode V1 configuration in `opencode.json` (or `~/.config/opencode/opencode.json`):
   ```json
   {
     "mcp": {
       "call-me": {
         "type": "remote",
         "url": "https://callmemcp.com/mcp",
         "enabled": true
       }
     }
   }
   ```
-  Tell the agent your 10-digit /call-me number, or ask it to call the `setup` tool.
+  For OpenCode V2, see https://opencode.ai/docs/mcp-servers/; this entry has not independently verified connection to the hosted service.
+  Follow the project setup instructions and keep your private /call-me number scoped to your own authorized agents.
```

**Unsent reply:** Thanks for updating the existing entry rather than creating a duplicate, and sorry we left the correction waiting. Android availability and the paid subscription are now clear. Could we also distinguish the hosted service from the open client code, add the privacy caveat, and label the old config as V1 until you can confirm the native V2 setup? That would make it much easier for us to publish the correction accurately.

## Decisions for maintainers

One next-review proposal (#1111), nine targeted update/policy/enhanced-review proposals (including #1104 license policy), two existing listing corrections proposed with exact editorial scope. Do not treat compatible source, public traction or valid YAML as equal to approved submission. Review original policy and new proposal, recheck head/state and eligibility, test trusted catalog validation on exact candidate, and approve each decision and reply independently. No automated closure or capacity claim.