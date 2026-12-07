# Panel Workflow (default)

Full reviews from every applicable seat, run in parallel, merged into one.

## Steps

1. **Collect the package and check it can be read.** List every artifact the user gave or linked, as absolute paths.
   - **Links.** Where the host has a connector that can reach a link, save a local copy and list the copy, so every seat reads the same file. A link that cannot be copied stays in the package as a link. A link nothing can reach is dropped, and the user is told; if it was the main document, stop and ask for an export.
   - **Office files.** A seat can pull the text and notes out of a `.pptx` or `.docx` with an extractor and cannot see a single chart, diagram or layout that way. Before launch, get a rendered view: a PDF export or slide images. Convert the file if the host has a converter (LibreOffice's `soffice --headless --convert-to pdf <file>` is one), or ask the user for an export. List the rendered file in the package beside the original, since the original still carries the speaker notes.
   - **No rendered view.** If none can be had, tell the user before launch that the visual seat and the slide-level checks will work from extracted text, and let them choose to go on or to supply an export. If they go on, record "Seen as rendered: no" in the merged header.
   - **Every seat, every artifact.** Confirm each seat you are about to choose has a way to read each artifact: the file type is one its skill reads directly, or a rendered view or the extractor covers it. A seat that cannot read the main document is not worth launching.

2. **Settle the facts.** Package type, reader, medium, purpose, stage, what the authors control, what is off limits, today's date. Take them from the user and infer the rest from a first look at the package, marking each inference. Infer only what the package states or shows (an addressee, a title slide, a decision line). To look inside an Office file, use the extractor from step 4. A fact nobody stated and the package does not show is written as "unknown", never guessed; the seats will raise it as a question. For a deck, two facts change every seat's review: how its audience will meet it (presented to a room, talked through at a table, or read alone), and whether it is meant to inform or to win a decision. If the user did not say and the package does not show it, ask before launch. Do not build a proposal map or form any view of the artifact's quality; that is the seats' job.

3. **Choose the seats and say what the panel will cost.** Take the seats from `Routing.md`, including its rules for a package that fits more than one row. Record each seat and the reason, and any seat the user added or dropped. Then state the seats and the expected cost in one line, from the figure in `SKILL.md` under "What a panel costs". If the user asked for a panel by name, for several reviewers or angles, or for a parallel review, go on. If they asked only for a review and the panel is your reading of that, stop here and wait for a yes; offer the single review skill that fits best as the cheaper choice.

4. **Write the briefs** from `Brief.md`: identical package, facts and rules; one skill name, skill path, mode line and output path per seat. First resolve each seat's skill directory to an absolute path, and find an installed `extract.ts` (DeliveryReview, ResilienceReview, ScrumReview and VisualizeReview each carry one under `Tools/`) for the brief's reading section. If none of them is installed and the package has an Office file, the rendered view from step 1 is the only way in; say so in the brief.

5. **Launch every seat at once**, each as its own subagent in a fresh context, in the background, so they run in parallel. If the host cannot start subagents, follow "Serial fallback" below.

6. **Wait for the seats.** A seat writes its review file once, near the end of its run, so a missing file means nothing while the seat is still working. A seat has stalled when the host reports it idle or failed. A seat the host still reports as running is left to run: the seven minutes in `SKILL.md` were measured on a Quick panel, so on a full Panel that figure is a floor and never a limit. Message a stalled seat once if the host allows it. If that does not produce a file, go on without the seat and record the gap in the header. Never fabricate a seat's result.

7. **Read every seat's review from disk, in full.** Not the chat summaries. If a seat wrote nothing, it failed; say so.

8. **Merge** per `Merge.md`, steps 1 to 6: build the list, fold, resolve conflicts by precedence, rank on the mapped severity, write the order of work, merge the questions, keep the misfits.

9. **Write the merged review** to `<main-artifact-stem>-panel-review.md` next to the package, using the format in `Merge.md`. Then reread it once as the authors: is every hole still cited, did any seat's finding get softened, does every conflict say which seat lost and why, is the order of work actionable? Fix what fails.

10. **Report** to the user in chat: the overall read in two sentences, the top three holes by name with the seats that raised them, the number of conflicts and how they resolved, the path to the merged review and to each seat's file, any seat that failed, and any layer or artifact that was not reviewed or not seen as rendered.

11. **Optional adversarial pass.** If the user asked for RedTeam as well, run it now from the parent on the artifact plus the merged review's "The artifact as the panel read it" section, and append its result as a final section of the merged review.

## Serial fallback

When the host cannot start subagents, one context plays every seat in turn. The seats are then not independent, and these steps limit the damage.

1. **Write the briefs as usual**, then follow each one yourself as if you were that seat, rules included. One rule changes: the brief tells a seat it is already a fresh context, and here it is not, so where a skill asks how the review was read, the answer is "same context".
2. **Run the seats in precedence order:** substance, then structure, then visuals, then prose. Within a layer, run them in the order the Routing row lists the seats. The layer that wins conflicts gets the read least coloured by the others, and if the context runs short it is the lower layers that are lost.
3. **One seat at a time.** For each seat, read the package again from disk, load that skill's files, and write the seat's review file to its output path before starting the next seat. Do not reopen an earlier seat's file until the merge, and do not carry an earlier seat's finding into a later seat's file. A finding that belongs to an earlier seat's skill stays with that seat.
4. **If it will not fit.** When the package plus every seat's skill files will not fit in one context, run only the two highest layers that have seats, and name the seats skipped in the header.
5. **Say what happened.** The header's Mode line reads "serial, one context" with the reason. A hole raised by two seats is marked "same context", and the count of seats is not used to break ties in the ranking.
## After the panel

Application is serial. The authors (or WritingPartner's Edit mode, on request) work the order of work from the top. A prose edit before the substance fixes is wasted on paragraphs that may not survive.
