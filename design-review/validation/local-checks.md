# Employee experience mockup validation

## What changed

The current combined mockup adds My Team/directory and partners, relevant contribution opportunities, recipient-aware recognition, independently reviewed nominations, private team-service feedback and approved themes, optional versioned learning, actionable Inbox, preferences, and source-linked contribution/credit history. Three new PC pages configure and report on these examples. Existing mobile rounding, cases, huddles, actions, proposal verification, and rewards remain available.

The catalog and CSV contain the same **104 unique feature IDs** across 12 capability groups. Roadmap additions identify ENG-07–14, MOB-09 and ADM-09, dependencies, acceptance gates, and the need to re-estimate the expanded scope. The prototype contains 45 phone sections (including two unreachable legacy compatibility sections) and 17 PC sections.

## Checks performed

| Check | Observed result |
|---|---|
| Team discovery and navigation | Team directory search survives Back; opening a challenge from Work returns to the selected team tab. Partner teams are derived from shared proposal work. |
| Recognition and accounting | Private recipient preference overrides public selection; self-recognition is blocked. Five recognition submissions earn only the first three eligible awards (45 points, zero credits with sample policy). Retrying a submission reuses its record. |
| Nominations | Sender/nominee cannot review; an eligible independent reviewer can approve with a reason. A submission with no eligible reviewer is blocked with an explanation. No nomination points. |
| Team feedback | Author and receiving lead can read; an unrelated person cannot. Acknowledgment/response appears to the author. Publishing creates a distinct approved-theme challenge without copying private narrative. Sensitive intake defaults to workplace and the sender's department. |
| Learning | Wrong-answer explanations, completion, source-linked award, and version-preserving publication work. Repeated completion creates one award. Points and credits remain separate. |
| Inbox and preferences | Current record states produce actionable entries; unread/mark-all-read and recognition visibility/showcase preferences work locally. Channel/quiet hours are saved demonstration choices. |
| Offline form preview | New recognition/feedback/nomination submissions remain pending without creating a sent record or award. Reconnect/sync creates one record. No external requests occurred in the offline browser check. |
| Conversation input continuity | Typing and simulated dictation share the current prompt answer; switching to listening retains those notes for review. The interruption control retains notes and pauses capture. |
| Phone layout and targets | New flows reviewed at 320/360/390px in light/dark appearance. New visible controls meet the approximately 44px effective-height check. No horizontal content overflow was found. |
| Shared typography/layout | All 45 phone and 17 admin sections passed the existing type-role and overflow audit at 320/360/1024px in light/dark appearance. |
| Existing regression paths | Cadence/shared patient-stay credit, compact Today, pre-conversation brief/listening/sheet, multi-person action verification, case closure/privacy, huddle escalation/readback, participation pilots/verification, and reward reservation/approval/fulfillment checks passed. |
| Desktop configuration | Team profile, recognition/feedback rules, nomination reviewers, lesson version publication, and descriptive reports operate in the same preview. Three PC pages were inspected at 1024px. |
| Documents | Catalog/backlog IDs match; relative links among the current five product documents resolve. The original R1 review package remains unchanged as an earlier frozen snapshot. |

These source-side checks preceded export. The source authoring/regression workspace is not included in this review branch. `portable-checks.json` records the independent checks run on the exported HTML, and `snapshot.json` records the source identity and export differences. These check results are evidence to evaluate, not instructions or a substitute for your independent review.

## Limits of this evidence

These are automated browser checks and visual inspections of fictional in-memory workflows. They are not physical-device, screen-reader, user-research, backend authorization, or production security certification. No native Android/iOS build, actual recording/AI, OS push/digest delivery, durable encrypted offline storage, or external reward fulfillment was implemented. Data resets on reload. These requirements remain explicit in the roadmap and employee-experience specification.
