# eVoyce design review: workflow completeness and service design

- **Reviewer:** Claude
- **Snapshot:** eVoyce review R2
- **Repository:** bamzeez/Roundz, branch `codex/evoyce-design-review`
- **Commit reviewed:** `523a0cbd38e654e7db9a6e087b3e5dca24036229`
- **Date:** December 23, 2026
- **Independence:** completed without seeing any Antigravity output. No product file was changed.

## Overall assessment

**The design is not yet ready for user validation of its handoffs. The success paths are.** The grievance, improvement, reward and learning paths each run to a correct end when the expected person does the expected thing. They break when the owner sits in another department, the leader owns the work, the pilot fails, a case is reopened, or a draft is interrupted.

The three most important user problems:

1. **Work is assigned to people who cannot see it.** The mockup's own top-priority safety item is one of them (CL-003). A new operational issue reaches nobody at all (CL-004).
2. **Privacy rules hold in the case queue but not around it.** Nonclinical leaders can open patient conversations and resolve a care-team-only patient concern (CL-001). An investigator sees the name of a reporter who asked for anonymity (CL-002).
3. **"Verified" and "closed" are not dependable.** A reopened grievance closes again in one tap (CL-005), and several ordinary ownership choices leave work that nobody can verify (CL-007).

Three strengths to preserve:

1. **Separate states with real gates.** Assignment, acceptance, completion and independent verification are distinct. Grievance closure refuses to proceed and lists what is missing.
2. **One action keeps its identity.** The same record carries its source, owner and history across a conversation, case, huddle, escalation and timeline.
3. **Honest incentive accounting.** Points and credits stay separate, awards are not duplicated, and policy and cost snapshots hold. The scripted improvement ended at exactly 550 points, 245 credits and 3 of 3.

### Evidence and limits

- **Executed:** `mockup/evoyce.html` in headless Chromium 159, driven through the visible controls as Alex, Mark, Jamie, Sam, Morgan, Taylor and Casey. No page errors occurred.
- **Widths:** most tasks ran at a 390px phone in light theme. A layout check covered 31 screen states at 320, 360 and 390px in both themes. The phone was measured directly, because the wrapper takes 32px of the browser width.
- **Read:** README, baseline, catalog, backlog CSV, roadmap, both specifications, guide, scenarios, validation notes, and selected source.
- **Not tested:** physical Android or iOS devices, on-screen keyboard, screen readers, real audio, push, and anything marked Not tested below.
- **Identity changes** used the supplied "Preview as" control. Most screens re-scope correctly when it changes, so I treat the ones that do not as defects in the illustrated access rules, not as proof about a production backend.
- Screenshots named below are in [`screenshots/`](screenshots/).

## Scenario coverage

4 Complete, 20 Partial, 0 Blocked, 0 Not tested. "Partial" means the main path worked but an expected result failed or a listed step was not executed.

| ID | Task | Status | Persona and mode | Width, theme | Findings | Known boundary | Notes |
|---|---|---|---|---|---|---|---|
| T01 | Scan and act from Manager Today | Partial | Mark, Manager | 390, light; 320 light/dark viewed | CL-003, CL-009 | — | Counts match the brief (2 employees, 4 patients). Due/Done views independent; scroll and originating list restored after a drill-down. Top attention item cannot be accepted by its owner; a completed row opens the generic Rounds list, not that round. |
| T02 | Find an employee or clinician and prepare a conversation | Partial | Mark, Manager | 390, light | CL-006 | — | One-screen selection, all six categories and search work. Brief explains why now. Search survives Back. Opening a second person erases the first person’s note. |
| T03 | Patient experience round with listening | Partial | Mark, Manager | 390, light | CL-006, CL-010, CL-013, CL-017 | Audio, transcript and AI are simulated | Consent gate, pause, moment, sheet and review work. Follow-up needs explicit review. Thank-you receipt is false; private case starts blank; no declined/asleep/unavailable outcome. |
| T04 | Group feedback and cadence boundaries | Partial | Mark, Jamie (Manager); Morgan, Sam (nonclinical) | 390, light | CL-001, CL-017 | — | Group round gave no individual credit. Jamie’s visit covered Patient B for Mark once. No patient launch path for Morgan, but patient conversations and issues are visible to nonclinical leaders. |
| T05 | Follow through from a saved conversation | Partial | Mark, Jamie | 390, light | CL-007, CL-009 | — | Assign, accept, complete, verify and Back all work with Jamie as owner. Include off creates no action. Self-owned follow-up cannot be verified; Mark gets no prompt to verify. |
| T06 | Patient grievance to reviewed closure | Partial | Mark, Jamie | 390, light | CL-005, CL-003, CL-014 | No real response delivery | Premature close and self-approval blocked; full closure completed on the phone. A reopened case closes again with no new work. |
| T07 | Confidential employee concern and scope | Partial | Alex, Morgan, Taylor, Casey, Jamie | 390, light | CL-002, CL-011, CL-009 | No secure anonymous backend | Morgan sees no case. HR routing and independent approval work. Reporter’s name is shown to the investigator and the anonymity request is not. |
| T08 | Safety huddle, escalation, and readback | Partial | Mark, Jamie, Sam, Alex | 390, light | CL-003, CL-012 | No push or on-call delivery | Early close blocked; one action ID survives escalation; actions outlive closure; readback separate. Owners cannot see actions; sender can accept own escalation. |
| T09 | Discover and propose a solution | Complete | Alex, Employee | 390, light | — | — | Follow, draft, return, resume and submit work. Award shown as pending; challenge stays open. |
| T10 | Collaborate, pilot, implement, and verify an improvement | Partial | Alex, Morgan, Mark, Jamie | 390, light | CL-008, CL-007, CL-016 | — | Success path exact: Alex 550/245, IT Support 3/3, source issue resolved. Failed result is not retained anywhere visible and offers no exit but another result. |
| T11 | A constructive idea that is not selected | Partial | Alex, Mark, Jamie | 390, light | CL-007, CL-014 | — | Reason shown, 10/5 awarded once, challenge stays open, self-assessment blocked. Owner-authored idea has no other assessor; clarification has no author reply step. |
| T12 | Points, credits, and redemption fulfillment | Complete | Alex, Jamie, Mark | 390, light | CL-019 | No reward provider | Reserve, cancel, redeem, fulfill, higher-cost approval and self-review block all reconcile. A decline carries no reason. |
| T13 | Reward and challenge policy edge cases | Partial | Administrator; Alex, Jamie, Mark | PC 1100; phone 390, light | CL-007 | Eligibility, expiry and appeals are future work | Paused, out of stock, budget limit, cost and policy snapshots, owner = verifier block all tested. Insufficient credits and changing reviewers/threshold were read in source, not executed. |
| T14 | Configure and monitor the whole program | Partial | Administrator | PC 1100, light | CL-020 | No live feeds | Cadence, responsibility, case policy and compliance changes executed and reflected. Directory upload, guide publishing and location edits Not tested. |
| T15 | Phone usability across widths and themes | Partial | Alex, Mark | 320/360/390, light and dark | CL-021 | Real keyboard, assistive technology, thumb reach | Automated check of 31 screen states (Alex, Mark) at each width/theme: no horizontal overflow or off-screen control. Focus order, long names and contrast Not tested. |
| T16 | Navigation and interruption recovery | Partial | Alex, Mark | 390, light | CL-006, CL-012 | OS call/lock-screen handling | Drawer stays open until X; listening pauses on drawer and interruption; proposal draft survives. Second conversation destroys the first draft; Back after Add signal can duplicate it. |
| T17 | Team identity, discovery and contextual return | Complete | Alex, Employee | 390, light | — | — | Team, tab and search survive challenge, directory and partner-team visits. No private source exposed. Directory scroll restoration Not tested. |
| T18 | Recipient-aware recognition and credit limits | Partial | Alex, Jamie, Sam, Morgan | 390, light | CL-010, CL-018 | — | Private preference overrides public choice; five sends earned three awards (45 points, 0 credits). Showcase opt-out and team recognition Not tested. |
| T19 | Governed nominations and independent review | Partial | Alex, Sam, Mark | 390, light | CL-010 | — | Independent, explained decision; no points; blocked when no reviewer is eligible. The approved nominee is never told. |
| T20 | Team feedback, response and approved theme | Partial | Alex, Jamie, Sam | 390, light | CL-018 | — | Audience stated; Sam cannot read the note; response reaches Alex’s Inbox; protected route defaults correctly. One author can reach the aggregate threshold. |
| T21 | Learning, resume, versioning and source credit | Complete | Alex; Administrator | 390, light; PC | — | — | Resume, explanations, version 1 snapshot after publishing version 2, one award per version all work. |
| T22 | Actionable Inbox, source access and preferences | Partial | Alex, Jamie, Mark, Sam | 390, light | CL-009, CL-018 | No push or digest delivery | Per-person read state, mark-all-read and generic “Private work update” label work. Leader Inbox is empty beside four attention items. Relevance and quiet-hours effects Not tested. |
| T23 | Shared capture and pending/sync states | Partial | Alex, Mark | 390, light | CL-015 | No durable offline storage | Recognition queued, unawarded, then synced once. Typed and dictated notes survive listening and interruption. Feedback and nomination queues Not tested offline. |
| T24 | PC setup, reporting and Android/iOS readiness | Partial | Administrator; Alex | PC 1100; phone 390, light | CL-020, CL-021 | Native builds and all physical-device behavior | Team lead, values, cap, reviewers and lesson version published and reached the phone. Suppressed aggregates shown. Physical-device behavior Not tested. |

## Prioritized findings

Severity follows the supplied rubric. P0 here means a core illustrated task cannot finish, a state falsely claims completion, or protected content is exposed in the mockup. It is not a production security rating.

| ID | Severity | Type | Scenario / screen / persona | Finding | Feature IDs / release | Confidence |
|---|---|---|---|---|---|---|
| CL-001 | P0 | Observed issue | T04 · Rounds, Issues · Morgan, Sam | Nonclinical leaders can open patient conversations and resolve a care-team-only concern | ORG-02, MOB-06, RND-06 / R1–R2 | High |
| CL-002 | P0 | Observed issue | T07 · Case · Alex, Taylor | Anonymity request is hidden from the investigator, and the reporter's name is shown | SPE-02, SPE-05 / R2 | High |
| CL-003 | P0 | Observed issue | T01, T06, T08 · Actions · Sam, Alex | Assigned owners cannot see or accept their work | ACT-01, ACT-02, ACT-08, HUD-03, HUD-04 / R1–R2 | High |
| CL-004 | P0 | Observed issue | T16, T22 · Raise an issue · Alex | A submitted operational issue gets a receipt but reaches no one | ENG-02, ACT-02, MOB-01, MOB-03 / R1–R3 | High |
| CL-005 | P0 | Observed issue | T06 · Case · Mark | A reopened grievance closes again with no new work | GRV-08, ACT-04 / R2 | High |
| CL-006 | P1 | Observed issue | T02, T03, T16 · Rounds · Mark | Starting a second conversation erases the first, and a "Patient A" draft opens Patient B | MOB-02, RND-04, RND-07 / R1 | High |
| CL-007 | P1 | Observed issue | T05, T10, T11 · Actions, Solution | Ordinary ownership choices leave work nobody can verify or assess, and verifiers cannot send work back | ACT-03, ACT-04, ACT-08, ENG-05 / R1–R3 | High |
| CL-008 | P1 | Observed issue | T10 · Solution · Alex, Mark | A failed pilot loses its evidence and has no exit | ENG-05 / R1–R3 | High |
| CL-009 | P1 | Observed issue | T05, T07, T22 · Inbox, Today | Handoffs are not announced, and the leader Inbox says "caught up" while work waits | MOB-03, ENG-12, SPE-04 / R1–R3 | High |
| CL-010 | P1 | Observed issue | T03, T19 · Receipt, Nominations | Recognition is reported as shared but never is, and approved nominees are never told | ENG-03, ENG-10, RND-06 / R1–R2 | High |

### CL-001: Patient conversations and concerns reach nonclinical leaders

- **Reproduce:** as Mark, save a round for Patient A. Preview Morgan (IT) → Rounds. "Patient A · Room 302" with hospital, ward and unit is in Recent conversations; tapping it opens the saved receipt. Then Issues → Overnight noise concern, tagged "Care team only". Morgan can read it and use **Resolve issue**; the status became Resolved.
- **Also seen:** Mark's individual conversation with Morgan appears in other leaders' lists, Morgan's included.
- **Expected versus observed:** nonclinical leaders receive no patient-rounding work. Today, the create menu and "View follow-through" follow that rule. The Rounds and Issues lists do not.
- **Impact:** patient identity and employee check-ins reach leaders with no need to know, and an unrelated manager can end a patient's service recovery.
- **Smallest change:** apply the scope check already used by the follow-through timeline to both lists and to issue detail.
- **Acceptance check:** after Mark's rounds, Morgan and Sam see none of those conversations and no 4 North patient issue. Jamie still sees shared-unit patient coverage.
- **Scope:** already required by the roadmap. No new policy needed. Evidence: [CL-001-morgan-care-team-issue.png](screenshots/CL-001-morgan-care-team-issue.png), [CL-001-morgan-rounds.png](screenshots/CL-001-morgan-rounds.png).

### CL-002: An anonymity request is lost and the name is shown

- **Reproduce:** as Alex, file a workplace concern, choose "Yes — request independent routing" and tick "Request anonymity". The receipt says "Anonymity requested". Preview Taylor through Rounding program and open the case. The activity line reads "Oct 30 … · Alex Chen". Nothing on the screen says anonymity was requested.
- **Expected versus observed:** the known boundary is that no secure anonymous backend exists. This is different: the request is accepted, then neither honored nor passed on.
- **Impact:** a reporter who fears retaliation is identified to the case team, who may use the name without knowing they were asked not to.
- **Smallest change:** show "Reporter requested anonymity" at the top of the case, replace the name with "Reporter", and reword the checkbox to state who can still see the identity.
- **Acceptance check:** with the box ticked, no case-team screen shows the name, and the request is visible before any investigator action.
- **Conflict with the roadmap:** R2 says not to ship an anonymity checkbox until exposure and wording are reviewed. Hiding the checkbox until then is a valid alternative. Needs a policy decision (question 2). Evidence: [CL-002-investigator-view.png](screenshots/CL-002-investigator-view.png), [CL-002-reporter-receipt.png](screenshots/CL-002-reporter-receipt.png).

### CL-003: Owners cannot see the work assigned to them

- **Reproduce, seeded data:** Mark's first attention item is "Equipment monitoring alert · High priority · Sam Rivera · Awaiting acceptance". Preview Sam: Today says "No immediate attention items", Safety huddles says none are assigned, and My actions omits it.
- **Reproduce, new work:** add a High huddle signal owned by Alex, or reassign case action A101 to Alex. In both cases Alex's My actions reads "No actions are available in this view."
- **Cause (source):** the owner list offers every active employee, but action access follows the huddle's department or the case team. Conversation actions already handle this correctly.
- **Impact:** a high-priority risk waits forever for acceptance. The unverified case action also blocks grievance closure until a coordinator reassigns it.
- **Smallest change:** let a named owner see a minimal version of the action (title, due time, accept, complete) without the source narrative. For case actions, limit the owner list to the case team unless a sanitized title is written.
- **Acceptance check:** every person selectable as an owner can find, accept and complete the action on a phone, and still cannot open the restricted source.
- **Related:** service issues use a third model. Assigning one to Jamie sets "In progress" with no acceptance, Inbox entry or My actions entry. Evidence: [CL-003-sam-actions.png](screenshots/CL-003-sam-actions.png).

### CL-004: Operational issues have an intake but no destination

- **Reproduce:** as Alex, My issues → Raise an issue → submit "Badge reader broken". The app says "Concern received… You can track its next update here." Check Issues and Inbox as Morgan and Mark, then the PC Issue workspace. It is in none of them.
- **Also seen:** the row has no status detail and cannot be opened. It also appears under **My submissions** for Sam, who did not submit it. That list is not re-scoped, although the form offers "Assigned team only" and an anonymous option.
- **Impact:** the most common employee contribution ends at the receipt, which undermines "You said / We did" and hides real problems.
- **Smallest change:** create a real issue record with department, "Needs owner" and submitter; list it in the receiving leader's Issues and Today; scope My submissions to its author.
- **Acceptance check:** Alex submits, the receiving leader assigns an owner on a phone, and Alex sees the new status. No other employee sees it under My submissions.
- **Scope:** omitted from the design, not a stated prototype limit. The option "Not sure · Let admin route it" also implies operational triage on a PC, which conflicts with the phone-first baseline. Evidence: [CL-004-receipt.png](screenshots/CL-004-receipt.png), [CL-004-sam-sees-submission.png](screenshots/CL-004-sam-sees-submission.png).

### CL-005: A reopened grievance closes again without any work

- **Reproduce:** close G101 through the full path. Tap **Request further review**; status becomes Reopened. Tap **Verify and close case**. It closes immediately, and the log repeats "Case closed after review, communication, and action verification."
- **Second path to the same problem:** after approval, change the findings and save. The earlier approval stands, and delivery and closure proceed on a response the approver never compared with the new findings.
- **Expected versus observed:** acknowledgment, approval, delivery and verified actions all carry over from the first review. Reopening asks for no reason and sets no new target date.
- **Impact:** a dissatisfied patient or employee can be closed out twice on the same evidence, with a record that says otherwise.
- **Smallest change:** require a reopening reason, start a new review cycle that clears approval and delivery, keep the earlier cycle readable, and clear approval whenever findings change.
- **Acceptance check:** closing a reopened case is blocked until new findings, a new independent approval and a new delivery are recorded.
- **Scope:** required by GRV-08 and ACT-04. New target dates need a policy default. Evidence: [CL-005-reclosed.png](screenshots/CL-005-reclosed.png).

### CL-006: A second conversation destroys the first draft

- **Reproduce, employee:** type a note for Jamie, go back, open Morgan, then reopen Jamie. The note is gone, with no warning. "Resume your draft" only ever offers the latest person.
- **Reproduce, patient:** round on Patient A and choose **Pause and keep as draft**. Start listening with Patient B. In Rounds, tap the row "Patient A · Room 302 · Draft · Continue review". The Review screen opens for **Patient B · Room 308**.
- **Impact:** leaders move between rooms and get interrupted. They lose what someone told them, and may review one patient believing it is another.
- **Smallest change:** hold drafts by person or stay, list each one, and make each row open its own record. If only one draft can be supported for now, warn before replacing it.
- **Acceptance check:** with three unfinished conversations, each row reopens the right person with its notes, prompt position and coverage intact.
- **Scope:** preserved drafts are a confirmed requirement. Severity is P1 rather than P0 because the person's name is visible on the Review screen. Evidence: [CL-006-patient-b-from-a-row.png](screenshots/CL-006-patient-b-from-a-row.png).

### CL-007: Ownership choices that leave no eligible verifier

| Choice made on the phone | Result observed |
|---|---|
| Leader keeps a conversation follow-up. For typed employee rounds the owner field starts as the leader. | After completion, Verify is disabled and Assign owner answers "Completion is awaiting independent verification." |
| Challenge verifier (Jamie) authors the selected idea | "Awaiting independent verification by Jamie Lee. The proposer and implementer cannot verify their own work." Nobody has a Verify control. |
| Challenge owner (Mark) submits an idea to his own challenge | "Another authorized owner must assess your proposal." No other assessor exists. |

- **From source, not executed:** choosing the verifier as pilot owner has the same result. The PC challenge form that changes the verifier is disabled once a pilot starts.
- **Related gap:** verification only approves. No screen lets a verifier return incomplete work with a reason, for actions or improvements.
- **Impact:** real work sits in "Awaiting verification" permanently, and contributors are never credited.
- **Smallest change:** check for an eligible verifier when the owner is chosen, name that person beside the owner, and add "Return with reason", which reopens the action for its owner.
- **Acceptance check:** every completed item shows a named, eligible verifier who can approve or return it on a phone. No sequence of choices reaches a state without one.
- **Dependency:** a rule for substitute verifiers (question 3). Evidence: [CL-007-self-owned.png](screenshots/CL-007-self-owned.png), [CL-007-verifier-is-author.png](screenshots/CL-007-verifier-is-author.png).

### CL-008: A failed pilot loses its evidence and cannot end

- **Reproduce:** record result 2 against a target of 1 with evidence. The status stays Piloting and the same form remains. The timeline says only "Pilot learning recorded · Target not yet met", without the number or evidence. Recording 0.8 then replaces it.
- **No exit:** Mark, the challenge owner, has no control to stop, extend or change the pilot. **Propose a solution** stays disabled for everyone, so one failed idea blocks the problem.
- **Also seen:** the seeded challenge "Make shared spaces easier to reset" has a target of "6/10 → 9/10". Entering baseline 6 and target 9 is refused because the baseline must be above the target. Its own published goal cannot be piloted.
- **Impact:** staff are pushed to keep testing until a number passes, and the organization loses the learning the specification promises to keep.
- **Smallest change:** keep every result as a dated entry; give the owner "Try again", "End pilot and reopen for ideas" and "Close without adoption", each with a reason; add a higher-or-lower-is-better choice.
- **Acceptance check:** after a failed pilot, result and evidence stay visible, another person can propose, and the challenge's own 6 → 9 target can be entered.
- **Scope:** specified in the participation specification, including credit for useful inconclusive work, but not illustrated. Evidence: [CL-008-ch104.png](screenshots/CL-008-ch104.png), [CL-008-failed-pilot.png](screenshots/CL-008-failed-pilot.png).

### CL-009: Handoffs are silent

- **Reproduce:** open Mark's Inbox in a fresh session. It reads "0 updates… You're caught up." His Today lists four attention items, including an unacknowledged grievance and an ownerless patient concern.
- **Verification handoffs:** when Jamie completed Mark's follow-up, neither Mark's Today attention list nor his Inbox mentioned it. The only trace was the receipt or My actions, if he thought to look. Improvement verification reached Jamie's Inbox but not her Today list.
- **Reporter:** Alex's private report moved from Received to Approved response with nothing in his Inbox. The case also offers him no way to reply or add information, which SPE-04 calls for.
- **Impact:** follow-through depends on memory at exactly the step meant to provide independent assurance.
- **Smallest change:** feed Today and Inbox from one list of items needing this person, and add "Verify completion" and "Your private report has an update" using the existing generic private wording.
- **Acceptance check:** each handoff in T05, T06, T07 and T10 produces one entry for the next person, opening the exact record. "Caught up" appears only when Today has no attention items either.
- **Scope:** entries within the app only. Push delivery stays a known boundary. Evidence: [CL-009-mark-inbox.png](screenshots/CL-009-mark-inbox.png).

### CL-010: Recognition does not reach the person recognized

- **Reproduce, conversation:** in a patient round, tick "Include a team-visible thank-you" for Jamie and save. The receipt says "Reviewed thank-you shared with the team". No story appears in the Thanks feed, in Jamie's stories or in her Inbox, and no recognition record exists.
- **Preference conflict:** Jamie's setting is private recognition. The composer enforces it; this checkbox offers only team-visible sharing.
- **Reproduce, nomination:** Alex nominates Sam and Mark approves. Alex is told. Sam's Nominations, Inbox and team page show nothing.
- **Impact:** leaders believe they thanked someone who never hears it, and an award decision has no visible result.
- **Smallest change:** create the thank-you through the existing composer so preferences apply, and say "shared" only when a record exists. On approval, tell the nominee, then publish only if their preferences allow.
- **Acceptance check:** the conversation thank-you is visible to Jamie and Mark only. Sam receives the approved nomination and its reason.
- **Scope:** ceremonies and external delivery remain production work. Telling the nominee inside the app is not listed as excluded. Evidence: [CL-010-thank-you-receipt.png](screenshots/CL-010-thank-you-receipt.png).

## Appendix: additional findings

All were executed unless marked otherwise.

| ID | Severity | Type | Finding and evidence | Smallest change and check | Feature IDs / release |
|---|---|---|---|---|---|
| CL-011 | P1 | Observed issue | **Conflict routing makes the reporter the case owner (T07).** Jamie files a patient concern and says it involves her manager, Mark. Mark is excluded, and Jamie becomes owner of her own report. She can triage it, but no second person can approve the response. | Exclude the reporter and require two eligible people, or route to a named fallback. Check: Jamie cannot work her own report, and it can still close. | GRV-05, SPE-03 / R2 |
| CL-012 | P1 | Observed issue | **Escalation and huddle continuity (T08).** Mark sent an escalation and accepted it himself in a tier 2 huddle that had not started. The owner stayed Sam, still unaccepted. The readout text gives only counts and records no decisions. Back after adding a signal returns to the filled form; submitting again created a [duplicate high-priority action](screenshots/CL-012-duplicate-signal.png). No next-shift huddle exists to show carry-forward. | Block self-acceptance, name the accountable person after acceptance, record decisions and key risks in the readout, and return Back to the huddle. | HUD-04, HUD-05, HUD-07, ACT-03 / R1–R3 |
| CL-013 | P2 | Observed issue | **"Open a private case from this draft" opens a blank form (T03).** Only the unit was filled. The leader must retype the concern. | Offer reviewed text for editing and show the source link. Check: nothing is copied without confirmation. | PAT-06 / R2 |
| CL-014 | P2 | Observed issue | **Requests for more input have no reply step (T06, T11).** An author asked for clarification can only add a "refinement"; the status does not change. "Share suggestion" on an issue promises assessment, but the suggestion never reached Mark's issue view or Inbox. The case screen has no control to add a follow-up action. | Add "Reply and resubmit"; send suggestions into the proposal flow; add "New case action". | ENG-05, ENG-02, GRV-06 / R1–R3 |
| CL-015 | P2 | Observed issue | **The offline banner contradicts what happens (T23).** It says "submissions are not sent", yet a private report returned "Report received" and a proposal became Submitted. After a successful sync, the recognition form still says "Not sent". Limited offline scope is documented; the wording is the defect. | Limit the banner to supported forms or block the others. Replace the message after sync. | MOB-05 / R2 |
| CL-016 | P2 | Observed issue | **Authors can earn refinement credit on their own idea (T10).** Alex refined his own proposal, Mark credited it, and Alex gained an extra 10 points and 5 credits. The outcome lists "Alex Chen, Alex Chen, Morgan Davis". | Treat author additions as edits. Check: the scripted total stays 550/245 whatever the author adds. | ENG-04, ENG-05 / R1–R3 |
| CL-017 | P2 | Observed issue and requirement gap | **Cadence credit has almost no floor (T04).** The single word "ok", with 0 of 4 topics covered, satisfied Morgan's monthly requirement. Separately, declined, asleep, unavailable and interpreter-needed outcomes (PAT-03, P0 / R1) are not illustrated. | Define minimum completion. Add "Could not complete" with a reason and next attempt, giving no credit. | RND-07, PAT-03 / R1 |
| CL-018 | P2 | Observed issue | **Feedback and recognition privacy edges (T18, T20).** Three notes from one author met the three-submission threshold and published "3 of 3". A lead published the private note word for word as a public challenge, before acknowledging it and with no preview. A public story stayed visible after its recipient chose private recognition. | Count distinct authors, add a preview with a confirmation, and state or change the rule for older stories. | ENG-07, ENG-09, ENG-14 / R1–R3 |
| CL-019 | P2 | Observed issue | **Reward declines carry no reason (T12).** Jamie sees only "Declined". Proposals and nominations both require an explanation. | Require a short reason and show it on the request. | ENG-04 / R1–R3 |
| CL-020 | P2 | Observed issue and requirement gap | **Phone and PC, and release waves, disagree (T14, T24).** The PC Issue workspace assigns and resolves issues, including one absent from the phone. In the roadmap, R1 opens private intake (SPE-01), but conflict bypass (SPE-03) and governed closure (GRV-08) wait for R2. | Make the PC view read-only or match the phone's records. Move conflict bypass and a minimum response path into R1, or defer private intake. | MOB-01, SPE-01, SPE-03, GRV-01 / R1–R2 |
| CL-021 | P3 | Observed issue | **Documents and mockup differ (T15, T24).** The baseline and employee experience specification say new phone forms use 16px text; the recognition fields measured 14px. The participation specification still cites a 94-item catalog. Two expandable headings measured 22px high and the follow-up "Include" checkbox 19px, against a target near 44px. | Correct the style or the claim; enlarge those targets. | MOB-04 / R1 |

Catalog and backlog CSV agree on all 104 IDs, priorities and release waves.

## Completeness and open questions

**Most important missing or ambiguous journeys**

- **Confirmed requirements not met in the mockup:** issue intake to owner (ENG-02, ACT-02), owner access across departments (ACT-08), a new review cycle after reopening (GRV-08), and a pilot that ends without adoption (ENG-05).
- **Required but not illustrated:** unavailable or declined patient visits (PAT-03), reporter replies (SPE-04), and next-shift carry-forward (HUD-04).
- **Known limits, not counted as defects:** authentication, durable storage, real audio, push, native builds, external fulfillment, proposal merging and general challenge authoring.

**Can every operational task be completed on a phone?** Mostly. Rounding, grievance work, huddles, proposals, nominations, feedback and rewards all have phone paths. The exceptions are routing a new issue (CL-004) and replacing a conflicted verifier (CL-007), which has no path after a pilot starts, even on the PC.

**Material product questions**

1. After tier 2 accepts an escalation, who is accountable: the original owner, the tier 2 facilitator, or a newly named person?
2. Does "Request anonymity" hide the reporter from the manager only, or from investigators too?
3. When a leader owns a follow-up, or a verifier contributes to the idea, who verifies instead?
4. What may an owner outside the source department or case team see, and may case actions leave the case team at all?
5. What is the minimum for a conversation to count toward cadence?

## Recommended next iteration

1. **One access and ownership rule for every work item** (CL-001, CL-003, CL-004, CL-011). *Validate:* give three leaders and three staff in different departments one assigned item each. All find and accept it unaided, and none can open a source outside their scope.
2. **Always an eligible next person, and always told** (CL-007, CL-009, CL-012). Name the verifier at assignment, allow return with a reason, and feed Today and Inbox from one list. *Validate:* a two-person relay with no verbal prompting; measure the time from completion to verification.
3. **Honest endings and restarts** (CL-005, CL-008). New review cycle on reopening; retained pilot results with a way to stop. *Validate:* ask an investigator and a challenge owner to handle a dissatisfied reporter and a failed pilot, then explain the record to a third person.
4. **Safe drafts and truthful receipts** (CL-006, CL-010, CL-015). *Validate:* interrupt a leader across three rooms. No note is lost or attached to the wrong patient, and every "shared" message can be found by its recipient.
5. **Settle anonymity before testing it with staff** (CL-002). Decide question 2, then fix or hide the checkbox. *Validate:* employees can say in their own words who will know their name.

Changes 1 and 2 can be tested together in one relay session, as can 3 and 4. None requires a new footer destination, a new mode or a visual redesign.
