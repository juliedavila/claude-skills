# Review Format

Write the review to a Markdown file next to the package unless the user names another place. Name it after the main artifact (the working agreement or process document if there is one, otherwise the export or deck): `<main-artifact-stem>-scrum-review.md`. Then give the user the chat summary described in `Workflows/Review.md` step 12.

**Length.** Shorter than the package wherever it can be. The ledger and alignment table carry the detail; the prose carries the argument. Trim before adding.

## Structure

```markdown
# Scrum Review: <team, group or process name>

**Reviewed:** <artifacts with dates> · **Canon:** Scrum Guide <edition>, Expansion Pack <version or "not used">, Agile Manifesto (2001) · **Says it runs:** <Scrum | Kanban | hybrid | scaled | unnamed> · **Stance:** <async-first | neutral | live-first>
**Jira data:** <connector queries with fetch date, or export file; whether status history was available>
**Lenses applied:** <list> · **Skipped:** <list, one reason each> · **Could not see:** <e.g. status history, calendar, speaker notes>

## Overall read
Three to five sentences. What the process is trying to do, whether it helps the team inspect and adapt or mostly reports and controls, how much of the team's time it costs, and the one change that would help most.

## The process as we read it
The process map from Intake.md, compressed, with the steelman: the strongest fair case for the process as it stands. Invites the team to correct a misreading first.

## Event cost
The event cost table from Intake.md, with the total share of Sprint time, the subtotal for meetings that map to no Scrum event, and the hours a Sprint the async alternatives would return.

## Alignment
Two tables. Rows only for elements the package gives evidence on; list the rest in one line as "No evidence on: …".

| Scrum Guide element | Status | Evidence | Lens |
|---|---|---|---|
| Sprint Goal | Present · Adapted · Missing · Contradicted | citation and one line | 2 |

| Manifesto value or principle | Effect | Evidence | Lens |
|---|---|---|---|
| P10 Simplicity | Supports · Neutral · Works against | citation and one line | 9 |

Status words: **Present** (as the Guide describes), **Adapted** (changed, purpose still served), **Missing** (absent, purpose unserved), **Contradicted** (a practice works against the element, such as a manager-run Daily Scrum). An element the team deliberately does without, because it does not run Scrum, is marked **Not used** with the reason; it is not a hole unless its purpose is now unserved.

## What works
Three to six strengths. Each names the practice, cites it, and says which mechanism makes it good, so the team knows what to protect.

## Holes
Ranked by severity. Each hole:

### H1 · <short name> · <High | Medium | Low>
- **Where:** citation(s)
- **What the process does:** a faithful paraphrase, figure or short quote
- **Concern:** the mechanism by which this costs time, hides reality, blocks adaptation or harms people, in plain terms
- **Lens:** the lens number, the Guide element or Manifesto principle at stake, and the source whose mechanism applies
- **Suggestion:** the smallest change the team could try next Sprint, and how they would tell it helped
- **Owner:** who can make the change (team, PO, Scrum Master, manager, a named function outside the team)
- **Confidence:** High (in the artifact) · Medium (strong inference) · Low (depends on a fact we don't have; see Questions)

## Practice ledger
Every practice in the process map, one row each, grouped by events, tracker, estimation and metrics, approvals and reports.

| Practice | Purpose it serves | Consumer | Cost per Sprint | Verdict | Owner | Async alternative | Note |
|---|---|---|---|---|---|---|---|
| "Ready for QA" status | none found; hand-off queue | QA function | median 49 days in status (profile) | Change | Team + QA lead | n/a | Fold testing into the item; see H2 |
| Weekly stakeholder sync | progress for sponsors | Two directors | 6 person-hours | Change | PO | Written update on the Sprint Goal in the channel; Sprint Review stays live | Duplicates the Review; see H4 |

The async column is filled for every meeting: the written form that would replace it, "shorter live part after written prep", or "stays live" with the reason.

Verdicts: **Keep**, **Change**, **Cut**, **Ask**. End the ledger with one line totalling the hours a Sprint that the Cut and Change rows would return, where the cost is known.

## Questions for the team
Numbered. Facts the review needed and could not find, phrased so a yes, no or number answers them. Mark the ones that would change a severity or a verdict.

## Where the canon doesn't fit
Findings softened because of a constraint (regulation, audit, many teams on one product, mostly operational work, a deliberate choice of Kanban), with the reason. Where the sources disagree on a point that mattered, say so here.
```

## Rules for each finding

These apply to both workflows. The Quick workflow uses them with its own chat shape and no file; it ranks by these severity definitions without printing the labels.

- **Severity.** High: hides the real state of work from the people who need it, blocks adaptation, turns a measure into a target that drives gaming, costs a large share of the team's time for no use, or (for contradictions) means people work to different rules. Medium: adds cost or delay that a cheap change would remove. Low: polish, or a risk only under conditions that may not hold.
- **No orphan critiques.** A hole without a suggestion and an owner is not finished.
- **No slogans.** "Not real Scrum", "agile theatre", "anti-pattern", "bureaucratic" and "zombie Scrum" are not concerns. Name the lost transparency, the gamed number, the wait, the hours.
- **Conformance is not the concern.** A hole may cite a Guide element, but the concern is always what the team loses. "The Daily Scrum is 45 minutes" is a fact; "five developers spend about six hours a Sprint reporting to a manager instead of re-planning, and blockers wait until the next day" is the concern.
- **Quote sparingly and faithfully,** including from the canon. Paraphrase the Guide and the practitioner sources; quote only a short phrase when its exact wording matters.
- **Attribution is precise.** Name the source and what it said. Present correlational findings (the *Accelerate* change-approval result) as correlational.
- **No people.** Never name or rate an individual. A role not being carried out is a finding about the role and the system.
- **Count matters less than rank.** Five well-argued holes beat fifteen thin ones. Fold related items into one, and let the ledger carry the small cuts.

## Tone

Write as a senior practitioner who wants the team to spend less time on process and more on the work. Direct about problems, specific about praise, free of jargon and hedging. Many heavy processes were added in good faith after something went wrong; acknowledge that before suggesting the cheaper way. The team should finish the review knowing what to stop, what to change, what to keep and who has to agree.
