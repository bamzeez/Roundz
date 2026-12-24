# Google Antigravity — mobile interaction and usability

Review `bamzeez/Roundz`, branch `codex/evoyce-design-review`, package `design-review/`, snapshot R2. Record the exact commit you reviewed. Your role is an independent mobile interaction and usability reviewer. Determine whether hospital employees and leaders can understand and complete their work comfortably on phones, and whether PC administration is coherent.

Read `design-review/README.md`, `product/product-baseline.md`, the feature catalog and roadmap, both employee specifications, the walkthrough guide, `review/task-scenarios.md`, and `review/findings-template.md`. Paths after the first are relative to `design-review/`. Run `mockup/evoyce.html` in a browser if available; there is no application build or dependency installation. If needed, from the repository root use `python -m http.server 8765 --directory design-review` and open `http://localhost:8765/mockup/evoyce.html`.

The application lives in an iframe. Outside-phone persona, connection, call-interruption, and Mobile/Desktop controls are a review harness, not end-user UI. Use a clean reload for unrelated tasks; preserve the browser session for multi-person scenarios. Do not interact with live operational services. If browser tools are unavailable, use source/document evidence and label unexecuted interactions Not tested.

Evaluate the same 24 shared scenarios as Claude, independently. Emphasize:

- Phone rendering at actual 320/360/390px widths and roughly 844px height, light/dark appearance, compact lists/cards, long labels, typography/alignment, focus/labels, non-color cues, and approximately 44px effective targets. Measure the phone element; the outer document can include preview margins.
- Scan speed on Manager Today, My Team, Needs your input, Inbox, and Progress: can users identify the next action, owner, due/next update, audience, and status without decoding competing badges?
- One-handed navigation, mode-aware footer and +, contextual Back, detail/source return, and retained team tab, search/filter/scroll, drafts, and lesson position. The right drawer deliberately occupies about half the phone and stays open until X; any proposed change must explicitly justify challenging that preference.
- Forms and likely keyboard obstruction; employee/clinician/group selection; Hospital/Ward/unit/stay context; preparation brief; compact prompt carousel; typing/dictation/listening continuity; pause/review; and recoverable draft/transcript sheets.
- Discovering and contributing to relevant problems; understanding assessment, pilot, verification, feedback response, nomination decision, lesson completion, awards, and reward reservation/fulfillment. Test empty, pending, denied, failed, out-of-stock, and review-required states.
- Recipient privacy/showcase choices, safe notification previews, readable point/credit history, and feedback-to-approved-theme boundaries. Assess understandable UX; do not claim browser demonstration checks establish production security.
- PC portal at about 1024–1440px: organization/prompts/cadence, team/recognition/learning configuration, and reports. Operational reviews/approvals must remain possible on phones.

Capture a small set of annotated screenshots for your most important findings if your tools support it. Distinguish directly observed behavior, inferred mobile risk, subjective preference, missing requirement, and known prototype boundary. Desktop emulation is not proof of actual iOS keyboard/VoiceOver, Android Back/TalkBack, recording lifecycle, push, or native deployability. Identify the exact physical-device tests still needed. Preserve the established visual language and useful compactness; avoid a generic replacement dashboard or new permanent navigation tiers.

Keep the first review independent from Claude. Do not edit product files, implement fixes, install dependencies, commit/push, or create issues/PRs. Local reports/screenshots and fictional-session interactions are permitted.

Return Markdown with IDs `AG-001…`, the 24-task scorecard, and at most ten leading findings. Each finding needs severity P0–P3, persona/state, actual viewport/theme, evidence or reproduction, user impact, smallest design change, acceptance check, catalog/release IDs, and confidence. For the top three interaction/layout changes, explain exactly what moves or changes; an annotated sketch is optional. Include three strengths, at most five questions, three to five next-iteration changes, and honest execution limits.
