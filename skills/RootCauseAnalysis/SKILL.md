---
name: RootCauseAnalysis
description: "An incident investigation. Finds why something failed and writes the engineering record: a timeline, causes marked as observed or as hypotheses, contributing conditions and owned actions, blameless throughout. Methods include five whys, a fishbone map, a fault tree and is / is-not analysis, chosen by the kind of failure. USE WHEN something broke, an outage or defect needs explaining, the same failure keeps happening, or a postmortem has to be written. NOT FOR different failures that keep coming from the same area, or fixes that make things worse (SystemsThinking), a postmortem rewritten for leadership or turned into operating principles (DalioDiagnosisPrinciples), testing a constraint (FirstPrinciples), or reviewing a design before it fails (ResilienceReview)."
effort: high
---

# RootCauseAnalysis

**Do this first.** Restate the problem in one or two sentences. Pick the workflow from the table below. Then list two things: the facts you were given, and the facts that workflow needs and you were not given (when it happened, what was observed, what changed, who owns the system). If the person is there to answer, ask for the missing facts before you analyse. If they are not, carry on and mark the gaps as the next paragraph says. Hand back the workflow's output block, followed by the list of open queries.

**Observed or hypothesis.** Mark every cause as OBSERVED (the user, a log or a measurement said so, or it follows necessarily from what they said; say which) or HYPOTHESIS (your inference; name the evidence that would confirm it). Where a fact is missing (a number, a date, a name, an owner, a probability, a percentage), write a visible query in its place, such as `[Q1: who owns the export host?]`, and never fill it in. A probability or a judgment belongs to the people who run the system: ask for it. List the open queries at the end. The worked examples in the workflow files show a finished analysis where the facts were supplied; they are not a licence to supply them yourself.

**You are the analyst, working alone.** Some steps in these workflows were written for a group in a room (brainstorming, facilitation, distributing the result). Turn each one into a check you run yourself or a question you return to the user.

Structured investigation of why something failed: past the proximate cause, down to the contributing factors and latent conditions that made the failure possible. The goal is not "the" root cause, a framing that is almost always wrong, but a set of contributing factors that are actionable. A good analysis ends with changes that prevent a class of failure, not only the incident in front of you.

Five axioms:

1. **Proximate cause is where analysis starts.** "The deploy failed because X crashed" opens the investigation; it never closes it.
2. **There is rarely one cause.** Incidents have active failures (what someone did) and latent conditions (what the system allowed), lined up as in James Reason's Swiss cheese model.
3. **Humans are not root causes.** If a person could make the mistake, the system allowed it. "Operator error" is a stop sign for analysis, not a conclusion.
4. **Actionability is the stop condition.** A cause is root enough when it points to a change you can make. Shallower and you miss the fix; deeper ("thermodynamics") and you cannot act.
5. **The analysis is a fight against bias.** Hindsight, confirmation, single-cause and outcome bias all corrupt investigations; the structure exists to resist them.

## Workflows

| Workflow | Use when | Trigger phrases | File |
|---|---|---|---|
| **FiveWhys** | One clear failure point, a single causal thread | "5 whys", "ask why until root" | `Workflows/FiveWhys.md` |
| **Fishbone** | Several categories of cause suspected (people, machine, method, material, measurement, environment) | "fishbone", "ishikawa", "6 M's", "4 P's" | `Workflows/Fishbone.md` |
| **Postmortem** | A production outage or security incident that needs a formal, blameless review | "postmortem", "incident review" | `Workflows/Postmortem.md` |
| **FaultTree** | Multi-path or safety-critical failure that needs AND/OR logic | "fault tree", "FTA" | `Workflows/FaultTree.md` |
| **KepnerTregoe** | A subtle defect that appears in one place and not another | "is/is-not", "what changed", "why here and not there" | `Workflows/KepnerTregoe.md` |

When the user asks for a postmortem or an incident review, or describes a production outage, a security incident or data loss, **Postmortem wraps the others**: start with its timeline and structure, and use FiveWhys, Fishbone, KepnerTregoe or FaultTree inside it as investigation tools. When the user names a method, or asks only why something happened, run that workflow on its own. `MethodSelection.md` has the fuller decision flow; it agrees with the table above, and where any other table in it seems to differ, the table above and that decision flow decide. The same failure repeating in one area is still one causal thread, so it goes to FiveWhys; add Fishbone only when more than one area is suspect. Read `Foundation.md` only when the user asks where a method comes from or wants a citation.

**Postmortem writes the engineering record** of an incident: timeline, contributing factors, defences that failed, action items. If the reader is leadership and wants the short diagnosis, or the team wants operating principles drawn from the incident, finish the investigation here and hand the findings to **DalioDiagnosisPrinciples**, which writes that version from an investigation that already exists.

**Where this skill stops.** One failure, or the same failure repeating, belongs here. Different failures coming from the same area, or fixes that make things worse, belong to **SystemsThinking**. If the analysis here turns up the second kind (other, different failures tracing back to the same area, or a fix that is itself causing trouble), say so in what you hand back and name SystemsThinking as the next step. Use **FirstPrinciples** to decompose a contributing factor before fixing it, and **RedTeam** to stress-test a remediation ("how would we cause this again?").

## Examples

**Production outage, Postmortem with FiveWhys inside**
```
"the payments service went down for 14 minutes last night"
Timeline: deploy 23:47 → health check passed → traffic shift 23:49 → p99 spike 23:51 → auto-rollback 00:01
Why did p99 spike? Cold cache. Why cold? New pod group. Why no warm-up? Not in the deploy script. Why? Not in the checklist. Why? The template predates the caching layer.
Contributing factors: stale deploy template (latent); no warm-up step (active); no cold-cache canary (latent)
Remediation: update the template, add the warm-up step, add a cold-cache canary gate
```

**Subtle defect, KepnerTregoe**
```
"this flaky test only fails in CI, not locally"
IS / IS NOT: fails on CI, passes locally; fails Tuesdays, not other days; fails on shared runners, not dedicated; fails with parallel workers, not serial
Distinctions point to time zone plus concurrency plus a shared file system
Hypothesis: a local-timezone assumption and a race on shared /tmp, both triggered only in CI
```

## Gotchas

- **Blameless is not optional.** The question is what system allowed this, never who did it. Keep the incident review and any performance conversation in separate rooms; mixing them corrupts the analysis, because people stop telling the truth.
- **Reconstruct the timeline before theorizing.** Hindsight compresses it. Write what happened in order, then ask why.
- **The first plausible cause is almost never the only one.** Name at least three contributing factors before stopping, and test each for actionability: if you cannot change it, go shallower; if you can, go one level deeper to be sure you have found the lever.
- **Ask who else could make this mistake.** If the answer is anyone on the team, the cause is systemic.
- **More than about five whys usually means you switched causal chains.** Redraw it as a tree, not a line.
- **Correlation is a hypothesis to test.** Two things happening together is not a cause.
- **Outcome bias is sneaky.** A decision that turned out badly can still have been right given the information at the time. Judge the process separately from the outcome.

---

**Attribution:** the Five Whys come from the Toyota Production System, as described by Taiichi Ohno (*Toyota Production System*, 1988) and often credited to Sakichi Toyoda; Kaoru Ishikawa, *Guide to Quality Control* (1968), for the fishbone diagram; James Reason, *Human Error* (1990), for the Swiss cheese model; Dean Gano, *Apollo Root Cause Analysis* (1999); Charles Kepner and Benjamin Tregoe, *The Rational Manager* (1965); the Google SRE book (2016) and John Allspaw's blameless postmortem (Etsy, 2012).
