# R3 validation evidence

This export was tested in headless Google Chrome with Playwright 1.62.1. [Snapshot](snapshot.json) records the source identity; the fictional reference date is October 30, 2026. R2 local source hash remained unchanged, and its remote branch was checked separately before/after publishing.

- [Primary regression](regression-results.json): 15 scenario groups reference all 21 Claude finding IDs. Transition tests mix real controls with direct fictional-model/harness interactions to isolate policy/state cases. They do not independently prove production authorization.
- [UI checks](ui-results.json): navigation scanned across applicable phone sections at 320/390px, with no internal horizontal overflow; actual theme preview/publication, signal creation and task completion controls exercised. The source inventory contains 45 phone sections; capture/review/context screens require prepared state and have dedicated workflow tests.
- [Supplemental checks](supplemental-results.json): real approved-nominee Inbox/result, bounded private-case delegation, issue suggestion, independent assessor/pilot-owner coverage and explicit-X drawer behavior.
- [Listening walkthrough](listening-results.json): actual patient context/person/brief, informed listening, prompt coverage, transcript sheet, reviewed save and cadence completion.
- Computed editable-field text is at least 16px; visible expandable/checkbox rows have at least 44px height. Case, review, action, listening and narrow Today screenshots were visually inspected during authoring. These are not a full accessibility audit.
- All checked exports reported zero uncaught JavaScript errors and no external runtime requests. Markdown file links resolve; catalog/backlog share 104 unique IDs. No native application, backend, secure storage, actual audio/AI, messaging, external reward delivery or integration was tested or implemented.

## Reproduce the browser checks

Install Node and Playwright 1.62.1 in your environment (`npm install --no-save playwright@1.62.1`; `npx playwright install chromium`). From the repository root, run the scripts below. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to an installed Chrome/Chromium path if you prefer; the default uses Playwright’s installed Chromium. Optional `EVOYCE_MOCKUP` selects a different standalone export. Results/screenshots go to `validation/run-results` by default; set `EVOYCE_TEST_OUTPUT` to change it.

```sh
node design-review/validation/regression.cjs
node design-review/validation/ui-checks.cjs
node design-review/validation/supplemental-checks.cjs
node design-review/validation/listening-checks.cjs
```

These checks are author-run evidence, not a rewritten independent reviewer score. Physical Android/iOS, keyboard/large-text/screen-reader behavior, native Back/gestures, OS notifications/recording interruptions and server-enforced security remain production release gates.
