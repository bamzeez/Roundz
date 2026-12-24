> R3 note: preserve the independent R2 reports. Apply the comparison rubric below to the frozen R2 baseline first, then record R3 corrective status separately using `review/claude-disposition.md`. Never rewrite original findings as though their authors rescored R3.

# Prompt for reconciling the two reviews

Review the completed Claude and Google Antigravity reports against the same eVoyce R2 package. Preserve each original finding ID and its evidence. Do not treat model agreement or a majority vote as proof.

1. Build one findings register, merging duplicates while retaining source IDs and genuine disagreements.
2. Separate reproduced prototype issues, plausible usability hypotheses, requirement/policy decisions, intentional prototype boundaries, and optional polish.
3. Check recommendations against confirmed mobile-first scope, cadence/stay rules, relationship/context distinctions, source privacy, human review, ownership/verification, team-first rewards, and the established design language.
4. Cross-reference catalog IDs and roadmap releases. Identify missing acceptance scenarios or contradictions. Correct any reviewer claim unsupported by the files or inspected behavior.
5. Prioritize user harm, task failure, recovery, frequency, and implementation effort. Clearly identify decisions that need the product owner's judgment; routine fixes should have a concrete proposed result.
6. Recommend one cohesive iteration of three to five changes, with affected screens, expected behavior, dependencies, acceptance checks, and remaining risks. Identify important issues deferred beyond that iteration.

Return: a short assessment; a consolidated prioritized table; disagreements requiring evidence; at most five product questions; and an implementation-ready next-iteration plan. State which additional browser or user tests are needed. Preserve the independent reports as evidence and keep speculative findings labeled.
