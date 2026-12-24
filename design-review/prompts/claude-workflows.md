# Claude — workflow completeness and service design

Review `bamzeez/Roundz`, branch `codex/evoyce-design-review`, package `design-review/`, snapshot R2. Record the exact commit you reviewed. Your role is an independent product workflow and service-design reviewer. Find missing steps, unclear responsibilities, contradictory rules, unsafe visibility, false completion, and recovery gaps. Propose concrete, minimal improvements.

Read `design-review/README.md`, `product/product-baseline.md`, the feature catalog and roadmap, both employee specifications, the walkthrough guide, `review/task-scenarios.md`, and `review/findings-template.md`. Open `mockup/evoyce.html` when your tools permit. Paths after the first are relative to `design-review/`. Inspect source selectively; bundled icon code is not useful review context. If you cannot execute the mockup, state that and mark interaction tasks Not tested.

Evaluate all 24 shared scenarios. Emphasize:

- Patient/employee/clinician/group distinctions, reporting relationships, Hospital → Ward → Nursing unit, employee calendar-month cadence, and one leader visit per inpatient stay shared across responsible unit leaders. Nonclinical leaders have no patient-rounding duties.
- Preparation → consent → typed/dictated/listening capture → review → assignment → acceptance → completion → independent verification. Ensure changing input method preserves work and routing has an honest receipt.
- Grievance/workplace concern classification, protected/conflicted routing, acknowledgment, investigation, response approval/delivery, closure/reopening, and safe reporter updates.
- Huddle carry-forward, tier escalation with receiving acceptance, readout/readback, and actions that outlive meetings.
- Issue/theme → challenge → proposal/refinement → reasoned assessment → measured pilot → implementation → independent verification → contributor credit and source outcome. Test unsuccessful and unselected paths.
- Team profiles, identified team-service feedback and responses, separately approved public themes, recipient-aware recognition, independent nominations, versioned optional learning, actionable Inbox, and contribution history.
- Points versus spendable credits, transparent pending awards, caps, duplicate retries, stock/budgets, reservation/cancellation/approval/fulfillment, and fairness across shifts/teams. Private reporting and feedback volume must not become reward targets.

All end-user operations belong on Android/iOS phones; PC use is administration/reporting. Preserve the established compact visual language and mode-aware navigation. If you challenge a confirmed preference, identify it and justify the smallest change. The catalog specifies the target product; the mockup demonstrates representative workflows. Separate an observed defect, requirement gap, optional improvement, and known production boundary. Do not present a missing backend, real recording, push delivery, native binary, durable storage, or external fulfillment as a newly discovered UI bug. Misleading claims or incomplete illustrative journeys are valid findings.

Keep this first review independent from Antigravity. Review only: do not change product files, implement a redesign, install dependencies, commit/push, or create issues/PRs. You may exercise the fictional session and create local review/screenshot artifacts.

Return Markdown with IDs `CL-001…`, the 24-task scorecard, and at most ten leading findings. For each give severity P0–P3, observed versus inferred evidence, persona/mode/screen/state, reproduction, user impact, smallest proposed change, acceptance check, catalog/release IDs, and confidence. Include three strengths to preserve, at most five material product questions, and three to five changes for the next iteration. State browser/device/testing limits honestly.
