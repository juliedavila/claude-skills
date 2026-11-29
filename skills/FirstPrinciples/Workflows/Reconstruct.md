# Reconstruct Workflow

**Purpose**: Build the simplest solution up from the hard constraints identified through Deconstruct and Challenge, then price every binding and soft constraint that solution breaks before recommending it.

**When to Use**:
- After completing Deconstruct and Challenge workflows
- When existing solutions are clearly suboptimal
- When you need to escape local maxima
- To generate innovative alternatives to conventional approaches

---

## Core Principle

> "If we knew nothing about how this is currently done, and only knew the fundamental truths, what would we build?"

This is about optimizing **function** (what you're trying to accomplish) rather than **form** (how it's traditionally done).

The blank slate is a way to see the option. It is not permission to ignore a law, a contract or a compliance duty. Those come back in Step 6 with a price, and the recommendation in Step 7 is made with the price in view.

---

## Process

### Step 1: Sort the Constraints

From your Challenge analysis, make two lists.

**Design from these, the hard constraints:**
- Laws of nature
- Mathematical facts
- Measured facts about the world, each with its measurement

**Set these aside for Step 6. Do not discard them:**
- Binding constraints (laws, signed contracts, compliance duties), including any marked unverified because nobody has read the clause
- Soft constraints (the organization's own choices)

**Drop these from the design:**
- Assumptions that Challenge could not support. A claimed law, contract or compliance duty is never in this group, read or unread: it is binding and goes in the list above
- "How it's always been done"
- Industry conventions nobody chose on purpose

If you were given the constraints without a Challenge analysis, ask which class each one is in before going on. A contract term handed to you as "a requirement" is binding, not hard.

**Write**: "The only things that MUST be true: [hard list]. Set aside, to be priced: [binding and soft list]."

### Step 2: Define the Function

What is the actual outcome you need?

Not: "We need a database"
But: "We need to persist and retrieve user data reliably"

Not: "We need microservices"
But: "We need to deploy and scale components independently"

Not: "We need a mobile app"
But: "Users need to accomplish X from anywhere"

**Write**: "The function we're optimizing for: [outcome]"

### Step 3: Blank Slate Design

Pretend you've never seen the current solution. Ask:

- If an alien with perfect engineering knowledge landed today, what would they build?
- If we were starting a new company to solve just this problem, what would we do?
- What would a physicist build to satisfy these constraints?

**Generate 3+ approaches** without filtering for feasibility yet.

### Step 4: Cross-Domain Synthesis

Look for solutions in unrelated fields:

- What industry has solved an analogous problem?
- What technology from another domain could apply?
- What would [different field] do with this problem?

**The snowmobile exercise** (John Boyd, in his briefing "The Strategic Game of ? and ?"): take skis from a skier, an outboard motor from a boat, handlebars from a bicycle and rubber treads from a toy tank, and the parts combine into a snowmobile. New things are built from pieces of old ones taken out of their original wholes.

**Write**: "Analogous solutions from other domains: [list]"

### Step 5: Evaluate Against Function

For each potential solution:

| Solution | Satisfies Hard Constraints? | Achieves Function? | Simpler Than Current? |
|----------|----------------------------|--------------------|-----------------------|
| [A] | Yes/No | Yes/No | Yes/No |
| [B] | Yes/No | Yes/No | Yes/No |
| [C] | Yes/No | Yes/No | Yes/No |

**Leading candidate**: satisfies the hard constraints, achieves the function, maximizes simplicity. It is a candidate, not yet a recommendation.

### Step 6: Price What the Candidate Breaks

Bring back the list set aside in Step 1. For the leading candidate, and for any other option still in contention, go through every binding and soft constraint and record whether the option breaks it.

For each constraint the option breaks:

| Constraint broken | Class | Who could change it | Cost of breaking it | What breaking it buys | Keep or break |
|---|---|---|---|---|---|
| [X] | Binding / Soft | [Person or body with authority] | [Penalty, lost certification, lost customer, migration work; with source, or a query] | [The saving or the capability] | [Keep / Break / Waits on Qn] |

Rules for this step:
- **Keep** any constraint that costs more to break than breaking it buys, and change the candidate so that it respects that constraint.
- A **binding** constraint is marked Break only as a proposal to the party who can change it. The design may not assume their answer. The exception is a contract that sets its own price for leaving, such as an early-termination fee or a notice period: paying that price is within the contract, so record it as the cost, and nobody's agreement is needed.
- An **unverified** binding constraint is priced like any other binding constraint. Its row says "price unconfirmed" and carries the query to read the clause, and the constraint is kept until the answer comes.
- When neither side of the comparison is known, write "Waits on [Qn]" in the last column and treat the constraint as kept.
- A cost you do not know is a query, such as `[Q3: what is the early-termination fee?]`. Never estimate it. If the unknown cost could decide the matter, say that the recommendation waits on the answer.
- If the candidate no longer beats the current approach once the kept constraints are back, say so. That is a valid result.

### Step 7: Recommend

State the recommendation after Step 6, with:
- The solution, including every constraint that was kept.
- **Assumes changed:** each constraint the recommendation depends on changing, who must agree to each, and what it costs.
- **If they are not changed:** the version of the solution that still works, or the plain statement that the current approach stands.

### Step 8: Identify What Changes

Compare reconstructed solution to current approach:

- What gets eliminated? (Complexity that wasn't fundamental)
- What gets simplified? (Over-engineering based on soft constraints)
- What's new? (Approaches that weren't considered)
- What's the same? (Fundamentals that were correct)
- What does the change cost? (From Step 6)

---

## Output Template

Use this template when Reconstruct runs alone. Inside a full analysis, the result goes into the single format in `SKILL.md`.

```markdown
## Reconstruction: [Subject]

### Hard Constraints
1. [Constraint 1, with its measurement or the law behind it]
2. [Constraint 2]
3. [Constraint 3]

### Set Aside, To Be Priced
- Binding: [list]
- Soft: [list]

### Function to Optimize
[What we're actually trying to accomplish - outcome, not method]

### Blank Slate Solutions

**Option A: [Name]**
- Approach: [Description]
- How it satisfies the hard constraints: [Explanation]
- Pros: [Benefits]
- Cons: [Drawbacks]

**Option B: [Name]**
- Approach: [Description]
- How it satisfies the hard constraints: [Explanation]
- Pros: [Benefits]
- Cons: [Drawbacks]

**Option C: [Name]**
- Approach: [Description]
- How it satisfies the hard constraints: [Explanation]
- Pros: [Benefits]
- Cons: [Drawbacks]

### Cross-Domain Insights
- From [Field 1]: [Applicable concept]
- From [Field 2]: [Applicable concept]

### Constraints the Leading Option Breaks, and the Price
| Constraint broken | Class | Who could change it | Cost of breaking it | What breaking it buys | Keep or break |
|---|---|---|---|---|---|
| [X] | [Binding / Soft] | [Who] | [Cost with source; "price unconfirmed" and a query if the clause is unread] | [Gain] | [Keep / Break / Waits on Qn] |

### Recommended Solution
**[Option X, with the kept constraints restored]** because [reasoning]

- **Assumes changed:** [constraint], agreed by [who], at a cost of [what]
- **If not changed:** [fallback]

### Comparison to Current Approach

| Aspect | Current | Reconstructed | Delta |
|--------|---------|---------------|-------|
| Complexity | [X] | [Y] | [Simpler/Same/More] |
| Cost | [X, with source] | [Y, with source or a query] | [Lower/Same/Higher] |
| Performance | [X] | [Y] | [Better/Same/Worse] |
| Flexibility | [X] | [Y] | [More/Same/Less] |

### What We're Eliminating
- [Thing that wasn't fundamental]
- [Complexity from soft constraints]

### What We're Adding
- [New approach from first principles]
- [Cross-domain technique]

### Implementation Path
1. [First step, which is usually getting agreement on the constraints marked Break]
2. [Second step]
3. [Third step]

### Open Queries
- [Q1: ...]
```

---

## Example: Reconstructing "File Storage System"

Every figure in this example is invented for illustration. In a real analysis each figure carries its source, and each cost you do not have is a query.

### Hard Constraints
1. Must durably persist bytes (physics: data must survive power loss)
2. Must be retrievable by identifier (math: need addressing scheme)
3. Total volume is 40 GB and grew 5 GB last year (measured: storage report)

### Set Aside, To Be Priced
- Binding: the largest customer's contract requires that its files be held in two separate locations
- Soft: "we use the object storage service for everything" (team convention)
- Soft: files are served through a CDN (a choice made at launch)

### Function to Optimize
"Durably store and retrieve files for a web application"

### Blank Slate Solutions

**Option A: Object storage**
- Approach: Flat namespace, HTTP API, eventual consistency
- Satisfies the hard constraints: Yes - durable, addressable, far more capacity than the volume needs
- Pros: Scales without attention, no servers to manage
- Cons: Latency, eventual consistency

**Option B: SQLite + Backups**
- Approach: Single file database, blob storage, periodic backup to a second location
- Satisfies the hard constraints: Yes - durable (with backups), addressable (by key), holds the measured volume
- Pros: Simple, single file, ACID, fast reads
- Cons: Single machine limit, backup complexity

**Option C: Content-Addressed Storage**
- Approach: Hash-based addressing, deduplication, distributed
- Satisfies the hard constraints: Yes - immutable = durable, hash = address, scales horizontally
- Pros: Deduplication, integrity verification, cacheable everywhere
- Cons: More complex, no in-place updates

### Cross-Domain Insights
- From Git: Content-addressed storage is brilliant for integrity
- From CDNs: Edge caching solves latency, not origin storage
- From Databases: Sometimes ACID matters more than scale

### Constraints the Leading Option (B) Breaks, and the Price
| Constraint broken | Class | Who could change it | Cost of breaking it | What breaking it buys | Keep or break |
|---|---|---|---|---|---|
| Customer files held in two separate locations | Binding | The customer, by amending the contract | Breach of contract; `[Q1: what remedy does the clause give the customer?]` | Nothing: a nightly backup already exists in the design | **Keep.** Change the backup from nightly to continuous replication to a second location, so the clause is met at all times |
| "Object storage for everything" | Soft | The engineering lead | One migration of 40 GB and the team's time to learn a new backup routine | Two fewer services to run | Break |
| Files served through a CDN | Soft | The engineering lead | Slower downloads for distant users; `[Q2: what share of users are far from the server?]` | One fewer service | Break, pending Q2 |

### Recommended Solution
**Option B (SQLite), with continuous replication to a second location**

Why: the measured volume fits on one machine with room for years of growth at the measured rate, and one file is simpler to run than three services. The contract clause is kept, at the price of replication in place of a nightly backup.

- **Assumes changed:** the team convention on object storage (the engineering lead agrees; cost is one migration) and the CDN (the engineering lead agrees; waits on Q2).
- **Assumes not changed:** the two-location clause. The customer was not asked to waive it, because keeping it is cheap.
- **If not changed:** if the engineering lead keeps the convention, the current approach stands and the saving is not taken.

### Comparison to Current Approach

| Aspect | Current (object storage + CDN) | Reconstructed (SQLite + replication) | Delta |
|--------|-------------------|------------------------|-------|
| Complexity | High (3 services) | Low (1 file, 1 replica) | Simpler |
| Cost (illustrative) | $500/mo | $30/mo | Lower |
| Performance (illustrative) | 50ms p50 | 1ms p50 near the server; unknown far from it (Q2) | Better near, unknown far |
| Flexibility | High | Medium | Slightly less |

### What We're Eliminating
- Object storage configuration and access-policy complexity
- CDN setup and cache invalidation logic
- Network latency for every file operation

### What We're Adding
- Continuous replication to a second location
- Monitoring for file size approaching limits
- Migration path document for when the measured volume nears the limit

### Open Queries
- Q1: what remedy does the two-location clause give the customer? (Needed only if the clause is ever at risk.)
- Q2: what share of users are far from the server?

---

## Common Reconstruction Patterns

### Pattern: "Do We Even Need This?"
Often the reconstructed solution eliminates entire components:
- "We need a message queue" → Direct function calls work fine at our scale
- "We need Kubernetes" → A single server handles our load
- "We need a SPA framework" → Server-rendered HTML is simpler and faster

### Pattern: "Different Technology, Same Function"
The function stays, but the form changes completely:
- "Web app" → "CLI tool" (if users are technical)
- "Mobile app" → "PWA" (if native features aren't needed)
- "Custom solution" → "Spreadsheet" (if that is sufficient)

### Pattern: "Combine Steps"
Removing soft constraints often allows combining what were separate steps:
- "Microservices" → "Modular monolith" (one deployment, multiple modules)
- "ETL pipeline" → "Query on read" (if data volume permits)
- "Async workflow" → "Synchronous" (if latency isn't critical)

Each pattern removes something a person chose. Check in Step 6 whether a contract or a compliance duty stands behind the choice before removing it.

---

## Integration Notes

**Full first principles flow**: Deconstruct lists the parts, Challenge classifies the constraints, Reconstruct builds the solution and prices what it breaks.

**Standalone use**: Reconstruct can run directly when the constraints are already known. Ask for the class of each one first (Step 1), since the pricing step depends on it.
