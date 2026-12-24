# eVoyce design review — R2

This branch contains the latest eVoyce mockup, 104-feature catalog, roadmap, and review instructions. R2 includes the Roundz-inspired employee experience expansion. It supersedes the earlier R1 review ZIP for design review.

## Open the mockup

Download/clone this branch and open [mockup/evoyce.html](mockup/evoyce.html) in a current browser. GitHub's file viewer shows HTML source; it does not execute the application. No npm install, backend, or external icon service is required.

If your browser requires a local server, run this from the repository root:

```sh
python -m http.server 8765 --directory design-review
```

Then open `http://localhost:8765/mockup/evoyce.html`. The app is inside an iframe. The mobile product is 390 × 844 and adapts down to 320px. The Desktop administration preview expands into a PC workspace. Browser automation may need the iframe's content frame; measure the actual phone element rather than assuming its width matches the outer browser window.

The mockup starts as Alex Chen in Employee mode, Community → Challenges. Leaders can switch presentation modes through the phone drawer. **Preview as**, **Connection preview**, **Preview a call interruption**, and the Mobile/Desktop buttons outside the phone are review controls, not proposed end-user navigation. An interruption preview pauses simulated capture; it does not place/detect a real call. The connection control only demonstrates pending/sync behavior for the new employee forms.

Reload to reset fictional in-memory records. Keep the same browser session while switching people within a multi-person workflow. No real audio, notifications, purchases, or patient/employee integrations occur.

## Read in this order

1. [Confirmed baseline and sample-policy boundaries](product/product-baseline.md).
2. [Feature catalog](product/evoyce-comprehensive-feature-catalog.md) and [roadmap](product/evoyce-product-roadmap.md).
3. [Employee experience specification](product/evoyce-employee-experience-spec.md) and [participation/rewards specification](product/evoyce-employee-participation-spec.md).
4. [Walkthrough guide](product/evoyce-prototype-guide.md).
5. [24 shared scenarios](review/task-scenarios.md), [findings format](review/findings-template.md), and [scorecard](review/scorecard.csv).

The [backlog CSV](product/evoyce-feature-backlog.csv) uses the same 104 feature IDs. [Source fragment](mockup/evoyce.fragment.html) is supplied for targeted inspection; open the complete HTML for execution. Avoid pasting the standalone export's bundled icon code into an LLM context. Start with the docs and browser evidence, then inspect source selectively.

## Independent reviews

- [Claude: workflow completeness](prompts/claude-workflows.md).
- [Google Antigravity: mobile interaction and usability](prompts/antigravity-mobile-usability.md).

Both reviewers use this same snapshot, scenarios, severity rubric, and findings format. Keep their initial reviews independent. The role split is a review strategy, not a claim about inherent model capabilities. These are read-only reviews; mutate only the fictional app session to exercise workflows. Do not edit product files, commit/push changes, submit issues/PRs, contact people, or invoke real operational systems. Local report/screenshot artifacts are permitted.

Return the reports as `claude-review.md` and `antigravity-review.md`, with finding IDs `CL-001…` and `AG-001…`. Record the reviewed branch/commit. Then use the [synthesis prompt](prompts/synthesis.md) to compare, deduplicate, and prioritize the findings. Agreement alone does not establish a defect; prefer reproducible user impact.

## Product boundary

Every operational workflow belongs on Android/iOS phones: rounding, cases, safety huddles, actions, contributions, nominations, review/approval, and rewards. The PC portal handles administration, content/policies, configuration, and reporting. Patient rounding is patient experience/service recovery, not clinical assessment/documentation.

This package is a browser design prototype, not a deployable native Android/iOS build or a production implementation. It contains 45 mobile sections (two are hidden legacy compatibility shells) and 17 PC sections. Authentication/server authorization, durable data/audit, actual recording/AI, EHR/HRIS, OS push/deep links, production offline storage, and reward delivery remain roadmap work. Do not count those known boundaries as newly discovered prototype UI bugs; do flag misleading completion/privacy/delivery claims or missing states that prevent useful review.

## Snapshot and export notes

[Snapshot manifest](validation/snapshot.json) records source identity, file hashes, screen inventory, and export adaptations. [Validation notes](validation/local-checks.md) distinguish earlier source checks from checks performed on this standalone export. Local browser checks do not replace actual Android/iOS, assistive-technology, privacy/security, or user testing.

The export uses locally bundled Lucide icons, native supplementary hover titles, and a clean initial state on reload. Host-only design controls are absent; product controls remain. No automatic cross-session restoration is claimed. All people, patients, outcomes, balances, policies, and dates in the demonstration are fictional or illustrative. The demonstration reference date is October 30, 2026; it is not the package build date.
