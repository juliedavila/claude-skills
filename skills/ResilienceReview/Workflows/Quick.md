# Quick Workflow

A fast read of one artifact. Run it only when the user asks for a quick or first read, or names a time limit. A request to review one file, with no such words, gets the Review workflow.

Quick reads the one artifact it is given and opens no other file, whether the artifact links to it or only names it. When the user hands over several artifacts and asks for a quick read, review the main one (the design doc if there is one, otherwise the deck) and list the others in the Offer.

## What Quick loads

- From `Intake.md`: the row for the artifact's type under "Reading each artifact type", and the citation forms under "Multi-artifact packages". Quick writes its own short map in step 2 and does not build Intake's full proposal map.
- From `Lenses.md`: the index at the top, then the three lenses picked in step 3, each in full.
- From `ReviewFormat.md`: the **Rules for each finding** section, including the escape-point rule. Quick does not use the file rule or the full template.

The result goes in chat, in the shape given in step 5. Write it to a file as well only when asked. A brief from the PanelReview skill that names an output path is such a request.

## Steps

1. **Read the artifact fully.** Use the `Intake.md` row for its type, and still read deck notes. Decide which meaning of safety the artifact uses.
2. **Write a short map: problem, change, decision asked, stage, hazards named** (those stated and those a reviewer would expect). The map is delivered, not working notes. Where the artifact does not state the problem or the decision, write the most plausible reading and mark it "inferred". Intake's automatic Low hole for an unstated ask does not apply in Quick. Take the stage from the five values in `Intake.md`. If the artifact carries dates, check them against today's date; a date already past is a candidate hole.
3. **Pick three lenses** from the index at the top of `Lenses.md`: the three whose questions this artifact most depends on. If the artifact adds or changes a defect source, lens 3 is one of them. If it puts an agent or automation in a position to act, lenses 1 and 7 apply together and share one of the three slots: fold the controller question into lens 7 and say so. Read the picked lenses in full.
4. **Apply them.** Work each lens's questions against the artifact and collect candidate strengths and candidate holes with citations. Check each candidate hole against that lens's "Where this lens breaks" paragraph and against the artifact's constraints, whether stated or plainly evident (mark an evident one as inferred). Where a limit applies, soften or drop the hole and keep a line for "Limits and gaps". Something the artifact does not mention is a gap. It goes under "Limits and gaps" as a question, and becomes a hole only when the artifact claims to be complete.
5. **Return, in chat, in this shape:**
   - **Header:** the artifact and its version or date ("none given" when it carries neither; do not look outside the artifact for one) · stage, stated or inferred · decision asked, stated or inferred · safety as used here · the lenses applied. Do not list the lenses that were not picked.
   - **Map:** the short map from step 2.
   - **Overall read:** two or three sentences. The first states the strongest fair version of what the artifact is trying to do.
   - **Keep:** up to three strengths, each with a citation and the mechanism that makes it good. Fewer is fine; do not pad to three.
   - **Fix:** up to five holes, ranked by consequence using the severity definitions in `ReviewFormat.md` but without printing the labels. Each hole is two lines. The first gives the citation, what the artifact says (a short quote or a faithful paraphrase), the concern as a mechanism, and the lens number. The second gives the suggestion. Add an **Escape point** only on a hole about a defect that reached or would reach a later stage than it should, naming the stage that should have caught it. In Quick the lens number alone satisfies the attribution rule; name a thinker only when the name adds something.
   - **Limits and gaps:** one line for each finding softened or dropped because of a constraint or a lens limit, with the reason. Then the things the artifact does not mention, each phrased as a question. Write "none" when there are none.
   - **The question:** the single question whose answer would most change the assessment.
   - **Offer:** the files the artifact links to or names that would confirm or retire the open holes. Offer the full Review workflow when any hole rests on a file Quick did not open, or when Quick found more than five holes.
