# Challenge Workflow

**Purpose**: Challenge every assumption and constraint, and classify each as hard (a law of nature or a measured fact), binding (a duty someone outside the team enforces), soft (the organization's own choice) or an unvalidated assumption.

**When to Use**:
- After Deconstruct, to evaluate what is fixed
- When requirements feel overly restrictive
- When "we can't do X" is stated without evidence
- Before an adversarial review of an idea (RedTeam runs this before its attack)
- Before major architecture or strategy decisions

---

## The Core Questions

For every stated constraint, ask:

> "Is this a law of nature, or is it something people decided?"

If people decided it, it can be changed. Then ask the second question:

> "Who has the authority to change it, and what does it cost if we break it before they do?"

A constraint the organization set for itself can be changed by the organization. A law, a signed contract or a compliance duty can be changed only by someone else, and it binds until they do.

---

## Process

### Step 1: List All Stated Constraints

Gather everything that's been presented as a constraint:
- Requirements documents
- "We have to..." statements
- Industry best practices
- Historical decisions
- Budget/timeline limits
- Technical limitations
- Policy requirements
- Laws, contracts and compliance duties

**Write**: List every constraint without filtering

### Step 2: Classify Each Constraint

Apply the tests in order and stop at the first that fits:

| Class | Definition | Test | Examples |
|------|------------|------|----------|
| **HARD** | A law of nature, a mathematical fact, or a measured fact about the world | Would violating this break a law of nature or contradict a measurement? | Speed of light, thermodynamics, the peak load the logs show |
| **BINDING** | A duty people made that someone outside the team enforces | Could a court, a regulator, an auditor or the other party to a contract hold us to this? | A data-protection law, a signed service-level agreement, an audit a customer contract requires |
| **SOFT** | The organization's own policy, choice or convention | Could a decision-maker inside the organization change this? | "We use one cloud provider", "REST APIs only", budget limits |
| **ASSUMPTION** | Unvalidated belief | Has this been tested? What's the evidence? | "Users won't accept that", "Too expensive" |

A measured fact is hard only with its measurement. "We need capacity for 10,000 users" with no measurement behind it is an assumption. A claimed law, contract or compliance duty that nobody has read is still BINDING. Mark it "unverified" and put a query in its source cell, such as `[Q1: read the clause: what does it require?]`. It never moves to the assumption class for being unread, because assumptions can be dropped and a duty cannot. It leaves the binding class only when someone reads the source and finds no such duty. A rule from a team inside the organization, such as a compliance or legal team, is treated as binding and unverified until its source is known: if a law, contract or standard stands behind it, it stays binding, and if it is the organization's own policy, it becomes soft.

### Step 3: Challenge Each Non-Hard Constraint

For BINDING constraints, ask:
- Which law, contract or standard says this, and what exactly does the clause require?
- Who enforces it, and who has the authority to change or waive it?
- What does breaking it cost: a penalty, a lost certification, a lost customer, legal exposure?
- Could it be renegotiated, and what would the other party want in return?

For SOFT constraints, ask:
- Who made this decision and why?
- What would happen if we violated it?
- What does keeping it cost, and what does removing it cost?
- Is the original reason still valid?

For ASSUMPTIONS, ask:
- What evidence supports this?
- Has anyone tested the opposite?
- What would prove this wrong?
- Are we confusing correlation with causation?

Every answer comes from the user, from a document you were given, or from a source you cite. When you do not have it, write a query such as `[Q2: who signed off the vendor list?]` in the cell. Never fill a cell with a plausible guess.

### Step 4: The "Remove It" Test

For each binding constraint, soft constraint and assumption:

> "If we removed this constraint entirely, what would become possible, and what would removing it cost?"

If removing it unlocks more than it costs, it's worth challenging. Record both sides. The upside alone is half an answer.

### Step 5: Find the Hidden Assumptions

Look for implicit constraints that weren't even stated:
- "Of course we need a database" - Do we?
- "Obviously this needs authentication" - Does it?
- "Users expect a web interface" - Do they?

The most dangerous constraints are the ones so assumed they're never stated.

---

## Output Template

Use this template when Challenge runs alone. Inside a full analysis, the classification goes into the single table in `SKILL.md`.

```markdown
## Constraint Analysis: [Subject]

### All Stated Constraints
1. [Constraint 1]
2. [Constraint 2]
3. [Constraint 3]
...

### Classification

#### HARD Constraints (Nature, Mathematics, Measured Fact)
| Constraint | Why It's Hard | Measurement or Source |
|------------|---------------|-----------------------|
| [X] | [Law of nature, or measured fact] | [Where the measurement comes from, or a query] |

#### BINDING Constraints (Law, Contract, Compliance)
| Constraint | Source (Clause or Rule) | Who Enforces It | Who Could Change It | Cost of Breaking It |
|------------|-------------------------|-----------------|---------------------|---------------------|
| [X] | [Document and clause; or "unverified" with a query to read it] | [Body or party] | [Person or body with authority] | [Penalty or consequence, with source, or a query] |

#### SOFT Constraints (Policy/Choice)
| Constraint | Who Decided | Original Reason | Still Valid? | If Removed? | Cost to Remove |
|------------|-------------|-----------------|--------------|-------------|----------------|
| [X] | [Person/team, or a query] | [Why] | [Yes/No/Maybe] | [What's possible] | [What it costs, or a query] |

#### ASSUMPTIONS (Unvalidated)
| Assumption | Evidence | Counter-Evidence | Test To Validate |
|------------|----------|------------------|------------------|
| [X] | [What supports it] | [What contradicts] | [How to prove/disprove] |

### Hidden Constraints Found
- [Implicit assumption 1 that was never stated]
- [Implicit assumption 2]

### Constraints Worth Challenging
1. **[Constraint]**: [What becomes possible, what it costs, and who would have to agree]
2. **[Constraint]**: [What becomes possible, what it costs, and who would have to agree]

### Recommended Actions
- [ ] Validate assumption: [X] by [method]
- [ ] Challenge soft constraint: [Y] with [stakeholder]
- [ ] Ask [authority] whether binding constraint [W] can be changed, and at what price
- [ ] Accept hard constraint: [Z] and design around it

### Open Queries
- [Q1: ...]
```

---

## Challenge Questions Library

### For Technical Constraints
- Is this a language/framework limitation or a fundamental limitation?
- Could a different technology remove this constraint?
- Is this "impossible" or just "hard with current approach"?
- What would it take to make this possible?

### For Business Constraints
- Is this budget fixed or is it the budget for "the obvious solution"?
- Would a 10x better solution justify a different budget?
- Is this timeline real or arbitrary?
- What's the actual cost of missing this deadline?

### For Security Constraints
- Is this control preventing a real attack or a theoretical one?
- What's the actual threat model?
- Is this security or security theater?
- What would an attacker do if this control didn't exist?

### For User Experience Constraints
- Have we tested this with actual users?
- Is "users won't accept this" based on data or assumption?
- Are we confusing user needs with user habits?
- What if users are wrong about what they want?

### For Architectural Constraints
- Is this pattern required or just familiar?
- What would we build if we'd never seen the current solution?
- Is this complexity necessary or accumulated?
- Could a simpler solution work?

---

## Example: Challenging "Enterprise Software Requirements"

Every figure in this example is invented for illustration. In a real analysis each figure carries its source, and each cell you cannot fill carries a query.

### Stated Constraints
1. Must support 10,000 concurrent users
2. Must have 99.99% uptime
3. Must integrate with the finance system
4. Must pass the annual security audit
5. Must use approved vendor list
6. Must have 24/7 support
7. Must support a browser its maker has retired

### Classification

#### HARD Constraints
| Constraint | Why Hard | Measurement or Source |
|------------|----------|-----------------------|
| Peak load of 847 concurrent users | Measured fact | Twelve months of access logs |

*Note: the stated 10,000 is not the measurement. The measurement is hard; the stated figure is an assumption (below).*

#### BINDING Constraints
| Constraint | Source | Who Enforces It | Who Could Change It | Cost of Breaking It |
|------------|--------|-----------------|---------------------|---------------------|
| Annual security audit | Clause in the three largest customer contracts | Those customers, through their right to terminate | Each customer, by amending its contract | Loss of those contracts: `[Q1: what share of revenue do they carry?]` |
| 24/7 support | Unverified. Sales promise; `[Q2: is it written into the signed contract, and for which customers?]` | The customers who hold the clause | Each customer, at renewal or by amendment | `[Q3: what penalty or credit does the clause set?]` |

*Note: both are choices people made, so both can be challenged. Neither can be dropped by the team alone. The scope of the audit, and which customers get 24/7 cover, are the parts worth negotiating.*

#### SOFT Constraints
| Constraint | Who Decided | Original Reason | Still Valid? | If Removed? | Cost to Remove |
|------------|-------------|-----------------|--------------|-------------|----------------|
| 99.99% uptime | Internal SLA template | Standard enterprise target | Maybe - check what customers were promised | A lower tier and a simpler design | `[Q4: price difference between the tiers?]` and a check that no contract quotes 99.99% |
| Finance system integration | Finance team | Existing system of record | Yes - but scope negotiable | Simpler integration | Finance team's time to agree a narrower scope |
| Approved vendors | Procurement | Risk management | Questionable | More options | A procurement exception: `[Q5: how long does one take?]` |
| Retired browser | Legacy policy | Old corporate standard | No - the maker no longer supports it | A modern front-end stack | Notice to the few users still on it |

#### ASSUMPTIONS
| Assumption | Evidence | Counter-Evidence | Test |
|------------|----------|------------------|------|
| "Need 10k concurrent" | Capacity document | Measured peak: 847 | Check the logs for growth trend |
| "Customers require 99.99%" | Sales said so | No SLA penalties paid | Review contracts |
| "Users need the retired browser" | Policy from several years ago | 0.1% of traffic | Check analytics |

### Constraints Worth Challenging
1. **Retired browser**: removes a share of front-end work; costs a notice to a few users; the policy owner can agree.
2. **10k concurrent**: the measured peak is 847, so capacity can be sized to the measurement plus growth; costs nothing to challenge.
3. **99.99% uptime**: worth challenging only after Q4 and the contract check, because a contract that quotes it would make it binding.
4. **24/7 support and the audit**: do not drop either. Ask each customer what they need, since they alone can change the clause.

### Open Queries
Q1 to Q5 above, addressed to the person who asked for the analysis.

---

## Integration with Other Skills

**RedTeam** classifies the argument it is about to attack, before any attacker starts. It uses only Steps 1, 2 and 5 of this workflow (list, classify, find the hidden assumptions) and takes one table back, with a row for each stated constraint and assumption: `Item | Class | Why it is in that class`. It does not take the four separate tables, the list of constraints worth challenging or the recommended actions. It needs the four classes named exactly as above: HARD, BINDING, SOFT, ASSUMPTION.

---

## After Challenge

Next step, one of:
- **Reconstruct**: build the solution from the hard constraints, then price every binding and soft constraint it breaks.
- Back to the requester, with the constraint analysis and the open queries, for a decision.
