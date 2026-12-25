# Trusted Git-object intake — S1 prototype

This is another branch-only review checkpoint, not active CI or permission to merge. It builds on [bounded data intake](TRUSTED-INTAKE.md). It validates candidate **data** from immutable Git blobs; it never checks out the candidate tree, executes candidate code, loads its dependency manifest or reads its schema. No public PR actions or network writes exist.

## Local read-only mode

Use a trusted checkout containing the maintenance tools and patched dependencies, and a separate caller-controlled local Git object database containing all three full commit objects. Candidate object store configuration and filesystem are trusted; candidate tree contents are not.

    node scripts/maintenance/git-stage.cjs --objects /path/to/local/object-repo --event /path/to/event.json --base BASE_SHA --head HEAD_SHA --candidate MERGE_SHA

Event JSON must be the open pull_request event for awesome-opencode/awesome-opencode, base main, action opened/reopened/synchronize/ready_for_review. Exact full SHA-1 values are required. Event base/head identities and PR number must agree with independently supplied expected values; a present merge_commit_sha must agree too. Raw commit headers must contain exactly the ordered base/head parents of the candidate. This proves local object identity, not that an arbitrary caller-authored event came from GitHub; production must source the event and candidate SHA from the authenticated Actions runner.

Use the base-to-merge raw Git diff, NUL-delimited, no rename heuristics, no textconv/external diff, explicit submodule visibility, no shell and no lazy fetch. Candidate additions/updates must be normal 100644 files in one allowed catalog category. Deletions/renames, noncatalog paths (including schema, examples, workflows, scripts, manifests), symlinks, submodules, executable files, invalid paths or empty changes require human review of the entire change set; not even eligible blobs from such a mixed set are read.

For a data-only change, enumerate the entire candidate merge catalog via NUL-delimited Git tree records, not the contributor head or checked-out working tree. Validate every eligible YAML record (including unchanged examples) from immutable blobs in ordinary buffers, with all category paths/modes checked, duplicate paths rejected, exact changed blob identity reconciled, and global file count (300), per-blob bytes (32 KiB) and aggregate bytes (2 MiB) established before reading contents. The trusted-base schema and examples README are never loaded from candidate objects. A single overall 90-second monotonic deadline covers Git operations and parser worker time, including the optional fetch; the parser worker still has a 10-second/64-MiB limit. The shared generator catalog loader consumes the bounded validated structured records returned by that worker; it does not reopen YAML in the parent. The receiver checks exact canonical response, count, paths/order, allowed field types and bounds before semantic use. It applies the same restricted parser and semantic rules, including HTTPS links without credentials, unique published IDs and duplicate repository URL identity. GitHub owner/repository case, optional .git suffix and trailing slash are canonicalized for comparison, preserving subpaths, queries and fragments. Exact other URL identities compare normal URL syntax. Redirect equivalence, branch/subpath equivalence across refs, content authenticity and URL reachability are not established here. Distinct monorepo integrations are not rejected solely for sharing an owner/repository.

One eligible changed record may pass the mechanical gate. A multi-entry data-only change is validated the same way but routed to explicit bulk human review; it cannot pass as a routine submission. Semantic-invalid data fails closed regardless of change count. This is still not a content-quality, compatibility, security or merge decision.

Exit codes:

- **0**: single data-entry change; whole merged-catalog mechanical validation passed, not a merge decision.
- **1**: malformed event/identity/objects, budget, parser or operation failure; fail closed.
- **2**: human-review-only change set; non-success. Mixed/invalid-mode changes are not read; well-formed bulk catalog changes can have a full validation receipt.

Reports contain IDs, counts and fixed reason codes; safe structured record IDs/paths can appear in fixed semantic errors, never raw arbitrary content. Objects missing locally cannot be validated.

## Non-active CI example

[trusted-intake.workflow.yml](examples/trusted-intake.workflow.yml) deliberately lives outside .github/workflows. It illustrates exact trusted-base checkout (pinned action), read-only contents permissions, no credential persistence or package-manager caching, supported Node 24.24.0 and pinned setup action, lifecycle-disabled npm install and a structured, quoted invocation passing GitHub-provided event and SHA values. It has no publication step and would fail, rather than pass, on exit 2. The example is not enabled or deployed.

The example's optional fetch mode first verifies its own checkout is exactly the claimed base, creates a private bare object store, and fetches without submodule recursion only the fixed public repository's numeric PR merge ref with a shallow blob-size filter, time/output cap and fsck settings. Fetched ref must exactly match the runner candidate SHA. It then performs the same local verification. This is a **read-only transport prototype, not verified CI transport**: a Git blob filter is advisory and cannot bound aggregate remote pack transfer/tree data or native process RSS/CPU. Missing/oversized blobs, unsupported filtering, drift or timeout fail closed. Do not activate until tested with actual runner Git/version, fetch behavior, immutable event provenance, limits at transfer/staging boundary and appropriate runner isolation. The reviewed validator must first exist on the trusted main base before activating this separate workflow. A contributor can change workflow definitions; branch rules and reviewed workflow ownership must protect the required check. No pull_request_target or privileged PR execution.

Tests use local synthetic Git repositories only, with benign fixtures and real commit objects; no live PR fetched or exercised and no submitted install scripts run. Existing README, registry, public workflows, and source data stay unchanged.
