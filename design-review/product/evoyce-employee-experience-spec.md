# eVoyce employee experience expansion

## R3 correction contract

Read the [workflow assurance specification](evoyce-workflow-assurance-spec.md) for the current draft keys, independent handling, review cycles, completion floor, directional experiments, distinct-colleague threshold, publication approval and offline behavior. These rules supersede looser prototype behavior described in the earlier walkthrough. The catalog remains 104 IDs, with 45 phone sections and 17 PC sections. R2 stays frozen for Antigravity; R3 is the corrective design branch.

## Product direction

Extend the existing rounding-to-improvement platform with a useful everyday employee experience: know your team, discover work needing your input, recognize a contribution, give constructive feedback to another department, learn from improvements, and see what happened next. These concepts draw on the read-only review of [bamzeez/Roundz](https://github.com/bamzeez/Roundz/tree/5010ac7124bd21e53b776ee42d8c3ecb5ba3de3b). They complement the existing [participation specification](evoyce-employee-participation-spec.md), not replace its proposal, pilot, verification, or reward controls.

All operational tasks belong on Android/iOS phones, including reviewing nominations, acknowledging feedback, assessing proposals, verifying improvements, and fulfilling rewards. PC administration manages organizational configuration, content, policies, and reporting. The interactive mockup is a browser design demonstration; it is not a compiled native application or a production deployment.

## Information architecture and mobile interaction

Keep the existing five-position, mode-aware footer. Manager: Today / Rounds / + / Issues / Inbox. Employee: Feed / My issues / + / Recognize / Progress. Do not add a row of new permanent destinations. Feed includes shortcuts to My Team, Needs your input, and Learning. Progress opens My Team and contribution history. Inbox is reachable from the employee feed, drawer, and Manager footer. The right drawer keeps the requested half-width, explicit-X close behavior; selections do not dismiss it.

New screens: My Team, team directory, contribution opportunities, team feedback, recognition composer, nominations, learning library, lesson session, actionable Inbox, personal preferences, and contribution history. They preserve source context on Back. Keep search text, filters, scroll positions, selected team and tab, lesson position, draft answers, and originating record. Native Android Back and iOS back gestures must eventually use the same navigation contract. The mockup demonstrates app Back and its existing touch-edge return behavior; native system integration is a production gate.

Use the accepted typography, purple/lavender controls, warm neutral rails, compact cards, and hidden scrollbar chrome. Editable fields in the new phone forms use 16px text to improve mobile entry; body, label, metadata, and heading roles remain consistent. Effective targets remain at least 44px. Safe-area support, keyboard avoidance, large text, screen readers, and physical-device testing are requirements, not established by a desktop browser screenshot.

## My Team and department discovery — ENG-07

An active department/team has a stable ID, purpose, receiving lead, member directory, improvement goals, authorized operational challenges, and recognition stories. Overview summarizes shared progress and who can help. Work shows open challenges, pilots, and verified outcomes. People shows compact directory entries and a recognition shortcut. Search another department by name or purpose.

Department membership is distinct from unit responsibility and reporting relationship. Viewing a team never grants access to its patients, protected reports, private feedback, or manager-only notes. A clinician can belong to a department without being an employee direct report. Organization/site/department/team scoping must come from the authoritative hierarchy in production.

Service-feedback aggregates are suppressed below the configured minimum. Do not fill empty team pages with public star ratings, individual ranks, or inferred sentiment. Team goals measure verified improvements. They do not substitute for rounding compliance or prove clinical outcomes.

## Needs your input — ENG-08

Show authorized open-for-ideas, assessing, and piloting challenges with a clear problem, department, owner, status, and next review date. Explain relevance explicitly: own department or a cross-team opportunity. Allow My Team / All Teams, Following, and search. A pilot invites refinement and evidence rather than another competing proposal when submissions are closed.

The mockup uses department relevance. Expertise-based matching is a proposed production extension requiring user-controlled skills and transparent recommendations; no hidden employee score is implied. Challenge permissions remain the same as their detail screens. A missing search result is not a reason to expose a protected source. The existing proposal-to-assessment-to-pilot-to-independent-verification workflow remains authoritative.

## Recognition, nominations, and fairness — ENG-03/04/10

Recognition captures recipient kind (person, team, department), active recipient, configured organizational value, specific contribution, and selected audience. A person's private-recognition preference overrides an organization-visible selection. Public showcases honor opt-out. Private stories appear only for the sender and the individual recipient; ordinary team membership is insufficient. Production private team appreciation requires an explicitly authorized recipient group; the mockup limits non-person appreciation to organization visibility.

The sample policy grants the existing 15 contribution points, zero redeemable credits, for up to three thoughtful recognitions per sender per demonstration day. Self-recognition is blocked. Recognition can still be expressed after the reward cap, with no further points. Do not incentivize message volume, reciprocal voting, incident counts, or protected disclosures. Existing pilot, verified-improvement, and reward accounting remain separate.

Award nominations capture the colleague and a specific example. No points for nominating or being nominated. A configurable independent reviewer approves or records a reasoned not-selected decision on mobile. The nominator and nominee cannot review their own nomination. Configure at least two reviewers and an escalation route for unresolved conflicts. The mockup blocks self-review and shows a queue to eligible reviewers; arbitrary substitution/escalation, appeals, award ceremonies, and external delivery are production work. The sample prevents duplicate nominations of the same person by the same sender within the demonstration calendar month.

## Team service feedback — ENG-09

Capture the receiving team, topic (communication, responsiveness, collaboration, quality), helpful/needs-improvement signal, and a concrete example. This is identified constructive feedback shared with its author and the configured receiving lead. Explain the audience before submission. Do not promise anonymity. No contribution points, credits, public rating, or team penalty is generated.

The receiving lead acknowledges with a response and next-update commitment on mobile. The sender can follow the response in the same record and Inbox. A lead may separately author and approve a sanitized operational challenge. That challenge contains the approved theme only; it does not carry the private feedback narrative or identify the sender. It has its own owner, independent verifier, criteria, audience, and next review. Repeated publish attempts must not create duplicate challenges.

Grievances, conduct concerns, and sensitive safety reports use protected intake. The feedback screen provides a direct route, defaulting to workplace context. The receiving-team feedback feature must never replace independent routing when that lead is implicated. Escalation and all case decisions remain on mobile.

## Learning from improvements — ENG-11

Provide optional one-to-three-question lessons linked to an approved challenge or improvement. Explain relevance, duration, question count, and points before starting. Use one question at a time, no countdown, feedback after each answer, and previous/next controls. Incorrect answers receive an explanation without a speed penalty. Completion requires every question to be answered and its explanation presented. This is learning participation, not clinical competency certification or mandatory rounding compliance.

The sample lesson has two questions and five contribution points, zero reward credits, once per published lesson version per employee. Attempts retain a snapshot of their question text, answers, explanations, and award value. Publishing a new version cannot rewrite an in-progress or completed attempt. Reopening a completed lesson does not duplicate its award. Point-per-version limits require organization governance to avoid artificial republishing for rewards.

A PC author edits the title, department relevance, approved source, question/answer text, correct answer, explanation, availability, and award value. The current demonstration edits one two-question lesson. Arbitrary lesson creation, content approval, scheduling/retirement, localization, item banks, and learning-system integration are production backlog, with the same versioning and fairness requirements.

## Actionable Inbox and personal preferences — ENG-12/14

Use one Inbox for proposal decisions, requested assessments, independent verification, assigned actions, team-feedback responses, recognition, nominations, reward status, and relevant learning. Each entry opens a specific record or the relevant work queue. Unread state is per employee and per meaningful record state. Mark-all-read affects the current user's visible entries only. Empty states explain that the employee is caught up.

Protected actions use a generic private-work label. Opening a link rechecks source authorization; membership of an Inbox never grants access. Production includes secure permission-checked push/deep links, unread/badge synchronization, redacted OS previews, and recovery after login/account changes. The browser mockup generates entries from current fictional records; it does not send notifications.

Personal preferences include default department/all-team relevance, routine notification channel (digest/push/in-app), quiet hours in local device time, recognition visibility, and showcase opt-out. In the mockup, saving relevance changes the contribution filter and recognition preferences affect visibility. Quiet hours and channel are saved choices only; there is no real scheduler, OS permission request, push delivery, or local-time dispatch. Required urgent escalation follows organization policy and does not depend on routine social notifications.

## Contribution history — ENG-13

Keep lifetime contribution points distinct from available, reserved, and redeemed credits. Every new award explains its reason, source, policy version, reviewer/published policy, points, and credits. Source links open the credited proposal, appreciation, or learning attempt. Reward entries show reserved cost and cancellation/approval/fulfillment state; redemption never deducts contribution points. The demonstration opening balance represents fictional earlier activity and is labeled accordingly.

## Administration and reporting — ADM-09

Three new PC pages: Employee experience, Learning studio, and Employee experience reports. Configure team purpose and receiving lead, organizational values, daily recognition award cap, feedback aggregation minimum, nomination reviewers, and versioned lessons. Existing People/imports, guides/cadence, routing, participation/rewards, and case/huddle administration remain authoritative for their domains.

Reports distinguish verified team improvements, open challenges, adequately sized service-feedback aggregates, reviewed proposals, reviewed nominations, completed attempt versions, and employees who completed learning. Show denominators and metric definitions. Exclude private narratives and private recognition. Do not rank managers by conversation duration or employees by popularity. Production requires scoped reporting authorization, small-cell and repeated-query controls, policy history, data freshness, and exports. Admin permission alone must not confer operational source access.

## Interruption and connectivity behavior — MOB-02/05/09

Typing, per-prompt dictation, and listening use the same session and the same configured relationship-specific guide. Dictation can add to the current answer without replacing earlier typing. Prompts keep manual coverage, numbering, and compact controls. Review remains mandatory before any action is routed; a conversation save and successful follow-up routing have distinct receipts.

Outside-phone preview controls simulate offline status for the new recognition/feedback/nomination forms and a call interruption. Offline submissions remain pending on the phone and award no points or server receipt. Reconnect and explicitly sync; an idempotency key prevents duplicate creation. Lesson answers remain local until online completion. Review/acknowledgment/publication actions require reconnection. Other shared operational writes are blocked while offline, with drafts retained. The prototype is still not a durable offline system.

All drafts, preferences, messages, and records remain in memory and reset on reload. Production must add approved encrypted draft storage, retention/expiry, access revocation, retry/conflict handling, recording interruption recovery, native keyboard/safe areas, Android Back and iOS navigation, actual notifications, and install/distribution controls. Never claim durable offline operation or Android/iOS deployment from this browser prototype.

## Design acceptance scenarios

1. Discover another department, inspect its public work, open a challenge, and return with team/tab/search/scroll intact.
2. Find a relevant challenge, propose/refine a solution, and retain the existing evidence and independent-verification gates.
3. Recognize a private-preferring colleague; no public story appears. Self-recognition fails; award caps and duplicate retries do not over-credit.
4. Submit a nomination; the sender/nominee cannot approve it. An eligible independent reviewer returns an explained decision on mobile.
5. Send identified team feedback, receive an acknowledgment, and publish only a separately approved sanitized challenge. Other employees cannot see the feedback narrative.
6. Resume learning after Back, answer with explanations, complete once, and inspect the award. A new lesson version preserves the earlier attempt and does not re-credit it.
7. Open a specific work item from Inbox, return, and mark read without affecting another employee. Protected work remains generic and permission-checked.
8. Submit a new employee form offline, verify no sent record or award, reconnect and sync once, then retry without duplication.
9. Pause capture through an interruption preview, retain the same guide/session/notes, and resume deliberately. Review sharing/routing separately.
10. Configure the experience on PC and verify the phone changes. Suppress undersized feedback aggregates; distinguish optional learning, verified improvement, and rounding compliance.

## Current snapshot and review limits

The expanded prototype contains 45 phone screen sections and 17 administration/reporting sections. Two historical phone sections (legacy recognition and Inbox) remain hidden compatibility shells; navigation uses their new equivalents. The original R1 review package remains a frozen earlier snapshot and does not include this expansion. Use the current feature catalog, roadmap, guide, and employee-experience mockup for a new review.

Browser checks cover the new multi-person workflows and 320/360/390px light/dark layouts, plus regression checks of the existing rounding, participation, and case/huddle paths. Physical Android/iOS builds, actual assistive-technology use, real audio, actual push/digest delivery, production authorization, privacy certification, and user research remain outstanding release gates.
