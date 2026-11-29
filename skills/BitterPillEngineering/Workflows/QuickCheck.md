# QuickCheck Workflow

A fast audit of one file or one block of instructions.

## Input

The user provides one of these:
- a file path
- a pasted block of rules or instructions
- "check this file", with the file already in the conversation

## Steps

### 1. Read the target and name the host

If the target is a file path, read it. If it was pasted, use the text as given. Frontmatter is in scope.

Work out where the instruction set runs (Claude Code, an API deployment, another product, another vendor's model). If the text or the file name does not tell you, ask the user once. If they do not know, continue and record the host as not known. The host decides what question 1 is measured against: see "Default behaviours" in SKILL.md.

### 2. Split the target into rules

Use the definition under "What counts as a rule" in SKILL.md. Count them, and note how you split exception clauses, list items and template fields. The count is approximate.

### 3. Apply all five questions to every rule

Use the five questions from SKILL.md, all five, with these limits that come from reading one target:

- **Contradiction and redundancy** are checked inside the target only. If a rule depends on another file, do not open that file. List it in the report under "Not checked" so the user knows a cross-file conflict was not looked for. The Audit workflow is the one that compares files.
- **One-off fix** needs the rule's history. Ask the user whether any rule was added after a specific failure, and read the file's version history if you can. If neither is available, give EVALUATE for any rule that reads like a patch for one incident, and say what would settle it.
- **Default behaviour** follows "Default behaviours" in SKILL.md, including the rule for a host whose defaults you do not know.

Then apply the core test from SKILL.md to each rule that passed all five. A rule that fails it gets EVALUATE, as SKILL.md says.

Give MOVE to on-demand only to text you know is loaded every session. A skill file is split: its frontmatter description loads every session and its body loads only when the skill is used. So in a skill file MOVE can apply to the description and not to the body.

### 4. Report

Give every rule exactly one verdict, using the order of precedence under "Classification" in SKILL.md when a rule earns two. Rules with the same verdict and reason may share a line. Leave out a heading that has nothing under it.

```
**Target:** [path, or "pasted text"]
**Host and baseline for defaults:** [for example "Claude Code, the list in SKILL.md" or "not known"]
**Rules found:** about [count] (split: [how exception clauses, list items and template fields were counted])
**Verdict:** [n] keep, [n] cut, [n] sharpen, [n] merge, [n] resolve, [n] evaluate, [n] move

### Cut
- [rule]: [reason]

### Sharpen
- [rule]: [how]

### Merge
- [rule] and [the rule it duplicates]: [which statement to keep]

### Resolve
- [rule A] against [rule B]: [which to keep and why]

### Evaluate
- [rule]: [the test or the question that would settle it]

### Move to on-demand
- [content]: [how often it is needed]

### Keep
- [rule]: [why]

### Text that is not a rule
- [long passage that gives no instruction]: [candidate for CUT or MOVE, and why]

**Estimated savings:** about [lines] lines, about [tokens] tokens, if every CUT and MERGE is applied (estimate: characters divided by four)
**Not checked:** [files this target depends on that were not read; history that was not available]
```
