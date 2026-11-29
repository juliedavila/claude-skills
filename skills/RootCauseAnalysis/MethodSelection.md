# RootCauseAnalysis: Method Selection Guide

When to use which workflow. The method matters: 5 Whys on a safety-critical problem and a fault tree on a simple defect both produce bad outcomes.

Every route in this guide ends at one of the five workflow files in `Workflows/`. Two methods that the literature often recommends have no workflow here, and this guide routes around them:

- **Apollo (Gano's cause-and-effect charting).** What it adds to 5 Whys is a branch at every fork and evidence on every cause. FiveWhys in this skill already requires both, so cases that would go to Apollo go to FiveWhys run that way.
- **FMEA (failure mode and effects analysis).** It is done before a failure, to anticipate one. That is a design review, which belongs to the ResilienceReview skill and not to this one.

**Which source decides.** The workflow table in `SKILL.md` and the Decision Flow below decide the method. They give the same answer. Every other table in this guide is an aid for reading the Decision Flow in a particular setting, and where one seems to point elsewhere, the Decision Flow wins. The default it produces: one causal thread goes to 5 Whys, and Fishbone is added only when more than one area (people, machine, method, material, measurement, environment) is suspect.

## Decision Flow

```
Did the user ask for a postmortem or incident review,
or is this an outage, security event or data loss that needs a record?
│
├─ Yes: use Postmortem as the wrapper
│    ├─ Single thread, clear mechanism: 5 Whys inside
│    ├─ Multiple suspected categories: Fishbone inside
│    ├─ "Works here, not there": Kepner-Tregoe inside
│    └─ Redundant defenses all failed, or safety-critical: Fault Tree inside
│
└─ No: the user asked why something failed, or named a method. Run the method directly.
     ├─ Simple, single thread: 5 Whys
     ├─ Several categories of cause suspected: Fishbone + Pareto
     ├─ Deviation from known-good: Kepner-Tregoe IS/IS-NOT
     ├─ Novel, never happened before: 5 Whys with a branch at every fork
     │    and an evidence note on every cause
     └─ Complex interacting failures: Fault Tree
```

A failure that repeated (the same job failing three nights running on a full disk) fits both sides. Take the side the user's request points to. If they asked "why", run the method and offer a Postmortem as the next step; if they asked for the record, run the Postmortem. The method for that example is 5 Whys: the failure is the same each time and one area is suspect. Repetition alone does not call for Fishbone.

## Quick Decision Table

| Criterion | 5 Whys | Fishbone | FTA | KT |
|-----------|--------|----------|-----|-----|
| Problem complexity | Simple-moderate | Moderate-complex | Complex-very complex | Moderate |
| Causal structure | Linear chain with branches | Multi-category, parallel | Branching, AND/OR logic | IS/IS-NOT deviation |
| Facts it needs from the user | Sequence of events, the proximate cause | Enough domain facts to fill several categories; numbers for the Pareto | System structure and its defenses; probabilities for the quantitative part | Where and when the problem is absent, as well as where it is present |
| Length of the analysis | Short | Medium | Long | Medium |
| Safety-critical | No | No | Yes | No |
| Quantitative probability needed | No | No | Yes | No |
| Good for novel failures | Yes, with branches and evidence notes | Yes | Yes | Moderate |
| Defensible for regulatory | No | Partial | Yes | Partial |
| Outputs | Causal chain + contributing factors | Category map + Pareto | Cut sets + probabilities | Distinction + change |

## Combining Methods

RCA methods nest and combine. They are not mutually exclusive.

### The standard software-ops combination

**Postmortem** (wrapper), then **5 Whys** (per thread), then **Swiss Cheese** (defensive layers review, Phase 4 of Postmortem), then **action item strength ranking**

### The quality-investigation combination

**Fishbone** (breadth), then **Pareto** (prioritize the vital few), then **5 Whys** (depth on top causes), then **verification**

### The subtle-defect combination

**Kepner-Tregoe** (IS/IS-NOT identifies the change), then **5 Whys** (go deeper into *why* the change was not caught), then **corrective action**

### The safety-critical combination

**Fault Tree** (top-down deductive map), then **Postmortem** (if an incident occurred), then **action items at multiple layers**. For failure modes that have not happened yet, point to ResilienceReview.

## Anti-Patterns

**Using 5 Whys when Fishbone is right.**
- Signal: you keep getting stuck because the answer to "why?" has three valid parallel answers
- Switch to Fishbone so you can explore all branches

**Using Fishbone when 5 Whys is right.**
- Signal: you already know the category; you need depth, not breadth
- Use 5 Whys directly

**Using a fault tree when a simpler method would do.**
- Signal: no probability data and no redundant defenses to reason about; you are just drawing a tree
- Use Fishbone + 5 Whys instead

**Using Kepner-Tregoe when there's no baseline.**
- Signal: no "worked before" state exists; nothing to deviate from
- Use Fishbone

**Deciding an incident was too small to record.**
- Signal: an outage or data loss is being analysed with a bare 5 Whys because "it wasn't a big one"
- Run the analysis the user asked for, and say in what you hand back that a Postmortem would capture the timeline, the detection gap and the response gap as well

## Method-to-Domain Map

How the Decision Flow usually comes out in each setting. The secondary method is added only when its own condition in the Decision Flow holds.

| Domain | Primary method | Secondary |
|--------|----------------|-----------|
| Production software outage | Postmortem + 5 Whys | Swiss Cheese, Fishbone |
| Failure across several services | Postmortem + 5 Whys with a branch at every fork and an evidence note on every cause | Fault Tree |
| Security incident | Postmortem + Swiss Cheese | KT for subtle defects |
| Manufacturing defect | Fishbone + Pareto | 5 Whys |
| Intermittent / environment-specific | Kepner-Tregoe | 5 Whys |
| Safety-critical engineering | Fault Tree | Fishbone |
| A failure in a process between people or teams (a handoff, an approval, a release procedure), once or repeating | 5 Whys | Fishbone with the 4 P's, when more than one area is suspect |
| Regulatory investigation | Postmortem + Fault Tree, with evidence noted on every cause | 5 Whys |
| Pre-launch risk analysis | Not this skill. Use ResilienceReview. | |
| A process or team that keeps failing in different ways | Not this skill. Use SystemsThinking. | |

## How Much Was Asked For

This table sets the depth of the analysis. It does not change the method the Decision Flow chose.

| What the user wants | Depth |
|-----------|--------|
| A quick answer | The chosen method, kept short, with open queries listed |
| A considered answer to "why" | The chosen method in full, every branch followed. Fishbone joins 5 Whys only when more than one area is suspect |
| The incident record | Postmortem with one or more methods inside |
| A safety or regulatory case | Postmortem + Fault Tree, evidence noted on every cause |

## Integration With Other Skills

- **SystemsThinking**: this skill explains one failure, or the same failure repeating, down to the conditions that allowed it. When different failures come from the same area, or fixes are making things worse, the next analysis is SystemsThinking (Iceberg or FindArchetype). Say so in what you hand back.
- **DalioDiagnosisPrinciples**: Postmortem here writes the engineering record. The leadership version, or operating principles drawn from the incident, is written by DalioDiagnosisPrinciples from the finished investigation.
- **ResilienceReview**: reviewing a design before it fails, including anticipating failure modes.
- **FirstPrinciples**: decompose a contributing factor to its fundamental truths before designing a fix.
- **RedTeam**: "How would we cause this again?" is adversarial RCA. Stress-test remediations.
