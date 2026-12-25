# S1 narrow code-only landing manifest — New Year review

Source branch commit: 847c5a950adba2499a63f9cb193903453dc595c2. Expected pinned production main: bb95bd0c806c0c3f7447b2b6ed06602c69539068. **Review candidate only; no branch, PR, public catalog, workflow settings, activation or outreach was performed.** Do not regenerate public outputs or run active PR jobs before separate maintainer review. Local fixture independently proves the dependency closure, not live protection or security certification.

## Exact changed blob allowlist (31)

The intended narrow review is a child of the exact main above (re-read main before building; if changed, stop and re-audit the delta). Use these files and blob SHAs from source 847c5a950adba2499a63f9cb193903453dc595c2. Every other main path remains byte-identical; no removals.

| Path | exact source blob SHA |
|---|---|
| `maintenance/GIT-OBJECT-INTAKE.md` | `a91d7a3891a03a3badd1fb8e8220f123560f1ea0` |
| `maintenance/PUBLISH-ARTIFACT.md` | `7e24d90eb44d86b36888e4ff3d29f680b485262e` |
| `maintenance/S1-ACTIVATION.md` | `8d176a294f16ecab91ca262db5c4f4e02a9512c4` |
| `maintenance/TRUSTED-INTAKE.md` | `e00c67dcf1515417739f88cc8a54e7a7456046e0` |
| `maintenance/examples/publish-catalog.workflow.yml` | `89332232c4454f8857c798f4605d7e5f0c0da5af` |
| `maintenance/examples/trusted-intake.workflow.yml` | `60a829eb66ee70b87c35ef8b3e64a5776a8b09b4` |
| `maintenance/schema/assessment.json` | `39158634e18a106550b21002af38df9e7064d41e` |
| `maintenance/schema/pr-ledger.json` | `7eace1e4d34371e9bd62a1394c0968c46e837347` |
| `maintenance/schema/pr-snapshot.json` | `2a1c6cfd559ff4af2af974102de102637803492f` |
| `scripts/export-json.js` | `c25835d98c2880af75b558b68d324e493ff9c63f` |
| `scripts/generate-readme.js` | `6982cf731e072641d1c3369ef93e5dd6488dec1f` |
| `scripts/maintenance/artifact-contract.cjs` | `182abb7be8914f9312929c18622e2d2ff1c2dd59` |
| `scripts/maintenance/cli.cjs` | `1214f44fff4fb8bda851bfcc76ec6f7265b88580` |
| `scripts/maintenance/git-stage.cjs` | `338ed53cf4d054d147ad0d6032f46b404bff3290` |
| `scripts/maintenance/intake-record.cjs` | `58390c49439ff09a66bad2549d6883ae66768f0a` |
| `scripts/maintenance/intake-worker.cjs` | `b042d1fddf95ff068917cbdda5c04d15b70280ef` |
| `scripts/maintenance/intake.cjs` | `c47eab160351eaf093e410408e42faaf36468492` |
| `scripts/maintenance/produce-artifact.cjs` | `b41902d28033f78dd70c70d43861657ac257e007` |
| `scripts/maintenance/test/fixtures/assessments.json` | `0801a6ff843ead1198a2f29be184e0cd408c004f` |
| `scripts/maintenance/test/fixtures/ledger.json` | `6c71cd3baf9c9d746a4d1386bfec6574cd84c0aa` |
| `scripts/maintenance/test/fixtures/registry.json` | `7a1b6e06435a53551d1b5421fdfc8a41de1d42d1` |
| `scripts/maintenance/test/fixtures/snapshot.json` | `426a9b40e973532e32db7ea6acd9b6b1a540015b` |
| `scripts/maintenance/test/git-stage.test.cjs` | `d52b5f470e8c64531d9ea7756a1c8f6198e3b206` |
| `scripts/maintenance/test/intake.test.cjs` | `c505d89437519252d2b75d4beeea2663b6743928` |
| `scripts/maintenance/test/maintenance.test.cjs` | `81eb31c3b1f0b26c88309d02a1d2cf0fc14f95a2` |
| `scripts/maintenance/test/presentation.test.cjs` | `b9bda93cade65226fd8ee3ac15aee2bb4c0c534f` |
| `scripts/maintenance/test/publish.test.cjs` | `4ba9b27f4dff1a0404cd1a4a882264aa2a67c46b` |
| `scripts/maintenance/validate.cjs` | `011db5a05ac9a04b1a15577c8922d663460dce0a` |
| `scripts/utils/catalog.js` | `b1203b72dcd7995fcb8c107c032cb12c181efc67` |
| `scripts/utils/presentation.js` | `9a67e7fb83fb5c2460cf033501784a66ca4f529f` |
| `scripts/utils/template.js` | `165c941bac878b503b00ff3d49404859c2f987f6` |

### Dependency closure / deliberate exclusions

- Generator/export entrypoints import `scripts/utils/catalog.js`, which depends on bounded intake/structured worker, template and presentation; worker uses trusted base `data/schema.json`, unchanged `scripts/utils/validation.js`, `js-yaml`, `ajv`, `ajv-formats` from main's patched lock; no dependency version or package change. `templates/README.template.md` unchanged. Inert Git-object stage imports shared catalog and intake. Producer uses catalog/intake plus standard-library verifier. 
- `presentation.test.cjs` imports `maintenance/cli.cjs`, which imports `validate.cjs` and three maintenance schemas: include these and four synthetic fixtures to make the 118-test suite self-contained. This is local read-only validation/planning support, not actual PR/candidate ledger or editorial data.
- Exclude `scripts/maintenance/preview.cjs`, its test, `maintenance/README.md` (mixed editorial documentation), `maintenance/assessments/**`, `maintenance/pr-ledger/**`, `maintenance/presentation/**`, `docs/**`, catalog data and template, public README and dist registry. Existing active `.github/workflows/**` and package/lock must remain exact main. No activation in this code-only landing; the two examples remain inert under maintenance/examples. The four S1 runbooks link one another/examples and do not require excluded editorial docs.
- Existing active CI has known unsafe behavior; do not assume the code-only landing by itself prevents that. A planned freeze/pause and approved protection-aware rollout must precede production merge. No privileged candidate checkout, package lifecycle scripts or unfrozen write job.

## Actual disposable narrow snapshot receipt

Local-only detached child `5ab140704f303200a2974debe4f5f6fd3273c149` of exact main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`. All 255 resulting tracked blob SHA values compared against main tree + 31-file source allowlist: **zero mismatch or extra paths**. No network checkout, remote branch, public file update or PR. Tested using existing pinned locked dependencies in scratch (no fresh network install) on Node v24.24.0; prior full branch has 124/124 including preview; this narrower independent snapshot deliberately excludes preview tests.

- `node --test scripts/maintenance/test/*.test.cjs`: **118/118 passed**, zero failed/skipped. 
- `node scripts/maintenance/intake.cjs --root . --all`: **206** YAML (including six examples), 106,497 bytes.
- Offline local producer and verifier run id/attempt 1/1: exact synthetic source above, manifest SHA256 `4914421dfa49e0853ca60b480d0f6725db151c096e733720f9ef69ed17246d1c`.
- Safe generated README 125,161 bytes SHA256 `b36724e6863aae8240a06bdf3ea43c5ccb038b98345312f9359f2b5e435a5501`; generated registry 127,769 bytes SHA256 `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75`, byte-identical to published registry. Public README unchanged 123,863 bytes SHA256 `841325f5952f7bc515765414817dc2518c739669dfa21ef79b9f7a69050e581e`. js-yaml lock 4.3.2. Clean Git working tree after tests and temp-only generation.

### Reproduce after independent review

Use isolated exact-main + exact allowlist child, no inherited credentials, no remote candidate source execution, reviewed pins. `npm ci --ignore-scripts --no-audit --no-fund` against trusted lock in approved isolated runner (fresh install remains a separate gate). Confirm `node -v` 24.24.0 and lock js-yaml 4.3.2, run the two commands above. Generate temporary artifact from exact checked-out SHA and verify local receipt:
```sh
sha=$(git rev-parse HEAD)
tmp=$(mktemp -d)
node scripts/maintenance/produce-artifact.cjs --source-sha "$sha" --run-id 1 --run-attempt 1 --out "$tmp/bundle" > "$tmp/receipt.json"
node scripts/maintenance/artifact-contract.cjs --artifact "$tmp/bundle" --source-sha "$sha" --current-main-sha "$sha" --run-id 1 --run-attempt 1 --package-sha256 "$(jq -er .package_sha256 "$tmp/receipt.json")" --lock-sha256 "$(jq -er .lock_sha256 "$tmp/receipt.json")" --manifest-sha256 "$(jq -er .manifest_sha256 "$tmp/receipt.json")"
cmp "$tmp/bundle/dist/registry.json" dist/registry.json
sha256sum "$tmp/bundle/README.md" "$tmp/bundle/dist/registry.json" README.md
git status --porcelain
```

## Four delta candidate YAMLs: mechanical data-only validation

Current open PR heads and blobs read via GitHub and independently Git object hash checked; exactly one new YAML path each. Node used main baseline immutable 206 records plus the exact candidate strings as data only, trusted worker and whole-catalog shared semantic validator; no actual candidate merge refs/events, public checks, install or contributor code. Individually all passed 207 inputs/201 published; combined **210 YAML / 204 published**. This combined four-entry set is a bulk human review lane, not ordinary single-submission pass or security approval.
- #1225: head `20c63619f23a8ddb9326d8e2f513d76baecc16c4`, `data/projects/boxz-office.yaml`, blob `234c65f3fb29df1418ee87e81685f9163059a74c`.
- #1226: head `9494a0ba7e69c310ebb385ed4630f3a86d516f84`, `data/plugins/opencode-gemini-app.yaml`, blob `cdf99ea912b7aa7a25d8c76d58cec3fe84e651cb`.
- #1227: head `5af5b787a197bd5de3fe5cf33d634fa5e8016afa`, `data/projects/moonglade.yaml`, blob `b72eaed0ac961a015a9ff4679b3afde84c127f27`.
- #1228: head `3ef2843faed6a51e1ae31322ef1e26baf8670e57`, `data/projects/coppice.yaml`, blob `26bb4d17100a9301cff4b73d942d338a8b6f9bb0`.

## Separately authorized live rollout sequence / acceptance

1. Maintainership chooses review/freeze window. Verify actual current main and any pending deployment, active jobs, branch/rule protections, inherited rules, CODEOWNERS and maintainer bypass/dismissal, token defaults/fork scope, required check origin/app/freshness, trusted workflow ownership external to PR-controlled config. Prior classic protection GET 403 and rulesets empty are **unknown**, not absent. No settings query or change performed in this task. Explicitly pause legacy unsafe generation and validation/drain running jobs under maintainer approval before production landing; never permit old privileged publisher to race new generator. 
2. Independently review exact 31-file code-only change and test receipt; land reviewed trust boundary first on main, no active workflow changes or generated data publication. Re-read main exact source and protection after landing. Human external exact-head validation remains required if independent trusted workflow identity cannot be enforced.
3. Approved disposable replica runner (no production tokens/secrets) proves exact event/base/head/ordered parents/merge-ref identity, drift/missing/invalid/mixed/bulk/oversize fail-closed, one synthetic valid addition, actual bounded native Git RSS/CPU/pack/disk/network/time, no untrusted checkout/scripts. Git filter is advisory. Validate actual runner Git/Node/action pins, native limits and stable check freshness/actor before separately enabling read-only intake and then making it required.
4. Approved same-run artifact producer/verify-only test: exact producer artifact ID (download pin supports artifact-ids), manifest/source/run/attempt and fixed output paths, read-only tokens, test stale/extra/missing/symlink/digest/noncanonical/size/main race/no-change; hard compressed transfer/extraction bound and archive integrity independent of digest-format receipt remain gates. Current example not a write job. Separate explicit two-file editorial publication PR preferred after maintainer visual diff, never force push/retry stale dependencies or grant bot bypass. 
5. Rollback: pause relevant work, preserve receipts, keep public queue unchanged; stop on any protection uncertainty, stale SHA, budget, unknown check actor, unexpected path/output. Ordinary reviewed revert/forward commit, not reset/force or restoration of unsafe legacy workflows. Verify known-good source, current effective settings and exact artifacts, rerun independent tests before resume; credentials rotate only via authorized incident process.

No claim of live transport, artifact integrity beyond local verification, branch protection, contributor runtime, malware certification or activated gate. All remote repo state remained unchanged during this read-only task.
