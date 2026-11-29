# FiveWhys Workflow: RootCauseAnalysis

## Purpose

Walk a causal chain from symptom to systemic cause by repeatedly asking "Why?" The chain is finished when it reaches **actionable, systemic contributing factors**, however many questions that takes: usually three to six whys per branch, and at least one branch.

Simple, fast, low-overhead. Best first tool for most incidents.

## Invocation

- "5 whys," "five whys," "do a 5 whys"
- Single-thread incident with a known proximate cause
- Quick operational triage when time is short
- As a sub-step inside Fishbone (each category bone gets a 5 Whys)

## Canonical Procedure

### Step 1: Write the Problem Statement and What You Were Given

A vague statement produces a vague chain.

```
PROBLEM: [Specific, observable, measurable]
GIVEN: [the facts supplied, and the order of events as supplied]
```

Bad: "Reliability is down."
Good: "The payments service returned HTTP 500 for 14 minutes starting 2026-04-12 23:51 UTC, affecting 3,412 user checkouts."

Use only the specifics you were given. Where the statement needs one you do not have (a date, a duration, a host, an impact figure), put a query in its place, such as `[Q1: which nights?]`, and carry on. Write the events in the order they happened before asking the first why, so the chain is built on the sequence and not on hindsight.

### Step 2: Ask "Why Did This Occur?"

Record the direct cause. Keep it concrete and mechanical. Mark it OBSERVED, with the source (the user said so, a log, a measurement, or it follows necessarily from those), or HYPOTHESIS, with the evidence that would confirm it.

```
WHY 1: [Direct mechanical cause] (OBSERVED: [source])
```

### Step 3: Ask "Why Did That Occur?"

Now ask why the previous answer is true. Again mechanical, and again marked.

```
WHY 2: [Cause of WHY 1] (HYPOTHESIS: confirm by [evidence])
WHY 3: [Cause of WHY 2] (...)
...
```

A hypothesis may carry the chain forward, but everything below it is conditional on it. If you have several candidate answers and nothing to choose between them, do not pick the likeliest: branch (Step 4) or stop the chain there and return the question.

### Step 4: Branch Where the Chain Forks

A single-chain 5 Whys is the most common failure mode. At each "Why?" ask: are there *multiple* valid answers?

When yes, record both branches:

```
WHY 3:
  ├─ Branch A: [Cause A]
  │    WHY 4A: [...]
  │    WHY 5A: [...]
  └─ Branch B: [Cause B]
       WHY 4B: [...]
       WHY 5B: [...]
```

A fork can sit at the problem statement itself. "Why did it happen?" and "why did it happen again after someone saw it?" are two branches from the top, and so are "why did it happen?" and "why was it not caught sooner?"

**Converging branches** that share a common ancestor indicate a systemic cause worth fixing first: one fix addresses multiple failure paths.

### Step 5: Stop When Actionable AND Systemic

**Stop condition, both required:**
- **Actionable**: you can define a concrete intervention that addresses this cause
- **Systemic**: the intervention prevents a *class* of failure, of which this instance is one

If you have one without the other, keep going.

- Actionable but not systemic ("patch this specific line"): you stopped too shallow
- Systemic but not actionable ("humans make mistakes"): you went too deep; back up one level

If you cannot tell whether a cause is within the owners' power to change, stop there and ask. Past about six whys on one branch, check that you have not switched to a different causal chain; if you have, redraw it as a branch.

### Step 6: Read the Chain Forward

Read each branch from bottom to top as "Because X, therefore Y, ..., therefore problem."

If the forward read does not hold together, the chain has a logical jump. Fix it before concluding. A clean forward read shows the chain is coherent. It does not show the chain is true: every HYPOTHESIS stays a hypothesis until its evidence is in.

### Step 7: Optional Five Hows

Use this only when the user asks for a prevention plan as well as a diagnosis. For each corrective action, ask "how do we make this hold?" and repeat on the answer until it no longer depends on a person remembering to do something. Stop there, whether that takes two hows or six.

```
ACTION: [corrective action]
HOW 1: [how it is put in place]
HOW 2: [how HOW 1 is kept from decaying]
...
```

## Output Format

```
🔍 5 WHYS ANALYSIS: [problem, in at most 12 words]

PROBLEM: [precise statement, with a query wherever a specific was not given]
GIVEN: [facts and order of events as supplied]

CHAIN:
- WHY 1: [cause] (OBSERVED: [source] | HYPOTHESIS: confirm by [evidence])
- WHY 2: [cause of WHY 1] (...)
- WHY 3: [cause of WHY 2] (...)
- [continue as far as the stop condition requires]

BRANCHES: [if any; a branch may start at the problem itself]
- At WHY N:
  ├─ Branch A: ...
  └─ Branch B: ...

CONTRIBUTING FACTORS (actionable, systemic):
- [Factor 1] (OBSERVED | HYPOTHESIS)
- [Factor 2] (...)
- [Factor 3] (...)
[Name at least three, or say why the evidence supports fewer. A hypothesis counts if it is marked.]

CORRECTIVE ACTIONS:
- [Specific action; owner; deadline]
[Owner and deadline only as given. Otherwise a query: "owner [Q2]; deadline [Q3]".]
[An action that rests on a HYPOTHESIS is conditional: write "if confirmed". When the chain rests mostly on hypotheses, the first action is the check that confirms or removes them.]

FORWARD READ:
Because [deepest cause], therefore [...], therefore [problem]. Conditional on: [the hypotheses in the chain].

OPEN QUERIES:
- [Q1: ...]
- [Q2: ...]

NEXT STEP: [only if needed: Postmortem for a full incident record, or SystemsThinking if different failures trace to the same area or a fix is making things worse]
```

## Worked Example: Software Incident

In this example the user supplied the incident channel log, the database dashboards, the migration history and the owning teams. One deadline was not supplied, and one cause could not be confirmed from what was supplied. Both are marked.

```
🔍 5 WHYS ANALYSIS: Production API returned HTTP 500s for 14 minutes

PROBLEM: Production API returned HTTP 500 on 1,200 requests during 2026-04-12 14:00-14:14 UTC.
GIVEN: Schema migration deployed 13:52. Query latency alert at 14:01. Pool exhaustion errors from 14:00. Index added by hand at 14:13. Errors stopped 14:14.

CHAIN:
- WHY 1: The payments database connection pool was exhausted. (OBSERVED: pool metrics, error log)
- WHY 2: Query execution time rose from 40ms p99 to 3,800ms p99. (OBSERVED: database dashboard)
- WHY 3: Queries were doing a full table scan on the orders table. (OBSERVED: query plan captured during the incident)
- WHY 4: There was no index on `(customer_id, created_at)`, a column pair the new join uses. (OBSERVED: schema)
- WHY 5: The schema migration that added the join pattern shipped without creating the index. (OBSERVED: migration history)
- WHY 6: The migration PR template does not ask for a query plan on new query patterns. (OBSERVED: template)

BRANCHES:
- At WHY 1:
  ├─ Branch A: queries were slow (the chain above)
  └─ Branch B: slow queries held their connections until they finished
       WHY 2B: The pool has no per-query timeout. (HYPOTHESIS: confirm from the pool configuration)
- At the problem: why did it last 14 minutes?
       WHY 1C: Nothing alerts on a new full table scan, so the first signal was user-facing errors. (OBSERVED: alert rules)

CONTRIBUTING FACTORS (actionable, systemic):
- Migration review has no query-plan step. (OBSERVED)
- No alert on new full table scans. (OBSERVED)
- No per-query timeout on the connection pool. (HYPOTHESIS)

CORRECTIVE ACTIONS:
- Add query-plan output to the migration PR template; owner: platform team; deadline: Apr 18
- Alert on new full table scans in production; owner: observability team; deadline: Apr 25
- Set a per-query timeout on the pool, once Branch B is confirmed; owner: payments on-call; deadline [Q1]

FORWARD READ:
Because migrations do not require a query plan, the index was missed, which caused full scans, which raised query time, which exhausted the pool, which returned 500s. Conditional on: nothing in the main chain; Branch B is unconfirmed.

OPEN QUERIES:
- [Q1: deadline for the pool timeout change?]
- [Q2: does the pool configuration set a per-query timeout? This confirms or removes Branch B.]
```

## Common Mistakes

- **Stopping at blame.** If the chain ends at "engineer made a mistake," ask one more why. Systems allow mistakes; the cause to act on is in the system.
- **Skipping levels.** Jumping from symptom to a distant conclusion ("deploys are bad!") sounds deep but skips mechanism. Each "why" must be the *direct* cause of the one above it.
- **Single-chain bias.** Most real incidents branch. A perfectly linear 5 Whys is suspicious: it usually means you picked the most obvious branch and ignored others.
- **Guesses written as findings.** A chain with one observed fact and four inferences looks as finished as a fully evidenced one. The markers are what tell the reader which it is.
- **Stopping at "that's just how it is."** If the answer does not suggest an action, it is not yet a cause you can use.
- **Hindsight bias.** You know the outcome. The engineer did not. Ask "what would this person have reasonably believed at this moment?" not "why didn't they see it?"
- **Generating corrective actions that rely on human vigilance.** "Train people harder" and "remind everyone" are the weakest actions. Prefer automation, checks, or process changes that make the failure hard to repeat.

## When NOT to Use 5 Whys

- **Safety-critical systems.** Use FaultTree, which captures which combinations of failures are needed.
- **Failures that cross several services or teams.** The single-thread assumption breaks down. Use Fishbone inside Postmortem, or run FiveWhys with a branch at every fork and an evidence note on every cause.
- **Subtle "works here but not there" defects.** Use KepnerTregoe.
- **When the domain knowledge is missing.** The method cannot go deeper than what the analyst knows. Say which why you could not answer and what data or which expert would answer it.

## Integration

- **Nests inside Fishbone**: each major category bone gets its own 5 Whys for depth
- **Nests inside Postmortem**: the causes section of a postmortem is usually built with 5 Whys
- **Points to SystemsThinking**: if different failures keep tracing back to the same area, or a fix is making things worse, say so in NEXT STEP and name its Iceberg workflow
