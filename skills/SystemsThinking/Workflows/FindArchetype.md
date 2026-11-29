# FindArchetype Workflow: SystemsThinking

## Purpose

Match the observed system behavior to one of the ten **systems archetypes** in `../Archetypes.md`. Archetypes are recurring structural patterns. Once you recognize one, its canonical intervention is already documented, and the work left is to adapt it to the case and say where to start.

This is the fastest systems-thinking workflow when the pattern is a common one, which it usually is.

## Invocation

- "Systems archetype"
- "Fixes that fail," "shifting the burden," "tragedy of the commons," "limits to growth," "escalation" (user naming an archetype)
- "Why does this keep happening?" combined with a clear recurring pattern
- After CausalLoop, to check whether the loop structure matches a known archetype

## Execution

### Step 0: Read the Catalogue

Read `../Archetypes.md` before matching. It is the only catalogue: each entry gives the loop structure, the arrows, the behavior, recognition phrases, examples and the canonical intervention. This file does not repeat them.

### Step 1: Describe the Behavior

In 2-4 sentences, state the behavior you are trying to explain:
- What is happening
- Over what time period
- Who is involved
- What has been tried, and what followed each attempt

Use what you were given. Where one of these four is missing, write a query in its place, such as `[Q1: what was tried before?]`. "What has been tried" matters most: several archetypes differ only in what happened after a fix.

### Step 2: Check Against Each Archetype

Walk the catalogue, starting from its Recognition Guide table. For each candidate, ask: "Does this shape match?"

Look at the *mechanism*, not the surface symptoms. Two different archetypes can show similar symptoms and have different structures.

### Step 3: Map the Case onto the Arrows

For the best candidate, take the arrows listed in its catalogue entry and name the variable in this case that plays each role.

```
ARCHETYPE MATCH: [name]
MAPPING:
- [archetype variable] = [variable in this case] (given | inferred)
- ...
```

An arrow whose counterpart you had to infer weakens the match; mark it. If half or more of the arrows have no counterpart in the facts, the match is forced. Go to Step 6.

### Step 4: Tell It Apart from Its Nearest Neighbour

Find the matched archetype in the Nearest Neighbours table of the catalogue. Name the nearest other archetype and the one observation that would separate the two. Then say whether you have that observation.

- You have it, and it favors the match: the match is **confirmed**.
- You have it, and it favors the neighbour: switch, and repeat Step 3.
- You do not have it: the match is **provisional**. Return the observation as a query and carry on with the provisional match, labelled as such.

### Step 5: Adapt the Canonical Intervention

Take the canonical intervention from the catalogue entry and adapt it:

```
CANONICAL INTERVENTION: [from ../Archetypes.md, the bullets that apply]
ADAPTATION: [how each applies to this situation]
FIRST MOVE: [the one action to start with, and where in the structure it lands]
```

The recommendation is where to intervene and how to begin. Choosing among the bullets, and owning the change, is the user's.

Test the match once more before returning it. Ask the user whether this kind of intervention has already been tried here. If it was tried properly and the behaviour did not change, the archetype is probably wrong: say so and go back to Step 2 with the next-nearest pattern.

### Step 6: If No Match, Fall Back to CausalLoop

If no archetype matches, build a causal loop diagram from scratch (`CausalLoop.md`). The behavior may be a composite of two archetypes, or a novel structure. Say which archetypes you considered and why each failed.

## Output

```
🧩 ARCHETYPE MATCH: [name] ([confirmed | provisional])

BEHAVIOR DESCRIPTION:
[What is happening, 2-4 sentences, with a query wherever a fact was not given]

WHY THIS ARCHETYPE:
- Mapping: [archetype variable = case variable (given | inferred), one line per arrow role]
- Evidence: [the observed pattern]
- Dynamic: [which reinforcing and balancing loops are involved]

NEAREST OTHER ARCHETYPE: [name]
- Observation that separates them: [...]
- Do we have it: [yes, and it shows ... | no; returned as Q]

CANONICAL INTERVENTION:
[From ../Archetypes.md]

ADAPTATION TO CONTEXT:
- First move: [specific action]
- Measure of success: [how the user will know it is working]
- When to re-evaluate: [as given, or a query]

OPEN QUERIES:
- [Q1: ...]
```

## Worked Example

In this example the user described the behavior and the history of fixes. They did not say whether the team knows what a lasting fix would be, which is the observation Step 4 needs.

```
🧩 ARCHETYPE MATCH: Shifting the Burden (provisional)

BEHAVIOR DESCRIPTION:
A queue-processing service stalls about twice a week. Each time, the on-call engineer restarts it by hand and it recovers. This has gone on for [Q1: how long?]. Restarts were scripted last quarter so they take one command. Nobody has investigated why it stalls.

WHY THIS ARCHETYPE:
- Mapping:
  - Problem symptom = service stalls (given)
  - Symptomatic solution = manual restart, now scripted (given)
  - Fundamental solution = finding and removing the cause of the stall (given: not attempted)
  - Side effect = restarts are cheap, so the pressure to investigate keeps falling (inferred)
- Evidence: the fix has been made easier while the investigation has not started
- Dynamic: B1 (restart relieves the stall) is fast; B2 (investigate and fix) is slow and unused; R1 (cheap restarts lower the pressure to investigate) is inferred

NEAREST OTHER ARCHETYPE: Fixes That Fail
- Observation that separates them: is there a known fundamental solution being displaced, or is the restart itself feeding the stalls (for example by leaving work half-processed)?
- Do we have it: no; returned as Q2

CANONICAL INTERVENTION:
- Sunset date on the symptomatic solution
- Explicit investment in the fundamental capability while the symptomatic fix is in place
- Measure whether the fundamental capacity is growing or shrinking

ADAPTATION TO CONTEXT:
- First move: time-box one investigation of the next stall before restarting (capture state first), and give it an owner [Q3]
- Measure of success: stalls per week falls; restarts per week falls with it
- When to re-evaluate: [Q4]

OPEN QUERIES:
- [Q1: how long has this been happening?]
- [Q2: do stalls become more frequent after restarts, or is the rate flat?]
- [Q3: who would own the investigation?]
- [Q4: when should this be looked at again?]
```

## Common Mistakes

- **Seeing archetypes everywhere.** Not every recurring problem is an archetype. If the match is forced, fall back to CausalLoop.
- **Naming the archetype and stopping.** The label is the means. The output the user needs is the adapted intervention and the first move.
- **Ignoring the delay structure.** Delays are integral to most archetypes. If the timing does not match, the archetype probably does not either.
- **Matching in words only.** Step 3 exists so that each arrow of the archetype is tied to something in the case. A match that skips the mapping is a resemblance.
- **Reporting a provisional match as confirmed.** If the separating observation is missing, say so.

## Integration

- Entry point from **Iceberg** (Layer 3 structure resembles an archetype)
- Entry point from **CausalLoop** (drawn diagram resembles an archetype's arrows)
- Exit to **FindLeverage** when the user wants the candidate interventions ranked
- Catalogue: `../Archetypes.md`
