# Postmortem Workflow — RootCauseAnalysis

## Purpose

Produce a structured, **blameless** written record of an incident: its impact, timeline, contributing factors, resolution, and follow-up actions.

This workflow writes the **engineering record**: the document the people who run the system work from. A shorter version for leadership, or operating principles drawn from the incident, is a different document. Finish the investigation here (Phases 1 to 5), then hand the findings to DalioDiagnosisPrinciples for that version.

The postmortem is the wrapper for other RCA tools. Inside the postmortem, use 5 Whys, Fishbone, Kepner-Tregoe or Fault Tree as appropriate to investigate the causes.

**The goal is systemic learning, not individual accountability.** Postmortems that drift into blame produce worse postmortems, not better behavior.

## Invocation

- "Postmortem," "incident review," "blameless postmortem"
- Production incident with user-visible impact
- Security incident
- Data loss or near-miss
- Novel failure mode (even without customer impact, if it could have been worse)
- Any incident where on-call had to intervene

## Google SRE Trigger Criteria

Run a postmortem when any of:
- User-visible downtime or degradation above a threshold
- Data loss of any kind
- On-call engineer intervention required
- Novel failure mode (first occurrence of this type)
- A monitoring failure (incident should have been detected sooner)
- Anything that should not have happened by the system's own design expectations

**Default to running one.** The cost of skipping is high (missed learning); the cost of running is a few hours.

## The Blameless Principle

**Definition (Google SRE):** A written record of an incident, its impact, the actions taken to resolve it, the root causes, and the follow-up actions — conducted **without indicting any individual for bad behavior.**

**Why blameless works:** When engineers fear blame, they under-report, hide contributing information, and avoid honest analysis. Blameless culture makes it psychologically safe to expose the full causal picture, including the engineer's own decision-making under incomplete information.

**Blameless ≠ accountability-free.** Action items have owners and deadlines. What blameless excludes: personal judgments, punitive framing, "why did you do that?" questions directed at individuals.

**Etsy rule:** "Once you welcome people into the room and set expectations about the mindset they should be in (blameless) and the outcome (learning), there's really only one thing to focus on: discovering the story behind the story."

### How to Write About People

You are writing the record, not running the meeting, so the facilitation rules become rules for your own text and questions:

- Describe what each person saw, knew and was trying to do at each moment. Never write or ask "why did you do that?"
- When you need a person's reasoning and it was not supplied, return it as a question in this form: "What did you see? What did you know? What were you trying to accomplish?"
- Reconstruct the timeline *forward* from before the incident, with only what was known at each point. This is the guard against hindsight bias.
- Refer to people by role ("the on-call engineer") unless the user asks for names.
- If the material you were given mixes the incident with a judgment of someone's performance, leave the judgment out and say you did.

## Execution

### Phase 1: Timeline Reconstruction (before investigation)

Reconstruct what happened in chronological order. Include:

- Every signal that was available to responders
- Every action taken
- Every communication (chat messages, phone calls, alerts)
- Decision points: what information was available at each?

**Sources:** incident channel transcript, alert history, deploy logs, on-call notes, chat logs. Before building the timeline, state which of these you were given and which you were not. Every timeline entry comes from a supplied source. Where the sequence has a gap, write a query in the gap, such as `[Q1: when was on-call paged?]`, and never fill it with a plausible time or name.

**Critical:** Reconstruct the timeline *before* hypothesizing about causes. If you start with a cause hypothesis, you will unconsciously organize the timeline to support it.

### Phase 2: Investigate Causes (using 5 Whys, Fishbone, KT as appropriate)

For each contributing thread, run the appropriate sub-workflow:

- Clear single-thread cause → **5 Whys** (`FiveWhys.md`)
- Multiple suspected categories → **Fishbone** (`Fishbone.md`)
- "Works on X, not Y" subtle defect → **Kepner-Tregoe** (`KepnerTregoe.md`)
- Complex multi-path failure → **Fault Tree** (`FaultTree.md`)

**Multiple contributing factors is the default.** Modern SRE postmortems list *contributing factors* (plural), not a single root cause. Will Gallego's 2018 piece "No, Seriously. Root Cause is a Fallacy" argues the case.

Mark each contributing factor OBSERVED (with its source) or HYPOTHESIS (with the evidence that would confirm it), as SKILL.md requires.

### Phase 3: Classify the Failure Modes

For each contributing factor, classify:

- **Proximate cause** — the immediate trigger
- **Contributing factor** — conditions that enabled the trigger or worsened its impact
- **Detection failure** — why wasn't this caught sooner?
- **Response failure** — why did recovery take longer than expected?

Each category gets independent corrective actions. You might fix the proximate cause, improve detection, and improve runbook — separately.

### Phase 4: Apply Swiss Cheese Model (James Reason)

Most incidents aren't caused by a single failure — they occur when **holes in multiple layers of defense align simultaneously**.

Map the defenses that existed:

```
SWISS CHEESE MAP:

Defensive layer 1: [what was supposed to prevent this]
- Hole: [why it didn't]

Defensive layer 2: [next defense]
- Hole: [why it didn't]

Defensive layer 3: [next defense]
- Hole: [why it didn't]

[Incident occurred when holes aligned]
```

**Active failures** (what a human did) + **latent conditions** (what the system allowed) both contribute. Fix latent conditions — they've been present for years and caused this only when activated by a particular active failure. Fixing them prevents a whole class of future incidents.

### Phase 5: Generate Action Items

Each action item gets:

- **Owner**: a named owner, either a person or an on-call role, as the user gave it. If none was given, write a query (`[Q: owner?]`); never assign one yourself.
- **Deadline**: a specific date, as given, or a query
- **Verification** — how we'll know it's done
- **Strength rating** — how much it reduces recurrence probability

**Action strength hierarchy** (strongest to weakest):

| Strength | Type | Example |
|----------|------|---------|
| **Strongest** | Eliminate | Remove the capability to do the wrong thing entirely |
| Strong | Force function | Require another step that blocks the wrong path |
| Strong | Automation | Replace human vigilance with a check |
| Medium | Simplify | Reduce the number of ways to get it wrong |
| Medium | Standardize | Make the right way the default |
| Weak | Training | Educate people about the risk |
| **Weakest** | Reminder | Email, poster, documentation |

**Rule:** If your top action items are "training" and "documentation," go back. You have weak actions. They rely on the same human vigilance that failed this time.

### Phase 6: Write the Document

The document is what you hand back. Fill every bracket from what you were given. Where a bracket needs a fact you do not have, leave a numbered query in it and repeat the query under Open Queries. Skip Phase 6 if the user wants only the leadership version; hand the Phase 1 to 5 findings to DalioDiagnosisPrinciples.

```
# Postmortem: [Incident title]

**Date:** [YYYY-MM-DD]
**Authors:** [list, or Q]
**Status:** Draft
**Classification:** [as the user's organization labels it, or Q]

## Summary

[One or two paragraphs. A reader outside the team should be able to follow it.]

## Impact

- User-facing: [users affected, share of traffic, duration; each as given or Q]
- Revenue: [figure if supplied; otherwise "not supplied"]
- Data: [any loss, corruption, or exposure]
- On-call: [which role was paged, for how long]

## Timeline

**All times [time zone].**

- `[HH:MM]` [event] ([source])
- `[HH:MM]` [event] ([source])
- `[Q: time?]` [event known to have happened, time not supplied]

## Contributing Factors

### Proximate Cause
[What immediately triggered the incident] (OBSERVED: [source] | HYPOTHESIS: confirm by [evidence])

### Systemic Factors
[The conditions that made the proximate cause possible or likely]

1. **[Factor 1]** (OBSERVED | HYPOTHESIS)
   - Evidence: [what shows it, or what would]
   - Why it existed: [...]

2. **[Factor 2]** (OBSERVED | HYPOTHESIS)
   - ...

### Detection Gaps
[Why was this not known sooner?]

### Response Gaps
[Why did recovery take as long as it did?]

## Swiss Cheese Analysis

Defensive layers that existed and the hole in each:

- **Layer 1, [defence]:** [what it did]; hole: [why it did not stop this]
- **Layer 2, [defence]:** [...]; hole: [...]

## What Went Well

[Always include. Practices that worked, from the supplied material only.]

## What Went Poorly

[Blameless. Failures of process and system, described without judging a person.]

## Action Items

| # | Action | Strength | Owner | Deadline | Verification |
|---|--------|----------|-------|----------|--------------|
| 1 | [action] | [type (strength)] | [as given, or Q] | [as given, or Q] | [how completion will be confirmed] |

## Lessons Learned

[What is known now that was not known before?]

## Next Steps for the Team

- [ ] Track the action items to completion in [the team's tracker]
- [ ] Share the record with the people who run and depend on the system
- [ ] Re-review in 30 days: did the actions prevent the class of failure?
- [ ] Pattern check: are different failures tracing back to this same area, or did an earlier fix contribute? If yes, the next analysis is SystemsThinking.

## Open Queries

- [Q1: ...]
- [Q2: ...]
```

You cannot publish, tag or track the record yourself. Those steps go in Next Steps for the Team, as above.

## Worked Example (illustrative, invented)

This is an example of a filled record, shown so the level of detail is clear. Every time, role, figure and date in it was supplied by the people who handled the incident. None of it is a default to copy. One owner was not supplied and is left as a query.

```
# Postmortem: Payments latency after deploy

**Date:** 2026-04-12
**Authors:** payments on-call, platform team
**Status:** Draft

## Timeline

**All times UTC.**

- `23:47` Deploy pushed to production (deploy log)
- `23:49` Traffic shifted to the new version (deploy log)
- `23:51` First p99 latency alert fired (alert history)
- `23:52` On-call engineer paged (alert history)
- `23:53` On-call acknowledged and began investigating (incident channel)
- `23:55` On-call identified elevated 500s in the payments service (incident channel)
- `23:58` On-call started the rollback (deploy log)
- `00:01` Rollback complete; metrics recovered (dashboard)
- `00:05` Incident closed (incident channel)

## Contributing Factors

### Proximate Cause
A schema migration added a join with no supporting index, so queries ran full table scans under production load. (OBSERVED: query plan captured during the incident)

### Systemic Factors
1. **Migration review has no query-plan step.** (OBSERVED: PR template)
2. **The deploy process does not require a canary for the payments service.** (OBSERVED: deploy configuration)
3. **The alert evaluation window is five minutes.** (OBSERVED: alert rules)

## Swiss Cheese Analysis

- **Layer 1, CI gate:** tests passed; hole: no load tests, so this query pattern was not covered
- **Layer 2, canary:** not used for this deploy; hole: the deploy process does not require one for the payments service
- **Layer 3, pre-deploy runbook:** has no p99 check; hole: the runbook predates p99 monitoring
- **Layer 4, monitoring:** the p99 alert fired, two minutes after the spike began; hole: the evaluation window is too long for this class of problem

## What Went Well

- The rollback procedure ran cleanly
- On-call response time was inside the target
- Communication in the incident channel was clear

## What Went Poorly

- The deploy process allowed a full-traffic cutover without a canary
- The runbook was out of date
- The alert evaluation window was too long for this class of problem

## Action Items

| # | Action | Strength | Owner | Deadline | Verification |
|---|--------|----------|-------|----------|--------------|
| 1 | Require a canary (10/50/100 with a p99 gate) for payments deploys | Automation (Strong) | Platform on-call lead | Apr 30 | Change merged; canary used on the next 3 deploys |
| 2 | Add a p99 check to the pre-deploy runbook | Standardize (Medium) | Payments on-call | Apr 18 | Runbook change merged and reviewed |
| 3 | Shorten the p99 alert evaluation window from 5m to 1m for payments | Simplify (Medium) | [Q1] | Apr 22 | Alert configuration change merged |
| 4 | Create the missing index | Eliminate (Strongest) | Payments on-call | Done 2026-04-13 | Index exists; query plan confirms use |
| 5 | Require a query plan in the migration PR template | Force function (Strong) | Platform on-call lead | Apr 25 | Template updated; next 3 migrations include it |

## Lessons Learned

- Deploy tests do not cover query-plan regressions. The team was relying on an assumption nobody had written down.
- The p99 alert fired too late to prevent user impact. How fast an alert fires matters as much as whether it is accurate.
- The gap was in the migration review process. The engineer and the deploy both did what the process allowed.

## Open Queries

- [Q1: who owns the alert configuration for payments?]
```

## Common Mistakes

- **Single root cause framing.** Use "contributing factors" (plural). Single-root is almost always wrong.
- **Drifting into blame.** The moment "why did Alice do X?" becomes the focus, the postmortem is compromised. Rewind.
- **Weak action items.** "Training" and "reminders" rely on human vigilance. Rank actions by strength; prefer automation and force functions.
- **Skipping the "what went well" section.** It's not decoration; it reinforces the practices that saved the incident from being worse.
- **No owner or deadline on action items.** Un-owned = un-done. When the owner or date was not supplied, the query stays visible in the table so the team has to answer it. An invented owner hides the gap.
- **Combining postmortem with performance review.** Never. Different meetings, different participants, different psychological contracts.
- **Hindsight bias in timeline.** "Alice should have noticed X" — at 23:55, with the signals she had, would *you* have? Reconstruct what was known at each moment, not what was discoverable in retrospect.

## Integration

- **Wraps:** 5 Whys, Fishbone, Kepner-Tregoe, Fault Tree — use whichever fits each contributing thread
- **Hands to DalioDiagnosisPrinciples**: this workflow investigates and writes the engineering record. When the reader is leadership, or the team wants operating principles drawn from the incident, pass the Phase 1 to 5 findings to DalioDiagnosisPrinciples. It writes from an investigation that already exists and does not redo it.
- **Points to SystemsThinking**: one incident, or the same incident repeating, stays here. If the pattern check finds different failures tracing back to the same area, or an earlier fix that made things worse, name SystemsThinking (Iceberg or FindArchetype) as the next step in what you hand back.
- **Points to ResilienceReview**: the failure modes this record exposes are input for reviewing the design before the next failure, which is that skill's job.

Sources for the practice (Google SRE, Etsy, Dekker, Reason) are in `../Foundation.md`.
