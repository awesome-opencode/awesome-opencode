# Maintenance foundation (dry run)

This is a branch-only, offline tool. It is not integrated with existing publishing workflows. It does **not** install extensions, query upstream services, post comments, close or merge pull requests, edit the registry, or publish a new README. Its output is a draft for maintainers. No live execution or authorization path exists in this CLI.

## Inputs

All supplied inputs are JSON snapshots. The existing flat registry remains the identity source and is not rewritten. Assessments overlay type, exact product ID and repository URL, with independently assessed V1 and V2 states. See the record schemas in [schema](schema/). An array of assessment records and an array of PR ledger records are expected. The PR snapshot includes an observed UTC time and exact PR head SHA, title, URL and observed state. Use maintainer-reviewed evidence, not contributor code execution. Author claims, source/documentation evidence and runtime evidence are distinct; the validator checks record structure and evidence kinds, **not** the truth of the cited pages.

Known legacy V1 support stays visible, whether V2 incompatibility is documented or migration is simply unverified. Even unavailable/archived V1-only entries retain a separate historical section. Other unverified and archived entries are distinct from evidence-backed V2 entries. An old review is flagged after 90 days but age alone does not imply incompatibility, abandonment or deletion. The old registry output contract remains unchanged.

PR ledger states are proposed, reviewed, applied (only when an actual closed state was separately observed), and reopened. A reviewed closure *candidate* is still only a recommendation. An absent PR, changed head/title, stale snapshot (over one day), stale review (over 30 days), proposed/unreviewed record, or applied/reopened history cannot become a closure candidate. Each disposition must supply a reason and a path to re-review. Deferred capacity closures need a recorded maintainer policy, not an assumption that a submission is bad. Keep real historical observations in version control when updating records. No age-only close policy exists.

The lightweight validator checks the subset of draft-07 keywords actually used in the schemas, including HTTPS-only evidence URLs and canonical UTC timestamps. It also checks cross-record identity and disposition invariants. Future schema keywords need corresponding validator changes; unsupported keywords fail closed. No npm installation is needed.

## Run against synthetic fixtures (Node 20+)

From the repository root:

    node --test scripts/maintenance/test/*.test.cjs
    node scripts/maintenance/cli.cjs validate --registry scripts/maintenance/test/fixtures/registry.json --assessments scripts/maintenance/test/fixtures/assessments.json --ledger scripts/maintenance/test/fixtures/ledger.json --snapshot scripts/maintenance/test/fixtures/snapshot.json
    node scripts/maintenance/cli.cjs views --registry scripts/maintenance/test/fixtures/registry.json --assessments scripts/maintenance/test/fixtures/assessments.json --as-of 2026-12-24T14:00:00Z
    node scripts/maintenance/cli.cjs plan --ledger scripts/maintenance/test/fixtures/ledger.json --snapshot scripts/maintenance/test/fixtures/snapshot.json --as-of 2026-12-24T14:00:00Z
    node scripts/maintenance/cli.cjs ledger --ledger scripts/maintenance/test/fixtures/ledger.json --snapshot scripts/maintenance/test/fixtures/snapshot.json --as-of 2026-12-24T14:00:00Z

All commands print to stdout; validation errors return nonzero exit status. Inputs are not mutated. Fixture URLs and dispositions are deliberately synthetic, not live submission findings. Do not treat these example PR numbers as actual reviewed PRs.

For live catalog review, replace fixture inputs with a pinned registry and real assessment snapshot, and supply an explicit as-of time. The V2/legacy/unverified/archive headings in the original CLI are detailed draft views. The compact preview below now splits them into a short index and detail pages without changing stable registry IDs.

## Future integration gates

1. Review schemas and draft outputs with maintainers.
2. Add verified assessments and PR snapshots from read-only observations, preserving uncertainty.
3. Review concrete candidate batches and closing policy separately. Any later apply capability requires explicit approval, live rechecks, idempotency and post-action receipts. It is intentionally absent here.
4. Introduce V2-first public views and legacy pages separately, retaining backward-compatible registry output. Harden the existing validator/workflow and test generated output in an isolated review before publication.


## Compact V2-first preview

The branch-only [preview home](../docs/preview/README.md) indexes all 200 stable catalog identities across current V2, separate V1-only and V2-unverified legacy lanes, unverified, and archive. It reads the unchanged registry and complete dated assessment batches; uses the existing validator, grouping and literal-rendering helpers; and only writes eight fixed Markdown filenames in `docs/preview/`. It does not fetch links, install or execute contributor code, modify the public README or registry, publish, or enable a workflow. All claims are scoped source review, author claim, unknown, or actual runtime evidence as recorded, not an endorsement or security certificate. Summaries and scope/lifecycle excerpts link complete records.

From the repository root (Node 24 used for the review):

    node scripts/maintenance/preview.cjs --write --as-of 2026-12-24T21:08:00Z
    node scripts/maintenance/preview.cjs --check --as-of 2026-12-24T21:08:00Z
    node --test scripts/maintenance/test/*.test.cjs

`--check` compares exact generated bytes and fails if files drift; `--write` stages the eight files then replaces only fixed preview paths. The explicit date must be at or after all reviews; keep it fixed for reproducibility. For future assessment changes, review the diff and update the pinned complete-catalog acceptance fixture/time/counts when regenerating. Do not hand-edit generated files. Input files must be regular bounded JSON records, the full registry identity must match each assessment, and duplicate keys or unexpected assessment/preview files fail closed. The staging path is branch-only, not a transactional public publisher; production activation and approval are separate.

Verification at the full 200-record checkpoint: 119/119 tests passed, exact 200 detail IDs present once, public registry/README SHA-256 unchanged. Preview size 186,585 bytes total (front page 3,161 bytes), not the full evidence dump. Independent visual/mobile and downstream registry consumer review remain open.


## Draft public closure outcomes (offline only)

[`public-outcomes.cjs`](../scripts/maintenance/public-outcomes.cjs) is deliberately separate from the private `cli.cjs ledger` evidence renderer. It accepts one UTF-8 JSON envelope on stdin (4 MiB, 10,000 rows per collection) and prints a draft Markdown ledger to stdout:

    node scripts/maintenance/public-outcomes.cjs < reviewed-outcome-input.json

No arguments, files, network calls or state changes are supported. Invalid input fails closed with a fixed stderr message and no Markdown output. Never supply real credentials, private contributor content, secrets, or unreviewed third-party instructions to a public exporter. The command checks consistency of maintainer-owned observations, not their actual truth; a live read-only verification and human approval of the final artifact remain mandatory before publication.

The envelope has exactly `schema_version: 1`, `repository` (the exact repository slug), `as_of` (UTC ISO timestamp), `ledger` (existing private PR-ledger schema array), `events`, and `snapshot`. Preserve the historical ledger and append observed events rather than replacing history. Select a single current private ledger record per PR; on a changed head use a separately reviewed refresh, never mutate the frozen record. For any closed event require:

- `number`, `head_sha`, `event_id` (observed GitHub timeline event's positive canonical decimal string), `type: "closed"`, `actor` (public GitHub login), `occurred_at` (UTC), `verified_by` (independent observer distinct from closure actor), `verified_at` (UTC), `decision`, `reason_code` (existing closure reason codes only), `public_review`.
- `public_review: null` means unapproved draft text, withheld. If explicitly approved, use exactly `status: "approved"`, `reason_code`, `route_code`, `approved_by`, `approved_at` (UTC). For a duplicate PR approval include `duplicate_of_pr` as a different positive PR number, which must match the existing private duplicate-PR evidence URL; no arbitrary URL or free-text public content accepted. Cycles in the eligible duplicate-reference graph (and chains feeding them) are withheld; valid noncyclic chains remain eligible, but no target's current state or survival is inferred. Review/approve the fixed reason and specific re-review route before marking this field approved. The published result itself still needs separate approval.
- Allowed reviewed wording: `duplicate_existing` and `duplicate_pr` use `distinct_entry`; `upstream_archived`, `upstream_superseded`, `irrelevant_to_opencode` and `confirmed_unavailable` use `updated_evidence`; `review_capacity` uses `capacity_re_review`. The decision/reason must match the actual applied ledger and observed effect, not a proposed disposition. No age, traction alone, compatibility unknown, unresolved security concern, or silent waiting becomes a closure reason. A separate specific contributor message can cite reviewed facts; never copy the private evidence into this output.
- A reopened event has exactly `number`, `head_sha`, `event_id`, `type: "reopened"`, `actor`, `occurred_at`, `verified_by`, `verified_at`. Histories start with closure and alternate reopen/close, ordered by actual event time; contradictory duplicate IDs or same-time events fail closed. Store all observations outside the exporter, which never mutates them. A second closure must have a fresh applied review strictly later than the preceding reopening timestamp; equal timestamps are ambiguous and withheld.
- `snapshot` has exactly `repository`, `observed_at`, `observer` (public login of the independent observer), `pull_requests`. Use a separate fresh (no more than 24h old) read of current PR state/head. Each closed row has exactly `number`, `head_sha`, `state: "closed"`, `last_event_id`, `closed_at`, `actor`. Each open/merged row has exactly `number`, `head_sha`, `state`. Never infer closure from PR absence or merge state. The latest event, actor, exact SHA, closure timestamp, applied decision and observation must all agree. The snapshot must be at or after event verification, applied-effect observation and reviewed public approval; observer cannot be the actor. Stale, reopened, proposed, reviewed, missing, drifted or uncorroborated rows are not published as closed.

Only number, validated public actor/date, reviewed fixed reason/re-review wording and same-repo PR links cross the render boundary. Private ledger titles, evidence/reasons, approval identities, receipt IDs, heads, risk notes, raw contributor content and authentication data are never rendered. All visible values are literalized. In particular **no actual closures are currently asserted**: [current empty draft](../docs/PR-OUTCOMES-DRAFT.md). #1202 was merged, not closed as a backlog disposition. The [contributor transition kit](../docs/CONTRIBUTOR-TRANSITION-REVIEW-KIT.md) is separately inert draft guidance; do not publish it or change templates/settings before approval.

The C4 [compact browse index](../docs/preview/browse.md) is a separate generated single-column navigation page with exactly 200 internal links, no external URLs or duplicate detail records. All canonical detail rows now have stable identity anchors. Existing dual-support navigation (112 links) and full prior compatibility categories remain unchanged. [Rendered desktop receipt and compact source validation](../docs/C4-RENDERED-NAVIGATION-RECEIPT.md) documents the earlier measured table overflow and the latest exact read-only generator/anchor tests. Actual phone visual/keyboard/screen-reader review remains pending.
