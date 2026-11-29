---
name: BitterPillEngineering
description: "A prompt audit. Reads an AI instruction set (a CLAUDE.md, a rules file, a system prompt, a skill) and marks each rule to cut, merge, sharpen, move or keep, on one test: would a capable model do this without being told? Returns the verdict for each rule with the reason, and an estimate of what is saved. USE WHEN a prompt, rules file, CLAUDE.md or skill has grown and needs checking for dead weight, contradictions and rules that no longer earn their place. NOT FOR improving prose written for people (WritingPartner), simplifying code, or attacking the logic of an idea (RedTeam)."
effort: medium
---

# BitterPillEngineering

Audit an AI instruction set for over-prompting: rules the model does not need, which take up context and compete for attention with the rules it does need.

The core test is: *"Would a smarter model make this rule unnecessary?"* If yes, the rule is scaffolding (structure added to prop up a weaker model) and a candidate to remove.

**Where the idea comes from.** Richard Sutton's essay "The Bitter Lesson" (13 March 2019) argues that general methods which use more computation have, over time, beaten methods built on hand-coded human knowledge. Daniel Miessler applied that argument to prompts and agent scaffolding in a February 2026 post, drafted as "Bitter-Pilled Engineering" and published as "Bitter Lesson Engineering". This skill is adapted from his and takes its name from that draft.

**Limits of the claim.** That removing scaffolding improves output is a working rule of this skill. It is not a measured law. Sutton's essay is about research methods over decades and does not test prompts. A rule that looks unnecessary can still be holding back a failure the model is inconsistent about, so every cut this skill proposes is a proposal to test, and the user decides.

## Which workflow

| Workflow | Use when | File |
|----------|----------|------|
| **Audit** | The user wants everything that loads every session examined, across files. | `Workflows/Audit.md` |
| **QuickCheck** | The user names one file or pastes one block of instructions. | `Workflows/QuickCheck.md` |

If the request does not make clear which is meant, run QuickCheck on what was named and offer the Audit afterwards. A re-check after the user has trimmed their rules uses the same workflow as the first pass.

## What counts as a rule

A rule is one instruction that could be followed or broken on its own. A sentence that carries two instructions is two rules. A reason, example or heading attached to a rule is counted with that rule and not separately. Each row of a routing table is one rule. Text that gives no instruction (background, framing, a statement of position) is not a rule and is not counted; if such a passage is long, report it once as a candidate for CUT or MOVE. In a skill file, the frontmatter description is in scope and counts as one routing rule.

On a file that is mostly prose this unit does not give an exact count. Exception clauses, the items of a list and the fields of an output template can each fairly be split or kept together, and two readers will differ. So give every count of rules as approximate ("about 40"), and say in one line how you split those three cases. Two runs can then be compared.

## The Five Questions

Ask all five of every rule.

1. **Default behaviour?** Does the model already do this, in the place where this instruction set runs, without being told? See "Default behaviours" below for what to measure against.
2. **Contradiction?** Does this conflict with another rule?
3. **Redundancy?** Is this already covered by another rule?
4. **One-off fix?** Was this added to fix one specific bad output, and not to improve outputs in general?
5. **Vague?** Would the model read this differently each time? Examples: "be more natural", or a personality trait set as a number out of 100.

One further check applies to each always-loaded file or section, and not to each rule: **is it loaded every session and used in few of them?** That check is where the MOVE verdict comes from.

A rule that passes all five questions gets the core test before it is kept: would a smarter model make it unnecessary? The lists under "What lasts and what does not" say which kinds of rule usually pass. A rule that fails the core test gets EVALUATE, with the reason "a capable model would probably do this unprompted" and the with-and-without test named under "Default behaviours". It does not get CUT, because CUT is for a default you have confirmed.

## Classification

| What you found | Verdict and action |
|----------|--------|
| Restates default behaviour | **CUT**: the model already does this |
| Contradicts another rule | **RESOLVE**: pick one, cut the other |
| Duplicates another rule | **MERGE**: one location, one statement |
| One-off fix for a past mistake | **EVALUATE**: is it still needed? Say what test would tell |
| Vague, or not checkable | **SHARPEN**: add specific DO and DON'T examples, or cut |
| Loaded every session, seldom used | **MOVE to on-demand**: load it only when needed (a routing table entry, a skill, a file read on request) |
| Passes the five questions, fails the core test | **EVALUATE**: a capable model would probably do this unprompted. Test with and without the rule |
| Specific, actionable, not default | **KEEP**: this is what good instructions look like |

**One verdict for each rule.** When a rule earns more than one, give the first that applies in this order: RESOLVE, MERGE, CUT, EVALUATE, SHARPEN, MOVE, KEEP. Name the other finding in the reason. The order puts first the findings that change which rules exist, since there is no point sharpening a rule that is about to be merged away. Rules with the same verdict and the same reason may share one line in the report, with their count.

## Default behaviours

"Default" means default on the host where the instruction set runs. The same sentence can be dead weight in one place and the only safeguard in another.

**Baseline for Claude Code.** The list below describes behaviour that Claude Code's built-in system prompt already asks for. It is inherited from the upstream skill, stands as it was in this repository in November 2026, and has not been re-verified against a current release. Built-in prompts change between versions, so treat it as a starting list.

- Read a file before editing it
- Ask before destructive operations (deleting files, a hard reset, a force push)
- Make minimal changes and add no features that were not requested
- Leave quoted text and the user's own text unmodified
- Look for a safer alternative before a destructive git operation
- Offer structured choices when asking the user a question

**Another host, or another vendor's model.** When the instruction set is a system prompt for an API deployment, another product or another vendor's model, the list above does not apply. Judge question 1 against that host's defaults if you know them from its published system prompt or documentation, or from the user, and name the source in the report. If you do not know them, say so in the report, do not give CUT on question 1, and give EVALUATE instead.

**When you are not sure a behaviour is default**, give EVALUATE and name the test: run the same task with the rule and without it, several times, and compare.

## What lasts and what does not

**Usually KEEP (anti-fragile: still useful as models improve).** These rules supply facts about this setup that no model can know in advance, or a way to check the work: how to verify a result (a verification harness is a command or script that checks output), testable success criteria, specific DO and DON'T examples, which tool to prefer, and where to route a request. A tool preference is a fact about this setup. Cut it under question 1 only when it restates what the host already prefers.

**Usually CUT (fragile: a stronger model makes them unnecessary).** These rules script how to think or repair output:

- chain-of-thought orchestration: step-by-step scripts for how to reason
- format parsers: instructions for re-reading and correcting the model's own output format
- retry cascades: ladders of "if that fails, try this, then this"
- numeric personality scales
- abstract value statements
- descriptions of a process that nobody follows

## Gotchas

- **A rule that restates a default may be there because the model was inconsistent about the default.** Before giving CUT or cutting a one-off fix, look for the failure history: ask the user whether the rule was added after a failure, and read the file's version history if you can. If there is no history to check, give EVALUATE with the with-and-without test. Do not give CUT.
- **Hosts often load the same file from more than one place**, for example a startup list, a second list that restores context after the conversation is compacted, and an import from another file. When the user removes a file from one place, check the others, or it comes back.

## Output Format

The Audit workflow uses this format. QuickCheck has a shorter one in its own file. Leave out a heading that has nothing under it.

```
## BitterPillEngineering Audit

**Scope:** [what was audited]
**Host and baseline for defaults:** [for example "Claude Code, the list in SKILL.md" or "API system prompt, defaults not known"]
**Files read:** [count]
**Rules evaluated:** about [count] (split: [how exception clauses, list items and template fields were counted])

### CUT (restating defaults)
- [rule]: [reason]

### RESOLVE (contradictions)
- [rule A] vs [rule B]: [which to keep and why]

### MERGE (redundancies)
- [locations]: [merge into where]

### EVALUATE (one-off fixes, and defaults you could not confirm)
- [rule]: [the test that would settle it]

### SHARPEN or CUT (vague)
- [rule]: [sharpen how, or cut why]

### MOVE to on-demand
- [content]: [how often it is needed]

### KEEP (carrying weight)
- [rule]: [why it matters]

### Text that is not a rule
- [long passage that gives no instruction]: [candidate for CUT or MOVE, and why]

**Estimated savings:** [lines] lines, about [tokens] tokens (estimate: characters divided by four)
```
