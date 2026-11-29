---
name: RedTeam
description: "An adversarial review of an idea, plan or strategy. Breaks the argument into its claims, attacks it from several expert perspectives, and returns the strongest version of the idea, the strongest case against it, and its weaknesses ranked by what happens if each is real, with a fix or mitigation for each. Three sizes: Solo with no subagents, a Panel of eight agents by default, and a Full roster of 32 only on request and after a cost notice. A second workflow generates competing proposals, has them critiqued and merges the best. USE WHEN an idea, plan, strategy or decision should be attacked hard to find where it breaks before someone else does, when asked by name to red team something, or when competing proposals should be generated and merged. NOT FOR a proposal that changes how software is built, shipped or run (DeliveryReview), a system design or architecture reviewed for how it fails (ResilienceReview), testing whether a constraint is real (FirstPrinciples), auditing a prompt or rules file (BitterPillEngineering), a plain choice between two options, or security testing of systems and networks."
effort: high
---

# RedTeam

Adversarial analysis of an idea, a plan or a strategy. The argument is broken into atomic claims, attacked from distinct expert perspectives, and rebuilt as the strongest version of itself beside the strongest case against it. The run ends with a list of weaknesses ranked by severity, each with a fix or a mitigation. The goal is to strengthen the idea before someone else finds the hole.

This skill attacks arguments. A review of a system design belongs to ResilienceReview, a review of a change to how software is built or shipped belongs to DeliveryReview, and an audit of a prompt or rules file belongs to BitterPillEngineering.

## Choose the size first

The method is the same at every size. What changes is how many independent readers attack the claims.

| Size | What runs | Use when |
|---|---|---|
| **Solo** | No subagents. You take the four roles in turn (engineer, architect, pentester, intern) in your own context. | The host has no tool for starting subagents, or the user asks for a quick or cheap pass. |
| **Panel** | Eight subagents, two per role. | The default whenever the host can start subagents. |
| **Full** | Thirty-two subagents, eight per role. | Only when the user asks for the full run, or accepts it after the cost notice below. |

Solo is weaker than Panel, and the output must say so: the four perspectives share one reader, so when they agree it is not independent confirmation. Solo keeps the same output as the other sizes.

**Cost notice.** Before launching more than eight agents, tell the user how many agents will run and roughly what that costs, and wait for a yes. Build the estimate from what you can count: the length of the argument plus the claim list plus the agent prompt, multiplied by the number of agents, plus a short reply from each. Say how you reached the figure and that it is a guess, because each agent also carries overhead you cannot see. Never state a token or money figure you did not derive this way. If the user says no, run Panel.

## Workflows

| Workflow | Use when | Do not use when | File |
|---|---|---|---|
| **ParallelAnalysis** | Existing content (a plan, a proposal, an argument) should be stress-tested. "Red team this", "poke holes in this", "where does this break". | The content is a system design or a delivery change (see above). | `Workflows/ParallelAnalysis.md` |
| **AdversarialValidation** | The user asks for a contest: competing proposals are generated, critiqued and merged into one. "Pit two designs against each other", "generate three competing approaches and merge the best". | The decision is simple or has an obvious answer; the user needs an answer fast; several outputs would all be acceptable; expert consensus already exists. An ordinary "which is better, A or B?" is a comparison question, so answer it directly. | `Workflows/AdversarialValidation.md` |

## What ParallelAnalysis returns

1. **Steelman.** The strongest version of the argument, in eight points.
2. **Counter-argument.** The strongest case against the steelman, in eight points.
3. **Ranked weaknesses.** Each weakness with its severity, its confidence, and a fix or a mitigation.

Severity is set by consequence: what happens to the idea if the weakness is real. Convergence, meaning how many perspectives raised the same weakness, is reported as confidence and never decides severity. A weakness raised once can rank first. Where no fix or mitigation was found, the entry says "none found".

## FirstPrinciples

The idea's assumptions are decomposed once, in Phase 1, before the attack, because the attackers need them. If the FirstPrinciples skill is installed, use its listing and classifying steps for that step, as `Workflows/ParallelAnalysis.md` Step 1.2 sets out, and take back one table that gives the class of each constraint and assumption. If it is not, do the step yourself: list every constraint and assumption the argument states or relies on, and label each one hard (a law of nature or a measured fact), binding (a law, a contract or a compliance duty, in force until someone with authority changes it), soft (a choice the organization could change) or assumption (a belief nobody has checked). The classification goes to every attacker and is reused, never rerun, in Phase 5.

## Context files

- `Philosophy.md`: read it only when you write attacker prompts by hand or need to change the roster.
- `Integration.md`: read it only when another skill is in play before or after the run, or when another skill has called this one and needs the output format.

## Examples

- "Red team our plan to open a second office next year" runs ParallelAnalysis at Panel size and returns the steelman, the counter-argument and the ranked weaknesses with a fix for each.
- "Poke holes in my plan to raise prices 20%" on a host with no subagents runs ParallelAnalysis at Solo size and says the perspectives were not independent.
- "Give this the full 32-agent treatment" states the agent count and the estimate, waits for a yes, then runs Full.
- "Pit these two designs for the feature against each other and merge the best of both" runs AdversarialValidation.

## Gotchas

- **Attack ideas, not systems.** This skill finds flaws in arguments, strategies and plans, never network or application vulnerabilities.
- **Volume is not severity.** Many attackers produce many findings. Rank by what would break the plan, and report the head count only as confidence.
- **Strengthen, do not destroy.** A weakness with no fix, no mitigation and no plain "none found" is not finished.
- **Decompose before attacking.** The Phase 1 classification is what lets the attackers go after the real assumptions and not the wording.
- **Do not invent precedents.** An attack that rests on "this failed before" names the case, and says whether it was checked or only recalled.
