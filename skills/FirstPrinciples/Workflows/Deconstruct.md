# Deconstruct Workflow

**Purpose**: Break down any problem, system, or concept into its fundamental constituent parts and irreducible truths.

**When to Use**:
- Starting any first principles analysis
- When a problem seems intractable
- When costs/complexity seem fixed
- When inherited solutions feel wrong but you can't articulate why

---

## Process

### Step 1: Identify the Subject

What are we deconstructing?
- A problem to solve
- A system to understand
- A cost to reduce
- A constraint to examine
- An architecture to evaluate

**Write**: "We are deconstructing: [subject]"

### Step 2: List Stated Components

What does everyone say this is made of?

Ask:
- What are the commonly accepted parts of this?
- What does the market/industry say this includes?
- What would a typical description list?

**Write**: List all stated components without judgment

### Step 3: Go Deeper - Actual Constituents

For each component, ask: "What is THIS actually made of?"

**Key Questions**:
- What are the material/physical constituents?
- What are the actual inputs required?
- What is the minimum viable version of this component?
- If we bought the raw materials, what would they cost?

**Where the numbers come from**: every cost, quantity and usage figure comes from the user, from a document you were given, or from a source you cite. When you have none of these, write a query in its place, such as `[Q1: what do the raw materials cost per unit?]`. Never estimate a figure to fill the line.

**Example - a rocket** (as Elon Musk described his own reasoning in *Wired*, October 2012):
- Stated: a launch vehicle carries the price the market quotes for one
- Deeper: aerospace-grade aluminum alloys, titanium, copper and carbon fiber
- Actual: Musk's account is that the materials came to around 2 percent of the typical price
- Insight: almost all of the price is something other than materials, so it is open to challenge

### Step 4: Identify the Fundamental Truths

What remains when you can't decompose further?

**Fundamental truths are**:
- Laws of nature
- Mathematical facts
- Measured facts about the world, each with its measurement
- The function the thing must perform (Reconstruct carries this as the function to optimize, not as a constraint)

**NOT fundamental truths**:
- Industry best practices
- "How it's always been done"
- Market prices
- Conventional wisdom
- Laws, contracts and compliance duties (people made them; Challenge classes them as binding and Reconstruct prices them)

**Write**: List only the irreducible truths

### Step 5: Map the Gap

Compare stated vs actual:

| Stated Component | Actual Constituents | Gap/Insight |
|------------------|---------------------|-------------|
| [Market view] | [Fundamental parts] | [What we learned] |

---

## Output Template

Use this template when Deconstruct runs alone. Inside a full analysis, the result goes into the single format in `SKILL.md`.

```markdown
## Deconstruction: [Subject]

### What We're Told
[Common description of the subject]

### Stated Components
1. [Component 1]
2. [Component 2]
3. [Component 3]

### Actual Constituents
For each stated component, the fundamental parts:

**[Component 1]**:
- Actual parts: [list]
- Real cost/value: [amount with its source, or a query]
- Insight: [what's different from stated]

**[Component 2]**:
- Actual parts: [list]
- Real cost/value: [amount with its source, or a query]
- Insight: [what's different from stated]

### Fundamental Truths (Irreducible)
1. [Truth 1 - cannot be decomposed further]
2. [Truth 2 - law of nature, mathematics or measured fact]
3. [Truth 3 - the function it must perform]

### Key Gaps Identified
| Stated | Actual | Gap |
|--------|--------|-----|
| [X costs $Y, source] | [Materials cost $Z, source] | [$Y-Z is not fundamental] |

### Implications
- [What this means for our approach]
- [What becomes possible now]

### Open Queries
- [Q1: ...]
```

---

## Example: Deconstructing "Rocket Launch Costs"

The two sourced figures below are Elon Musk's own statements, as reported. Everything else in the example is illustrative reasoning and carries no figure.

### What We're Told
"Launching a rocket to orbit costs tens of millions of dollars because aerospace is expensive"

### Stated Components
1. Rocket vehicle
2. Fuel
3. Launch operations
4. Aerospace-grade engineering

### Actual Constituents

**Rocket Vehicle**:
- Actual parts: Aluminum alloys, titanium, copper, carbon fiber
- Real cost: around 2 percent of the typical price of a rocket (Musk, interviewed by Chris Anderson, *Wired*, October 2012)
- Insight: nearly all of the vehicle's price is something other than materials

**Fuel**:
- Actual parts: Liquid oxygen, RP-1 kerosene
- Real cost: about 0.3 percent of the price of a launch (Musk, reported by Space.com, 2013, speaking of one vehicle)
- Insight: Fuel is a small part of total cost

**Launch Operations**:
- Actual parts: Pad rental, personnel, range safety
- Real cost: `[Q1: what do operations cost per launch, and how much of that is development spread over few flights?]`
- Insight: none until Q1 is answered

**Aerospace-grade Engineering**:
- Actual need: Reliability, not gold-plating
- Real requirement: Physics of reaching orbit
- Insight: "Aerospace-grade" is often convention, not physics

### Fundamental Truths (Irreducible)
1. Must reach orbital velocity (physics)
2. Must survive aerodynamic and thermal loads (physics)
3. Propellant mass ratio governed by the rocket equation (physics)
4. Must carry the payload (the function)

### Key Gaps Identified
| Stated | Actual | Gap |
|--------|--------|-----|
| The vehicle's price | Materials at around 2 percent of it (Musk, *Wired*, 2012) | The other 98 percent or so is not set by materials |
| "Rockets are expensive" | Physics sets the velocity and the mass ratio, not the price | Convention, not constraint |

### Implications
- A rocket could cost far less if it were built up from materials
- "Aerospace-grade" practices should be challenged individually
- Making more of the vehicle yourself is one way to take back the part of the price that is not materials
- This is the reasoning Musk gives for starting SpaceX

### Open Queries
- Q1: what do launch operations cost, and how much of it is amortized development?

---

## Integration Notes

After Deconstruct, the usual next step is one of:
- **Challenge**: classify each constraint as hard, binding, soft or assumption.
- **Reconstruct**: build the simplest solution from the hard constraints and price what it breaks.

RedTeam uses part of this workflow on an argument before it attacks it: Steps 1, 2 and 4, to list what the argument treats as given and what must be true for it to work. It skips Step 3 and Step 5, whose questions about materials and cost do not apply to an argument, and it does not take this workflow's template.
