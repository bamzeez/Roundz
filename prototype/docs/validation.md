# Validation of the functional prototype

Author-run checks used Google Chrome through Playwright 1.62.1. All people, records, rewards, policies and the October 30, 2026 program date are fictional. Testing did not connect to health, HR, reward or messaging systems.

| Suite | Result | Evidence |
|---|---|---|
| Local persistence | 8 Node tests passed | In-place restore preserves model references; issue hydration does not duplicate actions; invalid backups/quota errors fail visibly; reset/restore cannot be undone by page-hide autosave; stale-tab writes are blocked. |
| Functional browser workflows | 15 scenarios passed | `browser-results.json`: actual controls plus model-assisted scenario setup; phone geometry/account switching, issue routing, drafts, native browser history, rounds/stay credit, cases, pilots, rewards, offline queues, PC CSV imports, report export, backup/reset, stale tabs, offline app cache and dark mode. |
| PC configuration and learning | 4 scenarios passed | `configuration-results.json`: persisted settings with manual patient-round completion; disabled routing falls back to intake; guide draft/publish separation across reload; optional learning resumes and awards once. |
| Inherited Claude corrections | 15 scenario groups passed, covering all 21 original IDs | `claude-results.json`: same permission/workflow regressions adapted to the functional app. Some transitions are model-driven; they do not establish server authorization. |

Phone views were inspected at 320, 390 and 430 CSS pixels; the PC portal was inspected at 1440px. Editable fields remain at least 16px in the tested flow. Mobile, dark-mode and PC screenshots were visually reviewed during authoring. Browser tests recorded no uncaught JavaScript errors; inherited regression checks observed no external runtime requests. The live local app was also opened and visually confirmed in the user-facing browser.

Physical Android/iOS, screen readers, keyboard variants/large text, real OS notification/audio behavior, production performance, secure storage/anonymity, backend authorization and integration interoperability remain unverified production gates. Browser installation is platform-dependent. No compiled native app or actual AI/audio service was created.

`build-info.json` identifies the exact frozen R3 source and generated cache version. The application adds only the `prototype/` subtree on its new branch; R2 and R3 review files remain unchanged. The full tests and reproduction commands are included in the project README.
