# Review Format

Write the review to a Markdown file next to the package unless the user names another place. Name it after the main artifact: `<main-artifact-stem>-principles-review.md`. Then give the user the chat summary described in `Workflows/Review.md` step 11.

**Length.** The review should be shorter than the work it reviews wherever it can be. Trim the review before you add to it. A work of two pages or less cannot be out-shortened by this template, so cap the review instead: at most three strengths and five holes, the map in four or five lines, and "Suggestions that aren't fixes" left out unless it has something a hole does not already say.

## Structure

```markdown
# Principles Review: <title of the work>

**Reviewed:** <artifacts, each with the version or date it carries, or "undated"> · **Kind:** <…> · **Stage:** <stated or inferred> · **Asked for:** <…>
**Lenses applied:** <list, with "in part" where it applies> · **Skipped:** <list, one reason each>
**The organization's own principles:** <in the package · mentioned and not included · none mentioned>
**Source:** Ray Dalio, *Principles: Life and Work* (2017), as folded into fourteen lenses.

## Overall read
Three to five sentences. What the work is trying to do, whether its reasoning will get the author there, and the one change that would most improve it. No hedging boilerplate.

## The work as we read it
First the steelman: two or three sentences giving the strongest version of the work. Then the work map from Intake.md, compressed to a short list. Together they invite the author to correct a misreading before arguing with a finding.

## What works
Three to six strengths. Each names the specific element, cites it, says which principle it meets in plain words, and says what that buys the author, so they know what to protect in revision.

## Holes
Ranked by severity. Each hole:

### H1 · <short name> · <High | Medium | Low>
- **Where:** citation(s)
- **What the work says:** a faithful paraphrase or short quote
- **Reading:** the thinking, or the design
- **Principle:** the principle in plain words, then the lens number and the chapter (for example "lens 3; Work 12")
- **Concern:** what goes wrong for the author's own goal because of this, in plain terms
- **Suggestion:** the smallest change that closes it
- **Confidence:** one of three phrases, kept distinct from the severity words: "in the artifact", "strong inference", or "depends on a missing fact (see Q<n>)"

## Suggestions that aren't fixes
Improvements to parts of the work that are not broken and that no hole already covers: a source for a figure, a rule this decision could set for the next case of its kind, a clearer place for something the work already says. Leave the section out when there is nothing to put in it.

## Questions for the author
Numbered. Facts the review needed and could not find, phrased so a yes or no, a name or a number answers them. Mark the ones that would change a severity.

## Where the principles don't fit
Every finding the review softened or dropped because a lens's limit applied, each with the reason. Then any place where following Dalio would have made this work worse, with the reason. A point dropped only because it costs the author nothing is listed here in one case: when the reader would otherwise wonder why it was missed. This section is required, and "none" is an acceptable entry.
```

## Rules for each finding

These rules apply to both workflows. The Quick workflow uses them with its own chat skeleton and no file; it ranks by these severity definitions without printing the labels. See `Workflows/Quick.md`.

- **Severity.** High: the work's own goal is likely to fail, or a decision will be made on a false picture, because of this; an outcome with nobody responsible for it; a risk of an unacceptable loss left open; or (for contradictions between artifacts) a change in what is being approved. Medium: a weakness that makes the conclusion less reliable or the plan harder to carry out, and that a cheap change would remove. Low: polish, or a weakness only under conditions that may not hold.
- **The measure is the author's goal.** A departure from a principle that costs the author nothing is not a hole. Leave it out, or put it under "Where the principles don't fit" when the reader would otherwise wonder why it was missed.
- **No orphan critiques.** A hole without a suggestion is not finished.
- **No labels as findings.** "Not hyperrealistic", "ego barrier", "not believability-weighted" are labels. Say what the work states, what is missing, and what that leads to.
- **Plain words first.** State the principle so a reader who has never read Dalio understands it, then give the reference. Define a term of his the first time it appears.
- **Quote sparingly and faithfully.** Short quotes from the work, never edited to sharpen the point. Do not quote Dalio beyond what `Lenses.md` gives.
- **Attribution is precise.** Give the most specific principle number the lens gives, or the chapter where it gives no number. Where an outside source supports or contests the principle, name it, and say where a claim is disputed.
- **Never about the person.** Findings are about the work, the roles and the design. This holds under lenses 12 and 13 as well: the finding is about the assessment's reasoning or the plan's fit, never about the worth of the person assessed or writing. Asking the work to name who answers for an outcome is a finding about the design. A finding does not pass judgment on the author's character or ability, and does not suggest that the work name anyone's weaknesses.
- **Count matters less than rank.** Five well-argued holes beat fifteen thin ones. Fold small related items into one.

## Tone

Write as a senior peer who wants the work to succeed. Direct about problems, specific about praise, and free of hedging filler. Dalio's own register is blunt, and the review does not copy it: the author should finish knowing exactly what to change and what to keep, and feeling that the reviewer read the work closely.
