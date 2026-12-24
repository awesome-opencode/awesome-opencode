# C2: Compatibility pilot — 24 December 2026

**Status:** Branch-only evidence review, not approval to publish or install. No third-party extension code, package, installer, or release binary was executed. No security certification, PR closure, contributor contact or main change.

[14 assessment records](../maintenance/assessments/2026-12-24-pilot.json) preserve the stable identities and original URLs in the [published 200-entry inventory](catalog-audit-2026-12-24.tsv). The upstream GitHub tag or immutable commit and actual files inspected are recorded in each evidence item. A release tag identifies source, not a verified npm distribution or binary. Default-branch evidence is explicitly separated from tagged release evidence; an author-reported test is not our own runtime test.

## Result

| Current catalog view | Count |
|---|---:|
| Current V2 (source evidence only) | 9 |
| Confirmed V1 legacy | 1 |
| V1 supported, V2 unverified | 1 |
| Historical archive | 2 |
| Unverified | 187 |
| Total | 200 |

Of 14 reviewed entries, 24 of 28 major-version slots have source-reviewed evidence: 18 supported, 6 unsupported; the remaining four slots are unknown. No runtime checks. 186 entries have not received an individual assessment; Ditto is assessed but remains unverified. Archive takes precedence over compatibility.

| Pilot entry | V1 | V2 | Scope / action |
|---|---|---|---|
| OpenAgentsControl | Supported | Unknown | Current maintainer explicitly targets V1; tagged v0.7.1 agent file and manifest inspected. File-only subset may still work; preserve legacy visibility and observe migration. |
| JDT Agent Skills | Supported | Unsupported | Tagged 0.7.0 uses old V1 hooks. Native skill files themselves remain portable; maintenance-only extra features have niche legacy value. |
| Agent Memory | Unsupported | Supported | Tagged 0.3.1 V2 Plugin.define, documented >=2.0.12; memory/privacy review separate. |
| Honcho | Supported | Supported | Tagged 0.3.1 has actual V1 server and V2 setup. Dev dependencies are not reliable minimum host versions; sensitive integration. |
| Envsitter Guard | Supported | Supported | Tagged 0.1.1 V1 >=1.18.29 and V2 >=2.0.32; guard effectiveness not established. |
| Mission Control | Unsupported | Supported | Tagged 2.0.1 uses native V2 sessions, no old tmux path. Maintainer reports 2.3.0, not our runtime check. |
| Dynamic Context Pruning | Supported | Supported | Tagged 3.2.2 dual exports; V1 >=1.18.29; V2 permission ask has condition >=2.0.29. Development slower, not automatically obsolete. |
| Oh My OpenCode | Supported | Supported | Historical 4.19.4 plugin was V1-only; tagged 5.1.184 Ultimate plugin source contains both adapters. Standalone native omo-ai is separate product. Redirect preserves identity; distribution/edition mapping requires verification. |
| bro | Supported | Supported | Host-independent SKILL.md and command Markdown integration; no native hook migration necessary. Source only. |
| CodeNomad | Unsupported | Supported | External client stable 2.0.7 requires OpenCode >=2.4.2, recommends 2.6.7; main 2.1.0 requires 2.6.7. Old catalog 2.1.2 floor is stale. |
| Profile Router | Unknown | Supported | Archived; actual source pins V2 2.0.27. Keep historical, do not infer compatibility with later V2 or V1. |
| OpenCode Handoff P2P | Unsupported | Unsupported | Share-link service retired. Local handoff replacement unimplemented; skill loadability cannot make the principal workflow function. |
| Feega | Supported | Supported | App release-v0.7.1 includes plugin 0.1.0 with dual adapters. App release does not prove nested npm plugin publication. |
| Ditto / Emulo | Unknown | Unknown | Same repo redirect; instructions can load, but host-major dependence of private log extraction unverified. Reclassify only after editorial review. |

## Controls / policy learnings

- Official [V1 migration](https://opencode.ai/docs/migrate-v1/) distinguishes native plugin code from portable config and Markdown files. Presence of V1 server hooks does **not** establish V1-only: use a positive control (Honcho, Envsitter, DCP, Feega) with real V2 setup in the same tagged source; negative control JDT has only old hooks and a V1 API. Compare [OpenCode V1 sharing retirement](https://github.com/anomalyco/opencode/releases/tag/v1.19.1) for service-dependent projects, independent of plugin schema.
- File-only skills: assess the actual files and documented discovery paths, not an installer execution or native plugin entrypoint. Bro is the control. A larger suite's file-only components can survive without proving the complete suite runs in V2.
- External clients: inspect runtime version gates and actual protocol/data assumptions, not generic compatibility declarations. CodeNomad and Emulo establish opposite outcomes; a familiar AGENTS.md contract doesn't validate session-log formats.
- Keep edition and version dimensions explicit: OmO native versus Ultimate OpenCode adapter; Feega app tag versus nested package. Do not grant a badge for all versions or all editions.
- Preserve stable ID and listed URL until an editorial decision on the display link. Resolve rename/redirect using repository ID and pinned source, never infer abandonment from rename alone.
- Treat credentials, telemetry, memory/log scraping, guard permissions, and install scripts as separate enhanced review. Compatibility label must not imply safety or malware assurance.

## Verification

Exact reviewed maintenance CLI and validator source at `969baecdceca532062a2659d760adf3173b39c12`, all three schemas, and exact published registry identity fields (200 entries) were executed in Node v24.24.0 using a read-only in-memory filesystem shim. The actual validator accepted all 14 unique IDs and exact catalog URLs; view generator produced the groups above and a 60,475-character dry-run Markdown preview. No external extension code was involved. No on-disk fixture write was needed. Existing README/registry untouched.

Next: prioritize specific V2-compatible source reviews and actual artifact identity, record major-version claims separately, review sensitive entries, then extend assessments to the next batch. The source-reviewed compatibility evidence alone does not mark an entry ready for publication.
