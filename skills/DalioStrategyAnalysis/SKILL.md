---
name: DalioStrategyAnalysis
description: "A strategy and situation-analysis writer. Writes a strategy, a landscape analysis or a recurring status or risk report in Ray Dalio's layered style: a nutshell first, a model of how the system works, the usual stages such situations pass through where a case base exists, where we are now, sourced measures and exhibits, and a quantified plan with a fallback. Asks for any fact it lacks and never fills one in. USE WHEN writing a standalone strategy or planning document, a landscape analysis, or a recurring status or risk report of about a page or more. NOT FOR a single decision (DalioDecisionMemo), a short update or email (WritingPartner), a strategy deck (SlidePartner), or finding where to intervene in a recurring problem (SystemsThinking)."
effort: medium
---

# Dalio-style strategy and status analysis

Produces strategy and planning documents and recurring status or risk reports in Dalio's layered order: a nutshell, then a model of how the system works, then the usual sequence such situations follow, then where we are, then what to do, then an appendix. It uses his habit of reading a situation through a small set of named measures and sourced exhibits. It adds this skill's own guardrails against three failure modes: a template fitted to hand-picked cases, a chart with no source, and repetition.

## When this skill applies

Use it for a standalone document of about a page or more. Pick the structure by what the document is:

- A one-time strategy, plan or landscape analysis uses the strategy document structure.
- A report that comes out every period uses the status and risk report structure.

A status update or a planning note sent as an email or a message belongs to WritingPartner. A single decision belongs to DalioDecisionMemo. A deck belongs to SlidePartner. Finding the leverage points in a recurring problem belongs to SystemsThinking.

When WritingPartner calls this skill, this skill supplies the sections, their order and the required fields, including the lead-in and recap around each exhibit. WritingPartner supplies the prose layer (the sentence-level rules and the review) and decides the wording inside the sections. Used alone, the house style below is the prose layer.

## Before writing

State back, in two or three sentences, the subject, the reader and what you were given. Then say what the structure needs that you were not given. Where a fact is missing (a number, a date, a name, an owner, a probability, a source, a past case, a prior reading), write a visible query in its place, such as `[Q1: what was last quarter's reading?]`, and never fill it in. A probability or a judgment belongs to the author: ask for it. Mark anything you inferred as an inference. List the open queries at the end.

When more than half of the fields would be queries, return the nutshell with its queries, then the list of questions, and offer the full document once the author has answered.

## House style (applies to every section)

1. **Levels.** Keep main points "above the line" and supporting detail "below the line." Detail appears only directly under the point it illustrates. Never open a section with detail.
2. **Nutshell first.** The document opens with a nutshell of 3 to 5 sentences; every major section opens with a one-sentence nutshell of that section.
3. **Register split.** State mechanics and facts as plain declaratives ("The pipeline blocks a merge when a required check fails."). State judgments in first person with a confidence and time window ("I assess about 70% that adoption passes 80% of teams by the third quarter."). The confidence is the author's. Never let an opinion read as a fact. Label suggestions as suggestions.
4. **Numbers over adjectives.** Replace "significant," "critical," "major" with a number, a range, or a named comparison. Banned: "timeless," "universal," "obviously," unquantified "significant/critical."
5. **Prose carries reasoning; bullets carry lists.** Causal chains ("because," "which means," "so") go in sentences. Bullets and tables are only for enumerations: options, owners, markers, dates.
6. **Restate once per level, not per paragraph.** Use "In other words, ..." at most once per section to crystallize a point.
7. **Inline enumerations** for short lists: "three reasons: 1) ..., 2) ..., 3) ...".
8. **Bold** one thesis sentence per section, nothing else.
9. **Name people and teams** instead of "we/they/the business."
10. **Plain words.** Define any coined term once, at first use. That includes this method's own terms when they appear in the document (machine, believability, archetype, gauge, responsible party): define each for a reader who has not met it, or use the plain word.

Two rules belong to this skill alone:

11. **Revisions.** When revising an earlier estimate, show the old and the new side by side and say why it moved.
12. **Counts.** Keep every count (forces, gauges, stages) identical everywhere in the document. Define each stage name and gauge name where it first appears.

## Strategy document structure

### 0. Reading guide (2-3 lines)
Name the sections this document has. For example: "If you read only one thing, read the Nutshell. Section 4 says where we are and section 5 is the plan. Sections 2-3 explain why; the appendix is evidence for specialists."

### 1. Nutshell (3 to 5 sentences)
Where we are, where it's heading, what we'll do, the confidence, and the time horizon.

### 2. How the machine works
"The machine" is Dalio's word for a cause-and-effect model of the system; define it if the document uses it. Build the model from the smallest unit the system handles (for example a request, a change, an order or a ticket). Add layers one at a time, naming the forces that drive outcomes. Identify one core mechanic and repeat it where it explains things. End with 3-5 numbered rules of thumb. Optionally make three passes at rising rigor: first in plain language, then mechanically, then with numbers or a formula.

### 3. The archetype
An archetype is the usual sequence this kind of situation follows, drawn from several past cases. Describe it as numbered stages. For each stage: name, 2-4 **observable markers**, typical duration as a range. Then:
- **Case base:** which real cases (internal history, peer organizations, published incidents) the archetype is derived from. The cases come from the author or from a source you can cite. If none were given, write a query.
- **Counter-examples:** cases that didn't follow it, and why.
Use "(CONCEPTUAL)" on any diagram that isn't data.

**When the subject has no stage model.** An ordinary plan, such as a quarter's priorities or a team roadmap, does not move through recurring stages, and some subjects have no case base yet. Say so in one line, leave this section out, and write section 4 as a plain current state. Never force stages onto a subject to fill the section.

### 4. Where we are
With an archetype: "We are in Stage N." Then "Today we are seeing:" followed by the markers present, each tied to evidence. State the **disconfirming marker** that would show the stage call is wrong. Confidence in first person.

Without one: the few measures that matter, each with its current reading, its source and its as-of date, and one sentence on which way things are heading and why. No stage call.

### 5. What to do
Goal stated as a number. Show single-lever equivalents ("closing the gap through X alone would require..., through Y alone..."), then the blended plan with projected effect. Include a default/fallback if funding or agreement doesn't come. Owners and dates.

### 6. What we're watching
Named indicators, thresholds, and which way each would move the plan.

### Appendix
Detailed cases (compendium), data tables, method notes. Explicitly skippable.

## Status / risk report structure (recurring)

1. **Nutshell:** the overall reading this period and the change from last period.
2. **Gauge panel:** 3-8 named gauges. A gauge is a named measure, often a composite of several statistics, read on a stated scale. Each has its scale (0-1, or relative to its own history), current reading, prior reading, direction, and color key (green = strong/good, red = weak/bad). Keep the gauge set stable across editions; if you change it, say so.
3. **Exhibits**, each following this pattern:
   - One-line lead-in: "The exhibit below shows ..."
   - Title in caps stating what is measured and how, units in parentheses, e.g. `MEDIAN TIME TO CLOSE A SUPPORT TICKET (DAYS, 4-WEEK MOVING AVG)`.
   - **Source line and as-of date under every exhibit** - mandatory. A missing source is a query, never a plausible one.
   - Data-limit footnotes where coverage is partial.
   - Recap: "To briefly summarize what this shows: 1) ..., 2) ..."
4. **Where we are** on the relevant archetype, if one exists.
5. **Estimates and revisions:** current probabilities with time windows next to last period's.
6. **What we're watching** and **actions** (owner, date).

If producing charts, label axes, include units, and prefer one message per chart.

## Self-check before returning
- Is every number, name, date, owner, probability, source and past case either from the author or written as an open query? A slot filled with a guess fails. A slot holding an open query passes.
- Does the nutshell alone tell the reader where we are and what we're doing?
- Does the model of how the system works name its smallest unit and one core mechanic?
- If there is an archetype, does it list its case base and counter-examples, and does the stage call name a disconfirming marker? If there is none, does the document say so in one line?
- In a status or risk report, does every gauge have a scale, a current reading, a prior reading and a direction?
- Does every exhibit have a method-explicit title, a source, an as-of date, and a recap?
- Is every forecast in first person with odds and a time window?
- Are counts consistent throughout? Any repeated restatements to trim?
- Are the open queries listed at the end?

## Do not
- Fit a template the evidence doesn't support; say "no reliable archetype yet" instead.
- Present illustrative diagrams as data.
- Cite Dalio's numbers or stages as if they apply to the organization; derive your own.

## Sources

This skill is an adaptation of published ideas. Ray Dalio has not reviewed or endorsed it.

- From Dalio's book *Principles for Navigating Big Debt Crises*: an archetype, which he calls a template, laid out in numbered stages, then detailed case studies, then a compendium of further cases.
- From Dalio's paper "How the Economic Machine Works": explaining a system as a machine of causes and effects.
- From Dalio's book *Principles for Dealing with the Changing World Order*: reading a situation through a set of composite gauges, and placing it at a stage of a cycle.
- This skill's own arrangement: the section order of both structures, the path for a subject with no stage model, the exhibit pattern (lead-in, title, source line, recap), the disconfirming marker, the single-lever equivalents and the three guardrails named at the top.
