# FindLeverage Workflow: SystemsThinking

## Purpose

Apply Donella Meadows' **12 Leverage Points** to a system to find **where a small change produces a large, durable effect**. Most interventions people propose target the weak end of the list (parameters, buffers), where effort is high and returns are low. Meadows' insight: the effect of a change grows as you move up the list, and so does resistance to it.

This is the workflow to run after you have a causal loop diagram (`CausalLoop.md`) or an archetype match (`FindArchetype.md`) and are choosing *where* to intervene. It ends with a recommendation: one place to push, the reasoning, and what to expect.

## Invocation

- "Leverage point"
- "Where should we intervene?"
- "Highest-leverage change"
- After CausalLoop: the diagram shows the structure, and this workflow says what to push on
- After FindArchetype: the archetype suggests a category of intervention, and this workflow ranks the options

## Execution

### Step 0: Read the Catalogue

Read `../LeveragePoints.md` before placing anything. It is the only catalogue: each of the twelve entries says what the leverage point is, why it is weak or strong, when it is useful, and gives examples. This file does not repeat them. Levels run from 12 (parameters, weakest) to 1 (transcending paradigms, strongest), so a *higher* level is a *lower* number.

### Step 1: Establish the System and Goal

```
SYSTEM: [what the user is trying to change]
CURRENT GOAL (implicit or explicit): [what is the system optimizing for now?]
DESIRED BEHAVIOR: [what the user wants instead]
```

Often the current goal is implicit: inferred from where resources flow, what metrics are watched, what behaviors are rewarded. Make it explicit, and mark it as an inference if the user did not state it. Many interventions fail because they fight the actual goal without knowing it.

### Step 2: List the Candidate Interventions

Start with the interventions the user is already considering. Then add your own, drawn from the structure the earlier analysis found (a loop to weaken, a delay to shorten, information to make visible, a rule or goal to change).

- If the user gave no candidates, propose three to six.
- If every candidate sits at level 11 or 12, add at least one at level 6 or stronger. Proposals cluster at the weak end because those are the easiest to think of.
- Mark each candidate as the user's or as proposed by this analysis.

### Step 3: Place Each Candidate and Rate It

For each candidate, name the level it targets and why. Then rate two things, High, Medium or Low:

- **Feasibility:** can the user's organization carry it out, given authority, time and politics?
- **Cost:** effort, money and disruption relative to the other candidates.

Feasibility and cost are the user's judgment. Use what they told you. If they told you nothing, ask; if you cannot ask, give your rating, mark it as an inference with the reason, and list it under open queries.

```
CANDIDATES:
| Candidate | From | Level | Feasibility | Cost | Why this level |
|-----------|------|-------|-------------|------|----------------|
| A         | user | 5 (Rules) | M | H | [...] |
| B         | this analysis | 6 (Information flows) | H | L | [...] |
| C         | this analysis | 3 (Goals) | L | H | [...] |
| D         | user | 12 (Parameters) | H | L | [...] |
```

### Step 4: Choose

Apply this rule in order:

1. **Drop every candidate with Low feasibility.** A level 2 intervention that cannot be carried out changes nothing. Keep it in the output as a longer-term option.
2. **Among the rest, take the highest level** (the lowest number).
3. **Exception:** if another remaining candidate is within two levels below that one and much cheaper (its cost is at least one step lower), take the cheaper one.
4. **Say which you did**: the highest feasible level, or the cheaper one under the exception, and why.

Then **bundle a low-level tactical intervention with the chosen one** where one is available. The low-level one buys time; the chosen one changes the generator.

### Step 5: Name Second-Order Effects

Every push on a leverage point has second-order effects. At higher levels they are larger.

```
INTERVENTION: [chosen]
LEVEL: [N]

INTENDED: [primary effect]
SECOND-ORDER:
- [Other variables that will shift]
- [Which loops are now stronger or weaker]
- [Which archetypes might activate]
THIRD-ORDER:
- [Behavioral adaptations]
- [Possible policy resistance]
```

For a chosen intervention at level 5 or stronger, trace it through the causal loop diagram (`CausalLoop.md`, Step 6) before recommending it.

## Output

```
🎯 LEVERAGE POINT ANALYSIS: [system]

SYSTEM GOAL (implicit): [...] (stated by the user | inferred)
DESIRED BEHAVIOR: [...]

CANDIDATE INTERVENTIONS:
| Candidate | From | Level | Feasibility | Cost |
|-----------|------|-------|-------------|------|
| [A] | [user | this analysis] | [N (name)] | [H/M/L] | [H/M/L] |

DROPPED FOR LOW FEASIBILITY: [candidates, kept as longer-term options]

RECOMMENDED: [chosen intervention]
- Level: [N]
- Rule applied: [highest feasible level | cheaper candidate within two levels, under the exception]
- Why: [one or two sentences]

BUNDLED LOW-LEVEL TACTICAL INTERVENTION: [if any, to buy time]

EXPECTED EFFECTS:
- First-order: [...]
- Second-order: [...]
- Third-order: [...]

RESISTANCE TO EXPECT:
- Policy resistance from: [who, why]
- Paradigm clash: [if level 2 or 3, what belief is threatened]

MEASURE OF SUCCESS: [how the user will know the change worked]
WHEN TO RE-EVALUATE: [as given, or a query]

OPEN QUERIES:
- [Q1: ...]
```

## Worked Example

In this example the user supplied candidates A and D and said that a second required reviewer would be contested and slow to agree. Candidates B and C were proposed by the analysis. The user gave the eight-week review date.

```
🎯 LEVERAGE POINT ANALYSIS: A team's code review process

SYSTEM GOAL (implicit): "Maintain PR throughput." Metric watched: PR merge rate per week. (inferred from the metric the team reports)
DESIRED BEHAVIOR: Same merge rate, with more defects caught in review.

CANDIDATE INTERVENTIONS:
| Candidate | From | Level | Feasibility | Cost |
|-----------|------|-------|-------------|------|
| [A] Require 2 reviewers instead of 1 | user | 5 (Rules) | M | H |
| [B] Add a required "risk level" self-tag to the PR template | this analysis | 6 (Information flows) | H | L |
| [C] Change the team goal from "PR merge rate" to "defects caught per PR" | this analysis | 3 (Goals) | L | H |
| [D] Lower the maximum PR size from 800 to 400 changed lines | user | 12 (Parameters) | H | L |

DROPPED FOR LOW FEASIBILITY: [C]. It needs leadership agreement and new metrics. Kept as the longer-term option: if [B] works, the risk-tag data is the evidence for it.

RECOMMENDED: [B], the risk self-tag
- Level: 6
- Rule applied: cheaper candidate within two levels, under the exception. [A] is the highest feasible level (5). [B] is one level below it and its cost is two steps lower.
- Why: reviewers would spend their time differently if they could see which changes the author thinks are risky. That needs no new rule and no second reviewer.

BUNDLED LOW-LEVEL TACTICAL INTERVENTION: [D], the smaller PR size limit. Smaller changes are easier to review while the tagging habit forms.

EXPECTED EFFECTS:
- First-order: Reviewers see "risk: high" and spend more time on those PRs.
- Second-order: Self-tagging calibrates over time as people learn what "high risk" means.
- Third-order: "Risk" becomes shared vocabulary in the team.

RESISTANCE TO EXPECT:
- Policy resistance from: authors, who may tag everything "low" to avoid scrutiny. Mitigation: make the distribution visible ("95% of PRs are tagged low; is that accurate?").

MEASURE OF SUCCESS: Defects escaped per PR, tracked before and after; distribution of risk tags.
WHEN TO RE-EVALUATE: In 8 weeks.

OPEN QUERIES:
- [Q1: is the current escaped-defect rate measured, so there is a baseline?]
```

## Common Mistakes

- **Proposing only level 11-12 interventions.** Most interventions people propose sit at the weak end. Step 2 requires candidates at more than one level.
- **Confusing "hard to do" with "strong."** A level 2 intervention that cannot be executed changes nothing.
- **Choosing by feel.** Step 4 is a rule. State which branch of it produced the recommendation, so the user can check it.
- **Ignoring second-order effects.** The stronger the leverage point, the larger the unintended consequences. Trace them in CausalLoop before recommending.
- **Skipping the goal analysis.** If the intervention fights the system's implicit goal, no lower-level change will hold.
- **"Just change the culture."** Culture (level 2) is real and is never a single action. An intervention at that level still needs a concrete first move.

## Integration

- Runs after **CausalLoop** or **FindArchetype**
- Catalogue: `../LeveragePoints.md`
