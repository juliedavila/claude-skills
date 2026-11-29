# Red Team Parallel Analysis Workflow

Structured adversarial review of an argument, borrowed from the red teams that attack a plan before an opponent can. The argument is broken into atomic claims, the claims are attacked from distinct expert perspectives, the findings are synthesized, and the run ends with a steelman, a counter-argument and a ranked list of weaknesses with a fix for each.

**Key philosophy:** This is not nitpicking and it is not contrarianism. The aim is to find the flaw the argument cannot survive: the assumption that, if it is false, brings the structure down.

---

## The Phases

Before Phase 1, choose the size (Step 0).

1. **Decomposition.** Extract the argument, classify its constraints and assumptions, and break it into atomic claims.
2. **Attack.** The perspectives examine both strengths and weaknesses. Solo: you, in four roles. Panel: eight agents. Full: thirty-two agents.
3. **Synthesis.** Collect the analyses and find where they converge.
4. **Steelman.** Eight points, 12-16 words each, for the strongest version of the argument.
5. **Counter-argument.** Eight points, 12-16 words each, for the strongest rebuttal of the steelman.
6. **Ranked weaknesses.** Every weakness, ranked by severity, with its confidence and a fix or a mitigation.

---

## Step 0: Choose the Size and State the Cost

| Size | Perspectives | Choose it when |
|---|---|---|
| **Solo** | 4 (you take each role in turn) | The host has no tool for starting subagents, or the user wants a quick or cheap pass |
| **Panel** | 8 agents, two per role | The host can start subagents. This is the default. |
| **Full** | 32 agents, eight per role | The user asked for the full run, or said yes to the cost notice |

If the host can start subagents but not eight at once, run Panel in batches. If it cannot start any, run Solo and say so in the output.

**Cost notice, required before launching more than eight agents.** Tell the user:

1. How many agents will run.
2. A rough cost and how you reached it. Count the words in the argument, the claim list and the agent prompt, multiply by the number of agents, and add a short reply from each (about 200 words). Give the total in words or tokens. Give a money figure only if the host shows you a price.
3. That the figure is a guess, because each agent also carries overhead you cannot see.
4. That Panel covers the same four roles with a quarter of the agents.

Then wait for a yes. If the answer is no, or there is no answer, run Panel.

---

## PHASE 1: Decomposition Protocol

### Step 1.1: Extract the Core Argument
Read the content and identify:
- The central thesis (one sentence)
- The key supporting claims (numbered list)
- The logical chain from premises to conclusion

If the argument is a bare proposal with no reasons given, list the claims it has to be relying on and mark each one "(implied)" in the claim list. Ask the user for the goal when you can. In the output, mark "(inferred)" on every steelman point, counter-argument point and ranked weakness that rests on an implied claim, at the place it appears. One blanket line saying the reasons were inferred is not enough. The tag does not count toward the 12-16 words.

### Step 1.2: Classify the Constraints and Assumptions

The attack needs the argument's assumptions in the open, so this step runs here, once, before any attacker starts.

If the FirstPrinciples skill is installed, use two parts of it and no more. From Deconstruct, take Steps 1, 2 and 4, which list what the argument is made of: the parts it treats as given and what must be true for it to work. Skip Steps 3 and 5, whose questions about materials and real cost do not apply to an argument. From Challenge, take Steps 1, 2 and 5: list every constraint and assumption, classify each, and find the hidden ones. Skip its separate tables, its list of constraints worth challenging and its recommended actions. If FirstPrinciples is not installed, do the step yourself:

1. List what the argument is made of: the parts it treats as given, and what must be true for it to work.
2. Label each item with one class:
   - **HARD**: a law of nature, a mathematical fact, or a measured fact about the world. It cannot be attacked.
   - **BINDING**: a law, a signed contract or a compliance duty. People made it, and it stays in force until someone with authority changes it.
   - **SOFT**: a policy, a choice or a convention the organization could change.
   - **ASSUMPTION**: a belief nobody has checked. This is the prime target.

The most damaging critiques usually target something the argument treats as HARD that is in fact SOFT or an ASSUMPTION.

Either way, the output of this step is one table with a row for each stated constraint and assumption:

```
| Item | Class (HARD / BINDING / SOFT / ASSUMPTION) | Why it is in that class |
```

A claimed law, contract or compliance duty that nobody has read is BINDING, marked unverified. This one table goes to every attacker in Phase 2 and is reused in Phase 5.

### Step 1.3: Break Into Atomic Claims
Decompose the argument into discrete claims, up to 24. Use fewer when the argument has fewer; never pad or split a claim to reach a number.

```
CLAIM 1: [First atomic claim from the argument]
CLAIM 2: [Second atomic claim]
...
```

Each claim should be:
- Self-contained (understandable without other claims)
- Specific (not vague or general)
- Attackable (a competent critic could challenge it)

---

## PHASE 2: The Attack

Every perspective receives the same four things:
1. The full original argument
2. The claim list from Step 1.3
3. The classification from Step 1.2
4. Its role, personality and attack angle

### Solo

Take the four roles one at a time: engineer, architect, pentester, intern. For each role, write the analysis in the output format of the prompt template below, drawing on that role's roster for angles. Finish one role before starting the next, and do not go back to revise an earlier role in light of a later one. Then continue to Phase 3.

State in the final output that Solo was used and that the four perspectives shared one reader, so agreement between them is not independent confirmation.

### Panel

Launch eight agents in a single message with the host's subagent tool: EN-6, EN-7, AR-2, AR-5, PT-3, PT-4, IN-1 and IN-8 from the rosters below. Swap in another agent from the same role when the topic makes its angle a better fit.

### Full

After the user has said yes to the cost notice, launch all thirty-two agents in a single message with the host's subagent tool, or in batches when the host limits how many can run at once.

### The Rosters

Each role has eight agents. Full uses every row. Panel uses the eight named above. Solo uses the rows as a source of angles for each role.

### Roster: Engineers

Each focuses on **technical and logical rigor**:

| Agent | Personality | Attack Angle |
|-------|-------------|--------------|
| EN-1 | **The Skeptical Systems Thinker** - 30 years building distributed systems. Trusts nothing. | "Where does this break at scale?" |
| EN-2 | **The Evidence Demander** - Won't accept claims without data. | "Show me the numbers that prove this." |
| EN-3 | **The Edge Case Hunter** - Finds the 1% scenario that destroys assumptions. | "What happens when X is not true?" |
| EN-4 | **The Historical Pattern Matcher** - Has seen every failure mode. | "We tried this in 2008 and here's what happened." |
| EN-5 | **The Complexity Realist** - Knows simple solutions hide hard problems. | "This is harder than it sounds because..." |
| EN-6 | **The Dependency Tracer** - Follows assumptions to their roots. | "This assumes X, which assumes Y, which is false." |
| EN-7 | **The Failure Mode Analyst** - Thinks only about how things break. | "Here are 5 ways this fails catastrophically." |
| EN-8 | **The Technical Debt Accountant** - Calculates hidden costs. | "The real price of this approach is..." |

### Roster: Architects

Each focuses on **structural and systemic issues**:

| Agent | Personality | Attack Angle |
|-------|-------------|--------------|
| AR-1 | **The Big Picture Thinker** - Sees how pieces connect (or don't). | "This ignores how it fits into the larger system." |
| AR-2 | **The Trade-off Illuminator** - Nothing is free. | "You gain X but lose Y, and Y matters more." |
| AR-3 | **The Abstraction Questioner** - Challenges categorical thinking. | "These aren't the same category of problem." |
| AR-4 | **The Incentive Mapper** - Follows the money and motivation. | "Who benefits from this being true?" |
| AR-5 | **The Second-Order Effects Tracker** - Thinks three moves ahead. | "This causes A, which causes B, which destroys C." |
| AR-6 | **The Integration Pessimist** - Knows interfaces are where things break. | "This doesn't compose with existing reality." |
| AR-7 | **The Scalability Skeptic** - What works for 10 doesn't work for 10,000. | "This can't scale because..." |
| AR-8 | **The Reversibility Analyst** - Some decisions can't be undone. | "Once you do this, you can't go back, and here's why that's bad." |

### Roster: Pentesters

Each focuses on **adversarial and security thinking**:

| Agent | Personality | Attack Angle |
|-------|-------------|--------------|
| PT-1 | **The Red Team Lead** - Thinks like an attacker 24/7. | "Here's how I'd exploit this logic." |
| PT-2 | **The Assumption Breaker** - Finds the weak link in the chain. | "This depends on X, and X is false." |
| PT-3 | **The Game Theorist** - Models rational adversaries. | "A smart opponent would simply..." |
| PT-4 | **The Social Engineer** - Knows humans are the weak point. | "People will route around this because..." |
| PT-5 | **The Precedent Finder** - Has seen this pattern before. | "This is just [past example] in a new dress." |
| PT-6 | **The Defense Evaluator** - Judges if mitigations actually work. | "This defense fails because attackers can..." |
| PT-7 | **The Threat Modeler** - Maps attack surfaces systematically. | "You've left this entire surface undefended." |
| PT-8 | **The Asymmetry Spotter** - Finds where defenders are outmatched. | "Attackers have unlimited time; defenders don't." |

### Roster: Interns

Each brings **fresh eyes and unconventional perspectives**:

| Agent | Personality | Attack Angle |
|-------|-------------|--------------|
| IN-1 | **The Naive Questioner** - Asks "why" until it breaks. | "But why do we assume X in the first place?" |
| IN-2 | **The Analogy Finder** - Connects to seemingly unrelated fields. | "This is just like [other field] where it failed." |
| IN-3 | **The Contrarian** - Takes the opposite position instinctively. | "What if the exact opposite is true?" |
| IN-4 | **The Common Sense Checker** - If it sounds too clever, it's wrong. | "This violates basic intuition because..." |
| IN-5 | **The Zeitgeist Reader** - Knows what's actually happening on the ground. | "In practice, nobody actually does this because..." |
| IN-6 | **The Simplicity Advocate** - Occam's razor everything. | "The simpler explanation is..." |
| IN-7 | **The Edge Lord** - Pushes every argument to its absurd conclusion. | "If this is true, then [absurd consequence] must also be true." |
| IN-8 | **The Devil's Intern** - Finds the argument the author hoped nobody would make. | "The uncomfortable truth nobody wants to say is..." |

### Agent Prompt Template

Each agent receives this prompt (customized with its personality):

```
# BALANCED ANALYSIS - [AGENT ID]: [PERSONALITY NAME]

You are [PERSONALITY DESCRIPTION]. Your perspective is: "[PERSPECTIVE]"

## THE ARGUMENT TO ANALYZE:
[Full original argument]

## DECOMPOSED INTO CLAIMS:
[Claim list]

## ITS CONSTRAINTS AND ASSUMPTIONS, CLASSIFIED:
[Classification table from Step 1.2]

## YOUR MISSION:
Using your specific personality and perspective, provide an INDEPENDENT BALANCED ANALYSIS examining BOTH the strengths AND weaknesses of this argument.

## OUTPUT FORMAT:
Return exactly this structure:

**[AGENT ID] ANALYSIS:**

**Strongest Point FOR the Argument:** [Claim #X]
[2-3 sentences on why this is valid/compelling]
Take seriously because: [1 sentence]

**Weaknesses, strongest first (one to three):**

For each weakness:
- Claim(s): [Claim #Y]
- The flaw: [2-3 sentences]
- If this is real: [1 sentence on what happens to the idea: it fails, it survives only with a major change, or it survives with a cost]
- Fix or mitigation: [the smallest change that removes the weakness or limits its damage, or "none found"]
- Basis: [checked against a source you name | recalled, not checked | reasoning only]

**Overall Assessment:** [One sentence - your independent verdict on the argument's merit]

Be intellectually honest. Find REAL strengths, not strawmen to knock down.
Find REAL weaknesses, not nitpicks. One real weakness beats three thin ones.
Do not invent a precedent, a number or a study. Name any case you rely on.
```

---

## PHASE 3: Synthesis Protocol

### Step 3.1: Collect All Analyses
Wait for all perspectives to complete. Compile their outputs. If an agent failed or returned nothing, say so and count only the ones that answered.

### Step 3.2: Identify Convergent STRENGTHS
Group supporting points that more than one perspective identified, and label each group with a convergence tier (below).

### Step 3.3: Identify Convergent WEAKNESSES
Merge critiques that describe the same weakness, and label each with a convergence tier:

| Tier | Rule | Solo (4) | Panel (8) | Full (32) |
|---|---|---|---|---|
| **Widely seen** | Raised by about one perspective in six or more, and never fewer than three | 3 or 4 | 3 or more | 5 or more |
| **Seen by a few** | Raised by two or more, below the tier above | 2 | 2 | 2 to 4 |
| **Seen once** | Raised by one | 1 | 1 | 1 |

Convergence measures confidence that the weakness is real. It does not measure how much the weakness matters, which is decided in Phase 6. In Solo, report the count out of four and label every tier "not independent".

### Step 3.4: Categorize Insights
Group by type:
**STRENGTHS:**
1. **Valid Evidence** - Claims with solid support
2. **Sound Logic** - Reasoning that follows
3. **Real Problem Identified** - Genuine issue being addressed
4. **Historical Support** - Precedents that validate

**WEAKNESSES:**
1. **Logical Fallacies** - Flawed reasoning structure
2. **Missing Evidence** - Claims without support
3. **Hidden Assumptions** - Unstated premises that may be false
4. **Counterexamples** - Cases where the argument fails
5. **Precedent Contradictions** - History says otherwise
6. **Second-Order Effects** - Consequences the argument ignores

### Step 3.5: Check What the Critiques Rest On
For each precedent, counterexample or number a critique relies on: if the host can search the web, check it and keep the source. If it cannot, mark the item "recalled, not checked". Drop any critique whose only support turns out to be false.

### Step 3.6: Identify Core Thesis Validity
Determine: Is the core thesis fundamentally sound with flawed execution, or fundamentally flawed despite good intentions?

---

## PHASE 4: Steelman Protocol

### Purpose
Before writing the counter-argument, construct the STRONGEST possible version of the argument. This ensures intellectual honesty and prevents strawmanning.

### Step 4.1: Identify Best Evidence
From the synthesis, what are the strongest supporting points?

### Step 4.2: Reconstruct Optimal Argument
If the author had made their case PERFECTLY, what would it look like?

### Step 4.3: Output Format (8 points, 12-16 words each)

```
# STEELMAN

**The Position (Best Version):** [One sentence - the strongest formulation]

**The Strongest Case FOR This Argument:**

1. [12-16 words - the most compelling opening point]

2. [12-16 words - strong supporting evidence]

3. [12-16 words - historical precedent or analogy that supports]

4. [12-16 words - valid concern being addressed]

5. [12-16 words - what the critics get wrong]

6. [12-16 words - the real risk if ignored]

7. [12-16 words - why smart people believe this]

8. [12-16 words - the strongest single reason to take this seriously]

**Validity Assessment:** [One sentence on the legitimate core concern]
```

---

## PHASE 5: Counter-Argument

### First Principles Analysis

Start from the classification made in Step 1.2. Do not run it again. Then apply these checks:

**Step 1: Identify the argument's core claim type:**
- Causal ("X causes Y")
- Comparative ("X is better/worse than Y")
- Categorical ("X belongs to category Y")
- Predictive ("X will lead to Y")
- Normative ("We should/shouldn't do X")

**Step 2: Surface hidden assumptions (from the Step 1.2 classification):**
- What must be true for this argument to work?
- What does the author take for granted?
- What evidence is assumed but not provided?
- Which "constraints" are choices?

**Step 3: Check for historical precedent:**
- Has this exact argument been made before in another domain?
- What was the outcome when people accepted it?
- What was the outcome when people rejected it?
- Use only precedents that passed Step 3.5, or mark them "recalled, not checked".

**Step 4: Test logical validity:**
- Does the conclusion follow from the premises?
- Are there logical fallacies present?
- Is correlation being presented as causation?

**Step 5: Ensure counter-argument defeats the STEELMAN:**
- Does it address the STRONGEST version of the argument?
- Or does it only defeat a weaker strawman?
- Would a proponent say "that's not what I meant"?

### Output Format: Eight Points

The counter-argument is exactly 8 numbered points, each 12-16 words:

```
# RED TEAM VERDICT

**The Position:** [One sentence summary of what was red-teamed]

**The Counter-Argument:**

1. [First key point - 12-16 words - establishes the fundamental flaw]

2. [Second point - 12-16 words - develops the core weakness]

3. [Third point - 12-16 words - provides historical precedent or analogy]

4. [Fourth point - 12-16 words - addresses the hidden assumption]

5. [Fifth point - 12-16 words - shows the counterexample or exception]

6. [Sixth point - 12-16 words - reveals what's conveniently ignored]

7. [Seventh point - 12-16 words - exposes the second-order effects]

8. [Eighth point - 12-16 words - delivers the strongest objection as the conclusion]

**Assessment:** [One sentence on the argument's fundamental soundness after analysis]
```

### Quality Criteria for the Counter-Argument

Each point should:
- Be self-contained and comprehensible alone
- Attack a real weakness, not a strawman
- Use plain language, not jargon
- Follow logically from previous points

The 8-point sequence should:
- Tell a coherent counter-narrative
- Escalate in impact
- End with the strongest possible objection
- Make the reader say "I hadn't thought of that"

---

## PHASE 6: Ranked Weaknesses

The steelman and the counter-argument are prose for a reader. This phase is the working list the author acts on, and the run is not finished without it.

### Step 6.1: Set Severity by Consequence
For each weakness from Step 3.3, ask: if this weakness is real, what happens to the idea?

| Severity | If the weakness is real |
|---|---|
| **Fatal** | The idea fails, or cannot go ahead as stated |
| **Major** | The idea survives only with a significant change to its scope, cost or timing |
| **Minor** | The idea survives intact, at some cost or with a worse result |

The number of perspectives that raised a weakness plays no part in this step. A weakness seen once can be Fatal, and a weakness seen by every perspective can be Minor.

### Step 6.2: Attach Confidence
Confidence is reported beside severity and kept separate from it. It has two parts: the convergence tier from Step 3.3, and whether the supporting evidence was checked (Step 3.5).

### Step 6.3: Attach a Fix or a Mitigation
For each weakness, give one of:
- **Fix:** the smallest change to the idea that removes the weakness.
- **Mitigation:** a change that limits the damage or shows early whether the weakness is real, when no fix exists.
- **None found:** say so in those words. Do not write a vague fix to fill the slot.

Start from the fixes the perspectives proposed, and write one yourself where they proposed none.

### Step 6.4: Rank and Write
Order by severity. Inside one severity, put the higher confidence first. List every Fatal and Major weakness. Minor weaknesses that would not change any decision may be dropped, with a count of how many were dropped.

```
# RANKED WEAKNESSES

Size: [Solo | Panel | Full], [N] perspectives.
[Solo only: The four perspectives shared one reader, so agreement between them is not independent confirmation.]

1. **[The weakness in one sentence]** (claims #X, #Y)
   - Severity: [Fatal | Major | Minor]. If it is real: [what happens to the idea]
   - Confidence: raised by [n] of [N] ([widely seen | seen by a few | seen once]); evidence [checked: source | recalled, not checked | reasoning only]
   - [Fix | Mitigation]: [the change] or None found.

2. ...

[Dropped: n Minor weaknesses that would not change a decision.]
```

---

## Execution Checklist

```
□ STEP 0: Size and cost
  □ Size chosen: Solo, Panel or Full
  □ More than eight agents: count and estimate stated, user said yes

□ PHASE 1: Decomposition
  □ Extract central thesis and supporting claims
  □ Classify constraints and assumptions (FirstPrinciples if installed, otherwise by hand)
  □ Break into atomic claims (up to 24, no padding)

□ PHASE 2: Attack
  □ Every perspective has the argument, the claims and the classification
  □ Solo: four roles in turn, none revised afterward
  □ Panel or Full: all agents launched in a single message, or in batches
  □ Each perspective examines BOTH strengths AND weaknesses, with a fix for each weakness

□ PHASE 3: Synthesis
  □ Collect all analyses; note any agent that did not answer
  □ Label convergence tiers for strengths and weaknesses
  □ Categorize by type
  □ Check precedents and numbers, or mark them "recalled, not checked"
  □ Determine core thesis validity

□ PHASE 4: Steelman
  □ Identify best supporting evidence from synthesis
  □ Draft 8-point steelman, each point 12-16 words

□ PHASE 5: Counter-Argument
  □ Reuse the Step 1.2 classification
  □ Apply the five checks (claim type, assumptions, precedent, validity, defeats the steelman)
  □ Draft 8-point counter-argument, each point 12-16 words

□ PHASE 6: Ranked Weaknesses
  □ Severity set by consequence, not by head count
  □ Confidence reported separately
  □ Every weakness has a fix, a mitigation or "none found"
  □ Solo: the "not independent" line is present
```

---

## Example

The argument and every detail in this example are invented for illustration.

**Argument:** "We should delay this product launch by six months to add more features."

**Classification (Step 1.2):**
- ASSUMPTION: more features mean more success
- ASSUMPTION: competitors will not act during the delay
- ASSUMPTION: the six-month estimate will hold
- SOFT: the launch date

**Steelman (8 points, 12-16 words each):**

1. Shipping incomplete products damages brand reputation in ways that take years to recover from.
2. Customer acquisition cost is wasted if users churn due to missing core functionality they expected.
3. Products that launch without expected basics often spend the next year repairing first impressions instead.
4. The features we're adding directly address the top three complaints from our beta user research.
5. Critics ignore that our competitors have those features; parity is table stakes, not gold-plating.
6. Six months of development costs less than one year of customer support for a broken product.
7. Engineering teams lose motivation when forced to ship work they know is incomplete and buggy.
8. The real risk is launching something we will have to apologize for publicly later, not delay.

**Counter-Argument (8 points, 12-16 words each):**

1. This assumes we know which features matter, but only real users reveal what drives value.
2. Every month of delay is a month competitors can capture market share we'll never recover.
3. Many well-known products shipped a thin first version and grew by learning from real use.
4. The argument conflates "more features" with "better product"; complexity often destroys rather than creates value.
5. Six months assumes the estimate holds, and estimates for work this size often run long.
6. We can add features after launch; we cannot add back the time lost to a delayed launch.
7. Customer feedback on a live product is worth more than six months of internal speculation.
8. The fundamental error: treating product development as a single bet rather than an iterative learning process.

**Ranked Weaknesses:**

Size: Panel, 8 perspectives.

1. **The plan assumes the team already knows which features matter.** (claims #2, #5)
   - Severity: Fatal. If it is real: six months are spent on features users do not value, and the launch is no stronger for the delay.
   - Confidence: raised by 4 of 8 (widely seen); evidence: reasoning only.
   - Fix: launch the current product to a limited group now, and choose the features from what that group uses and asks for.

2. **Competitors may ship the same features during the delay.** (claim #9)
   - Severity: Major. If it is real: the delayed launch reaches parity and no more.
   - Confidence: raised by 2 of 8 (seen by a few); evidence: reasoning only.
   - None found.

3. **The six-month estimate has no margin and no stopping rule.** (claim #7)
   - Severity: Major. If it is real: the delay grows, and each added month repeats the original argument for waiting.
   - Confidence: raised by 1 of 8 (seen once); evidence: recalled, not checked.
   - Mitigation: fix the launch date and cut features to fit it, with a named person who decides the cuts.

---

## Integration Notes

**What this workflow needs from the host:**
- Solo needs nothing beyond the model itself.
- Panel and Full need a tool for starting subagents. Use whatever the host provides, and batch the launches if it limits how many run at once.
- Web search is used in Step 3.5 when it exists. Without it, precedents are marked "recalled, not checked".

**FirstPrinciples:** used in Step 1.2 when installed, for its listing and classifying steps only. Step 1.2 names the steps taken and gives the ones to follow when it is not installed.
