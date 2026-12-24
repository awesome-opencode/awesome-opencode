# Compatibility batch 5 — six agents, nine resources, one theme collection

Reviewed Dec 24, 2026. Six agents, nine resources and one theme collection; 16 distinct stable registry IDs. Each record preserves its published type/ID and exact repo URL. 168 source, release and lifecycle observations are attached to the assessment JSON. All review is read-only and scoped; no upstream package, install script, server, credential, paid service or runtime was executed.

| Stable ID | V1 | V2 | Scope / qualification |
|---|---|---|---|
| claude-subagents | Unknown | Unknown | Claude Code reference catalog, no explicit OpenCode adapter |
| deliberation | Source-reviewed | Source-reviewed | v4.10.1 actual OpenCode agent/command files and MCP, explicitly no shipped native plugin |
| gem-team | Unknown | Unknown | Explicit OpenCode APM target; external compiler outputs/version-specific behavior not established |
| nerv | Source-reviewed legacy | Source-reviewed | n3rv v0.1.0 V1 hooks vs v0.1.2 V2 lifecycle/shell migration; old background env docs need review |
| opencode-agent-orchestration-kit | Source-reviewed legacy | Source-reviewed | v1.7.1 legacy after reported security fix; v2.0.0 expects OpenCode >=2.6.0 <3 |
| opencode-auto-resume | Source-reviewed | Source-reviewed | Actual dual-shape loader; latest tag v1.2.18 embeds 1.2.17 manifest, main now 1.2.18; verify distribution |
| coding-agent-orchestration | Source-reviewed docs | Unknown | Handbook setup installs V1 npm package; portable ideas vs outdated instructions |
| debug-log-to-text-file | Source-reviewed docs | Unknown | Old exact V1 flags documented; V2 source still has print-logs/debug paths, but server stderr needs standalone and old log-level command not established |
| gotty | Unknown | Unknown | Generic terminal wrapper, no OpenCode-specific runtime evidence; auth defaults and exposure risk |
| jev-social | Source-reviewed files | Source-reviewed files | v0.1.13 portable skill, author OpenCode target; logged-in browser, telemetry and provider consent risks |
| lwc | Source-reviewed legacy | Source-reviewed | v0.16.0 V1 hook vs v0.20.0 V2 hook preview/portable MCP and skills; data access/sync scope |
| my-opencode-deepseek-config | Source-reviewed legacy | Source-reviewed | v4.0.0 V1 >=1.18.x vs v7.3.0 V2-native keys, author checked 2.6.5 |
| qmenpowers | Source-reviewed files | Source-reviewed files | Explicit OpenCode skill directory, cultural divination; no validation of scripts or interpretation |
| runapi-mcp | Unknown | Unknown | Generic paid MCP service without reviewed OpenCode-specific host evidence |
| tapetide-mcp | Source-reviewed config/MCP | Source-reviewed config/MCP | Actual OpenCode-specific vendor setup and token bridge; financial data freshness and auth, no investment/security endorsement |
| opencode-light-themes | Source-reviewed palette data | Source-reviewed migration path | 27 old-shape themes, V2.6.7 official runtime migrates custom legacy files; no actual render |

**Batch outcome:** 12 scoped V1 support, 10 scoped V2 support (ten dual, some separate editions), six V2 unknown including two legacy docs resources. Four both-major unknowns. No independent runtime tests.

### Theme source reconciliation

The current collection has 27 JSONs, not 21 as described in the directory. All 27 use legacy `defs`+`theme` rather than the V2 documented native `base`+`light/dark` shape. It would be a mistake to classify them incompatible by reading the native schema alone. At exact [OpenCode v2.6.7 source](https://github.com/anomalyco/opencode/blob/e78283a2217c8c7501c5b45a4687ab1781f8e8c2/packages/tui/src/theme/index.ts), the actual custom-theme parser recognizes the legacy theme property and dispatches to [migrateV1](https://github.com/anomalyco/opencode/blob/e78283a2217c8c7501c5b45a4687ab1781f8e8c2/packages/theme/src/tui/v1-migrate.ts) or new-design migration; its discovery accepts regular JSON and symlinks. Source data-only test read each theme blob from collection commit b6e2f18bb24b414437db8f11b53219043a9368a9, checked all 50 required V1 color keys derived from the official type (excluding optional selectedListItemText/backgroundMenu; thinkingOpacity not a required color), and recursively checked color references in both modes for missing/cyclic/unresolvable values. All 27 passed. This is not native conversion/render execution; no appearance or terminal contrast guarantee. Update selection docs to V2 cli.json theme.name/mode, retaining separate V1 tui.json instructions and noting native conversion.

| Theme file | Git blob SHA | Required keys / references |
|---|---|---|
| `themes/scaefy-bluloco-light.json` | `ca083adbafb1d03636d8a5340662c2945ee6c893` | 50/50; resolved both modes |
| `themes/scaefy-brackets-light-pro.json` | `c43efcb4550934e39fc7a57205162332e2848253` | 50/50; resolved both modes |
| `themes/scaefy-catppuccin-latte.json` | `5e4639a725962b493eb855baccea9598d8bd2e6f` | 50/50; resolved both modes |
| `themes/scaefy-classic-light.json` | `805497047a02f13a2187ada04ad127673f9c178d` | 50/50; resolved both modes |
| `themes/scaefy-coffee-cream.json` | `17b5ef11717898dbf3affc363c104f84137e2b68` | 50/50; resolved both modes |
| `themes/scaefy-everforest-light.json` | `b41b32c2e1e20295daedf0f10f71c76beecd032d` | 50/50; resolved both modes |
| `themes/scaefy-flexoki-paper.json` | `4870d5e8b91434fbf40abd3db07c0e2ec9873695` | 50/50; resolved both modes |
| `themes/scaefy-folio-light.json` | `a8ec50b2a0574f10c73fb5b064a50553502884fe` | 50/50; resolved both modes |
| `themes/scaefy-github-light.json` | `f91898180039273cfdef62a5cbd518c4c9b5bc12` | 50/50; resolved both modes |
| `themes/scaefy-github-plus.json` | `28b159d763f76b25ff9f95be35db55a7e125df54` | 50/50; resolved both modes |
| `themes/scaefy-gold-d-raynh-light.json` | `5421982274a46d0d017bca4807bedea5a6f651e8` | 50/50; resolved both modes |
| `themes/scaefy-hc-flurry.json` | `519e7e33b7be85dcc3d8767531ab298a171f6fc5` | 50/50; resolved both modes |
| `themes/scaefy-hop-light.json` | `1c572e10287fff88e027dd70fc23d963e00b198b` | 50/50; resolved both modes |
| `themes/scaefy-kanagawa-lotus.json` | `47199f2b908b53cfc3bef69dfa4393549cff4c25` | 50/50; resolved both modes |
| `themes/scaefy-light.json` | `0688b2292553a45621684e91ee29c94d36099c96` | 50/50; resolved both modes |
| `themes/scaefy-melle-julie-light.json` | `76c2e3c9ef1119473e79bbb3ab82a42717b43b5f` | 50/50; resolved both modes |
| `themes/scaefy-milkshake-blueberry.json` | `2cb890016b465fa3131cd84c88aeb668f76e2b41` | 50/50; resolved both modes |
| `themes/scaefy-milkshake-mango.json` | `d9b1dd4a1937351c894658fb95df4970c02db8a7` | 50/50; resolved both modes |
| `themes/scaefy-milkshake-mint.json` | `90c22dafd39c221e48c0047361aac973d9783cdf` | 50/50; resolved both modes |
| `themes/scaefy-milkshake-raspberry.json` | `cd2e7633164d8cc17df1ded848775b2420a75ce9` | 50/50; resolved both modes |
| `themes/scaefy-milkshake-vanilla.json` | `bf106cf513c0d5c3a137c55797d5c0aa09ef3a0c` | 50/50; resolved both modes |
| `themes/scaefy-netbeans-light.json` | `dde3b67c4b93febf7fd1fe4102903ac3a28442ae` | 50/50; resolved both modes |
| `themes/scaefy-quiet-light.json` | `4b6df9c266bac612f903554fb0944062c3020b6a` | 50/50; resolved both modes |
| `themes/scaefy-rose-pine-dawn.json` | `c97f83a560e72c169d364d224dd957dec5bf9721` | 50/50; resolved both modes |
| `themes/scaefy-solarized-light.json` | `c87844d36298521707e551ace68b53c3d6e4df65` | 50/50; resolved both modes |
| `themes/scaefy-vivid-light.json` | `e19a737c85b6952b6f85d6c95fd7d2e9ba4aefad` | 50/50; resolved both modes |
| `themes/scaefy-ysgrifennwr.json` | `e44c08ec9e0c3da97ce658cd7de51dc5a1249211` | 50/50; resolved both modes |

### Editorial and risk notes

- A changed runtime/API is not the same as generic launcher or file definitions. Claude subagents, GoTTY and RunAPI have useful generic relevance but no demonstrated OpenCode-specific major integration; Gem Team explicitly advertises an OpenCode target, but compiled output did not form part of the reviewed package. Leave them unverified rather than call them incompatible.
- Retain NERV, OAK, LWC and DeepSeek config historical V1 editions separately from current V2, including caveats. OAK's v1.7.1 release notes identify permission-related fixes; do not imply independent security certification. NERV current lifecycle/shell implementation is V2-native but full scaffold behavior and old background environment guidance need review.
- Deliberation, Jev and LWC have sensitive model, account, browser, memory or credential interactions. Tapetide provides financial information via authenticated MCP; it is not verified trading data, investment advice or an endorsement. Qmenpowers is a cultural/divination skill; sensitive input, interpretation and relevance deserve review. RunAPI can spend money; no paid calls tested. GoTTY exposes a terminal through a web server and requires access control review. Auto-resume's recovery actions and extra model usage need policy review. No package/runtime security verdict is implied.
- V1-authored discussion/handbook remain useful legacy documentation but should be visibly versioned. Debug paths and print-logs are represented in pinned V2 source, but old full logging invocation was not verified; prefer current V2 troubleshooting docs and redact sensitive logs.
- Preserve the stable catalog type/ID even when editorial classification changes later (auto-resume actually a plugin, n3rv rename). No published data, generated output or public PR changed.


## Combined real Node verification

At 20:42 UTC, Node v24.24.0 executed the actual offline CLI using all five assessment files (14 + 17 + 15 + 17 + 16 = 79 unique stable registry coordinates). Schema/identity validation passed and draft projection retained all 200 stable IDs exactly once. Combined result: 60 current V2, 6 confirmed V1 legacy, 4 V1-supported/V2-unknown, 3 archived and 127 unverified (121 unassessed, six assessed unknown). Major slots: V1 56 supported, 14 unsupported, 9 unknown; V2 61 supported, 7 unsupported, 11 unknown. Archive precedence accounts for the V2-supported archived record. No upstream code executed.
