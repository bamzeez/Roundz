# eVoyce employee participation: feature definition

## R3 correction contract

Read the [workflow assurance specification](evoyce-workflow-assurance-spec.md) for the current draft keys, independent handling, review cycles, completion floor, directional experiments, distinct-colleague threshold, publication approval and offline behavior. These rules supersede looser prototype behavior described in the earlier walkthrough. The catalog remains 104 IDs, with 45 phone sections and 17 PC sections. R2 stays frozen for Antigravity; R3 is the corrective design branch.

## Product direction

Gamification and crowdsourced solutions are core parts of the employee experience. Employees contribute to unresolved problems, collaborate across departments, receive visible credit, and earn both recognition and redeemable rewards. Team progress remains more prominent than individual rankings. Leaders can participate through Employee mode.

Confirmed direction: mobile-first operational use; PC administration/reporting; recognition plus redeemable rewards; team-first progress; solutions to unresolved issues and challenges originating elsewhere in the app. The detailed defaults below are proposals for product review. Point values, catalog benefits, budgets, eligibility, and approval thresholds require organization-specific configuration.

## Employee experience extension

The [employee experience specification](evoyce-employee-experience-spec.md) adds ENG-07–14: team identity, relevant opportunities, service feedback, governed nominations, versioned learning, actionable Inbox, preferences, and contribution history. Recognition values/visibility/caps augment the existing accounting; nominations and feedback do not earn points. Optional learning uses a separately governed once-per-version award. The existing proposal/pilot/independent-verification and reward reservation/fulfillment rules remain authoritative.

## The connected participation journey

An issue, rounding theme, huddle item, or other operational problem can lead to a challenge. An accountable owner publishes a clear problem statement, eligible audience, constraints, desired outcome, and next update. Employees discover relevant challenges, propose solutions, improve one another's proposals, and follow decisions. The owner assesses proposals, runs a bounded pilot where appropriate, and records evidence. A verified result produces an update, contributor credit, and eligible rewards.

Keep the original problem, its challenge, solution proposals, experiments, and implementation actions linked. Creating a proposal does not resolve the problem. Selecting a proposal does not verify implementation. One operational action retains its identity across these views.

## Crowdsourcing requirements

| Capability | Expected behavior |
|---|---|
| Discover work needing ideas | Phone feed has a Challenges view with concise problem, location/department, state, owner, proposal count, and next update. Default to relevant open challenges; permit discovery across authorized departments. |
| Publish from an existing problem | Authorized owners create a linked challenge from operational issues, reviewed rounding themes, or huddle work. An employee can propose a challenge through the existing issue route. Publishing establishes the audience and accountable owner. |
| Ask a useful question | State the problem, impact, constraints, what has been tried, desired result, and assessment criteria. Include an idea deadline when useful; show the next decision/update even without a deadline. |
| Suggest a solution | A short mobile form captures the idea, expected benefit, practical steps, dependencies/resources, and optional supporting material. Saving a draft and returning must preserve work. |
| Improve proposals together | Employees ask clarifying questions, suggest refinements, join a proposal, and identify similar ideas. Preserve original authors and credited collaborators when merging proposals. |
| Express support | Support/helpful reactions inform discussion. Popularity does not select a winning proposal, override urgency, or determine safety decisions. Show the assessment criteria and owner rationale. |
| Make decisions visible | Owner acknowledges receipt, requests details if needed, records assessment and the next update, and explains selection, deferral, duplication, or rejection. A constructive idea can receive contribution credit even when not selected. |
| Pilot and implement | Selected proposals gain an experiment owner, success measure, baseline, review date, and linked actions. Implementation and verification remain distinct milestones. Record inconclusive results as learning. |
| Close the loop | Publish an appropriate You said / We did update with outcome and contributors. Deferred or unsuccessful proposals receive an explanation and may be reconsidered. Reopened problems retain their history. |
| Handle resolved work | Closed challenges retain proposals and results for learning. New proposals require reopening the challenge or creating a clearly linked new improvement opportunity. |

Proposed challenge states: Draft → Open for ideas → Assessing → Piloting → Implementing → Verified / Closed. Paused, Reopened, and Closed without adoption require an explanation. Proposed proposal states: Submitted → Clarification / Assessment → Selected for pilot / Deferred / Not selected / Merged → Implemented → Verified. Each record keeps its own state.

## Recognition and rewards

Use two clearly named measures:

- **Contribution points:** earned progress toward levels, badges, and team milestones. Redeeming a benefit does not reduce earned recognition progress.
- **Reward credits:** available balance that can be exchanged for configured benefits. Show pending awards, available credits, reserved redemptions, and completed/reversed transactions separately.

The administration policy defines which events award points, credits, or both. Every award links to the contribution, applicable policy version, reason, and reviewer when required. Repeated taps or retries must not create repeated awards.

| Contribution | Proposed incentive rule |
|---|---|
| Submit a constructive solution | A modest, capped participation award after eligibility/moderation review; acceptance is not required. Drafts and duplicates do not generate repeated awards. |
| Make a useful refinement or contribution | Credit acknowledged by an independent reviewer or proposal owner under the policy; collaborators remain visible. |
| Help run a selected experiment | Milestone credit after the agreed evidence is recorded, including useful inconclusive findings. |
| Deliver an adopted improvement | Larger award after outcome verification. Attribute credit across the team rather than awarding only the person who closes the record. |
| Recognize a colleague or team | Optional modest contribution points with caps and review rules; do not make reciprocal recognition an unlimited source of redeemable credits. |
| Participate in an approved learning challenge | Optional policy-defined milestones with equivalent opportunities across shifts and departments. |

Proposed exclusions: login/tap counts, raw votes, repeated comments, grievance/incident-report volume, fewer reported concerns, private case outcomes, and additional patient visits beyond the expected requirement. Mandatory acknowledgment or reporting must remain usable without competitive pressure. These defaults protect the purpose of existing rounding and reporting workflows.

## Redeemable reward experience

Employees use a Rewards area on their phones to see balances, eligible benefits, credit cost, availability, redemption history, and fulfillment status. Example catalog categories are a coffee voucher, organization merchandise, or an approved team experience; the organization determines actual benefits. Display eligibility and relevant terms before confirmation.

Redemption flow: select reward → review cost/availability → confirm → reserve credits → fulfill or seek required approval → notify employee. A declined, expired, or canceled unfulfilled request releases reserved credits according to the published policy. Completed fulfillment consumes the reservation once. An unavailable item cannot silently consume credits. The employee can check status and ask for help from the same screen.

Award states: Pending → Confirmed / Declined; later corrections use a reasoned reversal. Redemption states: Requested → Awaiting approval / Ready for fulfillment → Fulfilled / Declined / Canceled / Expired. Maintain an auditable ledger; a correction does not silently overwrite the earlier transaction.

The same person cannot approve their own discretionary award. Review thresholds, per-person caps, team allocation rules, budget ceilings, catalog stock, expiration, redemption cancellations, and disputes are configurable. Preserve the employee's earned-credit history when they transfer teams. Do not promise a benefit before the applicable budget and fulfillment process are enabled.

## Mobile and administration surfaces

Employee mode retains the current footer. **Feed** provides Updates / Challenges / Recognition views. A challenge detail opens proposals, contributor discussion, decision history, and linked follow-through. **Progress** contains My contribution, Team progress, and Rewards, including balances, catalog, and redemption status. Recognition preferences remain accessible from the employee profile. Avoid adding a footer destination for every feature.

Leaders sponsor and assess challenges, record pilot decisions, and recognize contributions on phones. Operational reviewers approve eligible contributions/awards/redemptions on phones where required. A specialist capability does not require a new application mode.

PC administration configures challenge categories/audiences/assessment rules, ownership and moderation, reward policies, point/credit schedules, budgets, catalog benefits/stock, fulfillment methods, eligibility, approvers, caps, team definitions, and notifications. PC reports show participation, assessment response time, proposal-to-pilot/adoption, verified improvement, recognition distribution, award reversals, credit liability/reservations, spend, and fulfillment delays. Include denominators and applicable policy versions.

## Visibility and fairness rules

Challenge content is a separately approved, audience-appropriate artifact. A sensitive issue can yield a generalized operational challenge only after human review; the private source, identities, patient/HR narrative, and source existence must not become discoverable to unauthorized employees. A public challenge never grants access to its original case.

Show team accomplishments prominently. Proposed default: individuals see their own progress and credited contributions; broad individual rankings are optional. Recognize helpful participation and learning alongside implemented solutions. Team comparisons account for eligible participants and time in the team; a larger team or daytime shift should not win merely through raw activity volume. Permit participation without public ranking and provide a way to question award decisions.

## Acceptance scenarios for design review

1. An employee on a phone finds an unresolved challenge from another authorized department, submits an idea, and follows its next decision.
2. A second employee refines the idea; both remain credited when proposals are merged and later adopted.
3. A leader assesses a less-popular proposal against stated criteria and records why it was selected for a pilot.
4. An owner records an inconclusive experiment, communicates the learning, and awards eligible contribution credit without marking the problem solved.
5. Verified implementation updates the original work, shared follow-through timeline, employee update, team milestone, and applicable award once.
6. A constructive but unselected idea receives a reasoned decision and any eligible participation credit.
7. An employee redeems a configured benefit; the credit balance and fulfillment state agree. A duplicate submission creates one request.
8. An out-of-stock, declined, or canceled unfulfilled request leaves or restores the correct available balance, with an explanation.
9. A restricted grievance produces no public post or reward automatically. Unauthorized employees cannot infer the source from links, search, notifications, or proposal activity.
10. A new or night-shift employee has a reasonable path to contribute; transferring teams preserves personal awards and does not duplicate historical team credit.

## Scope and delivery implications

This specifies ENG-01–06 and related ACT/ADM capabilities in the existing 104-feature catalog; the feature-ID inventory is unchanged. Crowdsourcing and rewards move from optional enrichment to core product scope. The existing indicative roadmap needs re-estimation for this expanded commitment, particularly reward accounting, fulfillment, moderation, and challenge assessment.

Proposed sequence: R0 settles eligibility, lifecycle, ownership, budgets, fulfillment, and measures; R1 establishes mobile discovery, proposals, decisions, recognition, and contribution tracking; R2 introduces bounded pilots and a controlled redeemable catalog with approvals/fulfillment; R3 expands cross-team challenges and repeatable improvement programs. R5 scales analytics and optimization. Rewards remain disabled for an organization until its policy, funding, and fulfillment are configured.

Before the cross-model design review, use these acceptance scenarios plus the current rounding/case/huddle journeys as the baseline. The updated mockup now demonstrates challenge discovery, proposals and retained drafts, reviewed collaboration credit, assessment, measured pilots, implementation, independent verification, linked outcomes, team milestones, contribution points, credit reservations/cancellation/fulfillment, and desktop policies/reports. The prototype guide documents the walkthrough and limitations. Production fulfillment, durable accounting, comprehensive moderation/appeals, arbitrary challenge publishing, proposal merging, and the complete eligibility/expiration rules remain to be implemented.
