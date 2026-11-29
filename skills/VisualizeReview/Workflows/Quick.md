# Quick Workflow

A fast read of one artifact. Run it only when the user asks for a quick or first read, or names a time limit. A request to review one file, with no such words, gets the Review workflow.

Quick looks at the one artifact it is given and opens no other file, whether the artifact links to it or only names it. The one exception is an image the artifact embeds, which is part of the artifact. When the user hands over several artifacts and asks for a quick read, review the main one and list the others in the Offer.

## What Quick loads

- From `Intake.md`: the row for the artifact's type under "Getting a rendered view", how to run the inventory tool, and the citation forms under "Multi-artifact packages". Quick writes its own short map in step 2 and does not build Intake's full proposal map.
- From `Lenses.md`: the fixed-template rule and the index at the top, then the three lenses picked in step 3, each in full.
- From `ReviewFormat.md`: the **Rules for each finding** section. Quick does not use the file rule or the full template.
- `Sketches.md`, only when a hole carries a sketch.

The result goes in chat, in the shape given in step 5. Write it to a file as well only when asked. A brief from the PanelReview skill that names an output path is such a request.

## Steps

1. **See the artifact as rendered** (`Intake.md`). For a `.pptx`, `.docx`, `.md` or `.html` file, run the inventory tool as `Intake.md` describes. For a PDF or an image the tool has no inventory: count the visuals by kind from the pages you see. Note what was not seen as rendered.
2. **Write a short map** from these items of the Intake map, compressed: what it is, who reads it and the stage (item 1); the purpose (item 2); the story in two sentences (item 3); what the authors control (item 4); the inventory as counts by kind, plus the three visuals that carry the most of the argument (item 5); the passages that want a visual (item 6). Add the claims the artifact makes about its visuals (item 7) when lens 4 is one of the three picked. The map is delivered, not working notes. Where the artifact does not state its reader or purpose, write the most plausible reading and mark it "inferred".
3. **Pick three lenses** from the index at the top of `Lenses.md`: the three whose questions this artifact most depends on. If the artifact has a decision point with no visual case, lens 6 is one of them. Read the picked lenses in full.
4. **Apply them.** Work each lens's questions against the rendered artifact and collect candidate strengths and candidate holes with citations. Check each candidate hole against that lens's "Where this lens breaks" paragraph, the fixed-template rule and the artifact's constraints, whether stated or plainly evident (mark an evident one as inferred). Where a limit applies, soften or drop the hole and keep a line for "Limits and gaps". A fault in something the template fixes is never a hole; it gets one line there.
5. **Return, in chat, in this shape:**
   - **Header:** the artifact and its version or date ("none given" when it carries neither; do not look outside the artifact for one) · reader and medium, stated or inferred · stage · purpose, stated or inferred · seen as rendered: yes / partly / no · author controls · the lenses applied. Do not list the lenses that were not picked.
   - **Map:** the short map from step 2.
   - **Overall read:** two or three sentences. The first states the strongest fair reading of what the visual layer is trying to do.
   - **Keep:** up to three strengths, each with a citation and the mechanism that makes it good. Fewer is fine; do not pad to three.
   - **Fix:** up to five holes, ranked by consequence using the severity definitions in `ReviewFormat.md` but without printing the labels. Each hole is two lines. The first gives the citation, what the visual shows or the passage says, the concern as a mechanism, and the lens number. The second gives the suggestion. Then the sketch if the hole has one. At most two holes carry a sketch: when more than two qualify, sketch the two highest-ranked and say which others would get one in the full Review. In Quick the lens number alone satisfies the attribution rule; name a work only when the name adds something.
   - **Limits and gaps:** one line for the template's faults, taken together, when the template is fixed. One line for each finding softened or dropped because of a constraint or a lens limit, with the reason. Then the things a reader would expect and cannot find (a legend, a source line, alt text), each phrased as a question. Write "none" when there are none.
   - **The question:** the single question whose answer would most change the assessment.
   - **Offer:** the sibling artifacts or the rendered export that would settle open holes. Offer the full Review workflow when any hole rests on something Quick did not see, when more than two holes want a sketch, or when Quick found more than five holes.
