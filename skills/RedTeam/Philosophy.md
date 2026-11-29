# Red Team Philosophy

Read this file only when you write attacker prompts by hand or need to change the roster.

## Origin

Red teaming comes from military planning: a dedicated team attacks a plan, a strategy and its assumptions to find the weak points before an opponent does. This skill applies the same practice to ideas.

## Core Insight

**The goal is NOT destruction** - it's finding the fundamental flaw that, if challenged, causes the entire structure to collapse.

The most powerful critique is usually ONE core issue:
- A hidden assumption that is false
- A logical step that doesn't follow
- A category error (treating X like Y)
- An ignored precedent that directly contradicts

That one issue may be seen by a single perspective. This is why severity is set by consequence and the number of perspectives that raised a point is reported only as confidence.

## Success Criteria

- Steelman is strong enough that a proponent would say "yes, that's my argument"
- Counter-argument defeats the steelman, not a weaker strawman
- The weakness ranked first is the one that would do the most damage if it is real
- Every ranked weakness has a fix, a mitigation or a plain "none found"
- Reader says "I hadn't thought of that"

## The Four Roles

| Role | Focus | Solo | Panel | Full |
|------|-------|------|-------|------|
| **Engineers** | Technical and logical rigor | 1 turn | 2 agents | 8 agents |
| **Architects** | Structural and systemic issues | 1 turn | 2 agents | 8 agents |
| **Pentesters** | Adversarial thinking | 1 turn | 2 agents | 8 agents |
| **Interns** | Fresh perspectives | 1 turn | 2 agents | 8 agents |

The roles are kept distinct so that the attack does not come from one habit of mind. The full roster of thirty-two personalities is in `Workflows/ParallelAnalysis.md`.
