# The Ten Lenses

Each lens is a question to put to the process, the signs that it fails the question, strengths worth naming, the sources whose mechanisms back the lens, and where the lens itself stops applying. `Canon.md` shows which Scrum Guide elements and Manifesto principles each lens carries. Apply the lenses that bite and say which ones you skipped and why. A team running Kanban skips the Sprint parts of lenses 2 and 3 and is judged on the rest.

Thinker pages marked **(TD)** have a fuller reading at the Thinker Distillery: `https://juliedavila.github.io/thinker-distillation/thinkers/<slug>/`. Read the page when a finding leans on that thinker and web access is available. Otherwise the summaries here are enough to cite the mechanism; do not quote anyone beyond what this file says.

## Index

The Quick workflow picks three lenses from this list and reads only those. The Review workflow reads the whole file.

1. **Empiricism and purpose.** Does each practice make the work more transparent, inspected or adapted, for the people doing it?
2. **Goals and commitments.** Is the team committed to a goal and a quality bar, or to a list of tickets?
3. **Events.** Does each event do its job within its timebox, for the people it belongs to, and does it need to be live to do it?
4. **Accountabilities and self-management.** Do the people doing the work decide how to do it, with one clear owner of what to do next?
5. **Work items and the tracker.** Does the tracker make the work visible with the least ceremony, or has it become the work?
6. **Estimation and forecasting.** Do estimates help the team plan, and do forecasts rest on data, or on guesses turned into commitments?
7. **Measurement.** Are the numbers about outcomes and the system, or about activity and individuals?
8. **Done and flow.** Does "done" mean usable, and does finished work leave the team in small, frequent steps?
9. **The cost of process.** What does each meeting, field, status and approval cost, who uses its output, and would anyone notice if it stopped?
10. **Change and the customer.** Can the plan change when learning arrives, and do customers or their proxies see working software often?

Lens 9 is the bureaucracy audit. It runs in every Review, because the practice ledger is built from it.

---

## 1. Empiricism and purpose

**Question:** Does each practice make the work more transparent, inspected or adapted, for the people doing it, rather than for an audience outside the team?

**Ask:**
- For each event, artifact and tracker element: which pillar does it serve, who inspects it, and what decision changed the last time they did?
- Is anything inspected without being transparent (a board that does not reflect real work, a burndown fed by estimates nobody revisits)?
- Is anything inspected without adaptation (retrospective actions that never land, reviews that change nothing in the backlog)?
- Is the work complex (outcome uncertain) or ordered (known steps)? Does the process match? Heavy empirical ceremony on routine work, and fixed plans on uncertain work, both miss.

**Smells:** events kept because "Scrum says so" with no stated purpose; dashboards whose only reader is above the team; a retrospective action list that grows every Sprint; the same impediment raised for months; process changed by decree rather than through the retrospective.

**Strengths to name:** a practice the team dropped or changed after inspecting it; a visible impediment log with dates resolved; an event whose output plainly changes the next plan.

**Grounding:**
- The Scrum Guide's theory section: empiricism and lean thinking, with transparency, inspection and adaptation as the pillars; inspection without transparency misleads, and inspection without adaptation is pointless. The Guide says Scrum is purposefully incomplete.
- The Expansion Pack's framing of Scrum for complex work, and its advice to check whether the work at hand is complex or ordered.
- Andrea Laforgia: agile is progressive discovery and learning; the principles are a compass, the framework one way to navigate. In his replies to "AI killed Scrum" arguments, he asks which principle has stopped being true rather than which ceremony people dislike.

**Where this lens breaks:** A practice can serve someone outside the team legitimately: an auditor, a dependent team, a funding decision. That is not theatre if the cost is proportionate and the output is used. The finding is then about cost (Lens 9), not purpose.

---

## 2. Goals and commitments

**Question:** Is the team committed to a goal and a quality bar, with freedom over the exact work, or to a fixed list of tickets?

**Ask:**
- Is there a Product Goal the team can state, and is it one at a time?
- Does each Sprint have a Sprint Goal written where the team sees it daily? Is it an outcome, or "complete tickets ABC-101 to ABC-117"?
- When the team learns mid-Sprint that the plan was wrong, what happens: renegotiate scope with the PO toward the goal, or work late to finish the list?
- Is there a written Definition of Done? Does it say "releasable" or "usable", or stop at "code reviewed"?
- Is "commitment" measured as percent of points completed?
- If outcomes are measured at all, where? (The Expansion Pack's Definition of Outcome Done.)

**Smells:** Sprint Goal fields left empty in Jira; goals that restate the ticket list; "say/do ratio" or "commitment reliability" tracked per Sprint; carry-over treated as failure and hidden by splitting tickets at Sprint end; several unrelated goals per Sprint with no coherence.

**Strengths to name:** a Sprint Goal that names an outcome and a way to tell it was met; scope dropped mid-Sprint to protect the goal; a Definition of Done that includes deployment.

**Grounding:**
- Scrum Guide: the Sprint Goal as the single objective that gives flexibility on the exact work; scope clarified and renegotiated with the PO as more is learned; the Product Goal as the long-term objective, fulfilled or abandoned before the next.
- Andrea Laforgia, "A Sprint Is Not a Contract" (2026): the Sprint is a timebox and the commitment is to the Sprint Goal, not a feature list; scope stays adaptable while the timebox is fixed.
- Expansion Pack: Definition of Outcome Done (observable measures of realized value) beside Definition of Output Done.

**Where this lens breaks:** A team doing mostly unplanned operational work may not be able to form a meaningful Sprint Goal. That is evidence Scrum fits poorly, and Kanban with explicit service classes may fit better; say so rather than demanding a goal.

---

## 3. Events

**Question:** Does each event do its job within its timebox, for the people it belongs to?

**Ask:**
- **Daily Scrum.** Who speaks, and to whom? Is it the Developers re-planning toward the Sprint Goal, or each person reporting status to a manager, PO or Scrum Master? Does it walk the board right to left (finishing work) or go round the room (activity)?
- **Sprint Planning.** Does it produce a goal and a plan, or a list of assigned tickets? How long does it take, and why?
- **Sprint Review.** Do stakeholders attend and inspect working software, and does the backlog change as a result? Or is it a slide demo with no decisions?
- **Retrospective.** Does it produce one or two changes that land next Sprint? Is it safe to raise the real problem, and is it held without managers who assess the attendees?
- **Refinement.** Is it a continuous activity with the people who will do the work, or a long weekly meeting the whole team sits through?
- Which recurring meetings map to no event? What do they add that an event does not?
- **Async first.** For each event, which part needs people at the same time? Status and progress can be written in the tracker or a channel before the meeting; a demo can be recorded; a backlog item can be refined in comments. What is left live (deciding, disagreeing, re-planning together) should be short. Does the event have a written input before and a written output after, so people who miss it lose nothing?

**Smells:** a Daily Scrum over fifteen minutes or with non-developers reporting; the three questions recited by rote; a "Sprint demo" for an audience that never changes the backlog; the Sprint Review treated as the release gate; retrospectives skipped when busy; a separate status meeting, scrum-of-scrums and stakeholder update each repeating the same information; refinement that pre-assigns work.

**Strengths to name:** a Daily that walks the board and ends early; a review where a stakeholder changed priorities on the spot; a retrospective action with an owner and a check date; an async Daily where blockers are raised in writing and swarmed the same hour; decisions written where the team works, so absent people can follow.

**Async patterns to suggest:** the Daily as a written check-in against the Sprint Goal on the board or in a channel, with a live huddle only for blockers; Sprint Planning prepared in writing (a draft goal and candidate items commented on beforehand) with a short live session to agree the goal; Sprint Review with a recorded walkthrough or a staging link stakeholders try on their own time, then live time only for the decisions; refinement in ticket comments, with a call only for items the comments did not settle; a retrospective that collects input in writing first and keeps the live discussion for the one or two topics people chose.

**Grounding:**
- Scrum Guide: purposes and timeboxes of each event; the Daily Scrum is for Developers and its structure is theirs; the Sprint Review is a working session, not just a presentation; the Sprint Review is not a gate to releasing value; refinement is an activity, not an event.
- Expansion Pack: stakeholders and supporters carry no accountabilities inside the team.
- Manifesto P6 (conversation) and P12 (regular reflection and tuning).
- GitLab's handbook on asynchronous work (handbook.gitlab.com): a bias toward async for autonomy, efficiency and inclusion across time zones; written communication complete enough to act on; a single findable source of truth; sync used deliberately, for urgent issues, live troubleshooting, creative brainstorming, relationship building and when async has stalled, with outcomes then written down. <!-- guard:allow -->

**Where this lens breaks:** Async is not free: it trades meeting time for writing time and for slower round trips. A team with no habit of writing, or one in conflict, may get worse before it gets better if every event goes async at once; suggest one event at a time and a check after two Sprints. Timeboxes are maxima, not targets, and a new team may genuinely need longer planning while it learns to slice work. A distributed team across many time zones may run an asynchronous Daily well. Judge by whether the purpose is met.

---

## 4. Accountabilities and self-management

**Question:** Do the people doing the work decide how to do it, with one clear owner of what matters most next?

**Ask:**
- Who orders the backlog? One PO, or a committee, a manager, or whoever escalates loudest? Can stakeholders bypass the PO by going to developers?
- Is the PO empowered to say no, or a proxy who writes tickets for decisions made elsewhere?
- Does the Scrum Master coach and remove impediments, or run reporting, chase updates and assign work?
- Who assigns tickets to people? Does a manager pre-assign during planning?
- Are there sub-teams or a hierarchy inside the team (a lead who approves, a separate QA phase, a "dev team" and a "test team")?
- How many teams share one PO or one Scrum Master, and can they carry that load?

**Smells:** tickets assigned by a manager or lead; a PO who cannot change priorities without a steering group; a Scrum Master measured on velocity; a QA hand-off status in the workflow; individual developers' names on Sprint commitments; one PO for five teams.

**Strengths to name:** developers pull work and swarm; the PO says no in writing and explains why; the Scrum Master's visible output is removed impediments.

**Grounding:**
- Scrum Guide: no sub-teams or hierarchies; self-managing; the PO is one person, not a committee, and people who want to change the backlog convince the PO; the Scrum Master serves team, PO and organization.
- Expansion Pack: the PO is not defined by writing detailed backlog items; the Scrum Master is not a status manager or taskmaster.
- Manifesto P5 (trust motivated people) and P11 (self-organizing teams).
- Andrea Laforgia, "T*D": test-driven, trunk-based and team-focused development (pairing or mobbing), which spread knowledge and make assignment by individual less needed.

**Where this lens breaks:** Regulated work may require named individuals for segregation of duties. That can be met with peer review and an audit trail without a manager assigning work. New teams sometimes need more direction early; the finding is whether direction is shrinking over time.

---

## 5. Work items and the tracker

**Question:** Does the tracker make the work visible to the team with the least ceremony, or has keeping the tracker become work in its own right?

**Ask:**
- How many statuses does the workflow have, and does each one mark a real change of state or a wait the team acts on? Which statuses are queues with no one pulling from them?
- Which transitions need an approval or a field to be filled, and what failure does each prevent?
- How many fields are required, and which are almost never filled (`profile: field use`)? Who reads each one?
- How deep is the hierarchy (initiative, epic, feature, story, sub-task)? Does each level carry decisions, or only roll-up reporting?
- How big are items? Does a story fit in a couple of days, or span the Sprint? How many open items are older than 90 days (`profile: age`)?
- Is the ticket a placeholder for a conversation, or a specification handed over? Who writes it, and does the team see it before planning?
- Is there work the tracker does not show (support, interruptions, meetings, operational toil)? Is there work that exists only in the tracker (stale items nobody will do)?
- Is there a Definition of Ready, and does it work as a checklist or as a gate that sends items back?

**Smells:** ten or more statuses; "Ready for Dev", "Ready for QA", "Ready for Review", "Ready for Release" queues; sub-tasks for every story; time logging required on every issue; a backlog of hundreds of items over a year old; fields required at creation that the creator cannot know; status changes needing a manager; tickets split at Sprint end to "close" points; the board updated just before the Daily; a Definition of Ready that requires all dependencies resolved before work may start.

**Strengths to name:** a workflow of three to five statuses that match how work really moves; small items with acceptance tests written with the PO; a backlog pruned to what will plausibly be done in the next few months; a WIP limit on the board.

**Grounding:**
- Manifesto: individuals and interactions over processes and tools; P6 (conversation); P10 (maximize work not done).
- Scrum Guide: the Product Backlog as an emergent, ordered, transparent list; the Sprint Backlog belongs to the Developers. The Guide names no tool.
- Bryan Finster, "You Don't Need Story Points" (2019) and "Pointless Estimation": slice work so each story can be done in about two days; then on day three the team knows to swarm. His team defined acceptance tests with the PO using behaviour-driven development, which drove story size down and testing up.
- Mike Cohn, "The Dangers of a Definition of Ready" (Mountain Goat Software): a Definition of Ready can act as a bouncer at the Sprint's door; rules such as "all external dependencies resolved" push the team toward sequential, stage-gated work.
- Andrea Laforgia, "Stop Counting Tickets, Start Watching the Work": ticket activity is a poor picture of whether work is going well.

**Where this lens breaks:** Larger organizations need some roll-up across teams, and regulated work needs traceability from requirement to change. The fix is to produce that from data the team already creates (links, commits, deployments), not to remove it. A team with mostly interrupt work may need more statuses for service levels; judge by whether each one is acted on.

---

## 6. Estimation and forecasting

**Question:** Do estimates help the team decide how much to take on, and do forecasts given outside the team rest on data with stated confidence, or on guesses converted into commitments?

**Ask:**
- What is estimated, by whom, how long does it take, and what decision does it change?
- Do story points leave the team? Are they converted to days, used for capacity allocation, normalized across teams, or targeted?
- Does anyone compare velocity between teams, or ask for it to rise?
- How are dates forecast for stakeholders? From throughput history and a range, or from summed estimates and a single date?
- Is a date ever given without a confidence level?
- Would the team plan as well by counting items, if items were kept small?

**Smells:** planning poker taking an hour or more per Sprint; points defined as days or hours; capacity plans that allot points per person for meetings and support; velocity on a leadership dashboard; "velocity should increase 10% this quarter"; points re-estimated after the fact; roadmaps built by summing epic estimates; dates committed a year out.

**Strengths to name:** forecasts from throughput with ranges (for example a Monte Carlo simulation over past item counts); estimation kept to a quick check that an item is small enough; a team that stopped pointing and saw no loss of predictability.

**Grounding:**
- Bryan Finster, "You Don't Need Story Points" and "Liters Are Not a Unit of Distance": velocity is an average of the team's past capacity for its own planning, not productivity; managers normalizing points to compare teams is a staggeringly poor metric; measuring velocity inflates estimates; count completed stories, reduce story size, focus on flow. He relays Ron Jeffries' line that if he invented story points, he is sorry now.
- Andrea Laforgia, "Story Points: The Great Confusion": the agile literature never agreed on what a point measures; "Can We Have It By Christmas?": answer deadline questions with data and confidence levels, not optimism and pressure.
- Daniel Vacanti, *Actionable Agile Metrics for Predictability* (2015) and *When Will It Be Done?* (2020), and Troy Magennis's work on Monte Carlo forecasting: forecast from throughput and cycle-time history as a probability, not from estimates.
- Scrum Guide: forecasting practices may be useful but do not replace empiricism. The Guide does not mention story points or velocity.

**Where this lens breaks:** Some decisions need an up-front estimate (a contract bid, funding a large initiative, a regulatory date). Then a ranged, explicitly uncertain estimate is honest; the finding is about false precision and about using that estimate as a team performance measure afterwards. A team that uses points only inside its own planning, and finds them useful, is not doing harm.

---

## 7. Measurement

**Question:** Are the numbers the process produces about outcomes and the health of the system, used by the people who can change them, or about activity and individuals?

**Ask:**
- List every metric reported. For each: who looks at it, what decision it informs, and whether anyone is rewarded or ranked on it.
- Is any metric computed per person (tickets closed, points delivered, hours logged, commits)?
- Do measures include outcomes (customer or business effect) and delivery health (lead time, deployment frequency, change failure rate, time to restore)?
- Has a metric become a target? What behaviour would game it, and is that behaviour visible?

**Smells:** per-person points or ticket counts; percent complete on stories; Jira time logging to the quarter hour; "team health" scored by velocity stability; metrics that only ever go to people above the team; DORA metrics used to rank teams.

**Strengths to name:** an outcome measure the PO reviews at Sprint Review; delivery measures the team itself watches and acts on; a metric retired because it was gamed or unused.

**Grounding:**
- Andrea Laforgia, "Stop Counting Tickets, Start Watching the Work": tickets closed, points and merged PRs are activity measures that hide a stuck person and invite gaming (Goodhart's law); system metrics such as DORA's describe the system; rating individuals by metrics is destructive. Watch how work flows and how people collaborate instead.
- Bryan Finster, "Metric Mythconceptions": if story points measure a person, that person will produce more points, by splitting or inflating.
- Nicole Forsgren **(TD)** `nicole-forsgren`, Jez Humble **(TD)** `jez-humble` and Gene Kim **(TD)** `gene-kim`, *Accelerate* (2018): the four delivery measures as diagnostics of a system. The finding is correlational; present it as such.
- Manifesto P7: working software is the primary measure of progress.

**Where this lens breaks:** Leaders do need some signal across many teams. Offer system-level measures and outcome measures as the replacement, not silence. Measures required by contract or regulator stay; suggest automating them.

---

## 8. Done and flow

**Question:** Does "done" mean usable by someone, and does finished work leave the team in small, frequent steps rather than in end-of-Sprint batches?

**Ask:**
- Does the Definition of Done include integration, testing and deployment, or does "done" mean "handed to QA" or "merged"?
- Does work pile into the last days of the Sprint? What share of items carry over to a next Sprint (`profile: carry-over`)?
- Are there hardening, stabilization or release Sprints?
- How often does working software reach a user or a production-like environment? Does release wait for the Sprint Review?
- Is there a WIP limit, and does the team swarm on the oldest item?
- Is testing a later phase or part of each item?

**Smells:** "Dev done" and "QA done" as separate statuses; most items closing on the last day; carry-over above a quarter of items; a release cadence slower than the Sprint; a hardening Sprint every few Sprints; long-lived branches; done meaning "PR opened".

**Strengths to name:** items deployed as they finish; a Definition of Done that a stranger could verify; a board that limits WIP and the team visibly respects it.

**Grounding:**
- Scrum Guide: work not meeting the Definition of Done is not part of an Increment; several Increments may be made in a Sprint; the Sprint Review is not a release gate.
- Manifesto P1, P3 and P9.
- Bryan Finster: small stories, swarming when one runs late, and the MinimumCD practices (minimumcd.org), including trunk-based development, daily integration and a pipeline as the only route to production. He reports a team reaching average cycle time under a day from start to production after slicing small and testing first.
- Andrea Laforgia, "T*D": test-driven development, trunk-based development and pairing or mobbing as the practices that make small, frequent delivery possible.
- Kent Beck **(TD)** `kent-beck` and Dave Farley **(TD)** `dave-farley`: small steps and fast feedback as the engine of agility.

**Where this lens breaks:** Some products cannot ship to users continuously (app stores, firmware, regulated releases). "Done" can still mean releasable. When the problem is the pipeline itself rather than the team's process, name DeliveryReview and stop there.

---

## 9. The cost of process

**Question:** What does each meeting, field, status, approval and report cost the team, who uses its output, and would anyone notice if it stopped?

This lens builds the practice ledger. Run the **purpose test** on every practice in the process map:

1. **Purpose.** Which pillar, Guide element or Manifesto principle does it serve? If none, what problem was it introduced to solve, and does that problem still exist?
2. **Consumer.** Who uses the output, and what decision did it change last time?
3. **Cost.** Hours per Sprint (from the event cost table), fields per item, wait time per approval, people involved.
4. **Duplication.** Does another practice already serve the same purpose?
5. **Owner.** Who could remove it: the team, the PO, a manager, a portfolio office, a regulator?
6. **Sync or async.** For a meeting: does its purpose need people at the same time? It does for resolving disagreement or ambiguity, live troubleshooting, a stalled written thread, building trust, and early discovery. It does not for status, progress, announcements, demos people could watch later, or decisions that need input rather than debate. If it does not, name the written form that would replace it and where it would live. For a written practice (a report, a field), ask the reverse only when it is replacing a conversation the team needs.

Mark it **Keep** (purpose served, cost proportionate), **Change** (purpose real, cheaper way exists, including making it async), **Cut** (no consumer or duplicated), or **Ask** (depends on a fact the package does not give).

**Ask also:**
- What share of the Sprint goes to recurring meetings? How much maps to no Scrum event?
- How many approvals sit between "ready" and "in production", and what has each caught?
- Is there a change advisory board for routine changes?
- Is there a scaled overlay (release trains, PI planning, program boards)? What does it add for a group of this size?
- When an exception to the process is requested, how often is it granted?

**Smells:** meeting load over about a fifth of the Sprint; live meetings whose content is a status read-out; decisions made in calls and never written down; people in distant time zones attending outside their working hours; a status meeting, a stand-up, a scrum-of-scrums and a stakeholder sync carrying the same news; a weekly report built by hand from Jira; a CAB reviewing standard changes; a Definition of Ready signed off by someone outside the team; a process nobody can explain the origin of; exceptions so common they are the real process.

**Strengths to name:** a practice retired after the team found no consumer; reports generated from the tracker instead of written; risk-tiered approvals where routine work flows freely.

**Grounding:**
- Manifesto: individuals and interactions over processes and tools; P8 (sustainable pace); P10 (maximize work not done).
- Scrum Guide: lean thinking, reducing waste; Scrum as a lightweight framework, purposefully incomplete.
- Andrea Laforgia, "The Change Advisory Board Must Die": the CAB is a governance relic that hurts delivery performance. *Accelerate* found that approval by an external body correlated with worse lead time, deployment frequency and restore time and not with fewer failed changes; correlational, so present it as such.
- Andrea Laforgia, "Culture Generates Structure Which Generates Culture": as organizations grow, added roles and processes shape behaviour more than the original culture.
- Mary and Tom Poppendieck, *Implementing Lean Software Development* (2006): partially done work, extra processes, handoffs, task switching and delays as waste.
- Will Larson **(TD)** `will-larson`: exception debt, when an organization spends its time granting exceptions to its own policies.

**Where this lens breaks:** Some cost is the price of a real constraint: an audit trail, a safety case, coordination among many teams on one product. Do not mark a mandated control Cut; mark it Change with an automated way to produce its evidence, and name the owner. Coordination overhead rises with the number of teams; a meeting that is waste for one team may be necessary for eight.

---

## 10. Change and the customer

**Question:** Can the plan change when learning arrives, and do customers or their proxies see working software often enough to steer it?

**Ask:**
- Is there a fixed roadmap with dated features a year out? How often does it change, and who can change it?
- Who represents the customer, and how often do developers talk with a user or see usage data?
- Does the Sprint Review include real stakeholders and lead to backlog changes?
- Is a change of plan treated as failure (variance reports, re-baselining ceremonies) or as the process working?
- Do requirements arrive as finished specifications, or as problems to explore?

**Smells:** a roadmap that is a Gantt chart with Sprints drawn on it; change requests needing a form; scope locked at PI planning for twelve weeks; the PO as the only person who ever meets a user; "agile" vocabulary on top of fixed scope, fixed date and fixed cost; status reported as percent complete against a baseline.

**Strengths to name:** roadmaps stated as outcomes and time horizons (now, next, later); a stakeholder who attends Sprint Reviews and changes priorities; developers who watch real usage.

**Grounding:**
- Manifesto: customer collaboration over contract negotiation; responding to change over following a plan; P1, P2 and P4.
- Andrea Laforgia, "A Sad Cultural Gap": organizations that call themselves agile while running waterfall in disguise, keeping fixed roadmaps and deadlines under agile terms; and, in "A Sprint Is Not a Contract", the point that the cadence of formal inspection is not the cadence of collaboration or delivery, so customers can be engaged at any point in a Sprint.
- Daniel Terhorst-North **(TD)** `dan-north`: Deliberate Discovery, where ignorance is the constraint and learning early is the work.

**Where this lens breaks:** Some commitments are fixed from outside: a regulatory date, a contract, a launch event. Then scope is the variable, and the finding is whether the process makes scope trade-offs visible early. Internal platform teams may have engineers as customers; the same lens applies to them.

---

## Where the sources disagree

- **Live versus written.** Manifesto P6 favours face-to-face conversation, and the Scrum Guide holds the Daily Scrum at the same time and place each day. The review's default stance is async-first (see `SKILL.md`). Judge an async event by its purpose: if the Developers still inspect progress toward the Sprint Goal and adapt the plan every working day, an async Daily is Adapted, not Missing. Keep live time where conversation does what writing cannot, and say so in the ledger.

The practitioner sources share the Manifesto but differ on Scrum itself. Show the disagreement when a finding depends on it.

- **Sprints.** Laforgia argues the Sprint is a timebox for formal inspection, not a delivery batch, and that the problems blamed on Sprints come from misunderstanding Scrum. Finster's work favours continuous flow and small items over iteration planning. When a team's Sprints act as delivery batches, both agree on the problem; they differ on whether to fix the Sprint or drop it. Offer the Scrum fix first (deliver continuously within Sprints), and name Kanban as the alternative when the work is mostly flow.
- **Story points.** Finster says teams do not need them. Laforgia documents that no one agrees what they measure. The Guide is silent. A team that uses points privately and finds them useful is not wrong; points crossing the team boundary is where the sources converge.
- **Process versus practice.** Both stress engineering practice (testing first, trunk-based development, pairing) over ceremony. A finding that a team's events are in order but its engineering practice prevents frequent delivery belongs in Lens 8.
