# Trusted generation and artifact verification — S1 prototype

This branch-only proposal replaces skip-and-write generation with a shared bounded catalog loader and an all-or-nothing rendering plan. It preserves current README and flat registry bytes and does not activate a public workflow, change published data, execute contributor code, or push.

## Shared loader

The existing generator and JSON export now use the same bounded input bytes, trusted schema, restricted FAILSAFE parser and worker as local intake. Every required category must exist; malformed records, unexpected files, invalid links, duplicate stable product IDs, invalid/missing template placeholders, or validation failures abort before output is written. The six maintainer examples are validated but not exported. Each legacy entrypoint writes its one output atomically to a regular destination only after the complete rendering succeeds. There is no cross-process transaction between the two legacy entrypoints; the new bundle producer below renders both from one catalog snapshot.

One template replacement pass treats contributor text as literal replacement content, not replacement metacharacters or a second template. The current rendering format and legacy registry keys remain intact. Publisher URL checking requires an HTTPS URL without whitespace, credentials or raw HTML delimiters. This is a basic syntactic check, not a guarantee a linked project is trustworthy or that raw Markdown/HTML is safe. Broader editorial escaping/link validation and canonical duplicate URL/identity policy remain separate review gates. Exact current product IDs are unique; generic same-monorepo URLs are not automatically duplicates.

## Producer and offline verifier

From a clean trusted checkout at the expected committed SHA with dependencies installed via a fresh lifecycle-disabled npm ci:

    node scripts/maintenance/produce-artifact.cjs --source-sha FULL_SHA --run-id 123 --run-attempt 1 --out /new/existing-parent/catalog-bundle

The producer checks committed source identity and clean generation inputs before and after rendering, matches the installed npm lock metadata and actual package versions to the source lock, and hashes both package manifest and lockfile. Fresh npm ci remains essential: lock metadata cannot independently prove integrity of every installed dependency byte. It renders README and registry in memory from one bounded catalog, constructs a canonical manifest, stages all three files in an isolated temporary sibling, verifies the proposed bundle, then renames the complete directory to an absent output path. Existing artifacts are not overwritten. It prints a receipt including the manifest SHA256. Use a trusted immutable source checkout and output parent; local fs metadata checks are not a race-proof sandbox against a concurrent attacker.

The standalone standard-library-only offline verifier checks exact source SHA against an independently observed current-main SHA, expected run/attempt and manifest SHA256, source package and lock digests, and the two fixed artifact files and byte/hash bounds. It rejects extra files, missing files, unexpected destination paths, symlinks/hardlinks and altered or partial bundles. It performs no writes:

    node scripts/maintenance/artifact-contract.cjs --artifact /path/catalog-bundle --source-sha FULL_SHA --current-main-sha FULL_SHA --run-id 123 --run-attempt 1 --package-sha256 PACKAGE_HASH --lock-sha256 LOCK_HASH --manifest-sha256 MANIFEST_HASH

Expected identities and independent manifest digest must come from trusted same-run outputs and an authoritative live main check, not the manifest under verification. Hashes alone are not signatures or proof the producer was trusted.

## Inactive workflow example

[publish-catalog.workflow.yml](examples/publish-catalog.workflow.yml) illustrates a read-only build job pinned to an explicit main SHA; pinned reviewable actions; Node 24; no package manager cache; no persisted credential; lifecycle-disabled npm install; same-run artifact naming and independent receipt. The build's upload step returns the exact artifact ID and digest; the separate read-only verification job validates receipt format and downloads by that ID within the same run, not by a name. This does not independently hash the downloaded compressed archive or enforce decompression bounds. The verifier performs reviewed inline filesystem/hash/canonical JSON checks using runner tools. It does not run npm, generator, repository or artifact scripts. It has no actual push implementation or contents-write permission. A future separately reviewed publisher would construct a child commit of exactly the source containing only the two verified paths and use a non-force push after another live ref check; never hard-reset/retry generation with old installed dependencies.

Before activation, separately review the example's actual runner behavior, artifact transfer/unpack/resource bounds, protected main and required workflow checks, exact permissions/environment and trusted action pins. A write permission on an example job is not permission to publish. Apply no generated output until separately approved. The current live workflow remains unchanged.

The Git-object PR prototype checks changed blobs, not the full merged catalog; merged-catalog semantic uniqueness, global budget, one-entry vs bulk review, explicit submodule handling, aggregate Git stage deadline, and live fetch pack/RSS bounds remain open. No claim of malware prevention or automatic approval.
