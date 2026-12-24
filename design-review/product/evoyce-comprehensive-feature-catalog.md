# eVoyce: comprehensive product and feature catalog

## Product ambition

Build a mobile-first platform that connects purposeful employee and patient rounding, grievance management, safety huddles, service recovery, recognition, and improvement work. Every employee, leader, investigator, patient-experience representative, and safety coordinator must be able to complete their operational work on a phone. Desktop browser use is for application administration, program configuration, reporting, and analysis.

The differentiator to prove is the complete journey: **listen → review → route → accept ownership → act → communicate → verify → learn**. A larger feature inventory alone will not establish superiority over Laudio, CipherRounds, NRC Health Rounding, or Sentact. Product quality, time saved, appropriate access, reliable follow-through, and adoption must outperform measured baselines.

Sentac is interpreted as **Sentact**, whose published products include complaint/grievance management and safety huddles. Patient rounding remains focused on experience and service recovery; this product is not intended to replace clinical assessment, diagnosis, orders, or the EHR.

## Competitive baseline and positioning

These are public-document findings, not exhaustive vendor capability audits. “Validate” means the reviewed materials do not establish whether an exact workflow is available, included in a particular package, or implemented as proposed. It must not be interpreted as “the vendor cannot do this.”

| Comparator | Publicly documented baseline | eVoyce design objective | Validation required before a superiority claim |
|---|---|---|---|
| Laudio | Employee check-ins, configurable rounding cadence, due/completed tracking, recognition, patient rounding, and leader workflows. [Employee rounding](https://support.laudio.com/employee-rounding-workflow), [patient rounding](https://laudio.com/patient-rounding). | One phone workflow connecting an employee/patient conversation to a protected case, huddle action, verified resolution, and safe employee update. | Run identical mobile tasks; compare total time, navigation, follow-through, participant visibility, and integration effort. |
| CipherHealth / CipherRounds | Patient/staff rounding, service recovery, ambient capture, summaries, and follow-up actions. [CipherRounds](https://www.cipherhealth.com/products/rounding), [ambient listening](https://www.cipherhealth.com/products/rounding/ambient-listening). | Comparable capture convenience plus explicit human approval, source-linked actions, private grievance handling, tiered huddles, and employee participation. | Establish ambient availability by workflow/language/device, approval gates, grievance depth, offline limits, and end-to-end task performance. |
| NRC Health Rounding | Configurable employee/patient rounding, service recovery, reporting, maps, integrations, and publicly described ambient AI for leader rounding. [Rounding product sheet](https://nrchealth.com/wp-content/uploads/2026/02/Rounding-Datasheet.pdf), [NRC product-team account of ambient rounding](https://www.linkedin.com/pulse/ambient-listening-healthcare-transforming-nhw4c). | Transparent cadence denominators and shared patient-stay coverage combined with protected cases and daily safety execution. | Verify current AI, cadence semantics, case management, huddles, mobile investigation, and configuration depth in a demo. |
| Sentact | Complaint intake, acknowledgment workflows, alerts, resolution tracking, safety huddles, follow-up assignments, and connected reporting. [Grievances](https://www.sentact.com/resources/capture-and-manage-complaints-and-grievances/), [huddles](https://www.sentact.com/safety-huddles/), [service recovery](https://www.sentact.com/on-demand/). | Deep case/huddle workflows integrated with employee connections, patient-stay coverage, voice capture, and a privacy-safe employee community. | Demonstrate comparable case lifecycle and tier escalation; compare phone usability, disclosure controls, delivery evidence, and unresolved-action continuity. |

### Proposed areas of advantage

1. A genuinely complete phone experience for leaders, investigators, staff, and huddle participants.
2. One traceable action record across rounding, grievances, huddles, and operational issues, with protected source records.
3. A closure standard requiring evidence, communication, and verification, rather than simply changing a status.
4. Clear employee visibility into safe updates without exposing patients, investigations, confidential staff matters, or restricted identities.
5. Cadence and patient-stay calculations that can be explained, reproduced, and audited.
6. Huddles that carry forward unresolved work, transfer risk through explicit acceptance, and verify staff readback.
7. Ambient assistance with visible consent, provenance, editing, and human approval.
8. Team recognition and improvement participation that reward quality without incentivizing incident volume, grievance suppression, or fabricated rounds.

## Product rules and surfaces

- **Phone, Manager mode:** rounding, monthly priorities, patient coverage, cases the user is authorized to work, huddles, action ownership, review/approval, and follow-through.
- **Phone, Employee mode:** safe updates, suggestions, recognition, personal/private reports, huddle contribution/readback, and assigned actions. A leader can switch modes; other employees receive Employee mode only.
- **Phone, specialist permissions:** case investigator, patient experience, HR/employee relations, risk, safety facilitator, and response approver are capabilities, not a requirement to use a PC or a new global mode.
- **PC browser:** configuration, identity/organizational administration, policies, integration management, audit, aggregate reports, and program analysis. An administrator is not automatically entitled to read private case narratives.
- **Patient/family guest access:** optional phone web intake and status access with a separate identity/authorization flow; no patient account can enter the staff community.
- **Source protection:** a patient grievance, employee-relations concern, safety incident, or operational issue may be linked, but retains its own access, evidence, audit, and workflow rules.
- **Cadence:** direct-report default is one reviewed round per calendar month; other relationships are configurable. The monthly list includes actionable employee requirements with deadlines in that calendar month.
- **Patient coverage:** one reviewed leader visit per admission-to-discharge stay, shared across the unit’s authorized leaders. Repeat visits do not compensate for a different unvisited patient. Active stays are displayed separately from employee monthly tasks.
- **No points for protected reporting:** grievances, incident counts, diagnoses, patient details, and investigation outcomes do not earn public points or appear in competitive rankings.

## Employee experience expansion

The current catalog has **104 feature IDs**. The Roundz-inspired additions are team profiles, relevant contribution opportunities, structured team feedback, governed nominations, optional learning, actionable Inbox, source-linked contribution history, and personal preferences. See the [employee experience specification](evoyce-employee-experience-spec.md) for workflows, privacy boundaries, mobile/PC responsibilities, and acceptance scenarios. Android/iOS delivery is an explicit platform workstream; this browser mockup is not a native build.

## Catalog legend

**P0:** required for a safe, useful release of the named workflow. **P1:** differentiation or scale. **P2:** later optimization. Release waves are defined in the roadmap: **R0** foundations; **R1** connected mobile pilot; **R2** governed case management; **R3** tiered safety execution; **R4** ambient assistance; **R5** enterprise learning and scale. “P0 / R2” means essential before the case-management release, not a claim that it ships in the first pilot.

### A. Mobile experience and access

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| MOB-01 | Complete phone workflows for staff, leaders, investigators, facilitators, and approvers; no operational step requires a desktop. Validate intake, triage, evidence review, assignment, response approval, huddle completion, and readback on 320–430px screens. | P0 / R1–R3 |
| MOB-02 | Compact role-aware footer, right-hand drawer, contextual back, preserved drafts/search/scroll, and a central create menu. Return to the exact originating work list after a drill-down. | P0 / R1 |
| MOB-03 | A prioritized personal work queue combining owned actions, relevant rounding, policy deadlines, huddle preparation, and readbacks. Keep monthly employee expectations and active patient stays distinct. | P0 / R1 |
| MOB-04 | Accessible operation: screen readers, clear focus, non-color status, adjustable text, reduced motion, 44px effective targets, high contrast, and hidden scrollbar chrome with native scrolling retained. | P0 / R1 |
| MOB-05 | Offline drafts and explicit pending-sync state; idempotent retries and conflict resolution. Sensitive data is cached only where policy permits. Server receipt, not a local tap, establishes successful submission. | P0 / R2 |
| MOB-06 | Fast context search by authorized employee, clinical role, department, patient alias/room, ward/unit, case, or action. Search results and counts obey the same access rules as detail screens. | P0 / R1 |
| MOB-07 | Push and in-app inbox with delivery/acknowledgment state, shift-aware batching, delegated coverage, and quiet hours. Immediate safety escalation has an established human channel rather than reliance on push alone. | P0 / R2–R3 |
| MOB-08 | Shared-device protection, short idle lock, deliberate account switching, session revocation, managed attachments, and sensitive notification redaction. | P0 / R1 |
| MOB-09 | Android/iOS application delivery: validate the chosen architecture on physical devices; implement system Back/gestures, safe areas, keyboard avoidance, permission lifecycle, secure push/deep links, recording interruption, approved offline storage and sync, account switching, and managed/store distribution. Keep the PC portal focused on administration/reporting. | P0 / R0–R4 |

### B. Identity, organization, and responsibility

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| ORG-01 | Model organization → hospital → ward → nursing unit; separately model departments, cost centers, employee reporting lines, and clinician classifications. Support staff who span several locations. | P0 / R0–R1 |
| ORG-02 | Assign patient rounding explicitly to leaders overseeing designated clinical units. Nonclinical leaders receive employee rounding without patient work lists or launch paths. | P0 / R1 |
| ORG-03 | Direct, indirect, matrix, delegated, and temporary reporting relationships with effective dates; preserve history when a manager changes. | P0 / R1–R2 |
| ORG-04 | Capability-based case access by domain, assignment, conflict rules, location, and need to know. HR, patient relations, safety, and platform administration are distinct privileges. | P0 / R0–R2 |
| ORG-05 | Time-bound absence coverage and delegation with recipient acceptance and audited scope; preserve the original responsibility record. | P1 / R2 |
| ORG-06 | Validated imports, preview/error handling, duplicate and cycle detection, inactive records, stay identifiers, admission/discharge timestamps, and reconciliation against authoritative feeds. | P0 / R1–R2 |

### C. Employee and clinician rounding

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| RND-01 | One selector for individual/group, employee/clinician, employee relationship, or clinician type: physician, APP, fellow/resident. Compact searchable roster; group selection enters group feedback directly. | P0 / R1 |
| RND-02 | Calendar and rolling cadence policies by relationship, department, role, employment stage, and location. Effective-dated revisions, exceptions, and explicit required count per eligible person. | P0 / R1–R2 |
| RND-03 | Explain every due item: governing policy, window, last qualifying round, next deadline, and responsibility. “To do this month” includes only deadlines falling in the current month. | P0 / R1 |
| RND-04 | Compact prompt carousel with question number, next/back, and explicit coverage marking; retain typed responses and listening context when navigating. | P0 / R1 |
| RND-05 | Separate support/development guides for direct reports and themes/sharing-agreement guides for indirect reports; apply clinician and group guides deliberately. | P0 / R1 |
| RND-06 | Shared commitments, employee acknowledgment, follow-up dates, safe recognition, and a private manager note area with explicit visibility. | P0 / R1–R2 |
| RND-07 | Required review and completion definition; drafts, timer duration, and unreviewed AI notes cannot satisfy cadence. Group attendance never silently fulfills individual rounding. | P0 / R1 |
| RND-08 | New hire, return-to-work, transfer, development, and stay-interview programs; personalized nudges subject to configured policy and the employee’s work context. | P1 / R3–R5 |

### D. Patient experience rounding

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| PAT-01 | Authorized census grouped by hospital/ward/unit, populated from admission/discharge/transfer data; show new, not-yet-seen, seen, unavailable, and discharge-priority states. | P0 / R1–R2 |
| PAT-02 | Stay-based denominator with shared leader credit; a new admission creates a new requirement, and transfers retain the configured stay-level policy. | P0 / R1 |
| PAT-03 | Record declined, sleeping, unavailable, interpreter needed, and other exceptions without falsely marking a completed visit; reschedule with an owner. | P0 / R1 |
| PAT-04 | Experience/service-recovery guides covering comfort, communication, responsiveness, environment, appreciation, and agreed next update. | P0 / R1 |
| PAT-05 | Link service requests to the owning department, preserve care-workspace details, and show acknowledgment, expected update, and verified recovery. | P0 / R1–R2 |
| PAT-06 | Explicit reviewed conversion of a concern into a complaint/grievance or safety report, carrying only approved context and a protected source link. | P0 / R2 |
| PAT-07 | Patient/family phone intake, accessible language options, callback preferences, proxy/relationship verification, and status access scoped to their request. | P1 / R2–R3 |
| PAT-08 | Unit coverage and missed-discharge learning; separate completed, not-yet-seen, excluded with reason, late, and discharged-without-visit populations. | P0 / R1–R2 |

### E. Unified work and service recovery

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| ACT-01 | A stable action ID and source chain across a round, huddle, service issue, case, and improvement task. Linking does not merge access or duplicate task counts. | P0 / R1 |
| ACT-02 | Severity, receiving team, named owner, due time, next communication time, acceptance, reassignment, and absence coverage. Required ownership for high-priority work. | P0 / R1 |
| ACT-03 | Policy-based routing and escalation with accepted handoffs. The sending owner remains accountable until the receiving owner accepts. | P0 / R2 |
| ACT-04 | Clear distinction between resolved, independently verified, communicated, and closed; allow reopening with reason. | P0 / R2 |
| ACT-05 | Evidence attachments, before/after checks, source notes, and communication records; immutable audit entries for material changes. | P0 / R2 |
| ACT-06 | Duplicate suggestions with human-confirmed linking; maintain independent patient/staff records and avoid revealing restricted matches. | P1 / R3 |
| ACT-07 | Operational service integrations such as facilities, IT, housekeeping, food service, and existing ticketing; explicit status mapping, external IDs, and reconciliation failures. | P1 / R2–R3 |
| ACT-08 | My actions and team actions on the phone, including acknowledgment, updates, ownership acceptance, completion evidence, and verification. | P0 / R1–R2 |

### F. Complaints and patient grievances

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| GRV-01 | Intake from staff phone, patient/family phone, rounding, service issue, call, letter, or external referral; preserve original channel and received timestamp. | P0 / R1–R2 |
| GRV-02 | Human-confirmed classification: service request, complaint, formal grievance, safety event, or employee-relations matter. Document reclassification reasons and route changes. | P0 / R2 |
| GRV-03 | Patient/stay and representative relationship, preferred communication channel, accessibility/language needs, issue categories, location, and requested remedy. | P0 / R2 |
| GRV-04 | Versioned acknowledgment, response, update, and investigation clocks by organization policy/jurisdiction; support business calendars, holidays, extensions, and auditable pause reasons. No universal legal deadline is hardcoded. | P0 / R2 |
| GRV-05 | Restricted case team, lead investigator, conflict/recusal rules, consultation access, and supervisor escalation; platform admin does not gain narrative access automatically. | P0 / R2 |
| GRV-06 | Phone investigation workspace: chronology, interviews, documents, findings, linked actions, review checkpoints, and independent verifier. | P0 / R2 |
| GRV-07 | Response templates with factual review, approval, actual delivery evidence, and acknowledgment preferences. AI may assist drafting but cannot send or determine the outcome. | P0 / R2–R4 |
| GRV-08 | Closure gate requiring required investigation work, approved response, communication evidence, and accountable closure; dissatisfied/reopened cases preserve the complete earlier record. | P0 / R2 |
| GRV-09 | Reimbursement/remedy approvals, recurring grievance linkage, external-agency referrals, and defensible case export with access audit. | P1 / R3–R5 |
| GRV-10 | Regulatory/quality reporting templates configured and approved by the organization; report performance against policy rather than claiming the software alone guarantees compliance. | P0 / R2 |

### G. Employee concerns and speaking up

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| SPE-01 | Private employee concern intake distinct from the public operational feed, including workplace relations, conduct, fairness, wellbeing, and safety concerns. | P0 / R1–R2 |
| SPE-02 | Identified, confidential, and anonymous options with plain-language differences; secure follow-up channel where policy allows. Never promise absolute anonymity beyond implemented controls. | P0 / R2 |
| SPE-03 | Bypass a manager who is implicated; route to an independent case team. Recusal removes access to content, search hits, notifications, exports, and identifying aggregates. | P0 / R2 |
| SPE-04 | Reporter-visible receipt, status, next-update commitment, safe messages, outcome summary where appropriate, and reopen/appeal route. | P0 / R2 |
| SPE-05 | Separation of reporter communications, investigator work product, witness details, and approved summaries; explicit access grants by artifact. | P0 / R2 |
| SPE-06 | No public feed posts, recognition points, leaderboards, or team penalties from private reporting volume or case outcome. Track retaliation concerns through an independent route. | P0 / R1–R2 |

### H. Safety huddles and tiered escalation

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| HUD-01 | Shift/unit/department huddles, recurring schedules, facilitator and backup, participant scope, and tier relationships. Nonclinical departments can run relevant safety/operational huddles. | P0 / R1–R3 |
| HUD-02 | A phone huddle board covering unresolved items, new risks, staffing/readiness, environment/equipment, learning, and recognition; configurable agenda. | P0 / R1 |
| HUD-03 | Live or asynchronous contribution with severity, operational context, owner, due time, and a confidential-report alternative. Prevent patient/HR narratives from being posted to broad huddle audiences. | P0 / R1–R2 |
| HUD-04 | Carry forward unresolved actions with their original owner, age, and source; distinguish new from recurrent signals without creating duplicate actions. | P0 / R1 |
| HUD-05 | Tier 1 → tier 2 → enterprise escalation, explicit receiving acknowledgment, retained local responsibility until acceptance, and return of decisions to the originating team. | P0 / R3 |
| HUD-06 | Huddle completion requires agenda review and owner/due time for high-priority risks. Open actions can outlive the meeting; ending a huddle does not close those actions. | P0 / R1–R3 |
| HUD-07 | Approved shift readout, attendance/contribution state, readback acknowledgment, missed-shift digest, and delegated acknowledgment rules. | P0 / R3 |
| HUD-08 | Connect a safe huddle item to an operational action or restricted case through explicit review; only the permitted summary is visible across the boundary. | P0 / R2–R3 |
| HUD-09 | Emergency routing distinguishes “use the established immediate response channel” from routine app submission; show delivery/ownership state and never imply an unacknowledged notification is a response. | P0 / R1 |
| HUD-10 | Huddle effectiveness reporting: recurrence, time to accepted ownership, action aging, readback coverage, and verified prevention work, not just number of meetings. | P1 / R3 |

### I. Ambient listening and AI assistance

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| AI-01 | Explicit permission/consent workflow, clear recording state, pause/resume, automatic pause on inappropriate navigation, retention policy, and an equally capable typed path. | P0 / R4 |
| AI-02 | Live transcript with compact optional prompts; pin a moment, mark a topic covered, and correct speaker attribution. No inference that a required topic was covered just because audio exists. | P0 / R4 |
| AI-03 | Evidence-linked draft summary, concerns, commitments, and recognition. A reviewer can trace each item to a source excerpt and edit, discard, or approve it. | P0 / R4 |
| AI-04 | No automatic sending, case classification, protected disclosure, diagnostic judgment, disciplinary recommendation, or final closure. Human decisions remain explicit and audited. | P0 / R4 |
| AI-05 | Domain/language evaluation, accent and noise testing, confidence handling, supported-language disclosure, and failure fallback; no treatment inference beyond source material. | P0 / R4 |
| AI-06 | Redaction and cross-domain separation; excluded content cannot be copied into a feed, general huddle, or recognition message by an AI shortcut. | P0 / R4 |
| AI-07 | Huddle note assistance after safe capture is established; distinguish approved decisions from suggested or unresolved discussion. | P1 / R4–R5 |
| AI-08 | Human-reviewed trend, duplicate, and improvement suggestions with provenance, limitations, and scoped retrieval; prohibit unsupported individual performance scoring. | P1 / R5 |

### J. Employee community, recognition, and improvement

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| ENG-01 | A compact phone feed of authorized operational updates, unresolved challenges, solution proposals, and safe recognition; relevance by department, role, and followed topics. | P0 / R1 |
| ENG-02 | Follow/support/contribute to unresolved challenges originating in issues, rounding themes, or huddles. Link proposals and shared follow-through; publish reasoned decisions and You said / We did updates. Popularity informs discussion rather than deciding resolution. | P0 / R1–R2 |
| ENG-03 | Recognition for individuals, teams, and departments; honor recognition preferences, configurable values, review when necessary, patient-detail checks, and visibility controls. | P0 / R1 |
| ENG-04 | Team-first contribution points, badges, milestones, and separately tracked redeemable reward credits; configurable awards, catalog, eligibility, budgets, approvals, reservation/fulfillment/refunds, audit history, caps, and opt-out from public ranking. | P0 / R1–R3 |
| ENG-05 | Crowdsourced solution lifecycle: submit and collaborate → assess with explanation → pilot with measures → implement → independently verify → credit contributors. Preserve authorship through merging; constructive unselected ideas may earn eligible contribution credit. | P0 / R1–R3 |
| ENG-06 | Keep protected reporting and safety disclosure independent of popularity or rewards. Exclude private report volume/outcomes, silence, duplicate activity, and superficial closure speed from incentives; sanitize challenges separately and preserve source permissions. | P0 / R1 |
| ENG-07 | Team/department profiles with purpose, receiving lead, compact directory, authorized work, shared improvement goals, and permitted recognition. Preserve organizational/reporting/unit distinctions and suppress undersized feedback aggregates. | P0 / R1 |
| ENG-08 | Needs your input: relevant authorized challenges with explanation of department relevance, owner, state, next review, search/follow filters, and the correct propose/refine/pilot action. Preserve originating search, filters, and scroll. | P0 / R1 |
| ENG-09 | Constructive identified team-service feedback with explicit author/receiving-lead visibility, topic, helpful/improvement signal, response/next update, and a distinct protected-report route. A separately reviewed sanitized theme can become a challenge; no public ratings or feedback-volume points. | P1 / R2–R3 |
| ENG-10 | Award nominations with specific examples, configurable independent reviewers, sender/nominee recusal, duplicate controls, reasoned decisions, and mobile review queues. No points for nomination volume; respect recipient visibility and showcase preferences. | P1 / R2 |
| ENG-11 | Optional source-linked microlearning with short untimed questions, feedback/explanations, resume, versioned attempts, and once-per-version completion awards. No speed ranking or implied clinical competency; PC content authoring and mobile participation. | P1 / R3 |
| ENG-12 | One actionable Inbox for decisions, ownership, feedback, recognition, nominations, learning, and reward states. Per-user unread controls; exact-record or relevant-queue destinations; rechecked source access, redacted protected previews, and Android/iOS deep-link recovery. | P0 / R1–R3 |
| ENG-13 | Explainable contribution history linking each award to its reason, source, policy version, and reviewer. Separate earned points from available/reserved/redeemed credits; retain reward costs and historical award references through policy changes. | P0 / R2 |
| ENG-14 | Personal relevance, routine channel/digest, local quiet hours, private-recognition preferences, and public-showcase opt-out. Honor recipient preferences, avoid unnecessary alerts, and distinguish routine delivery choices from required organizational escalation. | P0 / R1–R3 |

Detailed behavior, proposed policy defaults, reward/redemption states, and design acceptance scenarios are specified in [Employee participation feature definition](evoyce-employee-participation-spec.md). Recognition plus redeemable rewards and crowdsourcing are core scope; reward values, benefits, budgets, and eligibility remain configurable.

### K. Administration and reporting on PC

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| ADM-01 | Versioned configuration for organization structure, directories, responsibilities, guides, cadence, routing, visibility, roles, challenge policies, point/credit awards, reward catalog, budgets, eligibility, approvers, caps, and fulfillment. | P0 / R0–R3 |
| ADM-02 | Case taxonomies, acknowledgment/response clocks, business calendars/timezones, approvals, extensions, templates, conflict rules, and retention by domain. | P0 / R2 |
| ADM-03 | Huddle agendas, schedules, shift calendars, tiers, severity policies, ownership rules, escalation targets, and readback requirements. | P0 / R1–R3 |
| ADM-04 | Explainable reports for actual versus expected rounding, employee cadence, unique patient-stay coverage, missed visits, exceptions, delegation, and policy versions. | P0 / R1–R2 |
| ADM-05 | Case aging, acknowledgment and response timeliness, overdue updates, reopen rate, closure evidence, and recurrence; separate PX and HR access. | P0 / R2 |
| ADM-06 | Huddle/action reports linked to operational outcomes, cross-unit recurrence, accepted escalations, and verified completion. | P0 / R3 |
| ADM-07 | Privacy-safe aggregation, small-cell suppression, access-aware drill-down, approved exports, and metric definitions with denominators and data-quality flags. | P0 / R2–R3 |
| ADM-08 | Sandbox policy preview, permission simulation, draft/approve/publish, effective dates, impact analysis, and rollback. | P1 / R2–R5 |
| ADM-09 | PC employee-experience administration: team purpose/leads, values/award caps, independent nomination reviewers, feedback aggregation rules, versioned lesson content and awards, and scoped participation/outcome reports with explicit denominators. Operational review and responses remain on mobile. | P0 / R1–R3 |

### L. Integration, reliability, and trust

| ID | Feature and expected behavior | Priority / release |
|---|---|---|
| TEC-01 | SSO/MFA, provisioning/deprovisioning, scoped authorization enforced at the server/API, tenant isolation, and automated permission regression checks. | P0 / R0–R1 |
| TEC-02 | Validated EHR admission/discharge/transfer and HRIS directory/reporting integrations; store source identifiers and reconcile identity/stay conflicts. | P0 / R1–R2 |
| TEC-03 | API/webhooks and ticketing connectors with idempotency, retries, dead-letter handling, monitoring, and auditable replay. | P0 / R2–R3 |
| TEC-04 | Audit events for sensitive reads and changes, policy-based retention and deletion, legal hold support where authorized, and evidence-preserving exports. | P0 / R2 |
| TEC-05 | Encryption using maintained libraries, managed keys, tested backups/recovery, operational monitoring, and a documented incident-response process. | P0 / R0–R2 |
| TEC-06 | Device/OS test matrix, cellular and low-bandwidth testing, save/conflict recovery, notification permissions, and consent/recording lifecycle validation. | P0 / R1–R4 |
| TEC-07 | Telemetry for workflow friction and reliability without capturing sensitive narrative by default; explicit metrics contracts and customer-visible data freshness. | P0 / R1 |
| TEC-08 | Deployment controls, staged rollouts, feature flags, immutable policy/metric versions, migration checks, and export/interoperability tests. | P0 / R1–R5 |

## Shared information model

Keep distinct records for Person, Employment/Reporting Assignment, Location, Stay/Encounter, Responsibility, Policy Version, Expected Round, Reviewed Round, Huddle Session, Huddle Signal, Action, Protected Case, Case Artifact, Communication, Consent, Recognition, Challenge, Solution Proposal, Experiment, Contribution, Reward Policy, Award Ledger Entry, Catalog Reward, Redemption, Team Profile, Service Feedback, Recognition Preference, Award Nomination, Lesson Version, Learning Attempt, Inbox Read State, Notification Preference, Pending Submission, and Audit Event.

- A **round** can produce zero or more reviewed actions. Its completion is calculated independently from case closure.
- A **case** may reference an action/huddle/round, but no generic action grants access to the case narrative.
- A **huddle** references stable action IDs and can close with open, properly owned actions.
- **Patient coverage** is unique by stay and applicable requirement; employee credit is by required person, accountable leader relationship, and policy window.
- A **handoff** records sender, receiver, requested scope, acceptance, and time. Reassignment is not silent deletion of accountability.
- A **public update** is a separately approved artifact, not a redacted-looking view of an unrestricted case record.
- A **challenge** links to an unresolved operational problem through a separately approved problem statement; a proposal or popular vote does not close that problem.
- A **contribution award** references the policy and credited work. Recognition progress and redeemable balances remain distinct. A redemption records reservation, fulfillment, and any reversal once.
- Historical reports reproduce the policy, roster, responsibility, eligibility, and completion rules applicable to the period.

## Measures of “better” and release proof

These are proposed acceptance targets to validate in pilots, not observed results or vendor performance claims.

| Outcome | Proposed target | How to test |
|---|---|---|
| Phone completeness | At least 95% independent completion of the core task suite across supported phones; every mandatory operational workflow has a phone path. | Facilitated tests with leaders, employees, case workers, and huddle facilitators, including 320px width and screen readers. |
| Reduced administration | At least 20% lower documentation/coordination time than the customer's measured baseline, with no decline in required information. | Matched task timing and field completeness; report conversation time separately. |
| Reliable ownership | At least 95% of actionable items receive an accepted owner and next-update commitment within their configured target. | Sample pilot records; separate high-priority and ordinary work. |
| Defensible completion | Every required closure, approval, and communication gate blocks invalid transitions in the regression suite. | Negative-path workflow tests plus sample audit review. |
| Accurate expectations | All approved golden cases pass for month/quarter boundaries, shifts, transfers, readmissions, delegation, exclusions, and historical snapshots. | Independent expected-output dataset with reviewed denominator calculations. |
| Private reporting | All seeded unauthorized read, search, notification, link, aggregate, and export attempts are denied or appropriately suppressed. | Role/relationship matrix tests; external security review before broad deployment. |
| Huddle follow-through | Improve time to accepted ownership and reduce aged unresolved actions against each pilot unit's baseline. | Compare before/after distributions; do not equate meeting count with safety outcomes. |
| Ambient usefulness | Achieve an agreed domain-specific accuracy/completeness threshold and no unflagged critical fabrication in the release evaluation set. | Human-labeled, authorized test conversations across language, accent, noise, and interruption conditions; regression on each model change. |
| Staff trust and adoption | Sustained weekly use, clear visibility into safe outcomes, and no incentive-related suppression signals. | Voluntary pulse feedback, funnel telemetry, qualitative interviews, and reporting-pattern review. |

## What the updated mockup demonstrates

The prototype illustrates the existing rounding/cadence workflows plus a central create hub, protected case intake and queue, reviewed case lifecycle, phone actions, safety huddles, ownership/escalation, readback, pre-conversation briefs, compact listening, shared follow-through, and desktop policies/reporting. Employee participation now includes challenges, proposed solutions, credited collaboration, assessed pilots, implementation and independent verification, source-linked outcomes, team milestones, contribution points, redeemable credits, a fictional reward catalog, reservation/cancellation/fulfillment, and participation configuration/reports. See the prototype guide for the multi-person walkthrough and remaining limitations. The detailed roadmap distinguishes these demonstrations from production functionality.

The Roundz expansion adds team profiles, contribution opportunities, recipient-aware recognition and nominations, private team-service feedback and approved themes, versioned optional learning, actionable Inbox, preferences, source-linked wallet history, and PC configuration/reports. New employee-form offline queues and dictation/interruption controls are simulations; they are not durable offline storage or native device integration. The earlier R1 review package is a frozen pre-expansion snapshot.

The mockup uses fictional in-memory records. It does not implement authentication, server-side authorization, durable audit, real anonymous messaging, actual email/SMS/push, EHR/HRIS feeds, legal deadlines, or real audio/AI processing. No demonstration should be interpreted as evidence of production security, regulatory compliance, or comparative clinical outcomes.
