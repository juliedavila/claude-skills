---
name: DalioDiagnosisPrinciples
description: "A diagnosis write-up and operating-principles writer. Turns a finished investigation into the version leadership reads (the outcome, how it should have worked, proximate causes, root causes as attributes of the design, the design change), blameless by default, or writes and refines team operating principles in a numbered, testable form. USE WHEN the causes of a problem are already understood and need writing up for leaders, or when drafting team principles or tenets. NOT FOR investigating why something failed or writing the engineering postmortem (RootCauseAnalysis does both, and this skill writes from its result), or a short update (WritingPartner)."
effort: medium
---

# Dalio-style diagnosis and operating principles

Two linked document types. Dalio's 5-Step Process runs from goals to problems, then diagnosis, then design, then doing. In it a good diagnosis ends in a design change, and design changes that recur become written principles. This skill covers both, adapted for a blameless engineering culture. Dalio's own text discusses root causes in terms of people and their patterns of behavior. This skill departs from that on purpose: root causes here describe the design, never a person's character.

## When this skill applies

RootCauseAnalysis investigates a failure and writes the engineering record of it (its Postmortem workflow). This skill starts from an investigation that already exists and does one of two jobs:

- **Part A** writes the version of the diagnosis for leadership: shorter than the engineering record, and built around what changes in the design.
- **Part B** turns one or more diagnoses into operating principles, or writes and refines a set of principles.

If asked to "write the postmortem" with no investigation in hand, say so in one line and send the work to RootCauseAnalysis. Do not investigate here, and do not write a second engineering record beside the one RootCauseAnalysis wrote. Take the causes from the investigation as it found them. RootCauseAnalysis calls them contributing factors and finds several; this skill calls them root causes, always in the plural, and never asks for a single root cause.

When WritingPartner calls this skill, this skill supplies the sections, their order and the required fields. WritingPartner supplies the prose layer (the sentence-level rules and the review) and decides the wording inside the sections. Used alone, the house style below is the prose layer.

## Before writing

State back, in two or three sentences, the subject, the reader, and what you were given, naming the investigation or the cases you are working from. Then say what the structure needs that you were not given. Where a fact is missing (a number, a date, a name, an owner, a cause, a source, a real case behind a principle), write a visible query in its place, such as `[Q1: who owns the design change?]`, and never fill it in. A probability or a judgment belongs to the author: ask for it. Mark anything you inferred as an inference. List the open queries at the end.

When more than half of the fields would be queries, return the nutshell with its queries, then the list of questions, and offer the full document once the author has answered.

## House style (applies to both types)

1. **Levels.** Keep main points "above the line" and supporting detail "below the line." Detail appears only directly under the point it illustrates. Never open a section with detail.
2. **Nutshell first.** The document opens with a nutshell of 3 to 5 sentences; every major section opens with a one-sentence nutshell of that section.
3. **Register split.** State mechanics and facts as plain declaratives ("The pipeline blocks a merge when a required check fails."). State judgments in first person with a confidence and time window ("I assess about 70% that adoption passes 80% of teams by the third quarter."). The confidence is the author's. Never let an opinion read as a fact. Label suggestions as suggestions.
4. **Numbers over adjectives.** Replace "significant," "critical," "major" with a number, a range, or a named comparison. Banned: "timeless," "universal," "obviously," unquantified "significant/critical."
5. **Prose carries reasoning; bullets carry lists.** Causal chains ("because," "which means," "so") go in sentences. Bullets and tables are only for enumerations: options, owners, markers, dates.
6. **Restate once per level, not per paragraph.** Use "In other words, ..." at most once per section to crystallize a point.
7. **Inline enumerations** for short lists: "three reasons: 1) ..., 2) ..., 3) ...".
8. **Bold** one thesis sentence per section, nothing else.
9. **Name teams and roles** instead of "we/they/the business." This skill names teams and roles where the other Dalio skills name people, because the document is blameless. The one exception is a task, whose owner may be a named person.
10. **Plain words.** Define any coined term once, at first use. That includes this method's own terms when they appear in the document (machine, believability, archetype, gauge, responsible party): define each for a reader who has not met it, or use the plain word.

One rule belongs to this skill alone:

11. **Case and machine.** Separate "the case" (fixing this instance) from "the machine" (changing the system of people, process and tooling that produced it). The timeline is fact and is written as plain declaratives.

---

## A. Diagnosis / postmortem

### Nutshell (3 to 5 sentences)
What happened, impact in numbers, the root causes in a phrase each, and the design change.

### Fields, in order
1. **Goal / expected outcome:** what the machine was supposed to produce.
2. **Actual outcome and impact:** with numbers (duration, scope, severity).
3. **Responsible party:** the team or role that owns that part of the machine. This is accountability for the outcome, not blame.
4. **How the machine should have worked:** a short description of the intended design (who or what was supposed to catch or prevent this).
5. **Proximate causes - phrased as verbs:** the actions or failures to act that directly produced the outcome ("did not rotate the key," "merged without required review"). Use a short timeline if needed.
6. **Root causes - phrased as adjectives about the design:** the reasons beneath the proximate causes ("unowned," "single-approver," "alert-fatigued," "undocumented"). Expect more than one, and carry over every one the investigation found. Test: if these were fixed, would the proximate causes stop recurring? Person-fit or capability questions go to a private channel, never in this document.
7. **Which step failed:** goals unclear, problem not surfaced, misdiagnosed earlier, poor design, or poor execution.
8. **Pattern check:** has any of these root causes appeared before? Link prior issues. A pattern escalates the fix.
9. **Design change:** what changes in responsibilities, process, tooling or controls. Start with the high-level picture, then drill down to tasks.
10. **Tasks:** owner, action, due date.
11. **Case vs. machine:** one paragraph stating what was fixed for this case and what changed in the system.
12. **Principle candidate (optional):** if this reveals a reusable rule, draft it in the format in section B.

### Issue-log entry (one line, for trackers)
`Severity | Responsible party | Outcome (one line) | Root causes (adjectives) | Design change | Link`

---

## B. Operating principles

### Structure
1. **Reading guide:** "The summary table is the whole picture; the rest explains each principle."
2. **Summary table:** every principle's number and one-line headline, before any elaboration.
3. **Principles**, numbered in three levels (2, then 2.3, then 2.3b) so they can be cited ("per 2.3b"). Group under at most about 7 top-level principles.
4. **Glossary** for any coined term. A term is still defined where it first appears; the glossary collects the definitions.
5. **Revision log:** date, change, and the case that prompted it. Principles are written, tested against outcomes, and refined.

### Entry shape for each principle
- **Headline:** a short imperative in bold.
- **Trigger:** the situation in which it applies.
- **Action:** what to do, specifically enough to implement.
- **Rationale:** the cause-effect reason, in prose.
- **Worked example:** a real case (incident, decision) where it changed the outcome, with numbers if possible. The case comes from the author or from the diagnosis in hand. If there is none, write a query. Never make one up.
- **Less effective vs. more effective:** one-line contrast of the behavior.
- **Self-test question:** "How often do I/we ...?"
- **Sub-rules:** lettered (a, b, c), only if each is independently actionable.

### Specificity test (apply to every principle)
- Names a trigger and an action?
- Has at least one real case behind it?
- Could a reasonable person disagree with it? If not, it's a platitude; cut it or sharpen it.
- Is it fewer words than its rationale?

---

## Self-check before returning
- Both types: every number, name, date, owner, cause and case is either from the author or the investigation, or written as an open query. A slot filled with a guess fails. A slot holding an open query passes. The open queries are listed at the end.
- Diagnosis: proximate causes are verbs, root causes are design adjectives, every task has an owner and date, and the case-vs-machine paragraph exists. Root causes are named in the plural and match the investigation's contributing factors, with none merged away to reach a single cause. No cause names a person.
- Principles: summary table first, citable numbering, every entry passes the specificity test, every worked example is a real case or an open query, revision log present.

## Do not

**Both types**
- Credit a rule to Dalio in the document unless the Sources note below covers it.

**Part A, diagnosis or postmortem**
- Write root causes as character traits of named people.
- Compress several causes into one root cause.
- Count issues as a performance metric; measure recurrence and fix quality.

**Part B, operating principles**
- Turn principles into wall slogans.
- Exempt leaders from the principles.
- Include more principles than people can remember; cap the top level.

## Sources

This skill is an adaptation of published ideas. Ray Dalio has not reviewed or endorsed it.

- From Dalio's book *Principles: Life and Work*: the 5-Step Process, proximate causes described with verbs and root causes with adjectives, responsible parties, the issue log, main points above the line and detail below it, and the practice of writing principles down and refining them.
- Where this skill departs from him: the book discusses root causes in terms of people. This skill writes them as attributes of the design and names only teams and roles, in line with blameless postmortem practice.
- This skill's own arrangement: the twelve fields of the diagnosis, the one-line tracker entry, the entry shape for a principle, the numbering scheme and the specificity test.
