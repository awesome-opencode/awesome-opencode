# C2 compatibility batch 2: 17 published plugins

**24 December 2026 · working-branch assessment only.** This batch continues the [initial 14-entry pilot](compatibility-pilot-2026-12-24.md). [Structured assessment records](../maintenance/assessments/2026-12-24-plugin-batch-2.json) preserve each published catalog ID and URL, with exact source SHA, date, inspected entrypoint, relevant manifest, and upstream docs. All 17 repositories reported unarchived. Source review establishes entrypoint and API-generation evidence, not a malware/security certification, installed distribution check, or an independent runtime pass.

| Catalog ID | Current edition evaluated | V1 | V2 | Important distinction |
|---|---|---|---|---|
| agent-notifications | Pinned default-source bundle | supported | supported | Actual frozen server/setup export; docs separate historical native platform qualification from new release binaries; Windows V1 event limits. |
| beads-plugin | v0.9.0 tag | unsupported | supported | Current V2 >=2.1.2; separately reviewed v0.8.0 V1 source. |
| brhp | 0.1.0 manifest at pinned source | unsupported | supported | V2 2.0.32 target; author documents local package-path activation failure; do not claim every install method works. |
| cache-stats | nested package 3.0.0 at pinned source | unsupported | supported | V2 TUI only; docs target 2.5.1, author reports 2.1.4/2.5.1, current dependencies 2.6.6. Separately reviewed V1 branch. |
| cli-subagent-output | 1.2.0 manifest at pinned source | supported | supported | One real server/setup adapter; V1 >=1.18.29. Installer has lifecycle scripts; inspect before test. |
| froggy | v1.10.2 tag | unsupported | supported | V2-only source; agent orchestration, persistent memory and tools require enhanced scope review. |
| handoff | v0.7.0 tag | unsupported | supported | V2 >=2.1.2; separately reviewed v0.5.0 V1 source. Session context requires privacy review. |
| kilo-auth | v2.0.0 tag | unsupported | supported | V2 >=2.0.24; separately reviewed v1.1.4 V1 source. Provider auth and credentials need enhanced review. |
| micode | v0.12.1 tag | supported | supported | Actual dual export, V1 >=1.18.29; process/network/agent tools review separate. |
| morph-fast-apply | v1.12.0 tag | supported | supported | Both adapters; V1 >=1.18.29. Source tag differs from current main; do not claim provider speed or write-boundary verification. |
| opencode-claude-memory | Semantically released source, pinned SHA | supported | supported | Placeholder manifest does not prove release number. V1 >=1.18.29; author reports V2 2.0.22. Shared project memory privacy review separate. |
| opencode-pollinations-plugin | 7.1.0 manifest, pinned source | supported | supported | Actual shared entrypoint wraps V2 setup plus V1 factory; author reports tests on V1 1.19.5/V2 2.2.5, not our tests. Cost, credentials, model routing and output privacy require enhanced review. |
| opencode-quota | v6.7.0 tag | unsupported | supported | V2 >=2.0.28; desktop experimental >=2.6.0. Separate pinned release/4.x branch source retains V1 API. |
| opencode-rag | v2.14.2 tag | unsupported | supported | V1 officially dropped in 2.0.0; retained internal V1-shaped logic feeds V2 adapter, not V1 entrypoint. Indexing/embeddings/install scope review separate. |
| opencode-synced | v0.11.0 tag | supported | supported | V1 >=1.18.29 and V2 ^2.0.0 documented. Remote config/session sync requires enhanced privacy review. |
| opencode-visualizer | 1.2.0 manifest, pinned source | supported | supported | Dual server and TUI exports; 1.1.0+ supports V1 (1.16+) and V2 per docs. Local server/session visibility review separate. |
| wakatime | v1.4.0 tag | supported | supported | Legacy root for older V1, separate dual ./server for new V1/V2. Targets V2 Promise API 2.0.18. Telemetry data, CLI and credential scope review separate. |

Current edition means the exact tag where verified, otherwise exact default-source commit; source versions do not imply that artifact was published. Older V1 editions are recorded as separate evidence, not conflated with current compatibility. Don't lose these legacy sources simply because a product's current edition is V2-only. Dependency versions are not universal minimum host versions.

## Result and verification

17 new records, 34/34 major slots source-reviewed, 26 supported (17 V2 + 9 V1), 8 unsupported (current edition on V1), 0 unknown for the assessed major-version slots. Unknown distribution identity remains where no release tag/artifact was established. No runtime tests.

The cloud Node executor disconnected while testing. Exact maintenance CLI and validator source plus all three schemas ran in the hosted V8 sandbox with read-only in-memory file/path shims and a conservative HTTPS URL parser for these GitHub URLs, not the Node WHATWG URL implementation. Both individual batch and combined previous pilot validated; 17 and 31 unique records respectively. Combined 200-ID view: **26 current V2, 1 confirmed V1 legacy, 1 V1-supported/V2-unknown, 2 archive, 170 unverified** (169 unassessed + Ditto); 90,448-character preview after final editorial wording refinement. This is not a fresh conventional Node CLI run.

No extension or installer code executed, no API credentials supplied, no public comments, no PR closures, no main changes, and no production README/registry regeneration.
