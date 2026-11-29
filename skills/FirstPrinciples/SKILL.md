---
name: FirstPrinciples
effort: high
description: "A first-principles analysis. Breaks a problem into its parts and sorts every stated constraint into four classes: hard (a law of nature, mathematics or a measured fact), binding (a law, contract or compliance duty that someone with authority could change), soft, and untested assumption. Rebuilds a solution from what must be true, then prices every binding or soft constraint that solution breaks before recommending it. USE WHEN a constraint everyone accepts needs testing, a cost or design seems stuck because that is how it has always been done, or a problem should be rebuilt from fundamentals. NOT FOR finding why something failed (RootCauseAnalysis), problems that keep coming back from the same area (SystemsThinking), or attacking a finished plan and the assumptions under it (RedTeam, which uses this skill's first two steps when it is installed)."
---

# FirstPrinciples

Reasoning from fundamentals instead of by analogy. Analogy asks "how did we solve something similar?" and copies the answer with small changes. First principles asks "what is this made of, and which of its constraints are real?" and rebuilds from there. The output is analysis: a map of parts, a classification of constraints, a solution built up from the hard constraints, and the price of every other constraint that solution breaks.

## Workflows

| Workflow | Use when | File |
|---|---|---|
| **Deconstruct** | The problem is accepted as a whole and nobody has listed what it is made of or what each part really costs | `Workflows/Deconstruct.md` |
| **Challenge** | A constraint, requirement or "we always" is doing a lot of work and nobody has asked whether it is real | `Workflows/Challenge.md` |
| **Reconstruct** | The parts and the real constraints are known and the question is what to build from them | `Workflows/Reconstruct.md` |

A full analysis runs all three in order and returns the one format under "Output format" below. Open a workflow file only when you run that step alone, or when the short method here is not enough for the case; a step run alone returns that file's template. RedTeam uses the listing and classifying steps before its attack and takes back one table that gives the class of each stated constraint and assumption.

## The method

**Missing facts.** Before writing, state back what you were given and what the analysis needs that you were not given. Where a fact is missing (a cost, a usage figure, who decided a constraint, who enforces it, what breaking it costs, a source), write a visible query in its place, such as `[Q1: what is the measured peak load?]`, and never fill it in. A probability or a judgment belongs to the person who asked: ask for it. Mark anything you inferred as an inference. A figure you looked up carries its source. List the open queries at the end.

**Deconstruct.** List the constituent parts and the actual value or cost of each, not the market price or the conventional estimate. Ask what a physicist would say this thing is made of.

**Challenge.** Classify each part and each stated constraint into one of four classes:

| Class | Definition | Example | Can it change? |
|---|---|---|---|
| **Hard** | A law of nature, a mathematical fact, or a measured fact about the world | "Data cannot travel faster than light"; the peak traffic the logs show | No |
| **Binding** | A duty people made and someone outside the team enforces: a law, a signed contract, a compliance requirement | "The customer contract promises support at all hours" | Only by someone with the authority to change it, and breaking it first has a price |
| **Soft** | A policy, choice or convention the organization can change itself | "We always use REST" | Yes |
| **Assumption** | An unvalidated belief | "Users won't accept that UX" | May be false |

A binding constraint is open to challenge, because people made it. It still holds until the person or body with authority changes it, whatever the analysis would prefer. A claimed law, contract or compliance duty that nobody has read stays binding, marked "unverified", with a query to read the clause. It is never moved to the assumption class, and Reconstruct prices it like any binding constraint and says the price is unconfirmed. For each binding constraint, each soft constraint and each assumption, record who decided or enforces it, on what evidence, what removing it would allow, and what removing it would cost.

**Reconstruct.** Starting from the hard constraints, what is the simplest thing that satisfies them and performs the function? Ask what other field has solved the analogous problem differently, and whether the inherited design was optimizing function or form. Then, before recommending anything, list every binding or soft constraint the reconstructed solution breaks, who could change it, and what breaking it costs. Keep any constraint that costs more to break than breaking it buys. The recommendation states which constraints it assumes will be changed.

## Output format

```markdown
## First Principles Analysis: [Topic]

### What was given, and what is missing
[One or two lines, with the queries numbered]

### Deconstruction
- **Constituent parts**: [fundamental elements]
- **Actual values**: [real costs or metrics with their source, or a query]

### Constraint classification
| Constraint | Class | Evidence or source | Who could change it | Cost of breaking it |
|---|---|---|---|---|

### Reconstruction
- **Hard constraints**: [the only things that cannot change]
- **Simplest solution from them**: [built from the hard constraints and the function]
- **Form vs function**: [what the inherited design was really optimizing]

### Constraints this solution breaks, and the price
| Constraint broken | Class | Who could change it | Cost of breaking it | Keep, break, or waits on a query |
|---|---|---|---|---|

### Recommendation
[The solution after the kept constraints are put back. It assumes these constraints will be changed: [list, each with who must agree]. If they are not changed: [the fallback].]

### Key insight
[One sentence: which assumption was limiting us]

### Open queries
[Q1, Q2, ...]
```

## Example

All figures in this example are invented for illustration.

**Problem:** "Cloud hosting costs $10,000 a month; that's just what it costs."

1. **Deconstruct:** compute, storage, bandwidth, managed services, each with its actual usage and unit cost taken from the bill and the usage logs.
2. **Challenge:** the measured traffic volume is hard. Managed Kubernetes is soft (a choice the team made). The region is binding, because one customer contract names it.
3. **Reconstruct:** the compute the traffic needs costs about $2,000. The other $8,000 buys convenience the team is choosing.
4. **Price what breaks:** dropping the managed service is the team's own call and costs an engineer's time to run the cluster, `[Q1: how many hours a month?]`. Moving region breaks a contract term that only the customer can waive, so the recommendation keeps the region.
5. **Recommend:** the $8,000 may be worth it, but it is now a decision with a price on each side, not a fact. The recommendation assumes only that the team will change its own choice of managed service.

## Gotchas

- **Decompose to axioms, not to smaller components.** A list of subsystems is not a deconstruction. The value is in reaching the irreducible elements and their real costs.
- **Challenge inherited assumptions specifically.** The ones everybody shares are the ones nobody has checked.
- **Soft and binding constraints are not physics, and they are not free to drop.** A policy, a contract or a habit can be changed. The analysis says so, says who can change it, and says what the change costs.
- **Market prices are not costs.** The price a supplier quotes for a finished part is a market price; what its materials cost is the fundamental.
- **Never estimate a number to fill a cell.** A figure comes from the user, from a source you cite, or it is a query.
- **Ignoring form is not ignoring requirements.** The reconstructed solution still has to satisfy every hard constraint, and the review of it should check that it does.
- **This is analysis, not implementation.** The output is a recommendation with its price. Building it is separate work.

---

**Attribution:** reasoning from first principles is old (Aristotle's *archai*; Descartes' method). Its current engineering form was popularized by Elon Musk in interviews from 2012 onward, among them his October 2012 interview with Chris Anderson in *Wired*. This skill's framing of the three steps draws on two summaries: James Clear, "First Principles: Elon Musk on the Power of Thinking for Yourself", and Mayo Oshin, "Elon Musk's '3-Step' First Principles Thinking: How to Think and Solve Difficult Problems Like a Genius". The four constraint classes and the pricing step are this skill's own.
