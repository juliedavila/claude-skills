# Adversarial Validation Pattern

Competing proposals are generated from different perspectives, critiqued by one harsh reader, and merged into a single solution. Whether to use this workflow at all is decided in `SKILL.md`, which carries its triggers and its "do not use when" list.

**Size.** With subagents, a run starts two or three proposers and one critic, then a synthesis: at most seven agent runs. Without subagents, use the single-prompt template under "Complete Adversarial Validation Template" and say in the output that one reader wrote every proposal.

## The Three-Round Protocol

### Round 1: Competing Proposals

Launch 2-3 specialized agents to produce competing solutions from different perspectives:

```
<instructions>
ADVERSARIAL VALIDATION - ROUND 1 (COMPETING PROPOSALS):

You are [PERSONA]. Generate your best solution to this problem.

Your perspective emphasizes:
- [Key concern 1]
- [Key concern 2]
- [Key concern 3]

Produce a complete solution that optimizes for YOUR priorities.
Be specific and detailed - this will be compared against other proposals.
</instructions>

[Problem/Task description]
```

**Suggested Persona Combinations:**

**For Architecture Decisions:**
- Engineer (implementation ease, maintainability)
- Architect (scalability, patterns, long-term)
- Security (attack surface, vulnerabilities)

**For Feature Specs:**
- Product (user value, simplicity)
- Engineer (feasibility, complexity)
- QA (testability, edge cases)

**For Content/Writing:**
- Subject Matter Expert (accuracy, depth)
- Audience Representative (clarity, engagement)
- Editor (structure, flow)

### Round 2: Brutal Critique

A critic agent reads ALL proposals and "brutally critiques" each:

```
<instructions>
ADVERSARIAL VALIDATION - ROUND 2 (BRUTAL CRITIQUE):

You are the Harsh Critic. You have received [N] proposals for [problem].

For EACH proposal:

1. **What they got RIGHT:**
   - Acknowledge genuine strengths (be specific)

2. **What they got WRONG:**
   - Identify flaws, gaps, weaknesses
   - Point out what they conveniently ignored
   - Highlight where their perspective blinds them

3. **The Uncomfortable Truth:**
   - What none of them want to hear?
   - What's the real problem they're all dancing around?

4. **If forced to pick one:**
   - Which has the strongest foundation?
   - Why?

Be harsh but fair. The goal is truth, not destruction.
</instructions>

[Proposals from Round 1]
```

### Round 3: Collaborative Synthesis

The original agents read the critique and each proposes a unified solution. If the host's agents cannot talk to each other, write the final synthesis yourself from their Round 3 answers, the proposals and the critique.

```
<instructions>
ADVERSARIAL VALIDATION - ROUND 3 (COLLABORATIVE SYNTHESIS):

You are [PERSONA]. You've seen the Critic's brutal assessment.

Working with your fellow agents, produce a SINGLE UNIFIED solution that:
- Addresses the valid criticisms
- Incorporates the best elements from each proposal
- Resolves the tensions between perspectives
- Acknowledges remaining trade-offs honestly

This is not compromise - it's synthesis. The final output should be BETTER
than any individual proposal, not just a blend.
</instructions>

[Original proposals + Critic's assessment]
```

---

## Complete Adversarial Validation Template

For a single-prompt execution, and for any host without subagents:

```
<instructions>
ADVERSARIAL VALIDATION - FULL PROTOCOL:

ROUND 1 - COMPETING PROPOSALS:
Generate 3 distinct solutions to this problem from different perspectives:

Proposal A (Pragmatist): Prioritizes ease of implementation and quick wins
Proposal B (Idealist): Prioritizes best practices and long-term quality
Proposal C (Skeptic): Prioritizes risk reduction and failure prevention

Each proposal should be complete and defensible.

ROUND 2 - BRUTAL CRITIQUE:
As a harsh but fair critic, evaluate all three proposals:
- What each got right
- What each got wrong
- The uncomfortable truth none addressed
- Which has the strongest foundation

ROUND 3 - COLLABORATIVE SYNTHESIS:
Synthesize the best elements into a single superior solution that:
- Addresses the valid criticisms
- Incorporates strengths from each proposal
- Resolves tensions between perspectives
- Honestly acknowledges remaining trade-offs

OUTPUT:
- Brief summary of the three proposals
- Key critique points
- Final synthesized recommendation with clear rationale
</instructions>

[Problem/Task to validate]
```

---

## Relationship to ParallelAnalysis

- ParallelAnalysis (`ParallelAnalysis.md`) is for depth: it attacks one existing argument from many perspectives and returns ranked weaknesses.
- Adversarial Validation is for synthesis: it produces new content through competition and refinement.

**Combining both:**
1. Use Adversarial Validation to produce the initial solution.
2. If the user wants it stress-tested, run ParallelAnalysis on the synthesized result, at the size its Step 0 selects.
3. Iterate if a Fatal weakness is found.

---

## Quality Signals

**Good Adversarial Validation:**
- Each proposal represents its perspective at full strength (no strawmen)
- Critic finds flaws that would change the decision
- Synthesis is demonstrably better than any individual proposal
- Trade-offs are honestly acknowledged
- Final output withstands scrutiny

**Bad Signs:**
- Proposals are too similar (not enough diversity)
- Critic is too gentle or too destructive
- "Synthesis" is just one proposal with minor tweaks
- Trade-offs are handwaved away
- Adversarial process feels performative

---

## Example: API Design Decision

**Problem:** "Design authentication flow for our new API"

**Round 1 Proposals:**

**Proposal A (Pragmatist):** JWT with 24-hour expiry, refresh tokens, standard claims. Quick to implement, well-understood pattern.

**Proposal B (Idealist):** OAuth 2.0 with PKCE, short-lived access tokens (15 min), secure token storage, audit logging. Industry best practice.

**Proposal C (Skeptic):** API keys with rate limiting, IP allowlisting, manual rotation. Minimal attack surface, easy to revoke.

**Round 2 Critique:**

- A is fast but JWT secrets are hard to rotate, 24h is too long
- B is gold standard but massive implementation overhead for current team size
- C is secure but doesn't scale to public API use case

Uncomfortable truth: None addressed the question of "what happens when we NEED to revoke all tokens immediately?"

**Round 3 Synthesis:**

Start with A's JWT approach (pragmatic), add B's short-lived tokens (15 min) and audit logging (security), implement C's emergency revocation list (skeptic's concern). Defer full OAuth until public API launch.

---

## Key Principles

1. **Genuine competition** - Proposals must represent real alternatives, not strawmen
2. **Brutal but fair critique** - Find real flaws, acknowledge real strengths
3. **Synthesis > Compromise** - The goal is BETTER, not BLENDED
4. **Honest trade-offs** - Don't pretend tensions are fully resolved
5. **No forced winner** - If no synthesis is clearly superior, say so

---

**Principle:** Adversarial Validation is for decisions where quality matters more than speed. The list of cases where it should not run is in `SKILL.md`, because that is where the choice is made.

---

**Related workflow:** `ParallelAnalysis.md`, for stress-testing an existing argument.

