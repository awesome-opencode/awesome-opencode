# C3 compatibility metadata contract — proposed for maintainer review

**26 December 2026 · branch-only design, not an adopted schema.** This proposal does not change contributor YAML, the published README or `dist/registry.json`, existing IDs, assessment judgments, CI, or any PR. It distinguishes contributor claims from maintainer review, and OpenCode host versions from the project's own release/package versions. Implement only after Lucas and Rhighs review the semantics and downstream contract.

## 1. Why the existing field is insufficient

The [published source schema](../data/schema.json) accepts `min_version` with a prefix-shaped version pattern and describes it as a minimum OpenCode version. The [generator](../scripts/utils/catalog.js) passes it through verbatim as optional `minVersion`; it does not infer a generation or establish a tested minimum. The [original schema design](schema-design.md) is useful history, but its singular type examples and older path conventions must not be mistaken for today's actual wire contract. Actual current registry types are plural; product identity comes from the YAML filename and directory. The assessment overlay at [schema v1](../maintenance/schema/assessment.json) already separates `compatibility.v1` and `compatibility.v2`, state, evidence level, an optional human-readable `version_range` and evidence. It intentionally cannot yet express multiple editions, surfaces and different release/host bounds as independently filterable rows.

At the pinned maintenance source `42ad30d77b1582ea9617189aa4ae0c56fc6a755d`, checked against main `bb95bd0c806c0c3f7447b2b6ed06602c69539068`:

- All 200 distinct catalog identities appear exactly once across the 12 assessment batches; registry Git blob `38fa18928d346af5f86bedc0c48477795f58f727`, public README `f24b658512d230c54e1b4492be1923aa03a8e843`.
- Only **four of 200** existing entries have `minVersion`; 196 omit it. Exact YAML originals and their values are below. Omission is not evidence for V1, V2, universal compatibility or a host floor.
- V1 assessment states: 150 supported/source-reviewed, 31 unsupported/source-reviewed, 19 unknown. V2: 144 supported/source-reviewed, 22 unsupported/source-reviewed, 34 unknown. The current preview has 143 current V2 candidates because lifecycle takes precedence for one supported historical entry. The 112 dual-support links are a navigation subset of current rows, not additional records. No assessment has independent runtime evidence merely because a version appears in its description.
- `version_range` exists on 112 V1 slots and 118 V2 slots; it mixes prose and exact conditions, not a validated semver expression. Do not parse this text into a floor or use it to install a package automatically.

Immutable evidence/value cross-check, not a new runtime review:

| ID (unchanged YAML source) | Legacy field | Scoped reviewed evidence; **not** a new minimum |
| --- | --- | --- |
| [plugins/flowdeck](../data/plugins/flowdeck.yaml) | `1.0.0` | At FlowDeck 0.8.0 [pinned source](https://github.com/DVNghiem/FlowDeck/blob/584b662daf228eecb02550183e5e55ccf8c94f52/src/index.ts) and docs: V1 source documents >=1.18.29; V2 SDK dependency ^2.0.24 is a dependency constraint, **not** a proven minimum host. Genuine dual adapter source, not feature parity or a tested artifact. |
| [plugins/sonarqube](../data/plugins/sonarqube.yaml) | `2.0.0` | [Pinned 2.9.0 source](https://github.com/SonarSource/sonarqube-agent-plugins/blob/8fca609c9501c4349d722de0281db569979cbaec/.opencode-plugin/index.ts) supports native V2 setup at reviewed scope; exact host floor unknown. Separate V1 CLI/MCP/skill path not established by this plugin review. |
| [projects/codenomad](../data/projects/codenomad.yaml) | `2.1.2` | [Stable CodeNomad 2.0.7 source](https://github.com/NeuralNomadsAI/CodeNomad/blob/b4b502698a0380a0ba8cf65ecda2a654a94683e3/packages/server-rs/src/opencode/admission.rs) enforces OpenCode 2.4.2 minimum and contract checks; [docs](https://github.com/NeuralNomadsAI/CodeNomad/blob/b4b502698a0380a0ba8cf65ecda2a654a94683e3/README.md) recommend 2.6.7. [Default head 2.1.0](https://github.com/NeuralNomadsAI/CodeNomad/blob/68c3444ebc19046bf75200979bbad84dfb27f251/README.md) raises documented minimum to 2.6.7. Different project releases, different host constraints; no live host/artifact test. |
| [projects/vestige](../data/projects/vestige.yaml) | `1.16.2` | [Vestige v7.2.3 guide](https://github.com/samvallad33/vestige/blob/5d6c79e24313242788c07dd78e13279b8dde959d/docs/integrations/opencode.md) author-reports host 1.16.2 verification. A tested point is not a supported minimum. V2 assessment is portable local stdio MCP config scope; not native plugin or hook parity. |

All four remain exactly as published until a separately reviewed source correction. The assessment evidence remains the source for the preview, not a mechanically rewritten `min_version`.

## 2. Decision: versioned, scoped rows, not one generation or floor per listing

Keep the catalog's stable key **`{type}/{productId}`**, exact current `repoUrl`, and optional fields. It remains the identity layer, not a compatibility authority. Keep a separate reviewer-owned versioned sidecar. In a future approved contributor workflow, an optional `opencode_claims` object may supply author-declared edition/surface/host facts using the same vocabulary, but it is not required and cannot directly modify the reviewed projection. Do not enable that field or broaden the bounded parser yet.

Proposed reviewer sidecar envelope (independent of the current assessment schema version): `schema_version: 2`, `reviewed_at` UTC, `type`, `product_id`, `repo_url`, `lifecycle` (as v1), `integrations` array. Each integration represents a narrowly scoped combination of edition/distribution, surface and host generation, not the entire project. Keep older records, not multiple catalog identities. The word “version” alone is never enough.

| Field | Type, semantics and constraints |
| --- | --- |
| `integration_id` | Required stable lowercase slug unique within the original catalog identity. Immutable across refreshes of the same edition/surface/release; allocate a distinct ID when changing its meaning. |
| `edition_id`, `edition_label` | Stable lowercase slug and short literal display name, e.g. OpenCode plugin edition vs standalone native. No new product ID. |
| `edition_status` | `current`, `historical`, `experimental`, `unknown`; current/historical indicates the reviewed edition's lifecycle, not a release-time security label. Current does not imply stable; release channel is separate. |
| `surface` | One of `native-plugin`, `theme`, `agent-config`, `skill`, `mcp`, `acp`, `http-client`, `cli-integration`, `session-data`, `docs-config`, `fork`, `standalone`, `unknown`. Add only explicitly reviewed enum values; do not infer surface from catalog category (project can expose native plugin, MCP or external client). |
| `distribution` | Required object: `kind` = `source`, `tagged-source`, `published-package`, `release-artifact`, `file-set`, `docs-only`, `unknown`; `name` (package/artifact identifier only where known), `version` (project/package version or null), `channel` = `stable`, `prerelease`, `development`, `historical`, `unknown`; `source_revision` immutable full commit or null; `source_url` pinned HTTPS evidence URL or null; `artifact_status` = `not-verified`, `metadata-observed`, `bytes-verified`; `artifact_url` (HTTPS) and `artifact_sha256` (exact 64 lowercase hex digest or null) required for bytes-verified, null permitted otherwise. A GitHub release tag or root manifest alone is not evidence that a nested package was published or matched shipped bytes. |
| `host` | Required object: `product` = `opencode`, `none`, `unknown`; `generation` = `v1`, `v2`, `unknown`, `not-applicable`; `requirement` described below. Target generation comes from actual host/interface evidence, never project name, package major, category, or from a generic portable file alone. A future generation requires a reviewed schema revision, never a silent fallback. |
| `host.recommended_versions` | Optional array of exact OpenCode version strings only if documented as recommendations; not mandatory floor. May be empty. |
| `host.tested_versions` | Optional bounded array of structured observations: exact OpenCode host version, `by` = `author` or `independent`, UTC test date, package/revision and evidence reference, scoped result (`passed`, `failed`, `partial`). An author-tested point does not establish an interval or reviewer runtime test. No auto-expansion to untested versions. |
| `sdk_dependencies` | Optional separate array (name, dependency expression, evidence reference). Describes project dependencies; never use it as the OpenCode host requirement unless a separate pinned host constraint establishes that relationship. |
| `state` | `supported`, `unsupported`, `unknown`, `not-applicable`. Support and incompatibility statements apply only to this exact distribution, surface and generation. `not-applicable` is for explicitly standalone/none; it is not equivalent to incompatible. |
| `level` | Current vocabulary: `author-claim`, `source-reviewed`, `runtime-tested`, `unknown`. Same evidence constraints as v1. Source review can say “author reports testing”; only an independently scoped test can elevate to runtime-tested. `not-applicable`/unknown remain non-recommendation lanes. |
| `scope_note`, `evidence` | Bounded literal text plus typed observations as in v1 (kind, HTTPS URL, observation time, immutable revision where known, note). Evidence IDs/references must resolve within this integration or explicitly pinned shared observation. Scope notes identify limits (e.g. legacy theme migration, config only, beta, external service). Redact secrets/private data; knowledge of risk is not an endorsement or runtime authorization. |

### Host requirement discriminant

`host.requirement` is exactly one of the following objects. No arbitrary human prose is parsed as a numeric range; document uncertain scope separately.

- `{"kind":"unknown"}`: no verified constraint. No default.
- `{"kind":"generation-only"}`: exact generation documented/reviewed; exact host-version bounds unknown. Does **not** imply every release within that generation is compatible.
- `{"kind":"interval","lower":{"version":"2.4.2","inclusive":true},"upper":null,"basis":"source-admission"}`: typed directional bounds; lower or upper can be null, but at least one must exist. `basis` is `author-documented` or `source-admission`, backed by evidence. Null endpoint means **no known constraint at that edge**, not proof of universal compatibility. Require generation and evidence, noninverted bounds; an endpoint from the next generation is permitted only as the exclusive boundary (e.g. `<3.0.0` for V2 documented ranges); do not auto-synthesize it. Match actual reviewed edition/surface.
- `{"kind":"exact","versions":["2.6.7"],"basis":"author-documented"}`: explicit exact *requirement*, not merely a tested point. Use only when source constrains to those versions. Exact prerelease labels allowed if explicitly pinned; interval support for prereleases is intentionally deferred.
- `{"kind":"not-applicable"}`: only for host none, generation not-applicable and state not-applicable.

For proposed interval implementation, accept a strict stable `MAJOR.MINOR.PATCH` triplet with bounded nonnegative safe integers and no leading zeros; compare numerically by components. Exact versions can also include explicitly supported bounded semver prerelease identifiers; no arbitrary aliases such as “latest”, SDK caret expressions, build labels, OR ranges or guessed ranges. A source range outside the supported syntax stays human scope/evidence until the schema is extended. Preserve author syntax as literal evidence, not as executable comparator. Tested versions and recommended versions never rewrite interval edges. Generation is a separate axis even if bounds appear numerical.

### Illustrative design record (not a committed assessment or a new author claim)

The following fragment is a proposed representation of **existing CodeNomad evidence**, not a backfill. It deliberately keeps project release 2.0.7 separate from host 2.4.2 and author recommendation 2.6.7:

```json
{
  "integration_id": "client-stable-2.0.7-v2",
  "edition_id": "client",
  "edition_label": "Stable external client",
  "edition_status": "current",
  "surface": "http-client",
  "distribution": {
    "kind": "tagged-source",
    "name": null,
    "version": "2.0.7",
    "channel": "stable",
    "source_revision": "b4b502698a0380a0ba8cf65ecda2a654a94683e3",
    "source_url": "https://github.com/NeuralNomadsAI/CodeNomad/blob/b4b502698a0380a0ba8cf65ecda2a654a94683e3/README.md",
    "artifact_status": "metadata-observed",
    "artifact_url": null,
    "artifact_sha256": null
  },
  "host": {
    "product": "opencode",
    "generation": "v2",
    "requirement": {
      "kind": "interval",
      "lower": {"version": "2.4.2", "inclusive": true},
      "upper": null,
      "basis": "source-admission"
    },
    "recommended_versions": ["2.6.7"],
    "tested_versions": []
  },
  "state": "supported",
  "level": "source-reviewed",
  "scope_note": "Stable tagged source enforces a host admission floor and contract checks; no shipped package or host runtime tested."
}
```

The complete future record must include the actual typed evidence from [pilot assessment](../maintenance/assessments/2026-12-24-pilot.json), including the admission source; the fragment omits that repeated array. Separate development row (version 2.1.0 source revision `68c3444ebc19046bf75200979bbad84dfb27f251`, development channel, lower 2.6.7, basis author-documented). It must not overwrite the stable row, and neither row alters legacy wire `minVersion`.

### More acceptance examples (derived from reviewed records; no data migration)

| Existing identity | Required representation / counterexample |
| --- | --- |
| FlowDeck | One native V1 and one native V2 row on reviewed 0.8.0 source; V1 documented bound; V2 generation-only with SDK dependency separately. No numeric V2 minimum inferred from SDK. |
| SonarQube | Current plugin V2 generation-only; V1 incompatible **for that native plugin**. A separate CLI/MCP/skill would need its own evidence row, not inherit V1 rejection. |
| Vestige | V1 MCP row with author-tested exact host 1.16.2 and unknown requirement; V2 MCP config source scope, no runtime floor. Neither becomes native plugin support. |
| [Oh My OpenCode guide](preview/edition-guides.md#edition-plugins-oh-my-opencode) | Historical 4.19.4 V1 plugin adapter, reviewed 5.1.184 Ultimate dual V1/V2 source (two generation rows, no claimed floor), separate standalone Native edition with host not-applicable. One stable listing ID only. |
| OpenChamber | Historical 1.24.2 V1 SDK/CLI source and current 2.12.0 V2 external client: host >=2.2.4 within V2 and bundled dependencies 2.6.7, different observations. Both generations navigable without representing one interchangeable binary. |
| OAK | Historical v1.7.1 interval >=1.14.41 <2.0.0, current v2.0.0 >=2.6.0 <3.0.0 with recommended 2.6.7. Author reports boundary tests, not independent runtime. |
| OpenCode Light Themes | Legacy palette V1 format; V2.6.7 source migration path, not proven native V2 theme format or visual fidelity. Exact reviewed host source is a known scoped point, not necessarily a requirement/minimum. |
| Clawmetry | Tagged legacy SQLite beta adapter V1, V2 unknown. Merely detecting installed OpenCode executable cannot establish V2 database ingest. |
| Generic external utility with no OpenCode evidence | Unknown generation, unknown status; no automatically populated V1 or V2 support and no auto-delete. A standalone product edition explicitly not an OC integration is not-applicable and cannot generate support. |

Evidence for these examples is preserved in the complete existing [assessment batches](../maintenance/assessments/) and [edition overlay](../maintenance/presentation/editions.json), including exact source revisions. No source claims invented or newly verified here.

## 3. Derived views and data ownership

1. YAML/registry v1 remains the contributor source and backward-compatible discovery feed. Claims and compatibility judgments are not conflated: future author claims have their own source revision/evidence and are not accepted into trusted assessment automatically. Reviewers record their own evidence with immutable identity and time; changes to source package/repo/edition invalidate only the matching reviewed row, not historical facts.
2. Current v1 overlay remains in use until approved conversion. Machine projection from proposed scoped rows would output an **optional new file** (suggested `dist/compatibility-v1.json`, envelope version independent of reviewer schema version) joined by exact `type/productId/repoUrl` and source registry digest. It contains explicit generation/state/surface/edition, distribution + host requirement/evidence status, safe reviewed scope and pinned evidence references. No author raw installation commands, private reviewer notes, raw contributor markdown, inferred package installation links or implicit floor. Export deterministic sorted keys, exact source/assessment snapshot digests and explicit as-of; no mutation of existing flat array.
3. Derived current V2 navigation requires a source-reviewed/runtime-tested supported V2 row for a relevant *current or explicitly experimental scoped* edition under the existing lifecycle rules. Unknown or author-only records do not qualify merely by submission text. Unsupported remains scoped; conflicting evidence on same exact row requires re-review, not a silent “supported”. Historical rows remain visible separately. No requirement for current V2 support as a condition of preserving useful V1 material.
4. V1/V2 index links listing IDs with at least one reviewed support row in each generation. Distinct editions/surfaces are labelled explicitly; this is never “both supported by same installed package”. Non-applicable standalone and unknown generation do not supply support flags. Keep independent lifecycle status and provenance/risk review as separate axes. No broad safety or compatibility certificate.
5. A consumer asking “works with my host version?” needs the exact edition, distribution, surface and evidence matched separately. A generation-only row means scope known, specific version fit unknown; a bound match means source requirement satisfied, not independent runtime verification. Null and absent are never auto-“compatible”. An unknown compatibility row has no machine-install recommendation. Project-package versions cannot be compared against OpenCode host versions. A preview/prerelease survives as an explicit limited caveat, not stable parity.
6. Current consumers must retain existing property names/types/order and omitted fields. `minVersion` is historical submission data (do not synthesize, delete or repurpose it); future corrections of legacy values are ordinary reviewed source PRs. The sidecar adds a versioned opt-in join, not a replacement for `dist/registry.json`. Consumer gets an explicit failure/unknown on absent or mismatched sidecar (including source digest, identity, unknown schema version); it must not use stale evidence as current or destructively rewrite catalog identity.

## 4. Migration plan and necessary acceptance tests (not implemented)

- **Gate A — agree semantics.** Review vocabulary, which surfaces matter, release/edition identity and interval semantics, evidence levels and claim-vs-review separation. Obtain owner/maintainer approval. Keep today's YAML, v1 schema, current preview, existing assessments, source generator and public artifacts unchanged until approved.
- **Gate B — additive offline prototype only.** Implement strict bounded schema and a pure projection for new sidecar using existing safety helpers and exact pinned data; no new dependencies unless separately reviewed. Strict field allowlist, finite row/evidence sizes and enums, literal safe renderer, validated URL syntax (not link trust), immutable input digest and stable canonical key. Require one identity-level record per catalog ID, unique scoped integration IDs, concrete edition/distribution/surface/host identity for reviewed nonunknown claims, explicit upper/lower interval logic and evidence basis. Reject unmatched evidence references, URL/identity mismatch, future observation time, host-version vs package-version confusion, unsafe links, malicious Markdown, duplicate rows and unknown schema. Do not infer exact runtime from package publication. Fail closed on partial/duplicated/invalid inputs. Keep old outputs byte-identical.
- **Gate C — bounded hand-curated pilot.** Start with the examples above (all four legacy minima, edition/evidence/mixed-scope cases, and unknown). Review every translated field against pinned source; do not parse prose, install submitted code, automate migration based on tags/stars, or backfill unreviewed “unknown”. Include unsupported source scope and historical cases. Until translated, a record has explicit unknown machine bounds and existing v1 human assessment remains authoritative; no mass default. Require 200 stable IDs preserved, no duplicate canonical row, all 112 current dual links and currently known grouping preserved unless separately reviewed and explained.
- **Gate D — regression + downstream checks.** Fixtures: generation-only not a universal range; null bound not inferred; inclusive/exclusive and equal/inverted boundaries; next-major exclusive only; exact prerelease and unsupported arbitrary range; SDK caret not host bound; author test/recommended not min; current vs historical releases; external MCP/ACP/file-only not native plugin; generic utility unknown; explicit standalone N/A; current unsupported vs independent other surface supported; source tag not published artifact; unmatched pin/repo mismatch; literal escaping and unknown schema fail closed; deterministic byte output under permutation; unchanged registry IDs, all 200 details, 112 dual links and eight preview files. Compare exact legacy public README/registry bytes/digests and opt-in sidecar stable joins. Actual live host/runtime checks remain separate approved scoped work.
- **Gate E — consumer migration/rollback.** [Named downstream check](DOWNSTREAM-COMPATIBILITY.md) shows pre-existing opencode.cafe parser/type/install mismatches; live deployment not verified. Do not change plural type values to singular, normalize the five existing punctuation/digit IDs, invent 178 missing installation values or alter README tables solely to fit the old parser. Confirm actual downstream consumers with maintainers; provide sample opt-in sidecar parser fixture/adapter only if requested, with explicit crosswalk and no silent data loss. Test stale/absent sidecar fallback and unknown schema. Publish new sidecar only through separately reviewed trusted generator/publisher path after security and editorial gates; keep old registry path stable. On error, remove the new opt-in artifact or revert that change, retain old outputs and reviewer evidence. No force push, no active workflow or permissions changes in this design.

**Design checkpoint:** the current schema semantics and four legacy fields were cross-checked against immutable registry/source/assessment blobs and the exact 200-ID join. This is a document proposal; no candidate parser/projection code or migration was run and there are no new compatibility/runtime test claims. The eight-page preview and current catalog remain unchanged. Owner/maintainer decisions and implementation tests above remain pending. 
