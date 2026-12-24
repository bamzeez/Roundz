# eVoyce R3 — Claude feedback corrections

This corrective snapshot addresses Claude’s CL-001–021 findings and updates the mockup, the existing **104-feature catalog**, its matching backlog, specifications and roadmap gates.

Branch: `codex/evoyce-claude-fixes`, based on frozen R2 commit `523a0cbd38e654e7db9a6e087b3e5dca24036229`. [R2 remains unchanged](https://github.com/bamzeez/Roundz/tree/codex/evoyce-design-review) for Antigravity’s independent review. R3 here is a design snapshot label; roadmap delivery waves retain their own R0–R5 labels.

## Open and review

Open [mockup/evoyce.html](mockup/evoyce.html) after downloading/cloning this branch. GitHub displays HTML source rather than executing it. No app installation, backend or icon-network dependency is needed. If needed, run `python -m http.server 8765 --directory design-review` from the repository root and open `http://localhost:8765/mockup/evoyce.html`.

The app is inside an iframe, with a 390 × 844 phone adapting to 320px and a separate PC administration/reporting preview. It starts as Alex in Employee mode. Preview as, Connection preview, call interruption and Mobile/Desktop controls outside the phone are reviewer tools. Use the same session while switching people; reload resets fictional data. No real audio, AI, messages, notifications, rewards or integrations occur.

Read [finding dispositions](review/claude-disposition.md), the [workflow assurance contract](product/evoyce-workflow-assurance-spec.md), [catalog](product/evoyce-comprehensive-feature-catalog.md), [roadmap](product/evoyce-product-roadmap.md) and [updated walkthrough](product/evoyce-prototype-guide.md). The [backlog CSV](product/evoyce-feature-backlog.csv) uses the same 104 IDs. [Editable source](mockup/evoyce.fragment.html) excludes the standalone export’s bundled icon library.

## Focused walkthrough

1. **Clinical scope:** preview Mark, switch to Manager, complete a patient conversation, then preview Morgan/Sam. The patient source is absent from their recent rounds and cannot be opened through issues/timelines.
2. **Drafts:** as Mark, open Jamie and write notes; open Morgan and write different notes. Rounds lists independent drafts. Repeat with Patient A/B. Resuming restores the matching person and guide.
3. **Rounding:** completion requires a reviewed summary and configured core topics. Record an unavailable/asleep/declined/interpreter-needed attempt with a revisit note to save work without cadence credit. Captured appreciation requires reviewed text and honors Jamie’s private preference.
4. **Delegated task:** preview Sam → My actions → A201. Accept, submit evidence, then preview the named verifier to return with a reason or verify. Delegation does not reveal the clinical source. Coordinators can arrange owner/verifier coverage.
5. **Operational issue:** Alex submits an issue for IT Support. Morgan receives intake in Inbox/Today and assigns a bounded task. Owner acceptance, evidence and independent verification drive shared status. PC issues are read-only views of those same records.
6. **Private case:** a rounding draft can open reviewed restricted intake with copied-source confirmation. Request identity masking and manager bypass; preview the eligible independent case handlers. Use secure messages and bounded task creation. Changing findings resets approval; reopening preserves the earlier cycle and requires new checks.
7. **Improve:** propose to CH104, select an independent assessor, clarify/resubmit if needed, then pilot a higher-is-better measure from 6 to 9. Retain a failed result before another test. Extend/end an unsuccessful pilot or proceed through implementation and independent verification. Author updates do not earn collaboration bonuses.
8. **Huddles:** escalate as Mark; a different receiving facilitator accepts with owner and decision. Record decisions before closure; prepare next shift to link original unresolved actions. Staff readbacks remain separate from resolution.
9. **Feedback:** receiving lead acknowledges first, writes a separate sanitized theme, previews and confirms the exact organization-visible copy. Trends require distinct colleagues in the calendar month. Approved nominees receive their result; recognition privacy is rechecked in public views.
10. **Offline:** recognition/feedback/nominations can queue, then explicitly sync once with updated receipts. Other shared writes require reconnection. This is an in-memory simulation, not secure durable offline storage.

PC Experience policies configures independent reviewer pools, PX/HR fallback teams and unknown-department intake ownership; existing location/people/prompt/cadence, reward and content administration remains available. All operational work stays on phones.

## Evidence and limits

[Validation notes](validation/local-checks.md), [regression results](validation/regression-results.json), [UI results](validation/ui-results.json) and [snapshot](validation/snapshot.json) identify the tested artifact and boundaries. Source includes 45 phone sections (two hidden compatibility shells) and 17 PC sections. Browser checks do not establish Android/iOS readiness, screen-reader conformance, secure anonymity, authentication, server authorization, immutable audit, real delivery or integration correctness. Those remain roadmap gates.

Use [R3 follow-up review instructions](prompts/claude-workflows.md) for corrective verification. Antigravity’s original review stays on R2; [review instructions](prompts/antigravity-mobile-usability.md) explain the separation. Do not overwrite independent findings or treat these author-run checks as reviewer approval.
