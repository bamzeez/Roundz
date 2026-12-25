# eVoyce — functional high fidelity web prototype

A runnable mobile web application with a persistent local demo workspace and a PC administration/reporting portal. It carries forward the corrected R3 design and workflows. R2 and R3 remain unchanged on their review branches.

## Run it

Requires Node 20 or newer. No dependency installation, database or external service is needed to use the app.

```sh
cd prototype
node serve.cjs
```

Open **http://127.0.0.1:4173**. Start as Alex in Employee mode. Use **Menu → Demo workspace** to switch people, open administration, download/restore a backup, test offline states or reset the fictional data. On the PC portal, use the top-right Demo workspace and Mobile app controls. Direct portal link: **http://127.0.0.1:4173/#/admin/settings**.

Use `PORT` and `HOST` environment variables to choose another bind address/port. The default binds only to this computer. For testing on an actual phone, serve `public/` from an HTTPS host the phone can reach. The URL/origin matters: each origin and browser has a separate saved workspace. Do not enter real patient or employee information.

The committed `public/` directory is ready to serve from any static host. No iframe or host integration is required. A service worker caches the app after the first successful visit; the manifest supports browser installation/Add to Home Screen where available. This is a web app, not a compiled native Android/iOS binary.

## What works

- Mobile Employee/Manager modes, right-side drawer, compact footer, contextual browser Back/Forward and direct record links.
- Person-specific rounding drafts, typed employee/clinician/group feedback, patient-stay coverage, core-topic review, incomplete attempts and reviewed conversation history. Listening/dictation/AI use clearly labeled samples; manual patient notes are functional.
- Shared operational issue intake, receiving queues, bounded ownership, acceptance, completion evidence, independent verification and safe source links.
- Private-case intake, independent/conflict-aware assignment, secure-message simulation, investigation/response cycles, approval/delivery recording, reopening and bounded delegated tasks.
- Huddle agenda, signals, escalation, receiving decisions, linked carry-forward, readout and readback.
- Crowdsourcing, author clarification, assessed directional pilots, append-only result history, implementation, independent verification, team progress and unique contributor credit.
- Recipient-aware recognition, nominations, private team-service feedback, reviewed theme publication, optional versioned learning and actionable Inbox.
- Separate points/credits, reward reservations, cancellation, approval, explained decline and fulfillment records.
- PC organizational setup, employee/patient CSV import, guides and guide drafts, cadence/unit responsibility, case/huddle policies, reviewer pools, team/value configuration, reward configuration and descriptive reports. Current tables export as CSV.
- App settings and department-routing switches persist and affect the mobile flows. Paused department routing goes to the configured intake coordinator; disabling the listening demo leaves manual patient feedback available.
- Records, configuration, published guides, explicitly saved guide drafts, rounding drafts, learning attempts, queued employee submissions and per-person navigation survive reloads.
- Validated JSON backup/restore and confirmed reset. Another tab’s newer saved data cannot silently be overwritten; reload/export options are shown.

## Persistence and boundaries

This is the requested **persistent browser-demo level**. Data is saved in this browser’s local storage. Clearing browser data, private browsing restrictions or storage eviction can remove it; backup/restore is provided. No server accounts, backend, shared cross-device database or production access control is claimed. The demo account picker is not authentication. Source-scoped screens demonstrate the workflow rules; all fictional workspace data is locally inspectable and exportable.

Recognition, nominations and team feedback can queue offline. Other shared operational changes require the app’s online state. App-shell offline availability is separate from submitting work; the banner shows the current boundary. Browser cache/storage behavior is subject to the device. Quota/access failures are shown as **not saved**, and export remains available.

The program’s fictional reference date is October 30, 2026. Audio/AI, OS push, actual message delivery, external reward fulfillment and EHR/HRIS are not connected. Button presses record demo workflow decisions; they do not transmit clinical or HR communications. Physical Android/iOS, accessibility, secure identity/anonymity, encryption, server authorization and integration validation remain production roadmap gates.

## Build and maintain

The reusable application layer is in `src/`: persistence, mobile/admin adapters, routing, full-screen responsive styling, demo controls and the shell. `build.cjs` combines these with the frozen corrected R3 source at `../design-review/mockup/evoyce.fragment.html`, extracting styles and scripts into separate local assets. It does not modify the R3 files. `EVOYCE_SOURCE` can point to an equivalent source location.

```sh
npm run build
```

This is an incremental functional prototype using the accepted design, not a framework rewrite. Future production work can replace the local store/model boundary with authenticated APIs while retaining tested workflow semantics. Bundled Lucide icons use the ISC license included in `public/vendor/`.

## Test

Persistence unit tests use Node’s built-in test runner:

```sh
npm test
```

Browser tests require development-only Playwright:

```sh
npm install
npx playwright install chromium
npm run test:browser
npm run test:configuration
npm run test:regressions
```

Each browser script starts and stops its own local server. Optional `PLAYWRIGHT_CHROMIUM_EXECUTABLE` selects an installed Chrome/Chromium executable; `EVOYCE_TEST_OUTPUT` chooses a results directory. Reports/screenshots normally go to ignored `tests/results/`. Author-run evidence and scope are recorded in `docs/validation.md`.
