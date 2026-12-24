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

The branch-only [preview home](../docs/preview/README.md) indexes all 200 stable catalog identities across current V2, separate V1-only and V2-unverified legacy lanes, unverified, and archive. It reads the unchanged registry and complete dated assessment batches; uses the existing validator, grouping and literal-rendering helpers; and only writes five fixed Markdown filenames in `docs/preview/`. It does not fetch links, install or execute contributor code, modify the public README or registry, publish, or enable a workflow. All claims are scoped source review, author claim, unknown, or actual runtime evidence as recorded, not an endorsement or security certificate. Summaries and scope/lifecycle excerpts link complete records.

From the repository root (Node 24 used for the review):

    node scripts/maintenance/preview.cjs --write --as-of 2026-12-24T21:08:00Z
    node scripts/maintenance/preview.cjs --check --as-of 2026-12-24T21:08:00Z
    node --test scripts/maintenance/test/*.test.cjs

`--check` compares exact generated bytes and fails if files drift; `--write` stages the five files then replaces only fixed preview paths. The explicit date must be at or after all reviews; keep it fixed for reproducibility. For future assessment changes, review the diff and update the pinned complete-catalog acceptance fixture/time/counts when regenerating. Do not hand-edit generated files. Input files must be regular bounded JSON records, the full registry identity must match each assessment, and duplicate keys or unexpected assessment/preview files fail closed. The staging path is branch-only, not a transactional public publisher; production activation and approval are separate.

Verification at the full 200-record checkpoint: 119/119 tests passed, exact 200 detail IDs present once, public registry/README SHA-256 unchanged. Preview size 186,585 bytes total (front page 3,161 bytes), not the full evidence dump. Independent visual/mobile and downstream registry consumer review remain open.
