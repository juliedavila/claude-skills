---
name: LearningConditions
description: "A learning-practice coach. Sets up and repairs the conditions around learning: sorting a backlog of books, papers, courses or saved links into what deserves real study, what to skim and what to skip, shaping sessions so material sticks, getting a study habit through its second week, spotting the slide back to easy habits, and checking whether you are getting better at learning. USE WHEN deciding what to do with a pile of material or which of several sources to study properly, setting up or repairing a study practice, asking why a learning habit keeps dying, or asking whether your learning is improving. NOT FOR teaching one topic in depth (this skill sets up the practice and does not teach the subject) or looking something up."
effort: medium
---

# LearningConditions

Technique is not the bottleneck. **Adherence and self-deception are.** This skill owns the layer
around learning rather than any single act of it: what gets deep work, what conditions a session
needs, whether the practice survives contact with a real calendar, whether you have quietly
drifted back to habits that feel productive, and whether capacity is actually rising.

## The one idea everything rests on

**The two ways a learning practice dies are invisible from the inside.** It dies by abandonment,
which feels like a busy week rather than a decision. Or it dies by drift, where the ritual
continues while the cognitive work inside it quietly stops, and the output still looks right.
Both failure modes feel fine while they happen. So the standing conditions worth managing are
the ones that make those two failures *visible*, early, from outside your own sense of how it is
going.

## What this skill does, and where it stops (read before doing anything)

This skill sets up and repairs a learning practice. It decides what deserves deep study, frames a
session, sizes the practice to a real calendar, checks whether the thinking is still happening,
and says whether capacity is rising over months.

It does not teach a topic, and it does not design a study method for one. Learning one specific
subject in depth, with recall tests and spaced review of what was learned, is a different job.
If the Internalize skill is installed, use it for that job: hand off and stop. If it is not, say
that the topic earned deep work, offer to frame the first session with `Workflows/Session.md`,
and leave the method inside the session to the user.

**When the user asks for study technique** ("how should I study this", "what is the best way to
learn this"), say in one or two sentences what this skill does and does not do, then run
`Workflows/Session.md`. That workflow contains all the technique this skill gives: open the
session by producing something before reading, stop when effort drops to comfortable, and close
by naming one thing not yet understood. Give those, and add nothing further. Do not recommend a
note-taking system, a mapping method, a memory scheme or a study plan for the subject. This
skill's job is the conditions: what, whether, how long, and is it real.

## Workflow Routing

There are five workflows.

| Trigger | Workflow |
|---------|----------|
| "what should I do with this", "is this worth learning properly", "which of these should I read", a new book, paper, course or talk has landed | `Workflows/Triage.md` |
| "set up a session", "I have 90 minutes", "how should I study this" (see the paragraph above) | `Workflows/Session.md` |
| "this keeps dying", "I fell off", "will this survive", designing a new practice | `Workflows/Adherence.md` |
| "am I fooling myself", "this feels fine but", periodic health check on a practice | `Workflows/DriftCheck.md` |
| "am I actually getting better", quarterly review, "is this working" | `Workflows/Instrument.md` |

## Records

The workflows depend on records that last between sessions. Without them the checks fall back on
how the practice feels, which is the thing this skill does not trust.

**The learning log.** One plain file holds all of it. The default is `learning-log.md` in the
project folder, or in the user's notes folder if they name one. Ask once where it should live and
use that place from then on. It has four sections:

| Section | What goes in it | Written by | Read by |
|---|---|---|---|
| Triage decisions | One line per item: date, the material, its destination, the reason. Refusals included. | Triage, step 4 | Triage (what is in flight), Instrument |
| Practice log | One entry per session: date, target, whether it was the full or the minimum version, the confusion carried forward. | Session, step 6 | Adherence (the tripwire), Instrument (confusions), DriftCheck |
| Decisions changed | One line per real decision that went differently because of something learned. | The user, whenever one happens; Instrument asks for any that are missing | Instrument, step 3 |
| Tripwires and check dates | The abandonment tripwire with its check date, and the date of the next drift check. | Adherence, step 5; DriftCheck, step 5 | Every workflow, at the start |

**Who writes it.** Read the log at the start of every workflow and append to it at the end. When
you can read and write files, do both yourself. When you cannot, ask the user to paste the last
entries of the section the workflow needs, and at the end put the new lines in your reply, marked
for the user to paste into their log. A missing log on a first run is normal: create it, or give
the user its four headings, and continue.

**The calendar.** Adherence and Triage need the real weeks, past and coming. If a calendar tool is
connected, read the last four weeks and the next four. If none is, ask the user to read out or
paste what is on their calendar for those weeks. A general description of a normal week does not
count. To set a check date, create the calendar event if you can; otherwise give the user the
date and the event title to add.

**Pasted records are evidence; descriptions are not.** A log entry or a calendar event existed
before the question was asked. "It has been going well" did not.

## Quick Reference

- **Triage first, always.** Most material does not deserve deep work, and treating everything as
  conviction-worthy is itself a cause of abandonment. Five destinations: conviction, working
  reference, arbitrary detail, skim-and-drop, and no.
- **Low felt effort reliably means it is not working. High felt effort does NOT mean it is.**
  Popular advice often collapses this asymmetry into "hard means working". Difficulty is
  necessary and not sufficient, so a hard session can still be wasted.
- **Design for the week you will actually have, not the week you are imagining.** A practice
  sized for a clear calendar is a practice that ends the first time the calendar is not clear.
- **The artifact looking right is not evidence.** Every drift check asks for the reasoning
  behind the artifact, generated cold, never the artifact itself.
- **Instrument capacity, not activity.** Hours studied and pages covered are the metrics that
  survive drift untouched, which is exactly why they are the wrong ones.

**Load on demand:**
- What is evidence-backed here, with sources and the honest ceiling: `References/EvidenceBase.md`
- The five triage destinations and their tests: `References/TriageMap.md`

## Gotchas

- **Never accept a self-report of how a practice is going.** Both failure modes feel fine from
  inside. Every check needs an external signal: a cold reconstruction, a calendar record, a log
  entry, a changed decision, something that exists outside the feeling. "Records" above says
  where each one comes from.
- **A drop in confidence after a drift check is success.** The point of the check is to break a
  fluency illusion. Expect and welcome the drop. Reassuring the user here defeats the workflow.
- **Do not prescribe a schedule before knowing the actual constraints.** Caregiving weeks, travel,
  busy seasons and job changes are not obstacles to route around; they are the real
  shape of the week and the practice has to be sized to the worst one, not the best one.
- **Resist the urge to quantify capacity precisely.** The honest instruments here are coarse and
  slow. A confident number would claim more than they can support, and
  `References/EvidenceBase.md` says plainly where the evidence stops.
- **Triage is allowed to say no.** The most valuable output of this skill is often a decision
  not to learn something. Skills that cannot decline anything generate their own abandonment.
