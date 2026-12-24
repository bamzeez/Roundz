# Current product baseline

## R3 correction contract

Read the [workflow assurance specification](evoyce-workflow-assurance-spec.md) for the current draft keys, independent handling, review cycles, completion floor, directional experiments, distinct-colleague threshold, publication approval and offline behavior. These rules supersede looser prototype behavior described in the earlier walkthrough. The catalog remains 104 IDs, with 45 phone sections and 17 PC sections. R2 stays frozen for Antigravity; R3 is the corrective design branch.

## R2 snapshot

This snapshot includes the [employee experience expansion](evoyce-employee-experience-spec.md): My Team, contribution opportunities, team-service feedback, recipient-aware recognition/nominations, versioned optional learning, actionable Inbox, preferences, and source-linked history. All user operations target Android/iOS phones; the PC portal is administration/reporting. The new mobile forms use 16px editable text; legacy form roles remain as described below and should be evaluated for consistency/usability. Policy values remain illustrative.

## Purpose and operating surfaces

eVoyce helps hospital leaders connect with employees and patients, identify operational problems, assign and verify follow-through, manage grievances, and run safety huddles. Employees participate through relevant updates, crowdsourced solutions, recognition, team progress, and rewards.

All end-user operational work belongs on a **mobile phone**, including grievance investigation/approval, huddle facilitation, solution assessment, implementation/verification, and reward request handling. PC browser scope is administration, configuration, reporting, and organizational analysis.

The working prototype is a design proposal for bamzeez/rounding-tool. Its client-side records and access checks illustrate behavior; they do not establish a secure production implementation.

## Confirmed product decisions to preserve

- Leaders can toggle between Manager and Employee modes; general employees receive Employee mode only. Specialist capabilities do not require a new global mode or a PC.
- Patient rounding concerns **patient experience and service recovery**, not clinical assessment, diagnosis, or treatment documentation.
- Patient context includes Hospital → Ward → Nursing unit → Patient/stay. Patient rounding is available to leaders responsible for assigned clinical units; a nonclinical manager does not receive patient-rounding work.
- Each inpatient stay needs a leader visit. A visit by one authorized unit leader satisfies the shared stay expectation; other unit leaders do not each need to visit the same patient. Repeat visits do not offset another unseen patient.
- Direct-report rounding defaults to one reviewed conversation per **calendar month**. Other relationship/cadence rules are configurable. Monthly employee work and patient-stay coverage remain distinct in Today and reporting.
- Employee rounding combines selection on one screen: Individual/Group; Employee/Clinician; employee Direct/Indirect/Other; clinician Physician/Advanced practice provider/Fellow–Resident; searchable compact person rows. Group selection goes directly to feedback and does not imply individual compliance credit.
- A compact pre-conversation brief explains why now, prior reviewed connections, open commitments, and recognition preferences where recorded. It fits into the existing workflow rather than introducing another selection step.
- Listening supports live capture with optional prompts and draft items conceptually. In this prototype, audio/transcript/drafts are simulated. The compact prompt carousel keeps the question, numbering, previous/next arrows, and manual coverage control. Drafts/transcript use a compact bottom sheet. Human review precedes any sharing/routing.
- Shared follow-through links conversations, cases, huddles, issues, solutions, and accountable actions while retaining source-specific access. Assignment, acceptance, completion, communication, and independent verification are distinct states.
- Private grievances/workplace concerns remain separate from the employee community. An approved operational theme is a separately reviewed artifact; public participation does not expose the protected source or earn points for private disclosure.
- Crowdsourcing and gamification are **core scope**. Employees propose and refine solutions to unresolved problems originating elsewhere. Owners explain decisions; pilots collect evidence; verified improvements update source work and contributor credit.
- Gamification includes recognition **and redeemable benefits**. Team progress is more prominent than individual rankings. Contribution points represent earned progress; reward credits are a separate spendable balance. Redemption does not reduce earned contribution points.
- Organization structure, directories/uploads, rounding guides/cadence, ownership/routing, policies, reward settings, and reports belong in administration. Day-to-day decisions remain possible on phones.

## Established interaction and visual language

- Phone frame: 390 × 844, responsive down to 320px. Header about 48px; footer about 52px; no fake device clock/battery row.
- Back on the left, hamburger on the right. The drawer enters from the right and occupies about 52% of phone width. It stays open after a selection and closes through X. This X-only drawer dismissal is an explicit preference; the draft bottom sheet supports X/Escape.
- Manager footer: Today / Rounds / raised + / Issues / Inbox. Employee footer: Feed / My issues / raised + / Recognize / Progress. The + opens a context-appropriate create hub.
- Retain draft/search/selection/scroll and the originating section on Back where relevant. Phone content scrolls naturally while hiding scrollbar chrome. Clickable elements use the requested hand pointer.
- Use the existing restrained purple/lavender palette, warm neutral segmented rails, white selected pills, rounded controls, consistent alignment, and compact cards. Use color plus text for state.
- Accepted type roles: title 26px/1.15/600; heading 18px/1.3/600; row 15px/1.35; body/fields 14px/1.55; pills 13px/1.2/600; metadata 12.5px/1.4; labels 12px/1.3/600; captions 11px/1.3. General weights are 400 and 600. Effective interactive targets are about 44px or greater. Review whether editable fields need an accessibility/mobile-platform adjustment, but label that as a proposed change to the established baseline.

Reviewers may challenge a confirmed preference when it causes a concrete user problem. Label the conflict explicitly, give evidence, and propose the smallest alternative rather than quietly redesigning the entire navigation system.

## Sample settings, not universal product policy

The demo uses October 30, 2026 as its reference date. Names, patients, units, issues, outcomes, credits, stock, and budgets are fictional. The demonstrated indirect-report cadence is quarterly; that is configurable rather than a universal requirement.

Initial participation values include 10 points/5 credits for a constructive reviewed idea, 20/10 for the pilot contribution milestone, 100/50 for a verified improvement, and 15 points/0 credits for recognition. Pilot milestone awards release at independent verification in this sample. Catalog examples cost 100, 250, and 400 credits; requests above 150 credits require review; the sample period redemption budget is 5,000 credits. These settings are illustrative and configurable. Several earlier improvements contribute to team baseline counts; the tracked-challenge report counts explicit challenge records.

Do not interpret these numbers, verifier assignments, benefit types, or permission fixtures as approved enterprise policies. Evaluate the controls and explanations, then identify the policy decisions needed.

## Prototype coverage and boundaries

The prototype demonstrates rounding/cadence, brief/listening/review, scoped cases, safety huddles/actions, source-linked timelines, challenges/proposals/collaboration, assessment/pilots/verification, team progress, points/credits, and reward reservation/approval/cancellation/fulfillment. Desktop views configure and report on these examples.

Planned production work includes authentication/server authorization, durable state/audit, actual recording/AI, EHR/HRIS/communications integrations, notification delivery, low-connectivity behavior, reward-provider delivery, comprehensive moderation/appeals, arbitrary challenge publishing, proposal merging, and the full eligibility/expiration policy engine. Some corresponding concepts are illustrated; they are not production features.

Flag missing explanations, misleading completion claims, and workflow dead ends in the prototype. Separately label planned production capabilities and clarify whether an additional prototype state would materially improve design review.
