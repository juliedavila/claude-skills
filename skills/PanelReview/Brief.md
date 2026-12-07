# The Seat Brief

The brief is the whole context a seat has, so it carries the facts and nothing else. Every seat on a panel receives the same package list, the same facts block and the same rules. Four things differ from seat to seat: the skill name, the absolute path of that skill, the mode line and the output path. The Dalio structure seat also gets its own first paragraph and its own output format, because the Dalio skills have no review format to borrow.

## What each seat runs

| Seat | Panel workflow | Quick workflow | How it reads the package | Output file |
|---|---|---|---|---|
| DeliveryReview | Review workflow | Quick workflow | Its own `Intake.md` and `Tools/extract.ts` | `<stem>-delivery-review.md` |
| ResilienceReview | Review workflow | Quick workflow | Its own `Intake.md` and `Tools/extract.ts` | `<stem>-resilience-review.md` |
| ScrumReview | Review workflow | Quick workflow | Its own `Intake.md`, `Tools/jira_profile.ts` and `Tools/extract.ts` | `<stem>-scrum-review.md` |
| VisualizeReview | Review workflow | Quick workflow | Its own `Intake.md` and `Tools/extract.ts` | `<stem>-visual-review.md` |
| WritingPartner | Critique mode | Critique mode | Directly; it has no Intake file and no extractor | `<stem>-writing-review.md` |
| SlidePartner | Critique mode | Critique mode | Directly; it has no Intake file and no extractor | `<stem>-slide-review.md` |
| Dalio structure seat | The structure rubric below | The structure rubric below | Directly | `<stem>-structure-review.md` |

`<stem>` is the main artifact's file name without its extension. The first four names are the ones those skills use when run alone. The files go next to the package, or in the directory the user names. If a file of that name is already there from an earlier run, add today's date before `-review` and leave the old file alone. The merged review is `<stem>-panel-review.md`.

WritingPartner and SlidePartner have no Quick workflow. On a Quick panel they run Critique mode in full, and the Quick merge takes only their top findings. A Dalio structure seat runs the same rubric in both workflows.

## Template

```
You are one seat on a review panel. Run the <SkillName> skill's <Review workflow | Quick workflow |
Critique mode> over the package below, exactly as that skill's files say to, and nothing else.

The skill's files are at <absolute path of the skill's directory>. Start with its SKILL.md and load
the files that workflow or mode names. Run its tools by absolute path.

Package (read every item in full, as the skill's Intake file says to if it has one):
- <absolute path, one per line; a link only where no local copy could be made>

Reading the package:
- To read a .pptx or .docx, run: bun <absolute path of an installed extract.ts> <file>
  Every seat may use this tool, whichever skill it sits for. The extract gives text and notes and
  shows no visuals.
- <"Rendered view: <path of the PDF export or the slide images>, listed in the package above."
  or "No rendered view of <file> could be had. Review from the extract and say so in your header.">
  The rendered view and the original are one artifact in two forms; read both.
- You may open a link listed in the package with whatever connector the host gives you. You may not
  use the web for anything else. If a link will not open, review the rest and do not look for a
  substitute.
- Start your review file with one line, "Could not read or see: <what, or nothing>", above the
  skill's own format. Name there any artifact or link you could not open and any file you saw
  only as extracted text. The panel reads your file, not your final message.

Facts, identical for every seat (use them; do not re-derive them; "unknown" means nobody knows yet):
- Package type: <the kind of document, in plain words: design proposal, pitch deck, postmortem, ...>
- Reader: <who>
- Medium: <projected / laptop / phone / print; and for a deck: presented to a room, talked through
  at a table, read alone, or more than one and which comes first>
- Purpose: <the decision or understanding it exists to produce>
- Stage: <early idea / pre-approval / approved and planning / mid-rollout / in operation / written
  after the event; stated or inferred>
- Authors control: <template fixed or free; tool constraints; whether figures can be added>
- Off limits: <anything the user excluded>
- Today's date: <date>

Rules for this seat:
- You are already the fresh context your skill may ask for. Do every pass yourself. Do not start
  subagents.
- You cannot ask the user anything. Where the skill says to ask or to state something back, write
  the question under the skill's questions heading and carry on from the facts above.
- Use the <SkillName> skill's own files only. Where one of its steps points to another skill (for
  structure, charts, wording or anything else), do not load that skill. Leave that part unreviewed
  and say so in your review. The extract tool above is the one exception.
- Do not edit any file in the package.
- Cite every finding so the authors can find it (slide, page, section, figure, line).
- Write the review to <absolute output path> in the format the skill gives for this workflow or
  mode, even where the skill says the result goes in chat. Then return in your final message: the
  overall read in two sentences, the findings in ranked order with the severity label the skill
  uses (if it uses one), the questions for the authors, and the same "Could not read or see"
  line your file starts with.
```

The package list holds one artifact on a Quick panel (see `Workflows/Quick.md`, step 1) and every artifact on a full Panel. An Office file and its rendered view count as one artifact, listed as two files.

When the package has no `.pptx` or `.docx`, leave out the first two reading bullets and the sentence about the extract tool in the rule on the skill's own files.

The Stage line has one value the substance seats' own lists lack, "written after the event". A seat prints the stage as the brief gives it.

## The Dalio structure seat

Replace the template's first two paragraphs with the block below, keep the package, reading, facts and rules sections as they are, and change the first sentence of the last rule to "Write the review to `<absolute output path>` in the format below." In the rule about the skill's own files, `<SkillName>` is the Dalio skill. Paste the format block and the severity paragraph from this section at the end of the seat's brief, since the seat has no other source for them.

```
You are one seat on a review panel. Your job is to check the structure of the package below
against a fixed checklist. You are a reviewer here: do not draft or rewrite anything.

The checklist is in <absolute path of the Dalio skill's directory>/SKILL.md. Read these parts of it
and no others: <the parts named in the table for this document type>. Then:
1. Parts. For each part the parts list requires, find it in the artifact. A required part that is
   missing or empty is a hole, whether or not the self-check mentions it. A part that holds a
   visible open query, such as [Q1: who decides?], is present; repeat the query under Questions.
   Where the checklist itself lets a part be left out when the document says why in a line, a
   part left out with that line is present too.
2. Self-check. Turn each item under "Self-check before returning" that applies to this document
   type into a test of the artifact. Pass or fail, with a citation.
3. Do not. Test the artifact against each item in the "Do not" list that applies to this document
   type.
In steps 2 and 3, skip an item you cannot test from the finished document alone (whether a number
came from the author, for example) and list it under "Not reviewed".
4. House style. A breach of a house-style rule is one Low hole per rule, citing the worst two or
   three places. It is never more than Low.
```

Which parts the seat reads, by document type. The Dalio skills keep the two list headings (**Self-check before returning** and **Do not**); the heading of the parts list differs by skill, so the brief names it.

| Document | Skill | Parts list | Self-check items | Do not list |
|---|---|---|---|---|
| Decision memo | DalioDecisionMemo | "Structure", items 1 to 8 | All | "Do not" |
| One-page pre-read for a decision meeting | DalioDecisionMemo | "Meeting-brief variant" | All that apply to the parts the variant keeps | "Do not" |
| Strategy or plan | DalioStrategyAnalysis | "Strategy document structure" | All | "Do not" |
| Recurring status or risk report | DalioStrategyAnalysis | "Status / risk report structure (recurring)" | The items about open queries, the nutshell, gauges, the archetype (when the report has one), exhibits, forecasts and counts | "Do not" |
| Postmortem or diagnosis | DalioDiagnosisPrinciples | Part A: "Nutshell" and "Fields, in order" | The lines that start "Both types" and "Diagnosis" | "Do not": the groups for both types and for part A |
| Operating principles | DalioDiagnosisPrinciples | Part B: "Structure", "Entry shape for each principle" and "Specificity test" | The lines that start "Both types" and "Principles" | "Do not": the groups for both types and for part B |

Every structure seat also reads the skill's "House style" section. Where a "Do not" item refers to the skill's "Sources" note, the seat reads that note to test the item and uses it for nothing else. Name both in the brief's list of parts. If a heading in this table is not in the skill's file, the seat uses the section that lays out the document's parts for this document type and names the heading it used in its header.

The format the structure seat writes:

```markdown
# Structure Review: <artifact title>

**Reviewed:** <artifacts> · **Checklist:** <Dalio skill, and the headings read>
**Could not read or see:** <… or "nothing">

## The artifact as this seat read it
Two or three sentences: what kind of document it is, who it is for, and what it asks of them.

## What works
The parts and checks that pass and matter most, each cited. Three to six.

## Holes
Ranked by severity. Each hole:

### S1 · <short name> · <High | Medium | Low>
- **Where:** citation, or for a missing part, where it should be
- **What the artifact says:** a faithful paraphrase or short quote, or "nothing: the part is absent"
- **Concern:** what the reader cannot do, or will get wrong, because of it
- **Checklist item:** the part, self-check item, Do not item or house-style rule, quoted
- **Suggestion:** the smallest change that closes it; a missing fact is a question, never an invention
- **Confidence:** High (in the artifact) · Medium (strong inference) · Low (depends on a fact we don't have)

## Questions for the authors
Numbered. Mark the ones that would change a severity.

## Not reviewed
Whether the facts and numbers are right, the merit of the decision or plan, the wording of
sentences, the charts, and any checklist item skipped because it could not be tested.
```

Severity for the structure seat. **High:** the reader the document is for could not act on it, or would act on a wrong reading, because a part is missing or wrong (no named decider, an option with no downside, a root cause written as a person's character). **Medium:** a required part is present but too thin to use, or a self-check or Do not item fails without stopping the reader. **Low:** house style.

## What the brief never contains

- The parent's reading of the artifact, its map, or any judgment about what is wrong.
- Another seat's findings, or the fact that other seats exist beyond "one seat on a review panel".
- A summary of the package in place of the package.
- Instructions that change the seat's skill (extra lenses, a limit to one lens, different severity rules). A seat that needs adjusting is a skill that needs editing, afterwards. The package type in the facts block is a fact, and the seat's own lens choice works from it.
