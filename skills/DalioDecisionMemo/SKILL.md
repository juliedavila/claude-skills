---
name: DalioDecisionMemo
description: "A decision memo writer. Writes a standalone decision memo, or a decision pre-read in document form, in Ray Dalio's layered style: the recommendation first, options as bets with the author's stated probabilities, a named decider, a record of disagreement with responses, and a closing block of owners, dates and what would reverse the call. Asks for any fact it lacks and never fills one in. USE WHEN a document of about a page or more asks someone to make a decision. NOT FOR an approval request sent as an email or message, or a request or pre-read whose format is not chosen yet (WritingPartner, which calls this skill when a memo is the right form), a pre-read in slide form (SlidePartner), or reviewing someone else's proposal (DeliveryReview, ResilienceReview, RedTeam)."
effort: medium
---

# Dalio-style decision memo

Produces a document that gets one decision made by the right person. It combines Dalio's level discipline, expected-value framing and weighting of views by track record with an answer-first opening and reasoning written as prose. The reasoning goes in prose because a bullet outline hides how the points relate and which one matters most.

## When this skill applies

Use it for a standalone decision memo of about a page or more, or for a decision pre-read written as a document.

- An approval request sent as an email, a message or a short proposal belongs to WritingPartner. So does any request for approval that names no format: WritingPartner takes it and calls this skill when a memo is the right form.
- A deck belongs to SlidePartner, and that includes a pre-read in slide form.
- If this skill is called directly and the request names no format, say so in one line and ask whether the author wants a memo, an email or a deck. Write the memo only when the answer is a memo.

When WritingPartner calls this skill, this skill supplies the sections, their order and the required fields. WritingPartner supplies the prose layer (the sentence-level rules and the review) and decides the wording inside the sections. Used alone, the house style below is the prose layer.

## Before writing

State back, in two or three sentences, the decision, the decider and what you were given. Then say what the structure needs that you were not given. Where a fact is missing (a number, a date, a name, an owner, a probability, a dissenting view, a source), write a visible query in its place, such as `[Q1: who decides?]`, and never fill it in. A probability or a judgment belongs to the author: ask for it. Mark anything you inferred as an inference. List the open queries at the end.

When more than half of the fields would be queries, return the header block and the nutshell with their queries, then the list of questions, and offer the full memo once the author has answered. A memo made mostly of queries costs the author more to read than the questions do.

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

## Structure

### 1. Header block (table or labeled lines)
- **Recommendation:** the choice the author recommends, in one sentence. It is the first field, so the answer is the first thing the decider reads.
- **Decision needed:** the exact question, restated in one sentence so asker and decider agree.
- **Decider:** one named person. **Recommender:** the author. **Input from** and **Must agree** (anyone who holds a veto), if any. Make explicit that the right to give input or debate is not the right to decide.
- **Whose goals this serves:** the outcome owner(s).
- **Mode:** Decide / Discuss / Inform.
- **Decide by:** date, and what happens by default if no decision.

### 2. Nutshell (3 to 5 sentences)
The recommendation, its confidence, its time window, the single biggest reason, and the biggest risk. A reader who stops here can act.

### 3. The situation (narrative prose)
What is happening, in numbers, and why now. One short paragraph per above-the-line point. If a reusable mechanism explains the situation, include a short "How it works" paragraph: the smallest unit the system handles, the cause-effect chain, the one core mechanic. Dalio calls this model "the machine"; if the document uses that word, define it.

### 4. Options as bets
For each option (2-4, always include "do nothing / defer"):
- What it is, in one sentence.
- Probability it achieves the goal, payoff if it does, cost/downside if it doesn't. Write the expected-value logic in a sentence. Every option carries a probability, and the probability comes from the author. If the author has not given one, write a query. If the author cannot estimate, record their range and what would narrow it. Never supply the odds yourself.
- First-order consequences, then second- and third-order consequences.
A compact table comparing options is fine *after* the prose.

### 5. Value of more information
Say what further info would change the call, what it costs to get, and the cost of waiting. Recommend decide-now or decide-after-X.

### 6. Recommendation
Restate the choice. "In other words, ..." once. State what would make you reverse it.

### 7. Disagreement log (believability-weighted)
| Who | Position | Relevant track record in this domain (has done this at least three times and can explain cause and effect?) | Their strongest argument | Recommender's response |

Record dissent faithfully; don't strawman. Believability means a person's track record in this one domain. It is never a global score for the person. The response column holds the author's answer to the argument, or what the recommendation concedes to it. Leave no row without a response or a query for one. If the author reports no dissent, write one line saying so and who was asked.

### 8. Closure
- **Decision** (filled after the meeting).
- **Actions:** owner, task, due date.
- **What we're watching:** 2-5 named indicators with thresholds that would trigger revisiting.
- **Note-taker** (for meetings).

### Appendix (optional)
Data, cases, standing principles that break ties. Tell the reader explicitly they can skip it.

## Meeting-brief variant
When asked for a decision-meeting pre-read or agenda as a document: use the header block, the exact question, the nutshell, roles (who decides, who advises, who is there to learn), a "parking lot" for topics that drift off the question, and the closure block. Keep it to one page. State roles as roles: a document the room sees never labels an attendee teacher, student or peer, and never shows anyone's believability. When the pre-read is a slide deck, use SlidePartner.

## Self-check before returning
- Is every number, name, date, owner, probability and source either from the author or written as an open query? A slot filled with a guess fails. A slot holding an open query passes.
- Is the recommendation the first field? Can the decider act from the header and the nutshell alone?
- Does every option carry a probability and a downside, each from the author or as a query?
- Is every judgment in first person with a confidence? Is every fact stated plainly?
- Is there a disagreement log, with a response or a query beside every position, or a line saying no dissent was reported?
- Did any bullet carry a "because"? Move it into prose.
- Is there more than one bold sentence in any section?
- Do actions have owners and dates? Are watched indicators named with thresholds?
- Are the open queries listed at the end?

## Do not
- Credit a rule to Dalio in the document unless the Sources note below covers it.
- Use the disagreement log, the roles or any other part of the document to rate or rank people publicly.
- Pad with slogans. If a sentence could hang on an office wall, cut it or make it specific.

## Sources

This skill is an adaptation of published ideas. Ray Dalio has not reviewed or endorsed it.

- From Dalio's book *Principles: Life and Work*: main points above the line and detail below it, a decision weighed as a bet by its expected value, and believability (a record of at least three successes in the domain, with a sound explanation of cause and effect).
- From other authors: the answer-first opening follows Barbara Minto's *The Pyramid Principle* and the "bottom line up front" convention. The decider, recommender, input and agree roles follow the RAPID decision roles that Marcia Blenko and Paul Rogers of Bain & Company described in the Harvard Business Review article "Who Has the D?". The case against bullet outlines is Edward Tufte's, in "The Cognitive Style of PowerPoint".
- This skill's own arrangement: the eight sections, the value-of-information section, the response column in the disagreement log, the closure block and the one-page meeting brief.
