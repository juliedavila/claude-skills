# Canon: The Standard and Where Each Part Is Checked

This file holds what the review judges against and which lens in `Lenses.md` carries each element. Read it in full for the Review workflow; the Quick workflow reads only the rows for its three lenses. The alignment table in `ReviewFormat.md` is built from the rows here.

Lenses: 1 empiricism and purpose · 2 goals and commitments · 3 events · 4 accountabilities and self-management · 5 work items and the tracker · 6 estimation and forecasting · 7 measurement · 8 done and flow · 9 cost of process · 10 change and the customer.

## 1. The Agile Manifesto (2001)

**The four values.** The authors say that, through doing software development and helping others do it, they have come to value:

| Value | Lens |
|---|---|
| Individuals and interactions over processes and tools | 4, 5, 9 |
| Working software over comprehensive documentation | 8, 5 |
| Customer collaboration over contract negotiation | 10, 2 |
| Responding to change over following a plan | 10, 6 |

"That is, while there is value in the items on the right, we value the items on the left more." The right-hand items are not banned. A finding says when the right-hand item has crowded out the left, not that it exists.

The declaration may be freely copied in any form, but only in its entirety through this notice. © 2001 the Manifesto authors (Beck, Beedle, van Bennekum, Cockburn, Cunningham, Fowler, Grenning, Highsmith, Hunt, Jeffries, Kern, Marick, Martin, Mellor, Schwaber, Sutherland, Thomas). Source: agilemanifesto.org.

**The twelve principles.** Paraphrased; read the original at agilemanifesto.org/principles.html before quoting one.

| No. | Gist | Lens |
|---|---|---|
| P1 | The top priority is satisfying the customer through early and continuous delivery of valuable software. | 8, 10 |
| P2 | Welcome changing requirements, even late, for the customer's advantage. | 10, 2 |
| P3 | Deliver working software frequently, weeks rather than months, the shorter the better. | 8 |
| P4 | Business people and developers work together daily. | 10, 4 |
| P5 | Build around motivated people, give them the environment and support, and trust them. | 4, 7 |
| P6 | Face-to-face conversation is the most efficient and effective way to convey information within a team. Written for co-located teams in 2001; see the async-first stance in `SKILL.md`. | 5, 3, 9 |
| P7 | Working software is the primary measure of progress. | 7, 8 |
| P8 | Sustainable pace: sponsors, developers and users should be able to keep it up indefinitely. | 6, 9 |
| P9 | Continuous attention to technical excellence and good design enhances agility. | 8 |
| P10 | Simplicity, the art of maximizing the amount of work not done, is essential. | 9, 5 |
| P11 | The best architectures, requirements and designs emerge from self-organizing teams. | 4 |
| P12 | At regular intervals the team reflects on how to be more effective, then tunes its behaviour. | 3, 1 |

## 2. The Scrum Guide (November 2020)

By Ken Schwaber and Jeff Sutherland, at scrumguides.org. Gists here are paraphrases. The Guide calls Scrum a lightweight framework, says its framework is immutable, and says that implementing only parts of it is not Scrum.

**Theory and values**

| Element | What the Guide sets | Lens |
|---|---|---|
| Empiricism | Knowledge comes from experience and decisions from what is observed. | 1 |
| Lean thinking | Reduce waste, focus on essentials. | 1, 9 |
| Three pillars | Transparency, inspection, adaptation. Inspection without transparency misleads; inspection without adaptation is pointless. | 1 |
| Five values | Commitment, focus, openness, respect, courage. | 4 |

**The Scrum Team**

| Element | What the Guide sets | Lens |
|---|---|---|
| One team, no sub-teams or hierarchies | One Scrum Master, one Product Owner, Developers; cross-functional and self-managing; typically ten or fewer. | 4 |
| Self-managing | The team decides for itself who does what, when and how. | 4 |
| Developers | Create the Sprint plan (Sprint Backlog), hold quality through the Definition of Done, adapt the plan daily toward the Sprint Goal, hold each other accountable. | 4, 3 |
| Product Owner | Accountable for maximizing value and for managing the Product Backlog: the Product Goal, clear items, ordering, transparency. One person, not a committee. Others may do the work; the PO stays accountable. Those who want to change the backlog convince the PO. | 4, 5 |
| Scrum Master | Accountable for establishing Scrum and the team's effectiveness: coaches self-management, removes impediments, ensures events happen, are positive and keep their timebox; serves the PO and the organization. | 4, 3 |

**The events.** Each event is a formal opportunity to inspect and adapt. Timeboxes are maxima for a one-month Sprint; shorter Sprints usually take shorter events.

| Event | What the Guide sets | Lens |
|---|---|---|
| The Sprint | Fixed length of one month or less; a new one starts right after the last. No changes that endanger the Sprint Goal; quality does not decrease; scope may be clarified and renegotiated with the PO as more is learned. Only the PO can cancel, and only if the Sprint Goal becomes obsolete. | 2, 3, 10 |
| Sprint Planning | Up to 8 hours. Three topics: why this Sprint is valuable (the Sprint Goal), what can be done, and how. | 2, 3 |
| Daily Scrum | 15 minutes, for the Developers, to inspect progress toward the Sprint Goal and adapt the plan; held at the same time and place each working day to reduce complexity. Structure is the Developers' choice. Not the only time they adjust their plan. An async Daily that still meets the purpose every working day is Adapted. | 3 |
| Sprint Review | Up to 4 hours. The team and stakeholders inspect the outcome and decide what to adapt next. A working session; the Guide says it should not be limited to a presentation. | 3, 10 |
| Sprint Retrospective | Up to 3 hours. Plans ways to increase quality and effectiveness; the most impactful improvements are addressed as soon as possible and may go into the next Sprint Backlog. | 3, 1 |
| Refinement | Not an event: an ongoing activity that breaks down and adds detail (description, order, size) to Product Backlog items. | 3, 5 |

**Artifacts and their commitments**

| Artifact | Commitment | What the Guide sets | Lens |
|---|---|---|---|
| Product Backlog | Product Goal | An emergent, ordered list of what is needed; the single source of work. The Product Goal is the long-term objective; the team fulfils or abandons one before taking the next. | 2, 5 |
| Sprint Backlog | Sprint Goal | The Sprint Goal, the items selected, and the plan for delivering them; by and for the Developers, updated through the Sprint. The Sprint Goal is the single objective of the Sprint and gives flexibility on the exact work. | 2, 5 |
| Increment | Definition of Done | A usable step toward the Product Goal. Work that does not meet the Definition of Done is not part of an Increment and returns to the Product Backlog. Several Increments may be made in a Sprint, and delivery need not wait for the Sprint Review. | 8 |

**Forecasting.** The Guide names burn-downs, burn-ups and cumulative flows as practices that may be useful, and says they do not replace empiricism. Lens 6.

## 3. What the Guide leaves out

The Guide does not mention any of the following. Each is a complementary practice: allowed, not required, and judged by Lens 1's purpose test and its cost.

| Practice | Usual lens |
|---|---|
| User stories, acceptance criteria templates, epics, initiatives, themes | 5 |
| Story points, velocity, planning poker, capacity planning by points | 6 |
| Jira or any tool; ticket types, statuses, workflows, required fields, boards | 5, 9 |
| Definition of Ready | 5, 9 |
| The three Daily Scrum questions (removed from the Guide in 2020) | 3 |
| Sprint 0, hardening Sprints, innovation and planning Sprints | 8, 3 |
| Release trains, PI planning, scaling frameworks | 9, 10 |
| Sub-tasks, time logging, percent complete | 5, 7 |
| Status reports, steering committees, RAID logs, change boards | 9 |
| Team-level metrics dashboards | 7 |

A practice listed here that **replaces** a Guide element (a status meeting in place of a Daily Scrum, a velocity commitment in place of a Sprint Goal, a Definition of Ready in place of refinement) is checked against the element it replaced.

## 4. The Scrum Guide Expansion Pack (optional)

By Ralph Jocham, John Coleman and Jeff Sutherland, at scrumexpansion.org; first released June 2025, v2026.1 at the time of writing. It builds on the 2020 Guide and does not replace it. Use these points to sharpen suggestions, never to mark a team non-compliant.

| Addition | Use it for | Lens |
|---|---|---|
| Definition of Outcome Done (observable measures of realized value) alongside Definition of Output Done (the 2020 Definition of Done renamed) | A team that measures only output; a Sprint Review with no evidence of value | 2, 7 |
| The PO is not defined by writing detailed backlog items; owns stakeholder engagement and trade-offs | A PO acting as ticket writer or proxy | 4, 5 |
| The Scrum Master is not a status manager or taskmaster | A Scrum Master who runs reporting or assigns work | 4 |
| Product Developers may include automated agents, with at least one human; accountability stays human | Teams using AI agents in the work; who signs off | 4, 8 |
| Stakeholders and supporters have no accountabilities in the team | Managers or sponsors acting inside team events | 4, 3 |
| Scrum is intentionally incomplete; refinement can be formal or informal; check whether the work is complex or ordered | A process that adds ceremony to ordered, predictable work, or treats complex work as predictable | 1, 9 |
