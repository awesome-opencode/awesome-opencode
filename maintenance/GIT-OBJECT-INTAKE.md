# Trusted Git-object intake — S1 prototype

This is another branch-only review checkpoint, not active CI or permission to merge. It builds on [bounded data intake](TRUSTED-INTAKE.md). It validates candidate **data** from immutable Git blobs; it never checks out the candidate tree, executes candidate code, loads its dependency manifest or reads its schema. No public PR actions or network writes exist.

## Local read-only mode

Use a trusted checkout containing the maintenance tools and patched dependencies, and a separate caller-controlled local Git object database containing all three full commit objects. Candidate object store configuration and filesystem are trusted; candidate tree contents are not.

    node scripts/maintenance/git-stage.cjs --objects /path/to/local/object-repo --event /path/to/event.json --base BASE_SHA --head HEAD_SHA --candidate MERGE_SHA

Event JSON must be the open pull_request event for awesome-opencode/awesome-opencode, base main, action opened/reopened/synchronize/ready_for_review. Exact full SHA-1 values are required. Event base/head identities and PR number must agree with independently supplied expected values; a present merge_commit_sha must agree too. Raw commit headers must contain exactly the ordered base/head parents of the candidate. This proves local object identity, not that an arbitrary caller-authored event came from GitHub; production must source the event and candidate SHA from the authenticated Actions runner.

Use the base-to-merge raw Git diff, NUL-delimited, no rename heuristics, no textconv/external diff, no shell and no lazy fetch. Candidate additions/updates must be normal 100644 files in one allowed catalog category. Deletions/renames, noncatalog paths (including schema, examples, workflows, scripts, manifests), symlinks, submodules, executable files, invalid paths or empty changes require human review of the entire change set; not even eligible blobs from such a mixed set are materialized. Structured diff size/count, commit header sizes, Git subprocess time/output, exact object type, per-blob size and aggregate bytes are checked before a private scratch data directory is created. File bytes are then staged via the accepted paths and validated with the same bounded local worker.

Exit codes:

- **0**: data-only validation passed, not a merge decision.
- **1**: malformed event/identity/objects, budget, parser or operation failure; fail closed.
- **2**: human-review-only change set; non-success, no candidate blobs materialized.

Reports contain IDs, counts and fixed reason codes, never arbitrary candidate paths/content. Objects missing locally cannot be validated.

## Non-active CI example

[trusted-intake.workflow.yml](examples/trusted-intake.workflow.yml) deliberately lives outside .github/workflows. It illustrates exact trusted-base checkout (pinned action), read-only contents permissions, no credential persistence/caching, pinned setup action, lifecycle-disabled npm install and a structured, quoted invocation passing GitHub-provided event and SHA values. It has no publication step and would fail, rather than pass, on exit 2. The example is not enabled or deployed.

The example's optional fetch mode first verifies its own checkout is exactly the claimed base, creates a private bare object store, and fetches only the fixed public repository's numeric PR merge ref with a shallow blob-size filter, time/output cap and fsck settings. Fetched ref must exactly match the runner candidate SHA. It then performs the same local verification. This is a **read-only transport prototype, not verified CI transport**: a Git blob filter is advisory and cannot bound aggregate remote pack transfer/tree data or native process RSS/CPU. Missing/oversized blobs, unsupported filtering, drift or timeout fail closed. Do not activate until tested with actual runner Git/version, fetch behavior, immutable event provenance, limits at transfer/staging boundary and appropriate runner isolation. A contributor can change workflow definitions; branch rules and reviewed workflow ownership must protect the required check. No pull_request_target or privileged PR execution.

Tests use local synthetic Git repositories only, with benign fixtures and real commit objects; no live PR fetched or exercised and no submitted install scripts run. Existing README, registry, public workflows, and source data stay unchanged.
