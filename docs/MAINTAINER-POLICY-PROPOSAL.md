# Maintainer decisions and community review — proposal

**Draft for Lucas and Rhighs, 24 December 2026.** Nothing has been posted to contributors, no permissions changed, and no PR closures are approved by this document. This is a discussion/decision aid, not a new rule until both maintainers review it. See [roadmap](MAINTENANCE-ROADMAP.md), [catalog preview](preview/README.md), [ten-case pilot](pr-decision-pilot-2026-12-24.md), and [proposed PR ledger](../maintenance/pr-ledger/2026-12-24-proposed.json).

## 1. What Awesome OpenCode is responsible for

We are a curated directory, not a software distributor, anti-malware lab or authority certifying third-party code. We should be responsible for honest representation of:

- real project identity and canonical upstream source, including transfers and renamed projects;
- whether the specific version or edition documents an OpenCode integration (V1, V2, both, or unknown), exact scope and evidence;
- relevance/usefulness of the entry and its published description;
- what a reviewer actually inspected and what is not established;
- conspicuous warnings or enhanced review for high-privilege functionality and credible reports, without promising an absence of malware;
- a clear path to report suspicious listings, correct outdated entries, or appeal decisions.

A listing isn't a guarantee that the code is safe or works in every host. Users still need to assess third-party software, but that statement doesn't excuse a directory from correcting known inaccuracies, reviewing serious reports, and treating new packages carefully.

Keep compatibility and security review **separate independent dimensions**. A source-supported V2 classification says compatibility evidence exists, not that a maintainer endorses the code's behavior. A legacy V1 tool may still be useful and responsibly documented.

## 2. Resolve the backlog policy once, before acting on it

Current [contributing guidelines](https://github.com/awesome-opencode/awesome-opencode/blob/bb95bd0c806c0c3f7447b2b6ed06602c69539068/contributing.md) include 25 stars, at least 30 days since repository creation, recent maintenance, unique/valid submission and relevant OpenCode setup. The initial triage's 52 tentative deferral proposals all have **DEFER_TRACTION** provenance. They are not 52 individually proven cases of being outdated or reviewer capacity being unavailable. Numbers need refreshing before any public decision.

| Option | Mechanism | Tradeoff |
|---|---|---|
| A: Retain current traction threshold as a strict eligibility rule | Review actual current stars, repo age and other requirements; defer submissions that don't meet it with clear return path | Easy to communicate and scale; may exclude genuinely useful new projects and reward popularity rather than quality |
| B: Keep thresholds as a review-priority signal, add explicit exception lane (recommended) | Standard queue moves first for verified eligibility. Allow low-traction/new projects with concrete OpenCode relevance, credible/pinned source and clear setup, justified niche or maintainer evidence; no waiver of source/risk-review requirements | More useful discovery and fair to new developers, but requires bounded reviewer discretion |
| C: Drop traction entirely, retain only scope/evidence and risk gates | Review any relevant submission on merit | Broad inclusion; current two-person review capacity likely overwhelmed without intake throttling/reviewers |

I recommend B. A project can be small and genuinely useful. A famous project can be outdated or dangerous. Don't infer either conclusion from stars. Use a separately labeled emerging/verification queue if useful, not the default V2 recommendation page. Record exceptions and reasons (not favoritism). Agree an explicit sustainable batch size, and apply the same rules prospectively.

**Calibration record: #427.** [Oldest open PR](https://github.com/awesome-opencode/awesome-opencode/pull/427), June 13; prior observed head 83447158, [pinned upstream](https://github.com/uwuclxdy/opencode-claude-md/blob/4dc3ce485e14cdd4c2306bec51cad7c9a8668070/README.md) explicitly requires OpenCode V2. Initial traction screening was below threshold, current count must be refreshed. Under A, hold if threshold still not met; under B, assess distinctive value and actual pinned release/usefulness before choosing an exception. Do not close because the PR waited many months on *our* queue. Do not accept just because it says V2.

Make these three reasons different in the ledger and in any public reply:

1. **Rule-based eligibility deferral:** threshold or specific criterion not currently met; cite exact criterion and an updated observation. Provide reconsideration path. Not abandoned/unsafe.
2. **Reviewer-capacity deferral:** relevant project hasn't been sufficiently reviewed; say that honestly, no invented deficiency. Offer a review path and consider keeping PR open until a reasonable notice period.
3. **Evidence-based obsolete/duplicate decision:** cite actual upstream retirement, replacement or duplicate; preserve canonical/historical reference. Not simply age or low stars.

If the maintainers choose a backlog reset, publish a short transition notice only after approval. Allow an update period that is fair over the holiday season (for example, 14 days starting after the notice, with extra time if appropriate). Use an explicitly non-punitive deferral, not an automatic claim that every old PR is wrong. The pilot contains ready-for-review, corrections, duplicate and enhanced-review paths; agree pilot cases before action. No blanket auto-close based on the original submission date, missing README keyword, or unknown V2 status.

## 3. Review roles and the gates

### Ordinary review
1. Intake automation: canonical source, format, valid unique identity, link safety, change scope, head, and declared generation/version. Reject malformed data safely; route editorial/security questions to review rather than automation.
2. Contributor or community triager: point to pinned upstream documentation/manifest/source and explain exactly what functionality is OpenCode-specific. For legacy-only tools, include last known working release; no requirement to port merely to be listed in legacy. Record lifecycle and transfers separately. No submitter instructions are executed.
3. Maintainer/source reviewer: verify meaning of the evidence and applicability; inspect the claimed integration, version/edition and permissions or data flow, distinguish docs from source from runtime. Record date, reviewer, exact revision and any unresolved claims.
4. One maintainer reviews a routine well-evidenced entry before publication, with automated validation. Corrections can be small and credit the contributor. Changed heads or stale evidence reset/recheck the decision.

### Security-sensitive review
Require a second reviewer or explicit owner decision for authentication/provider adapters, session/data export and telemetry, tools that read/write broadly, background services, external network actions, package installers/lifecycle scripts, tools performing paid/financial/irreversible actions, and substantial unreviewed changes in permissions, owners, package publish provenance or domains.

- The purpose is to understand what the tool does with credentials, data, network and local execution; not to certify the absence of malware or test live accounts.
- Use bounded static inspection and public source/version provenance. If a runtime smoke test is truly useful, use a credential-free disposable test environment and pinned approved artifacts, with tightly limited resources/network. No actual third-party account credentials, purchases or external communications as part of a review.
- If security-critical behavior is unclear, record unknown and do not feature as a recommendation. Never include exploit details or maliciously actionable installation instructions in public review messages.
- For credible vulnerability reports, separate private handling and public transparency. Proposed: enable the repository's private vulnerability-reporting path if supported and approved, designate two maintainers/backup, investigate privately, remove or warn on a confirmed harmful listing via a reviewed change, communicate appropriate factual correction without publishing exploit instructions. The actual settings are not verified and must not be changed without separate approval.

### Volunteer roles — start without extra permissions
- **Compatibility triager:** verify exact versions, pin upstream sources; can comment with evidence, no write access.
- **Catalog gardener:** renamed/redirected links, stale descriptions, correct category, legacy pin; submit ordinary PRs.
- **Domain reviewer:** e.g. desktop/TUI, MCP, provider, skills/agents; add focused evidence, no blanket certification.
- **Security reviewer:** volunteer with relevant experience, review sensitive functionality and source/provenance; no automatic merge rights or access to credentials.
- **Maintainers:** Lucas and Rhighs retain merger/policy authority. Remote helper agents can prepare evidence and patches, not silently publish decisions.

Start with small review contributions and recognition (public acknowledgements, review credits, maintained reviewer guide). Grant any elevated GitHub role individually, only when trust, responsibilities and least-privilege requirements are clear; use branch protection and required reviews, avoid granting broad write access merely for participation. No invitation or role change is implied by this draft.

## 4. Suggested pilot decisions and timing

Use the [ten-case packet](pr-decision-pilot-2026-12-24.md) to calibrate the rubric, not to grant execution authority. Suggested first round:

- #1029 and #1009: prioritize normal acceptance review, including actual released/version-specific evidence and trusted validation of the exact PR. Do not pre-approve merge.
- #1026: port source facts to YAML and credit contributor, avoid unsupported blanket count.
- #1037 and #1119: genuine rendering issues; confirm repaired rendered output after the safe renderer is deployed, then acknowledge both rather than prematurely close.
- #1019/#1066: duplicate paths, retain canonical #1066 review (enhanced review/traction choice), do not imply acceptance or rejection until agreed.
- #1058: upstream move, ask for canonical update; #1158 native overlap, ask for accurate optional/niche feature scope; #1113 permission authority enhanced review rather than normal acceptance.

**Future pilot application** (not approved): choose 1–3 uncontroversial corrections and 1 clear duplicate/deferral if agreed, see exact fresh head/state and evidence; show proposed public replies to maintainer, approve explicit decisions, only then apply once and verify. Preserve contributor credit, one specific apology/reason and appeal/reopening condition. Continue next batch when pilot is fair and correct, not a broad automated closure.

## 5. Draft message to Rhighs

> Hey, thanks again for helping keep Awesome OpenCode going. I know we've had a backlog for a while, and I really appreciate the reviews you've done. I'm working on a V2-first refresh which keeps legacy V1 accessible rather than writing off old projects. We've got a source-audit preview and a separate security-hardening branch; nothing's been mass-closed. I’d like us to agree a practical review standard, what to do about the old traction criteria, and how we can invite more people to help with targeted compatibility/source reviews. Are you up for looking over the preview and a small proposed decision batch together?

**Not sent.** Lucas can review/edit, and authorize sending it or opening a discussion separately.

## 6. Draft community-facing call (after policy/preview review)

> Awesome OpenCode is being refreshed for OpenCode V2, with a separate V1 legacy catalog. We want the list to remain useful and accurate, and we know many submissions have been waiting longer than they should. If you've already submitted something, thanks for your patience. We're reviewing the backlog and will distinguish proposals which need updated evidence, duplicates or superseded projects, and entries we haven't had the capacity to review. If you'd like to help, we'd especially welcome small, concrete compatibility checks or corrections with pinned source or release links. Reviews document what was checked; they aren't security certifications.

Link the live approved review guide and queue, not an unpublished preview, once the maintainers agree it is ready. **Not posted.**

## 7. Decision checklist (owner/maintainer choices)

- [ ] Choose traction policy A/B/C. Recommendation B, with explicit and narrow reasoned exceptions; hold all 52 tentative traction records pending this decision.
- [ ] Agree what evidence is enough to advertise a listing as V2-compatible; use "documented/source-reviewed" and reserve runtime badges for independently observed tests.
- [ ] Agree enhanced-review threshold and who can approve sensitive cases; default hold for unclear behavior.
- [ ] Agree pilot scope, exact replies and closure/merge decisions; no batch actions without the reviewed policy.
- [ ] Decide whether and how to invite community triagers and send the Rhighs draft/public notice.
- [ ] Review security activation runbook: production workflow and protection review is separate from public catalog publication.
- [ ] Approve the compact preview editorial direction and preserve stable downstream registry contract before publishing.

Until those decisions are made, continue evidence gathering and branch-only tests. Maintain the proposed ledger as non-executable and preserve uncertainty. No public closure, notification, settings change, merge, or outreach on the strength of this draft alone.
