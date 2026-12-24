# Exploring the connected eVoyce prototype

## R3 correction contract

Read the [workflow assurance specification](evoyce-workflow-assurance-spec.md) for the current draft keys, independent handling, review cycles, completion floor, directional experiments, distinct-colleague threshold, publication approval and offline behavior. These rules supersede looser prototype behavior described in the earlier walkthrough. The catalog remains 104 IDs, with 45 phone sections and 17 PC sections. R2 stays frozen for Antigravity; R3 is the corrective design branch.

## What is included

The updated prototype combines the existing employee/clinician/patient rounding and cadence views with a central create hub, protected case intake and work queues, mobile investigation/response approval/closure, safety huddles, shared actions, tier escalation, readback, and desktop policies/reports. It illustrates representative workflows from the 104-feature catalog; the roadmap describes the production build.

All operational work is on the phone. Desktop configuration and reports remain under **Desktop administration**. The regular mobile footer retains Today / Rounds / + / Issues / Inbox for managers and the employee-specific destinations. Safety huddles, Private cases, and My actions are available from the drawer, and relevant shortcuts appear on Today and the employee feed.

## Roundz-inspired employee experience

Start in Alex Chen’s Employee view. Feed shortcuts open **My Team**, **Needs your input**, and **Learning**. The drawer also opens team feedback, nominations, Inbox, preferences, and contribution history through Progress. The footer retains its existing five positions. The updated mockup is `mockup/evoyce.html`; existing preview aliases include the expansion too. The original R1 review ZIP remains a frozen older snapshot.

1. **My Team:** inspect IT Support’s purpose and shared progress; switch Overview / Work / People. Find another team using the directory, open a challenge, and use app Back to retain the originating context.
2. **Needs your input:** switch My Team / All Teams, filter Following, or search. Each card explains relevance, names an owner and next review, and enters the existing proposal/pilot workflow.
3. **Recognize:** select a person, team, or department, a configured value, a concrete example, and audience. Jamie’s private preference overrides public selection. Alex’s sample award is 15 points/zero credits, capped at three eligible recognitions per demonstration day. Use Write another appreciation for a new record. No self-recognition.
4. **Nominations:** as Alex, nominate Sam with a reason. Preview Mark and open Nominations or Inbox to review independently. Sender/nominee self-review is blocked. Nominations do not award points.
5. **Team feedback:** as Alex, send feedback to 4 North Nursing. Preview Jamie to acknowledge with a response and next update. Jamie may separately write an approved sanitized theme and publish a challenge; private feedback text is not copied. Alex can track the response in Inbox. Sensitive concerns use the direct protected-report route.
6. **Learning:** complete two untimed questions, read explanations, and inspect Contribution history. The sample grants five points/zero credits once per lesson version. Resume an attempt after Back. PC Learning studio can publish a new version without rewriting the earlier attempt.
7. **Inbox:** open decisions, actions, feedback, recognition, nominations, rewards, and learning. Filter unread, mark all read, and inspect Preferences for relevance, channel, quiet hours, recipient visibility, and showcase opt-out. Delivery settings are saved choices only; no real push or digest is sent.
8. **Contribution history:** Progress links to the point/credit ledger. Open the credited proposal, appreciation, or completed lesson. Available/reserved/redeemed credits remain distinct from earned points.
9. **Connection preview:** set Offline above the phone, submit a new recognition/feedback/nomination, and verify the pending message. Reconnect and use Sync saved submissions. No award or sent record exists before sync. Data is in memory, not durable storage.
10. **Conversation capture:** employee feedback includes Dictate this answer, adding a sample transcript to the same configured prompt/typed draft. The outside-phone interruption preview pauses capture and retains the session. Existing listening, draft review, and explicit routing remain available; no real audio is recorded.

Open **Desktop administration → Employee experience**, **Learning studio**, or **Employee experience reports** for team purpose/leads, organizational values, recognition caps, feedback thresholds, nomination reviewers, lesson authoring, and descriptive outcomes. PC reports exclude private narratives; operational responses/reviews stay on the phone.

These additions illustrate ENG-07–14, MOB-09 and ADM-09. The [employee experience specification](evoyce-employee-experience-spec.md) documents state, privacy, configuration, and native-platform boundaries. A browser mockup is not an Android/iOS binary. Physical-device, actual push/audio, secure durable offline storage, authentication, and backend authorization remain production work.

## Quick tours

### Crowdsource an improvement and earn rewards

The employee-participation preview opens as **Alex Chen**, on **Community → Challenges**. The **Preview as** selector above the phone is a demonstration control for different authenticated people; it is not an application permission switch. The phone remains 390 × 844 and adapts down to 320px.

1. Open **Keep handovers connected**, inspect the source issue and criteria, and choose **Propose a solution**. Save a draft or submit the idea. Submission shows pending contribution credit and leaves the source problem open.
2. Optionally preview **Morgan Davis** and add a useful refinement to the same proposal.
3. Preview **Mark S**, the challenge owner. Credit the refinement, record an assessment reason, and select a pilot. Expand **Pilot setup** to set the measure, baseline, target, owner, and review date. A constructive proposal can also be declined with an explanation and receive participation credit once.
4. Preview **Alex Chen**, the default pilot owner. Accept ownership, record a measured result and evidence, and complete implementation after the pilot meets its target. An unsuccessful pilot records learning while leaving the problem open.
5. Preview **Jamie Lee**, the configured independent verifier. Review completed implementation and record verification evidence. The source issue becomes resolved, the shared follow-through timeline records the outcome, credited contributors receive the configured awards, and IT Support's team milestone updates once.
6. As **Alex**, open **Progress**. Team progress is prominent; contribution points, earned badges, and available reward credits are separate. Open **Rewards**, choose the coffee benefit, review its terms, and confirm redemption. Credits are reserved while points remain intact. Canceling an unfulfilled request releases the reservation.
7. Preview **Mark** and use the drawer's **Reward requests** entry to record fulfillment. Higher-cost requests require approval first; another authorized reviewer must handle a reviewer's own request. These actions do not actually purchase or deliver benefits.

The employee footer retains Feed / My issues / + / Recognize / Progress. Challenges sit within Community; rewards sit under Progress and the drawer. The Followed view also includes followed challenges. Applicable proposal assessments and reward requests appear in the manager's Today attention list.

### Configure participation and rewards on a PC

Open **Desktop administration → Participation & rewards**. Publish sample point/credit values, enable or pause redemptions, set the period credit budget, edit reward cost/available stock, configure the approval threshold and at least two fulfillment reviewers, set team milestones, and assign an open challenge's owner/verifier/criteria/review date. Proposal policy snapshots and existing redemption costs/approval states are retained. Live pilots retain their agreed ownership.

**Improvement & rewards reports** shows challenge outcomes, proposals, award entries, reviewer/policy references, pending requests, fulfillment state, and budget commitments. Team progress includes an earlier fictional baseline; this report's challenge outcomes count the explicitly tracked challenges.

This expansion brings the demonstration to **45 phone sections and 17 administration/reporting sections**. The catalog, balances, stock, awards, and budgets are fictional in-memory examples. The prototype does not yet provide a production reward provider, durable accounting, full moderation/appeal workflows, automated notifications, general challenge authoring beyond the approved team-feedback route, proposal merging, or every configurable eligibility/expiration rule in the feature specification.

### Scan the manager's Today page

Four compact cards summarize rounding, grievances (or the leader's own reports), safety huddles, and follow-ups. Counts are scoped to the current profile. Rounding separates employees due this calendar month from patients still to see during their inpatient stay. Huddles count meetings pending plus required unread readouts; follow-ups count open service issues and unverified actions without duplicating escalations.

The short **Needs attention** list opens the relevant patient, case, service issue, or action directly. Expand **Rounding plan** for coverage, **Start a rounding session**, and independent employee-month/patient-stay lists. Expand **Follow-up work** for service issues and assigned actions. Completing work updates these counts locally. Nonclinical leaders do not see patient-rounding work or out-of-scope unit items.

### Start or report

Use the raised **+** for an employee connection, patient round where authorized, operational issue, private grievance/concern, safety huddle, or recognition. Operational issue and private concern are distinct routes. Private reports do not enter the community feed or award points.

### Prepare, listen, and follow through

The pre-conversation brief appears on the existing patient Ready view and employee/clinician/group feedback view. It explains the cadence or stay context and the last reviewed connection. Expand **Commitments & preferences** for authorized open work and the fictional recognition preferences where provided. No additional selection step is required.

Choose **Listen**, acknowledge capture, and start the simulated session. The current prompt, coverage controls, compact timer, Pause/Resume, and Mark moment remain on the listening screen. **Draft items · 2** opens a phone-contained bottom sheet with sample concerns, recognition, and a separate transcript tab. Close with X or Escape to return to the same prompt. No real audio is captured or analyzed.

After review, including a follow-up creates a distinct conversation-linked action in **My actions**. **View follow-through** on the saved conversation opens its activity timeline and current next step. The same timeline is available from actions, cases, huddles, and service issues, with source links and access restrictions. Named owners accept and complete actions; the responsible leader independently verifies another person's completion. Completing an action and verifying it remain separate events. Saving without a follow-up shows the saved conversation event only. Source-linked timelines preserve their Back path.

### File and track a private concern

Choose **Private concern or grievance**, select patient or workplace context, add a title/description/location, request independent routing if the manager is involved, and optionally request anonymity. Submit to see a receipt and policy targets, then open the private report. “Request anonymity” represents a request for protected handling, not implemented anonymous backend infrastructure.

The reporter sees their submission, safe status/activity, targets, and the approved response after delivery is recorded. Investigator-only work is not displayed in the reporter view. A new intake snapshots its policy version and target dates.

### Work a patient grievance on a phone

1. In the default Mark S profile, open **Private cases → Assigned → G101**.
2. Open **Classification and ownership**, choose **Patient grievance**, and save triage.
3. Record acknowledgment, save investigation findings, and submit a response for review.
4. Self-approval is blocked. To simulate a separate authenticated reviewer in this fictional demonstration, open **Desktop administration → Rounding program**, select **Jamie Lee**, and choose **Preview leader on mobile**.
5. Jamie can open G101 and approve Mark’s response. Under **Case actions**, Jamie can accept and complete the assigned follow-up.
6. Preview **Mark S** again. Mark can independently verify the action, record delivery of the approved response, and close the case. Missing classification, findings, approval, delivery, or verified actions block closure.
7. The approved outcome becomes visible to the reporter. **Request further review** reopens the case while preserving its earlier activity.

Changing the preview profile is a demonstration control, not the production authentication or approval mechanism. Production users perform these tasks under their own identities on their phones.

### Run a safety huddle

Open **Safety huddles → 4 North safety huddle**. Start it, mark each agenda topic reviewed, inspect carried-forward risks, and add an operational signal with priority, owner, and due time. A confidential-report link takes sensitive concerns to private intake.

Escalate an existing action to tier 2. The originating action ID and owner remain in place until the receiving tier accepts. Open **North Pavilion leadership huddle** to accept the escalation. No duplicate action is created.

Return to the unit huddle and publish the shift readout. Huddle closure requires agenda review and ownership/due time for high-priority signals, but it does not close outstanding work. Participants can acknowledge the readout; readback is separate from attendance, rounding credit, and action verification.

### Complete a follow-up

Use **My actions** or the action link within a case/huddle. The named owner accepts and records completion; an authorized different coordinator verifies it. Case-origin actions retain case access restrictions. An escalated huddle item remains linked to the same action.

### Compare clinical and nonclinical leaders

In **Rounding program**, preview **Morgan Davis**. Patient rounding is absent; the IT service huddle is available. Preview **Mark S** or **Jamie Lee** for the configured clinical units. Workplace specialists **Taylor Monroe** and **Casey Wright** demonstrate distinct HR permissions. Special case/huddle capabilities are independent of the phone’s Manager/Employee presentation mode.

## Desktop configuration and reports

- **Case & huddle policies:** publish a new acknowledgment/response target version, set the huddle escalation target and readback policy, inspect protected routing, or edit a scheduled huddle’s time, facilitator, and agenda. Live/closed huddle records retain their history.
- **Case & safety reports:** inspect aggregate counts within the current profile’s authorized domains/units. Case closure, meeting completion, action verification, and readbacks are separate measures. Protected narrative investigation stays on mobile.
- **Rounding program / Rounding compliance:** retain the existing responsibility and cadence configuration and actual-versus-expected reporting. Monthly employee work and patient inpatient-stay coverage remain distinct.

## Prototype boundary

Records, status changes, policy versions, approvals, and counts are local fictional demonstrations. The prototype does not provide production authentication, server authorization, durable storage/audit, secure anonymous messaging, outbound delivery, real EHR/HRIS connections, a business-calendar rules engine, or real ambient audio/AI. Recording an acknowledgment or delivery updates a demonstration record; it does not contact a patient, employee, or vendor.

The feature catalog and roadmap make the production requirements and release gates explicit. Competitive superiority is a goal to validate through the benchmark suite, not an established result of this mockup.
