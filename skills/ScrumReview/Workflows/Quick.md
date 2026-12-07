# Quick Workflow

A fast read of one artifact. Run it only when the user asks for a quick or first read, or names a time limit. A request to review one file, with no such words, gets the Review workflow.

Quick reads the one artifact it is given and opens no other file. When the user hands over several and asks for a quick read, review the one that best describes the process as practised (a Jira export or calendar over a charter, a charter over a deck) and list the others in the Offer. Quick skips the canon currency check unless the user asks; it states the editions it used.

## What Quick loads

- From `Intake.md`: the row for the artifact's type, and "Running the tools" if the artifact is a Jira CSV or Office file.
- From `Lenses.md`: the index, then the three lenses picked in step 3, in full. Lens 9 is always one of the three.
- From `Canon.md`: only the rows owned by those three lenses.
- From `ReviewFormat.md`: the **Rules for each finding** section.

The result goes in chat in the shape in step 5. Write it to a file only when asked; a PanelReview brief that names an output path is such a request.

## Steps

1. **Read the artifact fully.** For Jira data, run the profile and read it. When the user names a Jira project or board and a connector is available, that query counts as the one artifact.
2. **Write a short map:** what the process says it is, cadence, who holds the PO and Scrum Master accountabilities, goals and done, and the problem it solves. Mark inferences.
3. **Pick three lenses:** Lens 9 and the two whose questions this artifact most depends on. Read them in full.
4. **Apply them.** Collect strengths and holes with citations. Check each hole against its lens's "Where this lens breaks" paragraph and any constraint the artifact states or plainly shows. Something the artifact does not mention is a question, not a hole.
5. **Return, in chat, in this shape:**
   - **Header:** the artifact and its date ("none given" if absent) · what it says it runs · the three lenses · canon editions used · stance (async-first unless the user set another).
   - **Map:** the short map.
   - **Overall read:** two or three sentences, the first stating the strongest fair case for the process.
   - **Keep:** up to three strengths, each with a citation and its mechanism.
   - **Fix:** up to five holes, ranked by consequence using the severity definitions without printing the labels. Each hole is two lines: first the citation, what the process does, the concern as a mechanism and the lens number; second the suggestion and its owner.
   - **Cut candidates:** up to five practices that fail the purpose test, or meetings that could go async, one line each with the reason and the replacement. Write "none found" if none.
   - **Limits and gaps:** one line per finding softened for a constraint, then the things the artifact does not show, as questions.
   - **The question:** the one question whose answer would most change the assessment.
   - **Offer:** the artifacts that would confirm or retire the open holes (calendar, export, workflow screenshot), and the full Review when any hole rests on one of them or more than five holes were found.
