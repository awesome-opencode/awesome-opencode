# C4 acceptance: published-render navigation (maintenance branch only)

Exact tested source commit b2e8fae9b6601bd4b1aa16fbab21e4ecd36df58a. Seven preview files retrieved via GitHub connector at that immutable revision. Compared all canonical `type/productId` values against dist/registry.json (blob 38fa18928d346af5f86bedc0c48477795f58f727): 200/200 exactly once, no missing/extra, distribution Current V2 143, Legacy V1 38 (20 confirmed +18 unverified V2), Unverified 16, Archive 3. Dual index is navigation, not a second canonical record. All 352 relative Markdown link occurrences examined: 123 fragment occurrences / 120 distinct destinations, none missing by source anchor checks. All linked assessment JSON files (12), maintenance README and roadmap independently fetchable at same immutable source; directory contains those files. No claim to have validated each external evidence source for liveness here.

## Actual GitHub render

Public logged-out desktop Chrome page on exact revision, 1363×936. Read-only DOM inspection (not generated HTML mock):

- Current V2: 143 unique GitHub-sanitized literal names `user-content-catalog-*`, five rendered section headings with matching `user-content-plugins-80`, `user-content-projects-and-integrations-53`, `user-content-agents-4`, `user-content-themes-1`, `user-content-resources-5`. Actual tables: 80,53,4,1,5 data rows.
- Dual V1/V2: all 112 rendered href fragments compared to the 143 rendered named anchors, none missing. GitHub retains literal names with user-content prefix and routes links with unprefixed fragment. Parent separately clicked sample dual target.
- Legacy: both `user-content-confirmed-v1-only` and `user-content-v1-supported-v2-unverified` exist as live heading anchor IDs.
- Edition guide: literal `user-content-edition-plugins-oh-my-opencode` name exists in rendered DOM; back-link `current-v2.md#catalog-plugins-oh-my-opencode` maps to real named anchor. Front page links all eight fragment targets; Current page links guide twice; source checks confirm all occurrences. These are exhaustive target-presence checks, not 123 separate clicks.
- Official links six for six returned correctly titled primary documentation directly on opencode.ai (intro, migrate-v1, plugins, mcp-servers, skills, V1 intro) via web lookup. No setup/install performed.

## Mobile / compact recommendation

Actual desktop Current V2 first table already shows a horizontal scroll region: clientWidth 929 vs scrollWidth 955 CSS pixels; the other four tables measured 929/929. All five have 5 columns and computed overflow-x:auto. Front collection table has 3 columns, 1012/1012 at desktop. Browser exposes no mobile viewport/emulation capability. Attempted optional network-denied, local-only five-row responsive fixture using existing Chromium + Playwright, blocked by read-only temp-directory allocation (EROFS); no actual mobile or offline visual pass claimed. Narrow widths will likely require more lateral scrolling; do not mark mobile acceptance complete.

Smallest worthwhile improvement: keep canonical full detail tables and exact 200 IDs; add a generated text-first compact index (or replace broad front navigation with single-column bullets), grouped by existing catalog kinds and linking directly to canonical row anchors. Each bullet should carry project name, brief scope and terse V1/V2 state, with access to full record. This is navigation only, not duplicate assessment records; existing dual list proves the pattern. To cover all 200 compactly, extend named anchors to non-current canonical collections. Given current desktop front page navigation is already concise, this is a usability enhancement, not a correctness bug; do not delay maintainer review if an explicit mobile QA gate remains. Verify 375/390/768 widths with real GitHub mobile browser or clearly labeled offline fixture, keyboard and screen-reader focus, no horizontal scroll for compact index, and all 200 stable IDs exactly once in full canonical detail tables. No code, repository, workflow, or PR changes made.

## Subsequent branch-only compact index

The generated [compact browse index](preview/browse.md) addresses the observed width issue by providing a single-column alternative, not changing canonical detail tables or a new frontend. It has exactly 200 internal row links across Current V2 (143), confirmed V1-only (20), V1 supported/V2 unverified (18), unverified (16), archive (3), plus an empty historical-V1 archive subgroup. The 57 previously non-current rows now have stable named anchors using the same validated identity scheme. The existing 112 dual-support navigation links, Current V2 detail page and edition guide remain byte-identical. The home link is near the top; each compact row shows source label, recorded V1/V2 state and a short literalized submitted summary, with no external URLs or duplicate canonical detail records. The new eight-file generated snapshot has a 35,690-byte compact page.

Actual Node v24.24.0 independently checked 27 exact existing Git blob identities, reproduced all seven prior generated bytes using the old generator and exact read-only virtual inputs, then ran new generator and `--check` logic against all eight fixed outputs; 200 canonical IDs, 200 distinct compact links and 200 matching named targets, exact partition, deterministic reverse-order inputs, source-safe literal escaping, strict malformed anchor rejection, issue #714 journey and unchanged dual links. Five actual preview tests passed; the on-disk write/symlink fixture was skipped because workspace and `/tmp` are read-only. At the generator test checkpoint, no on-disk CLI or actual new GitHub rendering, mobile viewport, fragment-scroll, keyboard or screen-reader check was claimed. Subsequent compact desktop render observation is recorded below. Later phone-width review (375/390/768 pixels) remains a publication gate; the desktop overflow receipt above applies to the earlier tested immutable revision, not to the newly generated compact page.

## Subsequent exact compact desktop render (26 December)

Independent read-only GitHub actual desktop DOM check of immutable [compact commit 2ec563c0f5084f27b84142d8c716992a97675ab6](https://github.com/awesome-opencode/awesome-opencode/blob/2ec563c0f5084f27b84142d8c716992a97675ab6/docs/preview/browse.md) confirms all 200 generated href fragments match actual named row anchors across the four detail pages, 23 heading IDs, zero tables in the compact index, and compact container clientWidth/scrollWidth 929/929 CSS pixels at desktop. Home links navigate both directions. This is actual rendered DOM target presence, width and page navigation evidence, not 200 separate fragment scrolls or a phone layout test. The prior full detail table at 955/929 remains intentionally available; the compact alternative does not alter canonical records. Phone-width viewport (375/390/768), fragment scroll/focus, keyboard and screen-reader actual behavior and live downstream import remain untested; maintainers' approval before publication remains separate.


## 31 December — actual desktop keyboard activation and fragment scroll

On the exact [review snapshot 25059a24](https://github.com/awesome-opencode/awesome-opencode/blob/25059a24ab95463e8dcefb6f21f48acf78637bff/docs/preview/browse.md) in logged-out GitHub Chrome at 1363 × 936 CSS pixels, the compact article still has 200 catalog links, no tables, and client/scroll widths 929/929. The browser accessibility tree exposes the group headings, bullet lists and named links. Starting at the first catalog link, a Tab press moved focus to the next catalog link (Agent Memory).

Five representative links were activated with Enter from their named link locators, covering every collection and both legacy subgroups. Each exact fragment appeared in the URL, and after GitHub's asynchronous scroll settled the actual named anchor and part of the canonical row were in the 936-pixel viewport:

| Collection | Row | Settled anchor top (CSS px) | Row top–bottom (CSS px) |
| --- | --- | ---: | ---: |
| Current V2 | @aerovato/operator-memory | 440 | 338–639 |
| Legacy V1, V2 incompatible | Agent Skills (JDT) | 125 | −61–384 |
| Legacy V1, V2 unverified | OrgX OpenCode Plugin | 125 | −14–359 |
| Unverified | Ditto | 125 | −26–323 |
| Historical | bx | 125 | −2–299 |

Browser Back returned to the compact index between samples. The target anchor is named rather than a focusable control: on landing, activeElement was BODY, and in the Current V2 sample the next Tab focused the section-heading permalink (not the target row, moving the scroll). This is a partial keyboard/fragment success, not a full focus-continuation or screen-reader acceptance. No browser extension or submitted project code was used.

The available cloud browser has no documented viewport emulation. A separate fresh local Playwright Chromium launch failed before opening a page (the installed wrapper points to a missing binary). Thus the 375/390/768 CSS px phone-width and actual assistive-technology tests remain explicit publication gates. No simulated mobile pass or downstream import is claimed.
