# Review Workflow (default)

Full review of a package across the applicable lenses.

## Steps

1. **Collect the package.** List every artifact the user gave or linked. If a link cannot be reached, say so and continue with the rest; do not stop the review over one missing file unless it is the main document.

2. **Read everything.** Follow `Intake.md` for each artifact type. Extract deck notes with the extract tool, run the way `Intake.md` says. Do not start judging during the read; note page, slide and section references as you go.

3. **Write the work map.** Per `Intake.md`. If the author's goal is unclear, write the most plausible reading and flag it as the first question for the author. Record whether the author's organization has written principles of its own, and whether the package includes them.

4. **Steelman.** Write two or three sentences stating the strongest version of the work: what it is trying to achieve and why its approach could be right. It opens the review's section "The work as we read it", ahead of the compressed map.

5. **Choose lenses.** Read `Lenses.md`, and with it the "Rules for each finding" section of `ReviewFormat.md`, which holds the severity definitions used in step 7. Lenses 1 to 5 and 9 apply to any work. Lenses 6, 7 and 8 are chosen one at a time, by the test at the top of `Lenses.md`. Lenses 10 to 14 are specialist lenses: apply one when the work is of the kind named in its "Applies to" line, and for such a work it usually leads the review. Specialist lenses that do not apply are left out of the Skipped list. Record the ones skipped with the reason, and mark a lens "in part" when only a few of its questions applied. When the user named a principle or chapter, find it in `Coverage.md` and make sure its lens is applied.

6. **Apply each lens.** For each chosen lens, work through its questions against the map and the artifacts, and decide for each candidate whether it is about the thinking or the design. Collect candidate strengths and candidate holes with citations. Check each candidate hole against the lens's "Where this lens breaks" section and the work's stated constraints before keeping it. Keep a note of each one softened or dropped; step 10 needs them.

7. **Merge and rank.** Several lenses will flag the same root issue from different sides (a plan with no named owner is a lens 6 problem, and also the reason the lens 2 plan stops at approval). Merge them into one hole named by the root issue and list the lenses. Rank by severity for the author's own goal, then by confidence, then by how cheap the fix is, cheapest first. Drop any candidate that departs from a principle and costs the author nothing; this kind of drop is reported only when the reader would wonder why the point was missed.

8. **Write suggestions.** For each hole, the smallest change that closes it, stated so the author could edit the work with it. Where a fact is missing, the suggestion is to supply it, and the fact itself goes under Questions.

9. **Write questions.** Every hole whose confidence is "depends on a missing fact" needs a question that would settle it.

10. **Write the review** to file using `ReviewFormat.md`, including the required section "Where the principles don't fit". Then reread it once as the author: is every finding cited, is every principle stated in plain words, is anything a label in place of a finding, does any finding pass judgment on a person's character or ability (asking for a named owner does not), did the review recommend a method of Dalio's firm? Fix what fails.

11. **Report** to the user in chat: the review's Overall read cut down to two sentences, the top two holes by name, the path to the review file, and any artifact that could not be read or that lacked speaker notes.

## For large packages

When the package is long, parallel subagents can each apply a subset of lenses to the same work map. Give each subagent the map, the artifact paths, its lenses from `Lenses.md` and the finding rules from `ReviewFormat.md`. Merge and rank yourself (steps 7 to 10); never paste subagent output into the review unread.
