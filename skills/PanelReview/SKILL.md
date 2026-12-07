---
name: PanelReview
effort: high
description: "A multi-reviewer panel. Runs several review skills over one package at once, each in its own fresh context, and merges their findings into one ranked review with conflicts between reviewers resolved and an order of work. Chooses reviewers by package type: a proposal or design gets DeliveryReview, ResilienceReview, VisualizeReview and a WritingPartner critique; a deck gets SlidePartner, VisualizeReview and WritingPartner critiques; a team's working process gets ScrumReview; a brief or essay gets the visual and prose reviewers; a decision memo, strategy or postmortem adds the matching Dalio checklist. Runs the reviewers one after another when the host cannot start subagents. USE WHEN asked to review a deck, document, proposal or page from several angles at once or by several reviewers, to run every applicable review on it, or to review in parallel. NOT FOR a review by one skill, however thorough, including a request for a full review that names no second angle (call that skill), code review, investigating an incident (RootCauseAnalysis), or applying the edits afterwards (the author, or WritingPartner)."
---

# PanelReview

One artifact, several reviewers, one review. The review skills in this collection are layers over the same artifact: substance (DeliveryReview, ResilienceReview, ScrumReview), structure (SlidePartner for a deck, the Dalio checklists for a document), the visual layer (VisualizeReview) and prose (WritingPartner). Critique is read-only and independent, so the layers are reviewed in parallel, each in a fresh context that never sees the others. Application is not independent: a substance hole can delete the paragraph the prose reviewer polished, and a figure that replaces a passage changes what the prose editor should touch. So the rule is **parallel critique, serial application, one merge in between**, and the merge is where this skill earns its place.

## What a panel costs

Each reviewer reads the whole package and runs its skill's workflow in its own context. The one figure this skill has is a single run, recorded here in November 2026: a four-seat Quick panel on an 800-line position paper took 820k tokens and seven minutes of wall-clock, about 200k per seat, because a Quick seat still reads everything and only writes less. A full Panel has not been measured; expect at least as much per seat, and more for a larger package. Re-measure when a run gives a better number, and change the figure here and nowhere else.

Before every launch, state the cost in one line: the number of seats times about 200k tokens, and about seven minutes. The workflows say when to wait for a yes. Prefer Quick only when the user wants a first read, not to save tokens.

## Inputs

A **package**: the artifacts that together make the thing, as for any single reviewer. Optional context from the user: who reads it, how, what decision it exists to produce, the stage, what the authors can and cannot change, which reviewers to include or exclude, and anything off limits.

If the user gives no context, infer the package type, the reader, the medium and the stage, state the inferences in the merged review's header, and pass them to every seat as facts.

## Workflows

| Workflow | When | File |
|---|---|---|
| **Panel** (default) | Any package. Each seat runs its skill's Review workflow, or its Critique mode where the skill has modes, and writes its own file; a Dalio structure seat runs the rubric in `Brief.md`; the merge produces one ranked review. | `Workflows/Panel.md` |
| **Quick** | A first read of one artifact, or limited time. Seats whose skill has a Quick workflow run it; the others run as on a full Panel. The merge is one screen in chat. | `Workflows/Quick.md` |

Reference files, loaded by the workflows:

- `Routing.md`: which seats a package type gets, what to do when more than one type fits, what each seat brings, and which skills never sit on a panel.
- `Brief.md`: the brief every seat receives: the mode each seat runs, paths, facts, rules, the output file names, and the brief and format for the Dalio structure seat.
- `Merge.md`: what each seat returns and how its severity words map, folding duplicates by citation, the precedence rule, conflicts between reviewers, the order of work, and the merged review's format.

## Principles

1. **Seats are cold.** A reviewer gets the package, the facts and its own skill. It never gets another seat's findings, the parent's opinions, or a summary of the artifact. The fresh context is the point: a reviewer that shares the parent's reading cannot see what the parent missed.
2. **Facts travel, judgments don't.** The brief carries who reads it, how, the stage and the constraints. It never carries what the parent thinks is wrong with the artifact.
3. **Reviews are read from disk, whole.** Each seat writes its review to a file. The merge reads every file in full before writing a line. Nothing is pasted from a seat's chat summary.
4. **Precedence is stated, not implied.** When two seats disagree, the merge applies substance over structure over visuals over prose, says which seat lost and why, and keeps the losing finding visible under conflicts. Two seats in the same layer that disagree are a trade for the authors to choose, and the merge says so. A figure that replaces a passage beats a cut of the passage; the passage becomes the caption.
5. **Duplicates fold by citation.** Two findings anchored to the same slide, section or figure, about the same defect, become one hole that lists both seats and both lenses. Findings at the same place about different defects stay separate.
6. **The order of work is part of the review.** Substance fixes first, then structure, then visuals, then prose, with the reason: each layer can invalidate the work below it. Prose editing is always last.
7. **No seat is softened silently.** The merge may rank a finding low or fold it, never rewrite it to say less. If the parent disagrees with a seat, that disagreement is a line in the merged review.
8. **Seats never spawn.** A seat runs its skill's workflow itself; the "large packages" fan-out some skills describe is for a parent, not a seat. Nested agents hand their results to the wrong place and stall the panel.

## Gotchas

- **Some skills cannot be seats.** RedTeam fans out to its own agents and runs from the parent after the panel, never inside a seat. RootCauseAnalysis investigates an incident, not an artifact. The Dalio skills are generative; a seat applies their lists as a structure rubric, and `Brief.md` carries that seat's brief and format.
- **The same reader, every seat.** If the seats are told different readers, their findings cannot be merged. The facts block in every brief is identical.
- **The seats do not share one format.** DeliveryReview, ResilienceReview, ScrumReview and VisualizeReview return named holes with High, Medium or Low. WritingPartner uses other severity words, and SlidePartner gives rank only. `Merge.md` maps each one; do not merge from memory of one seat's shape.
- **WritingPartner and SlidePartner sit in Critique mode only.** WritingPartner's Edit mode changes the text, and SlidePartner's default mode builds a storyline from scratch. Both belong after the merge, on the artifact the substance fixes have already changed.
- **A seat cannot see inside an Office file.** An extract of a `.pptx` or `.docx` gives the words and none of the visuals. `Workflows/Panel.md` step 1 gets a rendered view before launch, or tells the user there is none.
- **A quiet seat is not a stalled seat.** Seats write their review file once, near the end. A seat has stalled when the host reports it idle or failed; a seat still reported as running is left to run. If a seat fails, run the panel without it and say so in the header.
- **No subagents, no parallelism.** When the host cannot start agents, follow "Serial fallback" in `Workflows/Panel.md`: one context plays each seat in turn, writes each seat's file before the next, and the header says the seats shared one context. The merge rules still apply.
- **The panel is not a vote.** Three seats flagging the same place is one hole with three lenses, ranked by consequence, not by how many noticed it.
- **Keep confidential detail out of the merged review** to the same standard as any seat; the merged file travels further than any one review.
