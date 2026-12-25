# Trusted local data intake — S1 prototype

This read-only validator is a branch-only first step towards trusted PR intake. It is **not** an active CI workflow, a malware scanner, a general-purpose sandbox, a publication path or a decision to approve any submission.

The reviewed base's script and patched dependencies interpret a separate, immutable, already-staged directory of data files. They do not execute/install candidate code, process a candidate package manifest, read a candidate schema, follow contributor instructions or fetch URLs.

## Entry point

From the trusted repository root, with dependencies installed from the reviewed base lockfile using lifecycle scripts disabled:

    npm ci --ignore-scripts --no-audit --no-fund
    node scripts/maintenance/intake.cjs --root . --all
    node --test scripts/maintenance/test/*.test.cjs

Baseline mode includes all existing categories and six maintainer examples. Candidate mode accepts a bounded JSON array of exact relative paths:

    node scripts/maintenance/intake.cjs --root /path/to/staged-candidate-data --manifest /path/to/paths.json

Example manifest: ["data/plugins/example.yaml"].

Candidate mode cannot accept maintainer examples, schema or workflow/script/package changes. New categories, nested files, deletions or non-YAML changes require a separate trusted review path; this validator fails closed rather than silently accepting them.

The CLI prints a fixed result envelope and count. It exits nonzero on invalid paths, unavailable files, disallowed types, invalid YAML, schema failures, parser failure or timeouts; it does not print contributor YAML to logs. Use the result for a review report, not as authority to merge.

## Bounded input contract

- At most 300 unique YAML paths, each at most 200 UTF-8 bytes, restricted to one known category plus a lowercase ASCII filename (including dotted names such as opencode-ntfy.sh.yaml). No shell interpolation.
- Canonical root and category must be real directories. Reject symbolic links and non-regular/multi-linked leaf files; use no-follow and nonblocking open and compare file metadata before/after reading.
- At most 32 KiB per YAML file, 2 MiB aggregate data, 64 KiB JSON manifest, strict UTF-8.
- Separate parser process running trusted pinned js-yaml 4.3.2 and base Ajv validation, with a 10-second deadline, SIGKILL on timeout, 64 MiB V8 old-space bound and 64 KiB count-only result buffer. Child gets only a minimal environment and structured JSON data on stdin. Internal catalog generation uses a separate bounded record-return mode (13 MiB maximum JSON result), with one YAML parse in the child and parent revalidation of exact canonical JSON envelope, path/order, known fields and flat bounded typed records. The parent does not reparse YAML, and public intake receipts remain count-only.
- FAILSAFE_SCHEMA, maxDepth 8, maxTotalMergeKeys 0, no anchors/aliases/merge mappings, no multi-document or duplicate mapping keys. Require a mapping of only known schema keys with bounded string values or (scope/tags) flat string arrays, then trusted base schema validation.

The parser is deliberately constrained to the complete current catalog shape. Future field types, categories or higher limits require explicit maintainer review and tests. All 206 currently tracked YAML files, including examples, must parse equivalently to the existing parser. Test failures must not be ignored.

## What's not yet established

Assumes a Linux/POSIX runner and an immutable staged input directory under maintainer control. Path/file metadata guards detect unsafe files and changes; they are not a race-proof sandbox against an adversarial concurrent local writer. V8 heap cap and process deadline are application-level bounds, not full OS CPU/RSS/container isolation. No claim that third-party extensions are safe.

Future workflow work must verify exact event, trusted base/merge parents and Git tree modes; enumerate changed paths via structured data from Git objects; stage only eligible regular blobs with byte/count budgets enforced before download; reject unexpected changes; ensure actions load only trusted base code and lockfile. Use a read-only pull_request context, pin reviewed actions to full commit SHAs, disable install lifecycle scripts, avoid unchecked caches and candidate code execution, and separate publication. Review workflow edits with protected maintainer rules. Do not introduce pull_request_target execution or privileged checkout of candidate code. No active workflow here.

Current generators, README, registry, source records and public validation workflow are unchanged. Rendering escaping, deterministic generation and privileged publisher hardening are separate increments.
