# Intake: Reading the Package

The review is only as good as the read. Read everything in the package before judging any of it, and build the work map before applying a lens.

## Reading each artifact type

| Artifact | How to read it |
|---|---|
| Markdown, text, memo, proposal, plan, essay | Read directly with the Read tool. In Review, follow relative links to sibling files in the package (Quick opens no other file). Tables and diagrams are part of the argument. |
| PDF (the most common deck format) | Read with the Read tool, which shows both text and page images. It reads at most 20 pages per call: for longer files, read in page ranges (`pages: "1-20"`, then `"21-40"`) until the end, and never review from the first chunk alone. A deck exported to PDF usually loses its speaker notes. Do not stop to ask: if no notes appear, say in the review header that notes were not available and mention it in the chat summary, so the user can supply the `.pptx` for a second pass. A scanned PDF with no text layer still reads as images; say in the review that quotes from it are transcribed. |
| `.pptx` | Run the extract tool on it (see "Running the extract tool" below): slide text and speaker notes in slide order. If a PDF export is also present, read both. |
| `.docx` | Run the extract tool on it: body text in order, with headings marked. Comments and tracked changes are not extracted. Say so if the user expects them reviewed, because the comments are often where the disagreement was recorded. |
| A set of principles, values or tenets | Read each entry as a claim about how a case will be decided. Note which entries would settle a real disagreement and which could not be broken by any action. Lens 9 leads, with lens 8 when the entries govern how people treat one another. |
| A postmortem or diagnosis | Read the account of what should have happened before the causes. Lens 3 leads. |
| Meeting notes, a transcript, an agenda or a decision record | Read for who held which view, who decided, and what was left open. Lenses 4 and 10 lead. The goal to measure against is the meeting's, and a finding is about the meeting or its record, never about the note-taker. |
| A performance review, feedback note or promotion case | Read the evidence before the judgments, and note what the person assessed has seen and said. Lens 12 leads. The goal to measure against is what the assessment is meant to decide. Treat the content as confidential: quote as little as the finding needs. |
| A hiring plan, job description, interview design or pay proposal | Read for what the role must produce before what it requires. Lens 11 applies. |
| A self-review, reflection or personal plan | Confirm the author asked for or agreed to the review. Lens 13 applies. |
| An argument about an economy, a market or a long trend | Read for the cases it rests on and the measures it uses. Lens 14 applies, for method only. |
| README, landing page, index page | Read it by the row for its file format, then apply this row as well. Review the claims it makes, and read the file as a map of where the detail lives. In Quick it is the one artifact, and the files it links to or names are not opened. In Review, read the siblings that carry the detail and cite them separately. |
| Links (Google Docs, Confluence, Notion, Slides) | Use whatever connector or MCP tool is available. If none can reach it, ask the user for an export. Do not review from the title. |
| Spreadsheets | Read the tabs that carry estimates, probabilities, budgets or staffing. These often hold the assumptions the narrative does not state. |
| Code, a data set, a design file | This skill reviews reasoning set out for a reader. For work with no written argument, review the document that explains or proposes it, and tell the user if there is none. |

## Running the extract tool

`Tools/extract.ts` is in this skill's own folder, the folder that holds this file. The working directory is the user's project, so a relative path will not find the tool. Run it by the absolute path of this skill's folder:

```
bun <absolute path of this skill's folder>/Tools/extract.ts deck.pptx
```

The tool needs Bun, and `unzip` on the path, which macOS and most Linux distributions have. Without Bun, `unzip -p deck.pptx 'ppt/slides/*.xml' 'ppt/notesSlides/*.xml'` prints the raw XML of the slides and the notes, and `unzip -p doc.docx word/document.xml` prints the document's. The text sits inside the `<a:t>` and `<w:t>` tags. Slides come out in the archive's order, which may not be slide order, so say in the review that the text was read from raw XML.

## The work map

Before any lens, write a short map. Compressed, it goes into the review's section "The work as we read it", under the steelman, and it is the reference every finding points back to. The Quick workflow writes its own shorter map and uses this list only for the stage values.

1. **Kind of work.** Decision memo, proposal, plan, strategy, diagnosis, set of principles, status report, essay, deck, or one of the kinds a specialist lens names. The kind decides which lenses apply.
2. **The author's goal.** What the work is trying to achieve, in the author's own terms, with a citation. Where the writer only records (a note-taker, a reviewer filling a form), use the goal of the thing recorded. Every hole is ranked against this. If the goal is unclear, write the most plausible reading and make it the first question.
3. **Decision or response asked for.** Approval, funding, a choice among options, comment, agreement, nothing. If no artifact states the ask in words, infer it and add a hole of Low severity: a reader should not have to infer what they are being asked.
4. **Stage.** Early idea, draft for comment, pre-approval, approved, in operation. Infer it if not stated, and say it is inferred. For a record of something that has happened (minutes, a completed review of a person, a reflection), write "record" in place of a stage.
   **Dates.** Check every date against today's date. A deadline already past is a finding. When none has passed, say so in the map in a few words, so the reader can see the check was made.
5. **Current state as described.** What the work says is true now, and what each statement rests on: a measurement, an observation, a report from someone else, or nothing stated.
6. **Problems and causes.** Each problem the work names, and the cause it gives for each, in its own words.
7. **Claims and bets.** The things the work says will happen if its advice is followed, each with its citation, and any probability or downside it gives.
8. **People.** Who is named as deciding, as responsible for each outcome, as consulted, and as disagreeing. Note who is affected and not named.
9. **Stated principles and precedents.** Any rule, policy, earlier decision or written principle the work cites, and any the package shows that it does not cite.
10. **Stated constraints.** Deadlines, budget, regulation, goals handed down. Take them as given unless they contradict each other.
11. **Gaps.** What a reader applying the lenses would expect and cannot find: a baseline, a diagnosis, a dissent, an owner, a downside, a date to check the result. These become questions, not accusations.

## Citing

This applies to a single file as much as to a package. Cite as `memo §3.2`, `deck s7`, `deck s7 notes`, `sheet "Estimates" row 12` so the author can find each reference. For a plain Markdown file, cite the section heading plus the line number: `§Options, L33`. A line number alone is never enough, since it moves. A numbered heading is cited by its number: `§1, L7`. Lines above the first heading, such as an author and date line, are cited as `header, L3`. When a PDF's pages do not match its slides, cite by slide number or slide title.

## Multi-artifact packages

- Note where artifacts disagree (the deck says the decision is made, the memo asks for it). A contradiction is a finding in itself.
- Treat the most detailed artifact as the source of record for the reasoning, and the deck or summary as the source of record for what the decision-makers will see. A weakness that is plain in the appendix and absent from the summary is a lens 1 finding.
- A contradiction between artifacts on something the decision depends on (the goal, who decides, what is being approved) is High severity: the approvers and the people doing the work would be agreeing to different things.
