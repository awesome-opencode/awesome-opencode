# Compatibility batch 3 — 15 published projects

Reviewed 2026-12-24. All identities are exact published registry coordinates. The JSON file contains 127 source/release/lifecycle evidence observations, pinned where applicable. These are limited compatibility assessments, not malware-free certification, nor independent runtime-tests. No package was installed or executed, and no upstream was contacted.

| Stable ID | V1 | V2 | Edition / qualification |
|---|---|---|---|
| agent-manager | Unknown | Source-reviewed | v0.51.0 explicitly launches V2 standalone, historical V1 unverified; owner redirect |
| agent-of-empires | Source-reviewed | Source-reviewed | v1.31.0 host branches for both, Docker deliberately V1.18.35 |
| agent-sessions | Source-reviewed | Source-reviewed | v8.0.2 SQLite adapters; maintainer marks V2.2.0 verification best-effort |
| beads | Source-reviewed | Source-reviewed | v1.4.2 AGENTS.md only; not beads-plugin; owner redirect |
| bx | Unknown | Unknown | Explicitly retired generic macOS launcher; archive, not a V2 tool |
| claudexor | Source-reviewed | Explicit unsupported | v6.10.0 targets/pins V1; keep legacy lane |
| codewalk | Source-reviewed legacy | Source-reviewed | Separate v1.265.1 and v2.63.0 releases; V2 >=2.0.20 |
| oc-monitor-share | Source-reviewed | Source-reviewed | v1.0.6 storage/query adapters; V1.2+ SQLite and V2 typed tables |
| ocx | Source-reviewed frozen | Unknown published | OCX 2.0.15 frozen V1; V2 preview OCX 3 has actual source and maintainer probe reports, but latest stable release remains V1 |
| open-agent | Source-reviewed | Source-reviewed | Renamed Orb; pinned current compaction/runner integration, Android release alone isn't full bundle proof |
| openchamber | Source-reviewed legacy | Source-reviewed | v1.24.2 V1 SDK; v2.12.0 V2 packages / major guard; owner redirect |
| opencode-neovim | Source-reviewed legacy | Source-reviewed current Git main | v1.0.2 old server API; main directly installable V2 source, not tagged release; owner rename |
| opencode-sidebar | Source-reviewed | Source-reviewed | Pinned main separate V1/V2 clients; npm distribution not verified |
| opencode-telegram-bot | Source-reviewed | Source-reviewed | v0.31.0 configured distinct client paths |
| openspec | Source-reviewed files | Source-reviewed files | v2.4.2 command generator; official file contract, not V2 server API |

**Result:** 13 source-reviewed V1 support records; 12 source-reviewed V2 records; 1 explicit V2 unsupported (Claudexor); 2 V2 unknown for the published listing (bx and OCX). Eleven have both generations in scoped source evidence, not necessarily in one edition. One has V2 support and unknown V1 (Agent Manager). bx is an author-declared archive although GitHub's archived flag is false. OCX active maintenance is not established; explicitly distinguish frozen V1 distribution from current checkout-only V2 preview and avoid promoting the unverified published V2 lane. All remaining catalog entries are untouched.

The OpenCode migration documentation distinguishes file-based commands and instructions from incompatible plugin/server API contracts; claims for Beads and OpenSpec are explicitly limited to the file integration. Distinct stable IDs can refer to redirecting repositories; propose metadata updates without silently modifying IDs. For Neovim and Sidebar, Git-based source review is not evidence of packaged artifacts. For Orb, Android release metadata is not a server compatibility test. For Agent of Empires, the V2 host route must not be equated with the Docker V1 pin. For retained V1 releases and current V2 editions, users need separate explicit install guidance.

No closure/merge/README/registry changes. This assessment batch is a draft input to the existing offline views, with V2 compatibility evidence distinct from lifecycle and distribution readiness.


## Combined real Node verification

At 20:32 UTC, Node v24.24.0 ran the actual offline assessment CLI (no shims) with the 14 pilot, 17 plugin-batch-2 and 15 project records, 46 distinct registry-coordinate IDs. Schema/identity validation passed; all 200 stable registry keys appeared exactly once in draft projections. Result: 38 current V2, 2 confirmed V1 legacy, 2 V1-supported/V2-not-established, 3 archive, 155 unverified (154 unassessed and one assessed unknown). Major slots: V1 30 supported, 12 unsupported, 4 unknown; V2 39 supported, 3 unsupported, 4 unknown. Archive precedence accounts for the one V2-supported record outside the current V2 view. Historical release variants tracked in prior batch evidence are not duplicate stable IDs. No upstream tests executed.
