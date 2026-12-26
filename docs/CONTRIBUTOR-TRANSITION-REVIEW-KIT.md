# Contributor transition and reviewer kit — draft for maintainer approval

**Proposed only.** Companion to [maintainer policy](MAINTAINER-POLICY-PROPOSAL.md) and [New Year sign-off](NEW-YEAR-MAINTAINER-SIGNOFF.md). Draft for the maintenance branch; not an active rule, contributor notice, GitHub permission change, workflow activation or publication.

## 1. Short public transition notice (copy only after approval)

> We're refreshing Awesome OpenCode for V2 while keeping useful V1-only projects accessible. We owe contributors who have been waiting an apology: the backlog is on us, and an old submission date does not mean a project is obsolete.
>
> Please update your existing PR, where needed, with the canonical upstream source, the OpenCode version/edition and integration it supports, a pinned release or source link, and concrete setup and permission/data-flow details. V1-only projects can remain in the legacy catalog. Unknown compatibility will be marked honestly; a listing isn't a security or runtime guarantee.
>
> We'll prioritise well-evidenced submissions, and only apply agreed eligibility criteria and exceptions. If we make a backlog transition, updates will be welcome until **[date, at least 14 calendar days after this notice is actually published] (UTC)**, with holiday extensions when appropriate. There will be no automatic age-based rejection or mass stale closure.
>
> Where a specific decision is made, we'll explain why and how to request reconsideration on the same PR. Evidence-backed corrections and focused volunteer reviews are very welcome. Thank you for helping keep the directory useful.

**Before posting:** confirm policy choice/exception lane, reviewed public catalog and guide links, actual publication date, date calculation and approved location. Do not publish a placeholder date or imply this notice itself authorizes closure. If policy or public guide isn't ready, hold the notice.

## 2. Submission evidence checklist (proposed companion to existing PR template)

The current [PR template](../.github/PULL_REQUEST_TEMPLATE.md) already covers name/category/format, public/accessibility, maintenance and uniqueness. Keep that, and add evidence in the PR body rather than adding unsupported YAML fields.

- **Upstream identity:** canonical repo URL; package/release URL, tag/version and commit if known; disclose hosted/service portions and whether you're a maintainer.
- **OpenCode support:** V1 / V2 / both / unknown; exact host version(s), surface (native plugin, TUI, portable skill, MCP, external client, integration, theme), supported edition; source/manifest/docs links and reproducible scoped setup. An external skill or MCP is not a native plugin. Only set existing optional `min_version` when evidence establishes a lowest working release.
- **Evidence type:** documented, source-inspected, author-tested, independently smoke-checked or unknown. If claiming a test, include host/version, package/revision, test environment, what passed and limits; don't ask contributors to expose real credentials or private data.
- **Permissions/data:** normal installation and background processes; files/session/credentials; external destinations; local versus hosted processing; irreversible, paid or third-party actions; consent and failure behavior. State none/unknown explicitly rather than imply full safety.
- **Why list it:** useful OpenCode-specific job, known overlap or replacement if applicable. If outside ordinary eligibility, describe distinctive value and why it merits the agreed exception lane. This request is not a guarantee of acceptance.

## 3. Copyable reviewer record (one exact PR head, or one catalog correction)

```text
PR / entry ID:
Observed UTC date:
Exact PR head / current base / upstream revision:
Reviewer and lane: ordinary / enhanced / catalog correction / generator
Intake: trusted validator [result, exact inputs]; canonical ID/repo [result]
Eligibility: age / traction / maintenance [dated evidence]; exception proposed?
Compatibility: V1 [state + link] | V2 [state + link]
Edition/surface; package vs source vs runtime; observed host versions:
Evidence level(s): docs / source / author-test / independent smoke / unknown
Data/permissions/provenance: known boundaries / unknowns / enhanced review:
Disposition proposal: next review / needs update / hold / duplicate / retired / correction
Specific reason + links:
Re-review path / unresolved question:
Contributor credit and reply draft (unsent):
Approval and exact action: NOT APPROVED / NOT APPLIED
```

**How to use:** format/canonical check does not prove behavior. Keep V1 and V2 independent, version-specific evidence separate from published-vs-source provenance, and compatibility separate from safety. A reviewer can identify missing evidence, not silently approve/merge a PR. Use [review index](PR-REVIEW-INDEX.md) and ledger schema; don't overwrite an earlier reviewed head, append a refresh and recheck exact source/state. Where evidence is insufficient, preserve unknown. Ordinary routine cases need trusted validation and maintainer review; high-privilege or ambiguous behavior needs the agreed second reviewer or specifically recorded owner decision. No real provider keys, accounts, third-party scripts or paid tests. Any later credential-free isolated runtime pilot is separately scoped/approved.

### Specific contributor reply shapes

Use the relevant one, personalized with actual dated facts and credit (not a boilerplate reason applied in bulk):

| Reason | Unsent reply shape |
|---|---|
| Eligibility | Sorry this waited. Under the agreed rule, [criterion + observed date/evidence] is not currently met. This is not a finding that the project is unsafe or abandoned. [Update/exception route] on this PR. |
| Capacity | Sorry this waited; we have not had time to review [specific scope]. We have not rejected the project on its merits. [What would help / next review path]. |
| Proven duplicate | Sorry for the delay. [Pinned canonical entry or PR] covers the same [identity/edition], as shown by [evidence]. We'd like to preserve your contribution with credit there. If the projects differ materially, please explain the distinction on this PR. |
| Proven retired/replaced | Sorry this waited. [Pinned upstream retirement or replacement evidence] supports [scoped disposition], not a judgment on the project. Please share evidence of an active release/edition if this has changed. |
| Compatibility or risk uncertainty | [Specific evidence already found]. Could you clarify [one or two concrete missing boundaries]? We'll re-review with that evidence. Unknown is not unsupported or malicious. |

Do not close while the proposed transition update period is running, solely for silence/age, or merely on unknown V2. A post-notice decision still needs per-case evidence, explicit approval, refreshed exact head/state, and a recorded verified result. Where the PR remains open, ask for updates there; if later closed with authorization, invite a re-review comment on the same PR so the original discussion/credit remains accessible. A new PR is optional when genuinely needed, not a mandatory restart.

## 4. Volunteer review menu (role-free)

**Proposed call:** Help with one focused evidence task, not a claim to review every submitted project. Choose an existing PR; coordinate in that already-public PR for non-sensitive review evidence, or submit an ordinary catalog correction PR.

- **Compatibility triage:** exact release/source and V1/V2 surface, no installs needed. Use the reviewer record above.
- **Catalog gardening:** canonical link, moved repository, edition, category, stale description or legacy pin; use YAML PR, not generated README.
- **Domain review:** one scoped feature (MCP, TUI, native adapter, skills, SDK); document permissions, data path and unresolved claims. Don't scrape, invoke endpoints or run submitter scripts.
- **Specialist review:** ask maintainers for a scoped sensitive review when an approved private channel exists. Public findings should never expose secrets, private data or actionable vulnerability details.

No new role/permission is needed. No authority to close/reopen, merge, publish checks or manage settings is granted by a volunteer review. Credit evidence and corrections; maintainers own publication/PR decisions. No invitations, role changes or public call have been sent.

## 5. Reporting sensitive security concerns (private path pending)

The exact branch has no `SECURITY.md` or security reporting issue template; current private vulnerability-reporting availability has **not been verified**. Do not invent an email, private inbox, advisory path or direct message route. Before publishing a reporting section, maintainers must confirm or explicitly enable a private reporting mechanism and designate its recipients/backup, verify it using a safe dummy report if separately authorized, and publish the verified path and response expectations. Do not ask a reporter to post exploit details or secrets publicly while this is pending.

**Proposed temporary guidance (until a private channel is verified):**

> For ordinary catalog corrections or non-sensitive compatibility evidence, use the existing relevant PR or repository issue. If a concern involves a suspected vulnerability, exposed credentials, malicious behavior or private data, avoid posting technical details, secrets, reproductions or affected private material in public. Private security-reporting instructions are pending maintainer confirmation; we will publish a verified route when available. A listing is not a security certification.

Once a private route is verified, replace the final sentence about pending setup with that exact confirmed route. Ask only for minimal scoped evidence (affected public listing/version, observed behavior, non-sensitive impact and date); do not request real credentials or access. Private handling, a reviewed warning/removal if warranted, and a factual public correction are distinct actions, and require their own approvals.

## 6. Maintainer release check

- [ ] Agree policy and pilot sign-off; confirm evidence/exception rules.
- [ ] Confirm actual transition notice date and deadline, guide links, and private-reporting setup; approve notice wording/location.
- [ ] Keep this kit inert until approved. Apply contributor template/guide changes separately, with approved exact diff.
- [ ] Review every proposed individual action with fresh head and reason; never infer authorization from the kit itself.
