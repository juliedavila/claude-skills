---
name: PrinciplesReview
description: "A critical review of a body of work, usually a document, against Ray Dalio's Principles. Reads a memo, proposal, plan, strategy, postmortem, set of principles, essay or deck through fourteen lenses covering the whole table of Life and Work Principles: nine core (reality, the 5-Step Process, diagnosis, disagreement, deciding, responsibility, the machine, culture, learning) and five for one kind of work each (meeting records, hiring and pay, assessments of people, personal writing, arguments from economic cycles). USE WHEN asked to review, assess, critique or pressure-test something against Dalio's Principles, through a Dalio lens, or for whether it is principled, radically truthful or believability-weighted, or what Dalio would say. NOT FOR a review with no mention of Dalio or principles (DeliveryReview, ResilienceReview, RedTeam, or PanelReview for several angles), writing a new document in Dalio's style (the Dalio writing skills), investigating a failure (RootCauseAnalysis), testing a constraint from fundamentals (FirstPrinciples) or editing prose (WritingPartner). Returns strengths, ranked holes with the principle behind each, the smallest fix for each, and where Dalio's principles do not fit. Workflows: Review (default) and Quick, only when asked for a quick or first read."
effort: high
---

# PrinciplesReview

A review skill that reads a body of work the way Ray Dalio's *Principles: Life and Work* would have its author think. The question every lens comes back to: **does this work deal with reality as it is, reach the real cause, survive disagreement from people able to show it wrong, and leave behind a rule and a record that the next decision can use?**

The review is constructive and critical at once. It names what the work does well, specifically enough that the author knows what to protect. It finds holes with evidence from the work itself. Every hole comes with a suggestion small enough to act on.

It is also critical of its own source. Dalio's principles are one person's rules, drawn from one firm, and parts of them are disputed. Each lens says where it stops applying, and the review reports those places.

## Inputs

A **package**: one or more artifacts. A memo, a proposal, a plan, a strategy, a postmortem, a set of operating principles, an essay, a deck, a link. Optional context from the user: who the review is for, the decision the work asks for, its stage (early idea, draft for comment, pre-approval, approved, in operation), whether the author's organization has written principles of its own, and anything off limits.

If the user gives no context, infer the stage, the decision and the reader from the package and state the inferences at the top of the review. Do not interview the user before starting; anything you cannot infer becomes a question in the review.

**The reader.** Write so the author can act on every finding, whoever asked for the review. The reader may never have read Dalio. Say each principle in plain words where it is used, and define any term of his (Responsible Party, believability, the machine) the first time it appears.

**A named principle or chapter.** When the user asks for a review against one principle or one chapter, find it in `Coverage.md`, apply the lens or lenses that carry it, and say which were applied.

## Workflows

| Workflow | When | File |
|---|---|---|
| **Review** (default) | Any package, any size, including a single file. Full pass across the applicable lenses. | `Workflows/Review.md` |
| **Quick** | Only when the user asks for a quick or first read, or names a time limit. One artifact only. Up to three strengths, up to five holes, limits and gaps, and the one question that matters most. | `Workflows/Quick.md` |

Reference files, loaded by the workflows:

- `Intake.md`: reading each artifact type, and building the work map, with the goals, claims, people and decisions the map must carry.
- `Lenses.md`: an index of the fourteen lenses (nine core, five specialist), then each lens with questions, smells, the chapters of *Principles* behind it, outside sources that support or contest it, and where the lens breaks.
- `Coverage.md`: where each numbered principle of the five Life Principles and sixteen Work Principles went, checked against the book's own tables, and how the three books on economies are carried.
- `ReviewFormat.md`: the shape of the output and the rules each finding must meet.
- `Tools/extract.ts`: pulls slide text and speaker notes from `.pptx`, and body text from `.docx`, in order. It sits in this skill's own folder; `Intake.md` says how to run it and what to do without Bun.

## Where this skill stops

- **A review with no mention of Dalio.** A request to review a proposal goes to the DeliveryReview skill or the ResilienceReview skill by what it proposes, and a request to attack an idea goes to the RedTeam skill. This skill takes the request when the user asks for Dalio's principles, or asks whether the work is principled.
- **Writing in Dalio's style.** The DalioDecisionMemo, DalioStrategyAnalysis and DalioDiagnosisPrinciples skills write a new document in his layered form. This skill reviews one that exists. A document those skills wrote can be reviewed here; say in the review that form was not the test.
- **Subject-matter truth.** The lenses test how the work reasons. They do not tell the reviewer whether a market estimate, a legal reading or an engineering claim is correct. Where a finding depends on such a fact, it becomes a question.
- **Macroeconomics.** Lens 14 tests the method of an argument from economic or historical cases. It does not say whether the economics is right.

## Principles

1. **Steelman before you critique.** Restate the work in its strongest form before any finding. If the restatement is wrong, every finding built on it is wrong.
2. **Cite the artifact.** Every finding points to a page, slide or section. A finding you cannot point to is an inference, and it is labelled as one.
3. **Say which reading.** Each finding in a full review says whether it is about the author's thinking or about the design the work proposes or describes. The same principle gives different findings under each. In Quick, say it only where a reader could take the finding either way.
4. **Argue from mechanism.** Say what goes wrong for the author's own goal when the principle is not met: the decision that gets made on a wish, the problem that returns because its cause was left in place, the task nobody does because nobody owns it. "Not radically transparent" and "lacks believability weighting" are labels, and a label is not a finding.
5. **The author's goal is the measure.** Where the writer only records, as with minutes, the measure is the goal of the thing recorded. Dalio's principles are a means to getting what one wants. A hole matters by how much it threatens what this work is trying to achieve, and a departure from Dalio that costs the author nothing is left out of the review.
6. **Every lens has limits.** Each one in `Lenses.md` lists where it breaks. When a limit applies, soften or drop the finding and record it in the review, so the author can see the reviewer saw their case.
7. **Suggestions are the smallest change that closes the hole.** Prefer "name the one person who answers for the March date on page 3" over "establish a culture of accountability".
8. **Credit is specific.** "Good candour" is not a strength. "Page 2 gives the churn figure that weakens the case and then argues past it" is.
9. **Missing facts become questions.** Never supply a probability, a name, a number or a track record that the work does not give.

## Gotchas

- **Do not write in Dalio's voice.** The review is a peer's read. Phrases like "pain plus reflection" belong in a citation of the principle, with plain words beside them, and nowhere else.
- **Do not grade against all five hundred.** A review that marches through principles one by one produces a checklist nobody reads. Work from the lenses, merge what overlaps, and rank by consequence for the author's goal.
- **Importing the firm with the form.** Recording meetings, rating people in public and naming a colleague's weaknesses are methods of Dalio's own firm, and the reporting on how they worked there is mixed. The review does not recommend them to an organization that does not already use them. Lenses 8 and 12 give the sources.
- **Specialist lenses are for their kind of work.** Lenses 10 to 14 each open with what they apply to. Do not run lens 12 on a proposal because it mentions a team, or lens 13 on a memo because it has an author. Lens 13 needs the author's request or consent.
- **Dalio's science is uneven.** His type pairs and his left-brain and right-brain account are not supported by the research cited in lenses 11 and 13. A finding never rests on them.
- **Diagnosis and blame.** Dalio's root causes are often attributes of a named person. Outside a culture that has agreed to that, write the finding about the role, the fit and the design. Lens 3 says why.
- **Believability is not rank.** Never treat a senior author or a senior supporter as believable for that reason. The test is a record on this kind of question, and reasoning that can be followed. Where the work gives neither, ask.
- **Absence is a finding, but a careful one.** A memo that names no dissent may have had none worth recording. Phrase a missing item as a question unless the work claims to be complete or the decision is large.
- **Lenses 6, 7 and 8 each need their own subject.** Choose them one at a time. Lens 6 needs outcomes that someone must answer for. Lens 7 needs a plan, process or organization that will run. Lens 8 needs something about how people are told, treated or heard. A purchase proposal can carry 6 and 7 and nothing for 8. An essay or an analysis usually carries none of the three; skip them and say so, and do not invent an organization to review.
- **The author's own principles outrank Dalio's.** When the organization has written principles, a departure from them is a stronger finding than a departure from his (lens 9). Ask for them if the package mentions them and does not include them.
- **Decks hide the argument in the notes.** Always read speaker notes.
- **Principle numbers come from the files.** The numbers in `Lenses.md` and `Coverage.md` follow the 2017 edition and were checked against it. Cite a number only as those files give it, and never from memory; the website and the 2011 text number some entries differently.
- **Keep confidential detail out of quotes.** When the review will travel further than the author, quote only what the reader needs.
