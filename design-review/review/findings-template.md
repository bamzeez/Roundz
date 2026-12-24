> R3 note: preserve the independent R2 reports. Apply the comparison rubric below to the frozen R2 baseline first, then record R3 corrective status separately using `review/claude-disposition.md`. Never rewrite original findings as though their authors rescored R3.

# Required review format

Reviewer: Claude / Google Antigravity

Snapshot: eVoyce review R2

Evidence inspected: list HTML, screenshots, documents, viewport sizes, and themes actually inspected. State whether the interactive app was executed. Include any loading, browser, or tool limitations.

## Overall assessment

Give a short judgment of readiness for the next design-validation round. Identify the three most important user problems and three aspects worth preserving. This is prototype design readiness, not a production/security certification.

## Scenario coverage

Complete the 24 scenarios in `task-scenarios.md` and the supplied scorecard. Use Complete / Partial / Blocked / Not tested. Add Known prototype boundary separately when applicable. Record the actual persona, mode, state, device width, theme, and source of evidence. Do not mark an interaction Complete from a screenshot alone.

## Prioritized findings

Use IDs `CL-001…` for Claude and `AG-001…` for Google Antigravity. Lead with at most ten findings; place additional useful findings in an appendix.

| ID | Severity | Type | Scenario / screen / persona | Evidence and reproduction | User impact | Proposed smallest change | Acceptance check | Feature IDs / release | Confidence |
|---|---|---|---|---|---|---|---|---|---|
| CL-001 or AG-001 | P0–P3 | Observed issue / Requirement gap / Design improvement / Known boundary | Txx + screen/state | Actual steps, labels, screenshot filename or inspected source | Who struggles and why | A concrete edit or behavior | Observable pass/fail result | Catalog ID or Unknown | High / Medium / Low |

For each important finding, expand the table entry with:

- Expected behavior versus what you observed.
- The affected starting and return states, not just the destination screenshot.
- Whether the recommendation conflicts with a confirmed requirement and, if so, why that tradeoff is justified.
- Whether the missing capability is planned in the roadmap, omitted from the design, unclear, or simply outside prototype scope.
- Any dependency, new role/policy decision, or cost of the proposed change.

## Severity rubric

- **P0 — blocking:** a core illustrated task cannot be completed, a state falsely claims completion/verification, or an observed visibility failure exposes protected content. A known absence of production infrastructure is not automatically a P0 prototype defect.
- **P1 — major:** a task is possible but has substantial confusion, missing ownership/recovery, inconsistent state, or an inaccessible essential action.
- **P2 — moderate:** avoidable navigation, comprehension, density, hierarchy, or form friction with a viable path.
- **P3 — polish:** a localized visual/copy consistency issue with limited effect on task completion.

Evidence confidence: High = reproduced interaction or directly visible state; Medium = strong static evidence with a stated assumption; Low = hypothesis requiring testing. Do not label subjective taste as an observed usability failure.

## Completeness and open questions

List the most important missing or ambiguous user journeys, using feature IDs. Ask at most five material product questions. Separate confirmed requirements, proposed policy defaults, and implementation limitations.

## Recommended next iteration

Choose three to five related changes with the greatest expected benefit. Explain how to validate them with users and identify any changes that can be evaluated together. Preserve the product's mobile-first scope and established design language. Do not rewrite the mockup or expand the product scope during this review.
