# 29 December — refreshed #1143 Suprsonic

Historical #1143 head 251e2ddc9125afaf9f4754edaf4a18be8792fe8c remains unchanged in the frozen ledger and detailed review index. Current head 77b659184f50973e130b4e1605fb365148190f42 supersedes only as a current review target; base c125252f is not main bb95bd0c. The candidate YAML text changes only the removal of “non-expiring” from prepaid balances. No approval, acceptance, closure, contributor message, or live merge/CI qualification. [Structured proposed refresh](../maintenance/pr-ledger/2026-12-29-head-refresh-proposed.json).

## #1143 — Add Suprsonic web data, search & MCP integration (enhanced review; proposed)

Current head removes only non-expiring claim from price wording, no compatibility or scope correction. Generic hosted paid MCP/skill has no exact tested OpenCode major; personal data enrichment, paid requests, wallet/permissions and retention warrant enhanced review. Earlier traction deferral remains separate.

- [submission](https://github.com/awesome-opencode/awesome-opencode/pull/1143) — Open exact head; reported base c125252fe11f2021c58545e705d4f69d5c6092f0. Sole added regular 100644 data/projects/suprsonic.yaml, 661 bytes, blob 2596bcf1a88a3085b76eeaa75273b7f8135d33ca independently read and rehashed. Actual trusted data-only validation passed individually (207 YAML/201 IDs) and combined 25 delta + refreshed #1143 (232/226); no live merge or runtime qualification.
- [repository-metadata](https://github.com/founden-bot/suprsonic-skills) — Public MIT, 0 stars, created Dec11 08:21:44Z, pushed Dec29 12:50:09Z; v0.2.0 Dec25 21:15:43Z, main 1dd2a2af2283e23210fce83ced23ca4cb5f69e5f. Ordinary priority thresholds not met.
- [docs](https://github.com/founden-bot/suprsonic-skills/blob/7097d13685bd73d70eb6a1b480ba3beac7285607/README.md) — Tagged pricing and expiry statements differ from current main; avoid volatile specific prices in listing. Generic MCP auth setup, no explicit tested OpenCode host.
- [docs](https://github.com/founden-bot/suprsonic-skills/blob/7097d13685bd73d70eb6a1b480ba3beac7285607/skills/suprsonic-web-data/SKILL.md) — Remote bearer-auth enrichment and paid credits, personal email/phone data, 402/wallet paths. No service use tested.
- [docs](https://github.com/founden-bot/suprsonic-skills/blob/1dd2a2af2283e23210fce83ced23ca4cb5f69e5f/README.md) — Current main describes 12-month credit validity and differing starter price; no exact OpenCode test.

**Unsent contributor draft:**

> Thanks for updating the pricing wording. Could you avoid volatile credit prices, add exact OpenCode version/configuration evidence, and clarify data destination, consent/retention, spend controls and any wallet or account permissions? We will keep the revised head separate from the historical review while considering eligibility.

[Actual data-only check and receipts](pr-intake-delta-2026-12-25.md#29-december--five-new-submissions-and-one-refreshed-head).
