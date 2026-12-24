# eVoyce: detailed product roadmap

## Delivery frame

Original planning envelope: approximately **48 weeks from an agreed kickoff**, with gated releases rather than promises tied to calendar dates. Estimate assumes one dedicated cross-functional team, reusable app/backend foundations, access to design partners, and timely EHR/HRIS/security reviews. Re-estimate after R0. The roadmap describes software to build; the accompanying mockup is a workflow demonstration.

Recommended team: product manager, product designer/researcher, technical lead, two mobile/frontend engineers, two backend/integration engineers, QA/automation engineer, and shared platform/security support. Add a dedicated applied-AI engineer for R4, plus recurring patient-experience, HR/employee-relations, nursing/safety, accessibility, privacy, and compliance reviewers. Customer integration/security teams are external dependencies. Run two clinical units and one nonclinical department as design partners.

**Phone is the operating surface.** Investigating a grievance, approving a response, delegating an action, facilitating a huddle, and acknowledging a readout must not require a PC. PC browser scope is configuration, reporting, audit, and organizational analysis.

## Corrective release gates after Claude’s R2 review

Design snapshot **R3** addresses CL-001–021 without changing the frozen R2 review branch. This snapshot label is separate from delivery wave R3 below. Feature count remains 104. Dates remain indicative and require re-estimation; correctness work is a prerequisite rather than an added optional wave.

| Gate | Delivery owner | Required evidence before release |
|---|---|---|
| R0 authorization and state contracts | Technical lead, mobile lead, PX/HR and QA | One scoped source/action model; separate source and delegated-task permissions; actor/person/stay/guide draft keys; case review-version and cycle state diagrams; named independent assessor/verifier/fallback coverage; distinct-contributor aggregation definition. |
| R1 mobile pilot essentials | Mobile/backend leads and QA | Cross-person positive/negative tests through lists, details, timelines, search and counts; authoritative issue intake and receiving queue; bounded external-owner tasks; completion evidence and return/substitute-verifier paths; core-topic completion gate and no-credit incomplete attempts; exact-person draft recovery; Today/Inbox next-person parity. |
| R1 private-intake prerequisite | PX/HR program owners and privacy/security | Independent routing and reporter/implicated-manager recusal, safe identity handling, two eligible case handlers or visible failed routing, receipt, acknowledgment/next-update commitment and secure follow-up. Withhold private intake entirely if these minimums are unavailable. Truly anonymous intake remains separately gated. |
| R2 governed case/participation lifecycle | Case and participation leads | Fresh closure checks after reopen or content change; immutable prior cycle/evidence; clarification resubmission; owner-authored independent assessment; directional pilot targets; unsuccessful-pilot extend/end paths; unique credit attribution; explained reward declines and one-time release of credits. |
| R3 team/tier publication | Safety and employee-experience leads | Different receiving facilitator with explicit owner/decision; readout and linked next-shift work; distinct-colleague monthly aggregation; acknowledgment, sanitized preview and audience confirmation before publication; current recognition privacy in all public surfaces. |
| Every wave mobile quality | Design, QA and accessibility leads | Every editable phone field resolves to at least 16px, effective touch rows/targets at least 44px, 320–430px reflow, keyboard/Back/interruption recovery and assistive-technology checks. Server authorization, secure storage and physical Android/iOS verification remain production requirements. |

The [disposition log](../review/claude-disposition.md) maps all findings to catalog acceptance, prototype changes, validation and remaining production work. Browser regression evidence is supplied for the design; it is not completion evidence for these engineering gates.

## Expanded employee and mobile scope

The catalog now contains 104 IDs. Team profiles, relevant contribution discovery, team-service feedback, recognition/nominations, optional learning, actionable Inbox, preferences, and explainable contribution history are defined in the [employee experience specification](evoyce-employee-experience-spec.md). The mockup illustrates these now; production sequencing remains gated below. Android/iOS application delivery and the PC administration portal are distinct implementation surfaces.

The weeks below remain the original planning envelope, **not a commitment for the enlarged scope**. R0 must estimate the added ENG-07–14, ADM-09, and MOB-09 work, choose mobile architecture after physical-device spikes, and either add capacity or extend dates. Do not compress case, privacy, accessibility, or reliability gates to fit the earlier estimate.

| Wave | Additional employee/mobile deliverables | Acceptance gate |
|---|---|---|
| R0 | Validate employee/team discovery, constructive feedback and nomination rules; decide native/cross-platform approach and managed/store distribution; test Back, keyboard, recording, push, and offline lifecycle on Android/iOS. | Approved platform decision and supported-device matrix; no assumption that a responsive website is a native app. |
| R1 | My Team/directory, Needs your input, recipient-aware recognition, baseline actionable Inbox, relevance and visibility preferences; PC team/value configuration. | Return to exact browse context; correct recipient audience; no additional permanent footer tiers; protected links remain access checked. |
| R2 | Governed team feedback/acknowledgment, independent nominations, source-linked wallet history, robust pending/sent/failed states and retries. | Self-review blocked; private narratives stay scoped; offline drafts do not imply delivery; awards/submissions are idempotent. |
| R3 | Feedback-to-approved-challenge, source-linked optional microlearning, learning studio, shift-aware digest/notification preferences, and safe department outcome reports. | Theme approval preserves privacy; attempts retain versions; completion awards once; no public popularity or speed ranking. |
| R4 | Shared-session typed/dictated/listening capture and native interruption handling. | Same guide/context across input methods; reviewed routing; deliberate resume after calls/lock/permission changes. |
| R5 | Scale content governance, expertise matching, notification tuning, fairness analysis, and enterprise integrations. | Validate adoption and task completion without confusing activity, learning participation, or sentiment with clinical outcomes. |

## Release map

**Core scope clarification:** employee participation includes crowdsourced solutions to unresolved operational problems and both recognition and redeemable rewards. Team progress remains more prominent than individual rankings. The [employee participation specification](evoyce-employee-participation-spec.md) defines ENG-01–06, related administration, and acceptance scenarios. This expands the earlier scope: re-estimate capacity and the indicative weeks during R0 before committing to delivery dates. Contribution accounting, reward budgets/approvals/fulfillment, and proposal assessment are real workstreams.

| Release | Indicative weeks | Product result | Depends on | Decision gate |
|---|---|---|---|---|
| R0: Foundations and validation | 1–4 | Agreed workflows, information model, permissions, data contracts, and benchmark plan. | Design-partner access and vendor evidence. | Approve scope, access matrix, patient-stay semantics, cadence rules, and measurable success criteria. |
| R1: Connected mobile pilot | 5–12 | Employee/patient rounding, monthly priorities, protected intake, actions, a single-tier huddle, challenge discovery/proposals, recognition, and contribution tracking on phones. | R0; identity/directory source; bounded patient census; approved challenge audience and assessment rules. | Core phone tasks pass, including submitting and following a solution; permission and denominator tests pass. |
| R2: Governed cases and participation | 13–22 | Grievance/workplace case lifecycle plus bounded improvement pilots and a controlled redeemable reward catalog with credit accounting, approvals, cancellation, and fulfillment. | R1; case policies/access; reward eligibility, budgets, reviewers, and fulfillment readiness. | Mandatory case work stays on phones; proposal/award/redemption retries do not duplicate records; independent review and credit reservation/fulfillment checks pass. |
| R3: Tiered safety and team improvement | 23–30 | Multi-tier huddles, accepted escalations, shift readbacks, cross-team solutions, independently verified improvements, and configurable team milestones. | Stable actions, case boundaries, contribution attribution, reward ledger, routing, and notifications. | Handoffs preserve accountability; verified outcomes update the source and team progress once; adoption and follow-through improve against pilot baseline. |
| R4: Ambient assistance | 31–38 | Consent-based ambient capture and source-linked reviewed drafts for validated rounding workflows. | Stable manual workflows; device recording validation; approved data processing and evaluation set. | Accuracy, consent, privacy, interruption recovery, and human-approval gates pass. |
| R5: Enterprise learning and scale | 39–48 | Enterprise configuration/reporting, broader integrations, improvement programs, and measured competitive proof. | Successful R1–R4 pilots and operational readiness. | Expansion justified by adoption, reliability, privacy, and documented customer value; publish only supported comparative claims. |

Discovery, integration onboarding, and accessibility work continue in every release. Ambient technical evaluation can begin in R0/R1 without being a pilot dependency. If the team is smaller, extend the schedule rather than cutting the permission, closure, or reliability gates.

## R0 — foundations and benchmark design, weeks 1–4

**Week 1: observe and specify.** Observe leaders rounding on direct/indirect reports and patients, one grievance investigator, and one shift huddle. Include a nonclinical manager. Map the current route from concern to owner acceptance and verified resolution. Clarify what is required by local policy and what is a preference.

**Week 2: define scope and trust.** Complete the capability/access matrix, role-mode behavior, protected-record boundaries, recusal, patient/family proxy access, and shared-device requirements. Confirm one leader visit per inpatient stay, direct-report calendar-month defaults, group-round exclusions, and historical denominator rules. Draft case and action state machines.

**Week 3: data and platform decisions.** Agree authoritative employee/reporting, location, and admission/discharge/transfer contracts. Decide the mobile architecture after testing recording lifecycle, camera, push, accessibility, shared-device management, and low-connectivity behavior. Establish API contracts and retention domains. Review the operational consequences of failed or late messages.

**Week 4: baseline and backlog.** Run the benchmark task suite, time current documentation/coordination, and establish field-completeness and action-aging baselines. Prioritize catalog IDs into release epics. Review a phone prototype with at least 3 representatives of each key user cohort, subject to partner availability.

**Exit artifacts:** approved product brief; workflow/state diagrams; domain model; role/data-access matrix; cadence/stay calculation examples; integration contracts; prioritized backlog; release evaluation plan; accessibility and privacy review notes. **Gate:** unresolved high-severity access or clinical-workflow ambiguity blocks pilot data use.

Catalog focus: MOB-01–09, ORG-01–06, RND-02/07, PAT-02, ACT-01–04, GRV-02/04/05, SPE-03/05/06, HUD-05/09, TEC-01/02/05.

## R1 — connected mobile pilot, weeks 5–12

| Sprint | Delivery slice | Required acceptance |
|---|---|---|
| Weeks 5–6 | Sign-in, Manager/Employee modes, scoped directory/location/stay data, navigation, compact Today, and manual feedback. | Nonclinical leaders have no patient rounding access; interrupted workflows restore state; supported phone/accessibility paths work. |
| Weeks 7–8 | Configurable guides/cadence, employee and clinician selector, patient shared-stay coverage, review/save, and bounded action assignment/acceptance, completion evidence, named independent verification, return and substitute-reviewer paths. | Due list and report use the same expected-round model; drafts and group sessions never gain individual credit; readmission/transfer tests pass. |
| Weeks 9–10 | Protected concern intake only with independent/conflict-bypass routing, reporter recusal, safe identity handling, acknowledgment/next-update commitments, secure follow-up and two eligible handlers; basic single-unit huddle with agenda, carried-forward actions, owner/due time, and close rules. | Private intake is disabled until its minimum independent handling and reporter-response path pass; protected content never posts to community; high-priority huddle risks require ownership; huddle completion does not close actions or count as a round. |
| Weeks 11–12 | Safe feed/recognition, relevant challenges and solution intake, reasoned owner responses, contribution tracking, personal actions/inbox, reporting, and hardening. | Employees can submit and follow a solution on a phone; sensitive sources remain protected; constructive contributions receive transparent credit; the operational task suite passes. Re-estimate this expanded slice in R0. |

**Pilot boundary:** use real sensitive data only after the identity, authorization, retention, and deployment controls are approved. If a census feed is delayed, a validated manual roster may support a tightly scoped pilot with visible freshness and reconciliation; do not present it as an integrated live census.

**Exit evidence:** reviewed mobile rounds, accepted work items, completed huddles with open action continuity, scoped private intake, calculation golden tests, and recovery from failed submissions. Start with human capture; ambient audio is not required.

Catalog focus: MOB-01–04/06/08; ORG-01/02/04/06; RND-01–07; PAT-01–05/08; ACT-01/02/04/08; GRV-01/05 (minimum independent intake handling); SPE-01–04/06 (minimum safe intake and response); HUD-01–04/06/09; ENG-01–08/12/14 (bounded participation baseline); ADM-01/03/04/09; MOB-09; TEC-01/02/06–08.

## R2 — governed grievances and private employee concerns, weeks 13–22

**Additional employee participation slice:** bounded idea experiments, retained collaborator credit, and a controlled redeemable catalog with published eligibility, budget, approval, credit reservation, fulfillment, cancellation/refund, and audit behavior. Leaders and employee reviewers perform operational decisions on phones; PC administration configures policies and benefits. Gate the catalog by organization readiness. Demonstrate independent assessor/verifier substitution, clarified author resubmission, increase/decrease measures, append-only pilot result evidence, unsuccessful-pilot extend/end paths, author/collaborator credit separation, and explained reward declines. Demonstrate that a duplicate award/redemption is counted once, an unavailable benefit cannot consume credits, an unfulfilled declined request releases its reservation, and discretionary awards cannot be self-approved. Estimate this slice explicitly during R0; it must not displace the case-management acceptance gates.

| Sprint | Delivery slice | Required acceptance |
|---|---|---|
| Weeks 13–14 | Taxonomy, complaint/grievance classification, patient/representative context, HR routing, conflicts, and investigator scope. | A manager implicated in a report cannot retrieve its content, identity, search hits, notifications, or exports. Platform admin and case access remain separate. |
| Weeks 15–16 | Policy clocks, business calendars/timezones, received time, acknowledgments, next-update commitments, extensions, and escalation. | Golden clock cases cover weekends, holidays, timezones, policy changes, and extensions; no universal regulatory deadline is implied. |
| Weeks 17–18 | Phone investigation work, evidence, witness/consultation controls, response drafting, approval, and delivery records. | An authorized investigator and approver can perform each action on a supported phone; private/public artifacts stay separate. |
| Weeks 19–20 | Closure/reopen/appeal, verified actions, reporter messages/status, exports, protected audit, and case metrics. | Closing without current-cycle findings, version-matched independent approval/delivery or required verification is blocked. Changed findings invalidate approval; reopening archives the previous cycle and requires fresh checks. |
| Weeks 21–22 | Offline/sync hardening, broader integration validation, permissions review, pilot extension, and operational runbooks. | Duplicate retries create one record; access revocation invalidates sessions; integration failures are visible and recoverable. |

**Sequencing constraint:** secure anonymous follow-up is a distinct deliverable. Do not ship an anonymity checkbox until identity exposure, metadata leakage, reply access, retention, and user-facing explanations have been reviewed. A confidential identified route is a legitimate earlier pilot scope.

**Exit evidence:** completed patient-grievance and employee-relations scenarios, independent/conflicted-routing tests, phone approval and delivery verification, immutable history, case-aging reports, and a data-access review. Release the workflow only with organization-approved policies and training.

Catalog focus: GRV-01–10; SPE-01–06; ACT-03–07; PAT-06/07; MOB-05/07; ORG-03/05; ENG-04/05/09/10/13/14; ADM-01/02/05/07/08/09; TEC-03–05.

## R3 — safety huddles and cross-team execution, weeks 23–30

| Sprint | Delivery slice | Required acceptance |
|---|---|---|
| Weeks 23–24 | Shift/tier hierarchy, facilitator coverage, roster, attendance, live/asynchronous contributions, and configurable agendas. | Clinical and nonclinical huddles show only appropriate audiences; absence and shift changes preserve ownership. |
| Weeks 25–26 | Tier escalation and receiving acceptance, carry-forward continuity, linked work, and confidential-case conversion. | Escalation creates a link to the existing action; originating accountability remains until accepted; case details never appear in broad readouts. |
| Weeks 27–28 | Approved readouts, readback acknowledgment, missed-shift digest, verified action closure, and recurring-risk review. | Meeting closure and action closure stay independent; employees can read and acknowledge on phones. |
| Weeks 29–30 | Huddle dashboards, cross-team improvement challenges, proposal-to-pilot/implementation tracking, contributor rewards, service integrations, and pilot outcome review. | Show action age, acceptance/readback denominators, reasoned proposal decisions, verified improvement, and appropriate contributor credit. Popularity does not close operational risks; fewer reports are not a reward target. |

**Exit evidence:** unit → hospital escalation walkthrough; unresolved action carried through multiple shifts without duplication; unavailable receiver fallback; restricted concern diverted to a private case; independent verification; staff acknowledgment and safe learning summary.

Catalog focus: HUD-01–10; ACT-03–08; ENG-02/04/05/07–14; ADM-03/06/07/09; MOB-07; TEC-03/06.

## R4 — ambient assistance with evidence and review, weeks 31–38

| Sprint | Delivery slice | Required acceptance |
|---|---|---|
| Weeks 31–32 | Consent, device recording lifecycle, pause/resume, interruption handling, retention choices, and typed fallback. | Calls, lock screens, permission changes, and interrupted uploads do not create hidden recording or false successful capture. |
| Weeks 33–34 | Transcript, prompt carousel, speaker correction, moment markers, and evidence-linked draft items. | Each promoted item has traceable source material; reviewer can edit/discard; unsupported material is flagged. |
| Weeks 35–36 | Reviewed summary/action approval, privacy-boundary checks, supported-language evaluation, and shadow-mode pilot. | No automatic sending, case judgment, public disclosure, or final closure; approved evaluation thresholds hold across tested conditions. |
| Weeks 37–38 | Limited production rollout, model-version regression, feedback capture, and measured time/completeness review. | Demonstrate value versus typed baseline; retain rollback and typed-only operation if accuracy or trust degrades. |

**Evaluation ownership:** product and applied-AI engineering own the test set with authorized clinical/PX/HR reviewers. Privacy and security approve processing/retention. Release notes state supported devices/languages and the workflows actually evaluated. Patient experience rounding does not become clinical decision support through AI feature expansion.

Catalog focus: AI-01–07, MOB-05/06, TEC-04–08. Begin only after source records, permissions, and manual completion workflows are reliable.

## R5 — enterprise learning, administration, and proof, weeks 39–48

- **Weeks 39–40:** effective-dated configuration packages, organization/role variants, impact preview, approval, rollback, and integration reconciliation dashboards.
- **Weeks 41–42:** historical analytics with reproducible denominators, safe aggregation, export controls, data freshness, and cross-domain improvement linkage.
- **Weeks 43–44:** scale the existing improvement experiments and reward programs, add human-reviewed trends/duplicate suggestions, refine team challenge rules, and review participation fairness and trust.
- **Weeks 45–46:** second-site expansion, load/recovery testing, support training, accessibility re-evaluation, and broader OS/device matrix.
- **Weeks 47–48:** run the competitor benchmark suite, collect sustained pilot evidence, refine packaging/implementation guides, and decide the next investment tranche.

**Gate:** no competitive claim without a dated, reproducible comparison. Distinguish usability/time savings from customer operational outcomes; do not claim causal safety or retention benefits from adoption alone.

Catalog focus: ADM-01–08, AI-08, ENG-04/05, RND-08, GRV-09, ORG-03/05, TEC-03–08.

## Shared dependency and risk register

| Dependency / risk | Owner | Early mitigation | Release consequence |
|---|---|---|---|
| HRIS hierarchy and EHR stay quality | Integration lead + customer data owners | Validate IDs, transfers, discharge lag, inactivity, and manual overrides; expose freshness. | Incorrect identity or denominator data blocks automated compliance claims. |
| Broad access to protected reports | Security lead + PX/HR/privacy reviewers | Server-side authorization, recusal scenarios, safe notifications, access-aware search/export, and small-cell suppression. | Block protected-data rollout until negative tests pass. |
| Case clocks mistaken for legal advice | Product + organization compliance owner | Version organization-approved policies and applicable rules; make extensions/evidence auditable. | No default product setting is represented as universal legal compliance. |
| Cases or risks auto-closed by AI | Technical lead + QA | Explicit state transitions, closure requirements, human approval, and audit. | AI suggestions cannot invoke final state changes. |
| Unowned high-priority risks | Safety program owner | Owner/due requirements, accepted escalation, on-call routing, immediate-response fallback. | Huddle release is blocked if escalation continuity fails. |
| Poor mobile recording reliability | Mobile lead | Device/lifecycle spike in R0; typed baseline; staged rollout. | Delay ambient rather than weaken consent or reliability. |
| Reporting/gamification suppresses disclosure | Product + HR/safety reviewers | Reward verified improvement and learning; exclude grievance/incident volume and sensitive outcomes. | Suspend inappropriate incentives; review affected metrics. |
| Excessive scope / crowded navigation | Product/design | Stable footer, create hub, role-aware work lists, progressive disclosure, one coherent phone task suite. | Cut optional features before core workflow completeness. |

## Pilot and competitive benchmark suite

Use the same fictional/authorized scenarios with equivalent integrations and configuration in every product. Record product version, enabled modules, task success, taps/navigation, time, errors, required fields, and reviewer confidence. A vendor's unavailable public documentation is not evidence of an unavailable feature.

1. A nonclinical manager completes a monthly direct-report round and verifies that no patient assignment is exposed.
2. A clinical leader rounds on a patient already seen by a colleague; coverage remains one fulfilled stay, not two requirements.
3. A late ADT transfer/readmission is reconciled without losing prior audit or creating duplicate coverage.
4. A leader converts a round concern into a private grievance, accepts a work handoff, records communication, and verifies closure from a phone.
5. An employee reports a concern involving their manager; the implicated manager cannot retrieve identifying content or metadata.
6. A huddle carries an unresolved risk to the next shift, escalates it, records receiving acceptance, and returns an approved decision/readout.
7. An absent employee reads and acknowledges the huddle summary on a phone without attending the live meeting.
8. An investigator completes evidence review, response approval, delivery recording, and closure without a PC.
9. A privacy-safe operational update reaches the employee feed while protected case material remains unavailable.
10. Ambient capture is interrupted, corrected, reviewed, and resumed; no false submission, hidden recording, or automatic protected disclosure occurs.
11. An administrator changes a future cadence/policy without rewriting historical compliance.
12. A low-connectivity submission retries safely, and a revoked user cannot access cached protected material.
13. An employee proposes a solution to an authorized cross-department challenge; a colleague refines it, the owner assesses it, the implementer runs a measured pilot, and an independent verifier confirms the outcome. Contributor credit, the original issue, and team progress update once.
14. A constructive but unselected idea receives a reasoned decision and eligible participation credit; an unsuccessful pilot records learning without closing the problem.
15. An employee reserves a reward, cancels or receives approval/fulfillment, and sees consistent available/reserved/redeemed credits while contribution points remain intact. Stock, budget, self-review, and duplicate-request cases behave as configured.
16. A protected concern does not automatically become a public challenge or earn reward credits; any approved operational theme retains its independent audience and source-access boundaries.

17. Discover a department, inspect its authorized work, open a challenge, and return to the same team/tab/search/scroll state on a phone.
18. Recognize a colleague who prefers private appreciation; public stories and showcases honor the preference, self-recognition is blocked, and award caps/retries cannot over-credit.
19. Submit an award nomination; the sender and nominee cannot review it. An independent reviewer returns an explained decision from a phone.
20. Give a receiving team constructive feedback, track its acknowledgment, and publish only an approved operational theme; ordinary employees cannot see the feedback narrative and undersized aggregates are suppressed.
21. Answer an untimed optional lesson, read explanations, resume an interrupted attempt, and earn completion points once. Publishing a new lesson version preserves the earlier attempt.
22. Follow an Inbox notification to its authorized work item, return, and preserve read state per employee. A protected OS preview never exposes the narrative.
23. Submit a new employee form while offline, see pending rather than sent, reconnect and sync once, and verify source-linked point/credit history. Expired/revoked sessions cannot deliver queued sensitive records.
24. Exercise Android system Back and iOS navigation, keyboard/safe areas, notification permission/deep links, recording interruption, and draft recovery on physical supported devices. Desktop-only simulation cannot pass this production gate.

## Scope of the accompanying prototype

The updated mockup demonstrates representative mobile paths for rounding/cadence, pre-conversation preparation, simulated listening, protected intake and case work, huddles, ownership/escalation, readback, and shared follow-through. Employee participation includes challenge discovery, retained proposal drafts, collaboration credit, reasoned assessment, measured pilots, implementation, independent verification, source-linked outcomes, team milestones, contribution points, separate reward credits, and reward reservation/cancellation/approval/fulfillment. Desktop views configure participation and reward policies, budgets, stock, reviewers, team goals, and challenge settings, with improvement/reward reports alongside existing rounding and case/huddle reports. The [prototype guide](evoyce-prototype-guide.md) provides the multi-person walkthrough and implementation limits.

The current expansion demonstrates 45 phone sections (including two hidden legacy compatibility shells) and 17 PC administration/reporting sections, including My Team, contribution discovery, recognition/nominations, team-service feedback, optional versioned learning, actionable Inbox, preferences, source-linked wallet history, and employee-experience configuration/reports. The earlier R1 review ZIP is a frozen pre-expansion snapshot.

It is not the 48-week production build. Authentication, secure anonymity, durable storage/audit, real recording/AI, actual messaging, authoritative integrations, business-calendar engines, and operational security require the engineering and review gates above. The existing rounding features remain available so the new workflows can be evaluated in context.
