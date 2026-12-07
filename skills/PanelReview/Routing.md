# Routing: Which Seats a Package Gets

Decide the package type from the artifacts and the user's context, then take the seats from the table. Add or drop seats when the user asks or the package makes it obvious (a deck with no figures still gets VisualizeReview, because missing visuals are its findings; a plain-text policy does not). Record the seats and the reasons in the merged review's header.

The seats sit in four layers, and `Merge.md` uses the layers to settle conflicts. Substance: DeliveryReview, ResilienceReview and ScrumReview. Structure: SlidePartner for a deck, a Dalio structure seat for a document. Visuals: VisualizeReview. Prose: WritingPartner.

| Package type | Seats | What each brings |
|---|---|---|
| Engineering or product proposal that changes how software is built, shipped or run (RFC, design doc, platform or process deck) | DeliveryReview · ResilienceReview · VisualizeReview · WritingPartner (critique) | Flow, batching and feedback · failure, recovery and the defect lifecycle · whether the visuals carry the argument and what is missing · whether the prose reaches its reader |
| System design, architecture, runbook, operating model, defect or vulnerability program | ResilienceReview · VisualizeReview · WritingPartner (critique), plus DeliveryReview when the proposal also changes the path to production | Hazards, blast radius, defects, recovery · diagram semantics and missing figures · prose |
| Research brief, essay, long-form explainer, white paper | VisualizeReview · WritingPartner (critique), plus DeliveryReview or ResilienceReview only when the brief argues for a change in practice | Visual layer and missing figures · reader, register and clarity · substance where there is a proposal inside |
| Decision memo or decision-meeting pre-read, written as a document | Dalio structure seat (DalioDecisionMemo checklist) · WritingPartner (critique) · VisualizeReview, plus a substance seat when the decision is about software delivery or a system | Decider, options as bets, disagreement log, closure · prose · the one visual at the decision point |
| Strategy, plan, recurring status or risk report | Dalio structure seat (DalioStrategyAnalysis checklist) · VisualizeReview · WritingPartner (critique) | Nutshell, machine, archetype, gauges and exhibits · exhibits as visuals · prose |
| Postmortem or diagnosis write-up, operating principles | Dalio structure seat (DalioDiagnosisPrinciples checklist) · ResilienceReview · WritingPartner (critique) | Proximate causes as verbs, root causes as design adjectives · whether the learning changes the system (expect ResilienceReview's learning lens, lens 8, to carry most of it; the seat chooses its own lenses) · prose |
| Team working process: working agreement, team charter, Jira configuration or export, ceremony calendar, agile operating model | ScrumReview · WritingPartner (critique), plus DeliveryReview when it also changes the path to production, and VisualizeReview when it is a deck | Alignment with the Scrum Guide and the Agile Manifesto, cost of each practice, anti-patterns · prose · flow and release where the process reaches them |
| Slide deck: a talk, a pitch, a briefing or a pre-read in slide form | SlidePartner (critique) · VisualizeReview · WritingPartner (critique), plus the substance seats its content calls for (see below) | Whether the argument, its order and its rendering fit the audience and the medium · the visual at the ask and what should be a visual · the words on the slides and in the notes |

## When more than one row fits

Medium and content combine. Work through these in order.

1. **A deck starts from the slide-deck row.** Anything delivered as slides takes SlidePartner, VisualizeReview and WritingPartner, whatever it is about.
2. **Then add substance by content.** Find the row the deck's content matches and add that row's substance seats. A platform or process deck adds DeliveryReview and ResilienceReview. A deck about a system design adds ResilienceReview. A deck about how a team plans, tracks and inspects its work adds ScrumReview. A deck that proposes no change to how software is built or run, or to how a team works, adds none.
3. **One structure seat per panel.** A deck gets SlidePartner and no Dalio structure seat, even when it is a decision pre-read. A document gets the Dalio structure seat its row names and no SlidePartner.
4. **When no substance seat fits.** The substance seats cover software delivery, how systems fail and recover, and how teams plan and inspect their work. A decision about funding, hiring, pricing or anything else outside those has no fitting substance seat. Seat none, tell the user before launch that the merit of the proposal will not be reviewed, and record "substance: not reviewed (no fitting seat)" in the merged header's Layers line. If the user wants the idea itself attacked, RedTeam can run from the parent after the merge, as described below.
5. **Quick takes at most four seats.** When the rules above give five, drop from the bottom of the precedence order: the prose seat first, then visuals. Tell the user which seat was dropped.

## The Dalio structure seat

The three Dalio skills write documents; they do not review them. A structure seat is a reviewer briefed to check the artifact against one Dalio skill's list of required parts, its **Self-check before returning** list and its **Do not** list, citing where each item passes or fails. `Brief.md` carries that seat's own brief, the table of which headings it reads for each document type, and the format and severity scale it writes in, because the Dalio skills have none of their own for a review.

The seat judges a document against the Dalio format. Seat it when the document is in that format or is meant to be: a decision memo, a strategy, or a diagnosis written for leadership. An engineering incident record written in another format (RootCauseAnalysis's Postmortem workflow produces one) would fail the checklist for being a different kind of document. For that, drop the structure seat, say so in the header, and let ResilienceReview and WritingPartner carry the panel. Decide by two signs the document itself shows: who it addresses, and its headings. A document addressed to leadership, or one with the Dalio headings (outcome, how it should have worked, proximate and root causes, design change), gets the seat. A document with a timeline, contributing factors and action items for the team that ran the incident does not. When neither sign is present, do not seat it, and say in the header that the structure layer was not reviewed.

## Skills that never sit on a panel

- **RedTeam** spawns its own agents. When the user wants an adversarial pass as well, run RedTeam from the parent after the merge, on the artifact plus the merged review's "The artifact as the panel read it" section, and append its steelman and counter-argument as a final section.
- **RootCauseAnalysis** investigates an incident that happened; it has no artifact to review. If the package is a postmortem, the Dalio diagnosis seat and ResilienceReview's learning lens cover it.
- **FirstPrinciples, SystemsThinking, BitterPillEngineering, LearningConditions** are thinking tools, not reviews. A user who wants one of them run on the artifact's subject asks for it directly.

## Adding a seat the table does not list

Any skill that reads a package and returns cited findings, through a Review workflow or a Critique mode, can take a seat. Three things have to be written down first: its row in the "What each seat runs" table in `Brief.md` (mode, how it reads, output file), its column in the "What each seat returns" table in `Merge.md` with its severity words mapped to High, Medium and Low, and its layer in the precedence order (substance, structure, visuals, prose).
