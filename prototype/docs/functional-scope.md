# Functional prototype scope and release mapping

This implementation is a new application on `codex/evoyce-functional-prototype`, based on R3 commit `c9e785dd2ad9de81ffbddfd80287ff0c13dcea54`. It adds a runnable `prototype/` application without editing the frozen `design-review/` catalog, roadmap or mockup. The feature inventory remains 104; a functional browser demo does not mean those production epics have shipped.

| Area | Implemented prototype behavior | Production work still required |
|---|---|---|
| MOB-02/03/04/05, ENG-12 | Full phone viewport, stable footer/drawer, browser history/deep links, 16px editable text, saved actor-specific drafts/state, actionable queues, explicit offline state. | Physical device and assistive-technology testing, native navigation/permissions, server idempotency and approved durable/offline device storage. |
| ORG, RND, PAT | Configured organization/unit/reporting relationships, imported CSV records, prompts, calendar-month employee cadence, shared patient-stay coverage and reviewed completion. Drafts and published guides persist separately. | Authoritative HRIS/ADT feeds, historical reconciliation, identity and responsibility governance. |
| ACT, GRV, SPE | Connected demo issue/action/case records, scoped source/task screens, independent handling, evidence, review cycles, messages and reopen paths persist. | Backend authorization, identity separation, secure anonymity, immutable audit and verified actual communication delivery. |
| HUD | Same-record signals/actions, receiving decisions, carry-forward and readback persist across sessions. | Shift/on-call integration, real notification delivery, safety program validation and operational fallback. |
| ENG, ADM | Contributions/pilots, team progress, preferences, recognition, feedback, nominations, optional learning, reward accounting, PC setup/reporting and table exports persist. | Funding/fulfillment, moderation, program governance, fairness/adoption validation and cross-device services. |
| AI | Existing explicit listening/dictation samples retained; manual typed capture is functional. A PC switch can disable the listening demo while preserving manual patient rounding. | Recording/consent lifecycle, evaluated transcription/summary models, supported languages, human review, approved data processing and actual-device interruption recovery. |
| Web delivery | Static local assets, small Node server, app manifest and offline shell cache; no runtime external dependencies. | HTTPS hosting and operational monitoring, device/distribution choice, authenticated services and a deployment/security review. |

This advances the design’s R0/R1 proof of mobile workflows and persistence; it is not completion of roadmap release R1 or a production deadline commitment. Keep Antigravity’s initial review on the original R2 commit. Functional regression results should be assessed separately from independent design-review scores.

Configuration controls that were formerly only visual now update the demo model for application settings and department routing. Explicitly saved guide drafts are stored without changing the published version. Sample catalogs, rewards, policies, counts and program dates remain illustrative; actual legal/clinical compliance is not inferred from a browser demonstration.
