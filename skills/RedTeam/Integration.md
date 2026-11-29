# Red Team Integration Guide

Read this file only when another skill is in play before or after a RedTeam run, or when another skill has called RedTeam and needs to know what comes back.

## What RedTeam Uses, and When

**Before the attack (Phase 1):**
- If the FirstPrinciples skill is installed, RedTeam uses its listing and classifying steps on the argument in Step 1.2, before any attacker starts, and passes one table (item, class, reason) to every attacker. It skips the questions about parts and cost, which do not apply to an argument. If it is not installed, RedTeam does the classification itself with the steps written in `Workflows/ParallelAnalysis.md` Step 1.2. This is the only point where Challenge runs. Phase 5 reuses the result.
- If the argument depends on facts you do not have, such as a market, a precedent or a number, look them up when the host can search the web. When it cannot, ask the user, or mark the fact as unknown in the claim list. Do not attack a guess about what the argument means.

**During the attack (Phase 2):**
- The host's subagent tool, one agent per perspective, for Panel and Full. Solo uses none.

**After the run:**
- If the weaknesses cluster around one structural cause and the SystemsThinking skill is installed, suggest it for that cause. If it is not installed, name the structural cause in one line under the ranked list and stop there.

## Output Format

A ParallelAnalysis run returns three parts, in this order:

1. **Steelman:** 8 numbered points, 12-16 words each.
2. **Counter-argument:** 8 numbered points, 12-16 words each.
3. **Ranked weaknesses:** every Fatal and Major weakness, each with severity (set by consequence), confidence (how many perspectives raised it, and whether the evidence was checked) and a fix, a mitigation or "none found". A Solo run adds one line saying its perspectives were not independent.

An AdversarialValidation run returns a summary of the competing proposals, the key critique points, and one synthesized recommendation with its remaining trade-offs.

- **Tone:** Direct, substantive, non-performative
- **Must include:** the constraint classification the attack used, and the size of the run
- **Must avoid:** Nitpicking, strawmanning, generic objections, invented precedents
