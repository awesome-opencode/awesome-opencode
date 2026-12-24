# P2 trusted candidate-data validation — 2026-12-24

**Read-only technical verification, not maintainer acceptance.** All 21 proposed next-review candidates passed individually on a complete synthetic catalog derived from the reviewed maintenance tree, and all 21 also passed together in a synthetic combined catalog. This is not an actual live merge event, required GitHub check, approval, runtime integration verification, eligibility re-assessment or security certification. No PR action, contributor workflow, install, account call, media retrieval, repository data change or public deployment.

## Provenance and method

- Exact trusted source/data reference [3d246aaf42fd1bde02614ced8975e3c45fd7dd84](https://github.com/awesome-opencode/awesome-opencode/tree/3d246aaf42fd1bde02614ced8975e3c45fd7dd84). Existing isolated scratch checkout was a different commit, so do **not** infer checkout identity from its HEAD: instead, compared actual file Git blob hashes with the exact trusted tree, including **219** source/manifest/template/data files (all 206 YAML entries, their schema and category metadata, both package/lock files, trusted intake/worker/git-stage and utility modules, template). Exact hashes and path sets matched all 219. The unrelated preview test was absent in the scratch checkout; it was not loaded or needed for the candidate parser.
- The existing trusted dependency tree was present, not newly installed. Node v24.24.0, js-yaml 4.3.2, AJV 8.17.1, ajv-formats 3.0.1. Package-lock blob `66ae62e40fca61458a4b8d36d352e0c4abfb86b2`; verified every non-optional installed package manifest version against its lock entry (no mismatches). This is not a fresh full integrity audit of installed dependency bytes.
- Re-read each PR from GitHub's read-only REST API. All 21 currently open, exact live PR head equals original head-pinned ledger, one added YAML path, regular Git tree mode 100644. Fetched only each exact YAML blob at that head, then matched contents/file-list/tree SHA and recomputed Git blob SHA-1 from the UTF-8 bytes. No submitted code or fork tree checked out, no execution, external account, URL visits from candidate contents, no candidate package installs.
- Baseline via actual `allPaths` and `collect`, with regular file/no-symlink checks and full trusted path comparison. Synthetic individual dataset = 206 trusted YAML files plus exactly one verified PR YAML record; combined dataset = 206 + 21, only attempted after all individuals passed. Used actual trusted `catalogFromFiles`, `runWorker` restricted parser/worker/timeout/heap/byte limits, known schema, safe link validation, unique global product ID and canonical repository identity; `deadline()` per candidate. Rendered actual trusted README and registry in memory, never wrote public artifacts. Safe renderer output is intentionally different from presently published README; baseline registry is byte-identical in pretty form.
- This verifies exact-head data as a proposed overlay onto this trusted catalog. It does not verify GitHub's generated merge tree, event authenticity/ordered merge parents, live transport resource limits, required-check activation/permissions or branch protection. Individual data checks must be repeated after any source/head/base drift, and a real approved bulk landing needs the independent workflow/merge-event gate.
- Attempted 60 existing intake, Git staging and presentation tests in the attached read-only environment. **19 passed; 41 fixture setup attempts failed with EROFS on `/tmp` (26 Git staging, 15 intake).** No new full-suite pass claimed. In-memory candidate validations ran genuinely with actual Node and the actual worker subprocess, not a mocked parser; unlike fixture tests they needed no filesystem writes. Previously documented branch regression result 119/119 remains historical, not a rerun here.

## Results

| synthetic dataset | bounded YAML records | published IDs | bytes read | registry SHA-256 | rendered README SHA-256 |
|---|---:|---:|---:|---|---|
| trusted baseline | 206 | 200 | 106497 | `84521e19b3d543bd16bca388f99b1c7e5d9a4cb45c159858452a956fa371ac75` | `b36724e6863aae8240a06bdf3ea43c5ccb038b98345312f9359f2b5e435a5501` |
| all 21 together | 227 | 221 | 123058 | `f3556cc6342211bacff27ce2482ddfd10a87845eac0dae6cde9217e2a346f588` | `8dcaf769c8f09301fb79ce8bdf8d6a4d92b8d76e68acc57de72a3abdd3d095f7` |

Every single-candidate run validated 207 YAML records (201 publishable IDs) and rendered both artifacts; zero candidate failures, no identity collision. Combined overlay contains 227 records (221 publishable IDs), and validates global uniqueness across the entire catalog. Artifact hashes are evidence only, not generated files to publish. Six maintainer examples remain non-published.

| PR | exact open head | exact added Git blob | path | full-catalog result | IDs | bytes |
|---|---|---|---|---|---:|---:|
| [#427](https://github.com/awesome-opencode/awesome-opencode/pull/427) | `834471582f7229858e19419d5c718486f8ccf97e` | `7363e62a07a15ee84ef3f5e00e4f2053356216ed` | `data/plugins/opencode-claude-md.yaml` | PASS | 201 | 106953 |
| [#852](https://github.com/awesome-opencode/awesome-opencode/pull/852) | `1acddae864a49072475ef4acaab9aaa7e8827f77` | `9359e458acf03f01fdc5724d6ebbd32670a22054` | `data/plugins/opencode-scratchpad.yaml` | PASS | 201 | 107117 |
| [#1009](https://github.com/awesome-opencode/awesome-opencode/pull/1009) | `aa4e00b24fb7a4ae8317326af869d11e1465fd34` | `96bf5ef950367530b2c1f6a7bc4d4d6f39ced3ff` | `data/plugins/tokenjuice.yaml` | PASS | 201 | 107259 |
| [#1012](https://github.com/awesome-opencode/awesome-opencode/pull/1012) | `110635f468145b39171b093ff9bf68857cd39f3c` | `60e5eea3d82d01b41ba32ac419fe2552fb48007e` | `data/resources/proxmox-writing-style.yaml` | PASS | 201 | 106985 |
| [#1021](https://github.com/awesome-opencode/awesome-opencode/pull/1021) | `67eda1e32db896c67478129a3f21f905593be681` | `fe6d9f12f300d73d032bacf1853adcccf1183c07` | `data/plugins/opencode-pulse-ticker.yaml` | PASS | 201 | 107200 |
| [#1029](https://github.com/awesome-opencode/awesome-opencode/pull/1029) | `1786382c04bd02a587d4646a7958fb33f04ca0f9` | `545736cfc6ec221165e96fc29b056cb70003f30d` | `data/projects/opencode-sdk-dotnet.yaml` | PASS | 201 | 107090 |
| [#1033](https://github.com/awesome-opencode/awesome-opencode/pull/1033) | `de1ad657c9353b1e3e2c34481c77e03abacaa734` | `65ab347b2a9d2c34040c565d7fe8c8c61f787d0b` | `data/plugins/homie.yaml` | PASS | 201 | 106998 |
| [#1056](https://github.com/awesome-opencode/awesome-opencode/pull/1056) | `a2302d049d7109f66e7fbe39b4369a39bc6cd300` | `14a66052566692611055c273cf01d57b76a15208` | `data/plugins/prismantis.yaml` | PASS | 201 | 107447 |
| [#1061](https://github.com/awesome-opencode/awesome-opencode/pull/1061) | `956accfad25362f81d127a41afd85b8e6ce139eb` | `df6e3943c7465e1d3851516bcb4666785332c0b8` | `data/plugins/astronomical.yaml` | PASS | 201 | 107887 |
| [#1075](https://github.com/awesome-opencode/awesome-opencode/pull/1075) | `be151217b8511c1fc35fa4e457bc62dbf9862bc8` | `c9bf3d865d20eb1db6fe64c8d7a42e3880f2bd85` | `data/projects/novadeck.yaml` | PASS | 201 | 107014 |
| [#1087](https://github.com/awesome-opencode/awesome-opencode/pull/1087) | `ead21c985c47f54bdc10b031cf8496c018de7087` | `a1ded0aa468ff2a2d7c3b5bb6b08d6d986fbcb60` | `data/projects/archify.yaml` | PASS | 201 | 107241 |
| [#1111](https://github.com/awesome-opencode/awesome-opencode/pull/1111) | `c328deb9e7463ea0b9b871475e9fb8ada6693fe9` | `84b0b80cc1b4a448ac1c7eb9f68545cd68d23ab8` | `data/plugins/ai-agent-skills.yaml` | PASS | 201 | 107169 |
| [#1131](https://github.com/awesome-opencode/awesome-opencode/pull/1131) | `66f0f1ffa5923f4e68088424e9f5d02b61866102` | `cfcc7ab05e1e369ca40a0a581f834edd77001e49` | `data/projects/hyperframes.yaml` | PASS | 201 | 107264 |
| [#1134](https://github.com/awesome-opencode/awesome-opencode/pull/1134) | `abc92ed55bc399228db2c767cebcaa5622ca9428` | `487ca81ca979e0cdd5cef0d58cfc9df58e09be36` | `data/projects/cocoindex-code.yaml` | PASS | 201 | 108343 |
| [#1135](https://github.com/awesome-opencode/awesome-opencode/pull/1135) | `174a1d26dd77ed9b5ce7cc39a2bf703020e8fcf0` | `feb8c1dc4f787932f2acd3a6bd21b86d53900bfe` | `data/themes/one-dark-classic.yaml` | PASS | 201 | 107054 |
| [#1137](https://github.com/awesome-opencode/awesome-opencode/pull/1137) | `bba87c3e0f5d9f0788be6eecd306de3b44dd9a51` | `427f2e7c3c408cd374f900c74da0078ebf53454a` | `data/resources/microkit.yaml` | PASS | 201 | 107524 |
| [#1170](https://github.com/awesome-opencode/awesome-opencode/pull/1170) | `c8a7145c03bb8d086b5ea49d1c6c8343b4f2286f` | `2afdc172eb41041ab57309e1365af28155e5f2e1` | `data/projects/cherry-blossom.yaml` | PASS | 201 | 107235 |
| [#1195](https://github.com/awesome-opencode/awesome-opencode/pull/1195) | `40b563588d0c36a8e4532ae0452b7d0f73de1107` | `7c8b1b27df9b3929a42a3624420300d1c6a7c3ea` | `data/projects/anclav.yaml` | PASS | 201 | 107190 |
| [#1201](https://github.com/awesome-opencode/awesome-opencode/pull/1201) | `1dad07efbece109cee1555d2e346925f1abb4051` | `1d7dc00a8bf5a1f67c46a41e7c9f755c7f78e5ba` | `data/resources/engineer.yaml` | PASS | 201 | 107114 |
| [#1211](https://github.com/awesome-opencode/awesome-opencode/pull/1211) | `96c79dc4ecd2abb4e14965cda1f35546b4c834a1` | `6e3e6f863dd44f64d59af221f4894d1665776acc` | `data/projects/threadlines.yaml` | PASS | 201 | 107200 |
| [#1212](https://github.com/awesome-opencode/awesome-opencode/pull/1212) | `a6d06b58e7864204af15f4f1c39929f7652d1cbf` | `c48e72c433e555ff55fe79505cc96a62d760e14c` | `data/plugins/pr-sidebar.yaml` | PASS | 201 | 107714 |

## Eligibility and independent outstanding gates

Existing detailed decision index at the trusted source reference is the source of these policy/compatibility notes. No fresh upstream stars/age check or open-source policy decision occurred in this data-only pass. Six conditional emerging proposals (#427, #852, #1012, #1170, #1195, #1212) remain explicitly policy-gated and must not be grouped with unconditional approvals; #1075 is scoped legacy with enhanced risk review. The other 15 are **prior next-review proposals only**; all independent gates still apply. Eligibility and acceptance are not established by syntax or successful rendering.

| PR | review lane | existing flags | outstanding reason |
|---|---|---|---|
| #427 | Conditional emerging: policy gate | traction policy; V2 source; runtime unverified; enhanced boundary | V2-native source and author fixture support emerging review; instruction file/context boundaries require separate scrutiny. |
| #852 | Conditional emerging: policy gate | traction policy; V2 source; runtime unverified; beta API | Tagged V2 TUI v0.2.0 pins SDK/author-tested host 2.0.27; keep beta-version and storage scope explicit. |
| #1009 | Prior next-review proposal | tool output review; legacy evidence | Transparent version-specific evidence; preserve limits. |
| #1012 | Conditional emerging: policy gate | traction policy; portable skill; V2 source; V1 unknown; runtime unverified | Tagged portable style resource includes OpenCode instructions configuration supported in V2 schema, but host loading is unverified. |
| #1021 | Prior next-review proposal | package identity | Pulse TUI integration distinct from parent release; package identity outstanding. |
| #1029 | Prior next-review proposal | validation required | Strong current project candidate; trusted validation before acceptance. |
| #1033 | Prior next-review proposal | package identity | Homie V2 setup source; published npm identity and threshold recheck. |
| #1056 | Prior next-review proposal | pinned source | Prismantis v0.48.1 pinned subdirectory, explicit V2.2.5+. |
| #1061 | Prior next-review proposal | local provider | Astronomical V2.3+ local Apple Silicon provider; npm pin outstanding. |
| #1075 | Prior next-review proposal | enhanced review; legacy | Scoped V1.19.6 author fixture; enhanced review remains required. |
| #1087 | Prior next-review proposal | portable skills; v2 unverified | Dedicated OpenCode portable files, not runtime test. |
| #1111 | Prior next-review proposal | portable skills; v2 unverified | Scoped skills support; V2 not runtime verified. |
| #1131 | Prior next-review proposal | portable skill; media review; optional provider | Explicit standalone OpenCode skill; V1/V2 file scope; ordinary review only. |
| #1134 | Prior next-review proposal | scoped mcp; optional cloud embedding; source privacy | Explicit local stdio MCP and CLI; supported config both majors; optional cloud needs data review. |
| #1135 | Prior next-review proposal | legacy theme migration | Six legacy JSON themes fit V2 migration source/data schema. |
| #1137 | Prior next-review proposal | portable skill; project edits; dependency install | OpenCode-specific skill documented; portable V1/V2, review authorized dependency and project edits. |
| #1170 | Conditional emerging: policy gate | traction policy; runtime unverified; emerging candidate; V2 unknown; external ACP; license; write effects; provider scope | Tagged external ACP adapter is relevant despite 22 stars; clarify exact host edition, provider/cloud and project mutation scope. |
| #1195 | Conditional emerging: policy gate | traction policy; runtime unverified; emerging candidate; age only; dual source; enhanced review; credential boundary; remote control; license | 106 stars, age-only hold; legacy/V2 credential-layout source supports candidate status, not dual runtime or VM/host trust guarantees. |
| #1201 | Prior next-review proposal | legacy; portable skills | V1.18.18 documented skills-only test; V2 unknown. |
| #1211 | Prior next-review proposal | enhanced review; v2 external gui | Stable V2 floor 2.0.20 source and upstream test. |
| #1212 | Conditional emerging: policy gate | traction policy; runtime unverified; emerging candidate; V2 source; private data; credential boundary | Tagged V2-only TUI requires 2.2.6+ and authenticated GitHub CLI; legitimate niche candidate with private PR and action boundary review. |

## Individual rendering digests

| PR | registry SHA-256 | rendered README SHA-256 |
|---|---|---|
| #427 | `c0140635a114b7b679b221be2fa9566d54d124cafabf0e8c7c1bf682f59a89e7` | `8593ab31193994bde1fa85f737aff88416a0c24db8dc5bbd153a2bb0fc532a01` |
| #852 | `f0d97be2cce8188d4833adda9c928839925569aff0c6cc10f0f3c9bb3efe8225` | `0c18caacbe0f64f3b33f730a7ca47daebd45deee92f2d883293ea77930c4b6e4` |
| #1009 | `4aefdd2578846a87bfe9b7ee5c95280c9d2e0794bd23cd79891ac58234ff19ad` | `5576d852f9bbb089d8b9f29cd39bdd68e630bcb7e8a6cb333f8c3b4f85a1154b` |
| #1012 | `93fa38f4c985db89f707591a12a12ee8fc7bf9bd263263790f8d25267ba87dfc` | `d18ad2bb39543f32e517457fd989620650e80380c93a4b67753939f96588ddfa` |
| #1021 | `741644d6fe462e7ef2297fa2299164371586ee2246fefebef5c3ebf3afe8f9e5` | `3f325bc7a6856a7d5212d463f041281ddf3fca307a5cc3f4c2f153d0ef4cbf78` |
| #1029 | `b38cc594fb780d033a8a84c5ac75afdd317afdae5092fa56bb35604a1e419519` | `06534d30e50555e6903590c6251b2ccbe3917d0e59050d3ac4571322137b0304` |
| #1033 | `aca806cb67255ddb8190784426b536bed36e841862463579c7dad772a4acceea` | `7e1157b0f81d1486849b5c9e36f0f86bfde4d6f94d2db8131539bc1e56a3c498` |
| #1056 | `e739fbacf1d1731c75f374c4eda239b1be8d208ea67fc8192816ba88443df8e4` | `778323421e84f6c4086fd4e8b1d12c933a6f597cdd2b10a97445ea534ec33800` |
| #1061 | `524a46cc9e096902eb74381742cbe5f62682c1bd3efc38626b16f5f8c56f5eb2` | `d75d917f6b490f42ae475c427845410d547853447e953bd083d41a9ceeadd781` |
| #1075 | `6dd9e755380a766b2f44e9622f0bcc8dacdaccf90bb3d93c2880a2a6bc55ab82` | `f1e767cc7c8d9bc435af498f557e4a7f266460e5ef21ea90a1aa786c90caddc0` |
| #1087 | `4aca41c8fea7df1d45f9ddc195ec5e1edaaacc2f3ee146ae252e0030af203928` | `aef06fc6f3062f0fe0c0c56cf45fb284b0e616558a78d369105c86606f2bae31` |
| #1111 | `32db21f789bb409e62ecbc7ee612cde65be5c7fd37e924ad136e778f5f7b0e95` | `4c8b5de4ea70832e737f41e6f46b3a1cba02703d3ddbabd9ecfe81d6f3de9982` |
| #1131 | `cdd2f60de8461942e8da8cb3b5fbaa7e9d78033489f471cd60d6f09bb0f57321` | `6b4bb7ff258f269299dcd44b337696a55211a346e5a24a3e046fcd65afb3caf9` |
| #1134 | `995cb8d7a1ecddadbdd2409e4e9b74ccbc42ce75f7673ee482ad4570f7a2509c` | `ce298a4bd432202041fc9fa005fda9310fe329fa63053190e75ebc9ae4563208` |
| #1135 | `165505ad74541e81bd7129956bf93043b3998e3d8a0d6484a393f5be76ad6bd9` | `896cd0c0fee8a293c1ec6a419f120f1bd7762cf1012967ff289905c5fd81225a` |
| #1137 | `8dbff7bb62949d019ee5071132b2625c074f3e075519f7ee34b5b79c70331f0c` | `52c8d823302ec3cc80a802722462e2bdff1f594951cd2341067b20b4a4627f42` |
| #1170 | `08d70f66535ec06c29046935a100b6f375fd533874c281c354a3b190679be791` | `ea445d8daf66e91e33e7424eaf3ea9dd5a01304e28389a2cb47621c35ee9941c` |
| #1195 | `ff5cf7b39611f8e3b6f7c067e6c59a0c0cced9171c7b2bae1535fed49a2baa96` | `2b787deae0432ca8a835bc887736d9f8a4754cb3b468c04295bc3bf57be86a1d` |
| #1201 | `177e09cce44d9df21da7a32ca175e389cd0ed91e9f8dd01be0605923ac2af3d3` | `710ced53f93138bf5af45d1e8eac187e55c1c8bb3ad3c4d13aaaa206a6f3fb1a` |
| #1211 | `87b1b6a8ecd412ada0ea1b008b3b0180b6279109d536419ee2b09df96ee8c9e2` | `c435e37fc064c074c0f0903645e3c04d3c9cacefb67331a3c9fce90a45bc8ce7` |
| #1212 | `53c7e283b06cf4e12a1fd14a16d5a9f1ab0355622c319a7d8bc4a83e057dd3df` | `48ae45f7e13663e8608defcbe7806236e06dd2b63948645d6e35140df9fcdffd` |

## Follow-through

Proceed only to a bounded maintainer decision review, not automatic merge. Fresh head/base, identity, eligibility, release/source/version and authorization checks plus actual trusted merge-event/runner protection remain required. Legacy editions and conditional candidates retain their labels; no action on any public PR has been taken.
