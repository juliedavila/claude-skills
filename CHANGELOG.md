# Changelog

Versions follow [Semantic Versioning](https://semver.org), with the rule it allows before 1.0:

- A **minor** version (0.8.0 to 0.9.0) adds a skill or a workflow, or changes what a skill does or
  which requests it takes. An entry that does the second is marked **Changes behaviour** and says
  what to expect.
- A **patch** version (0.8.0 to 0.8.1) fixes text, tooling or documentation and never changes what
  a skill returns or when it loads.

A plugin user receives a release only when the version in `.claude-plugin/plugin.json` changes,
so every change under `skills/` ships with a version bump. `scripts/check.ts` enforces that.

## 0.10.0 - 2026-12-07

- New skill **ScrumReview**: an audit of how a team or group plans, tracks and inspects its work,
  against the Agile Manifesto, the 2020 Scrum Guide and, as an optional companion, the Scrum Guide
  Expansion Pack. Ten lenses cover empiricism and purpose, goals and commitments, events,
  accountabilities, work items and the tracker, estimation and forecasting, measurement, done and
  flow, the cost of process, and change and the customer. Every review includes an alignment table
  against each Guide element and Manifesto principle, an event cost table, and a practice ledger that
  marks every meeting, status, field, approval and report keep, change, cut or ask. The anti-pattern
  mechanisms draw on Bryan Finster and Andrea Laforgia, and the lenses say where they disagree.
  `Canon.md` maps every Guide element and Manifesto principle to its lens. The review checks
  scrumguides.org for a newer edition before it starts.
- ScrumReview is **async-first** by default: every recurring meeting gets a sync-or-async test and
  an async alternative in the ledger, and an async event that still meets its purpose counts as
  Adapted. The stance can be set to neutral or live-first, and the review states its tension with
  Manifesto principle 6.
- ScrumReview reads Jira through a connector or MCP server when one is available, read only,
  saving results to files and profiling them, and falls back to a CSV export.
- `ScrumReview/Tools/jira_profile.ts` profiles Jira data from a CSV export or saved connector or
  REST JSON: issue types, statuses, field use, Sprint carry-over, age of open items, lead time,
  weekly throughput, estimate use, and time in each status when the changelog is present. It prints
  nothing per person and no ticket titles.
- **Changes behaviour.** A request to review a team's Scrum process, Jira practice or ceremonies now
  loads ScrumReview where it could have loaded DeliveryReview. DeliveryReview keeps proposals that
  change pipelines, platforms and release. PanelReview seats ScrumReview in the substance layer for a
  team's working process.
- The `extract.ts` header now names all five skills that carry a copy.

## 0.9.0 - 2026-11-29

- New skill **PrinciplesReview**: a critical review of a document against Ray Dalio's *Principles:
  Life and Work*. Fourteen lenses fold the five Life Principles and sixteen Work Principles into
  questions a document can answer: nine core lenses, and five for meeting records, hiring and
  pay, assessments of people, personal writing and arguments from economic cycles. `Coverage.md`
  maps each of the 139 numbered principles to its lens, checked against the book's own tables. Each lens states where it stops applying, and every review ends with
  a section on where the principles do not fit the case. It loads only when a request names Dalio
  or asks whether work is principled, so no existing request changes owner.

## 0.8.1 - 2026-11-29

- The README gains an **Updating** section: how to update each kind of install, how to turn on
  auto-update for the plugin, and how to hold a version or go back to one.
- This file states what a minor and a patch version may change, and marks entries that change
  behaviour.
- `scripts/check.ts` fails when anything under `skills/` has changed since the last tag and the
  version has not, and when the current version has no entry here.
- `scripts/release.ts` tags a version and publishes its entry from this file as a GitHub Release.

## 0.8.0 - 2026-11-28

**Changes behaviour.** Every description was rewritten, so some requests now load a different
skill than before: see "One owner for each common request" below. RedTeam's default is now eight
agents where it was 32. RootCauseAnalysis and SystemsThinking run in the conversation where they
used to run in a separate context. The Dalio skills, RootCauseAnalysis and FirstPrinciples return
open questions where they used to fill in missing facts.

An audit of all fifteen skills for fit and architecture, and the fixes it led to. Seven reviewers
read every file and logged 105 findings, which folded into nineteen fixes. All nineteen are in this
release.

**What changes for you**

- **Every skill that writes for you asks instead of inventing.** The three Dalio skills,
  RootCauseAnalysis and FirstPrinciples now state back what they were given and put a visible
  query where a fact is missing. RootCauseAnalysis marks each cause as observed or as a hypothesis
  with the evidence that would confirm it.
- **One owner for each common request.** All fifteen descriptions were rewritten so each boundary
  is stated on both sides in words a user types. A deck's argument goes to SlidePartner and its
  visuals to VisualizeReview. An approval request with no format named starts in WritingPartner.
  RootCauseAnalysis investigates and writes the engineering record of an incident, and
  DalioDiagnosisPrinciples writes the leadership version from it. The same failure repeating goes
  to RootCauseAnalysis; different failures from one area go to SystemsThinking.
- **RedTeam is reworked.** It runs at three sizes: Solo with no subagents, a Panel of eight by
  default, and the Full roster of 32 only on request and after a cost notice. Its output now ends
  in weaknesses ranked by consequence, each with a fix or a mitigation. Agreement between
  perspectives is reported as confidence and no longer decides severity.
- **PanelReview's merge fits the reviewers it seats.** Merge.md carries a field-by-field table of
  what each reviewer type returns and a severity crosswalk. The brief names the mode each reviewer
  runs, gives it the skill's path, and carries the output format for the Dalio checklist seat. The
  panel now confirms every reviewer can read each file and gets a rendered view of Office files
  before launch, pauses before a panel nobody asked for, and has a written procedure for hosts
  without subagents. SlidePartner is seated for decks, with a place for its verdict and storyline.
- **FirstPrinciples prices what it breaks.** Constraints fall into four classes (hard, binding,
  soft, assumption), and before any recommendation the analysis lists each binding or soft
  constraint the solution breaks, who could change it and what breaking it costs.
- **RootCauseAnalysis and SystemsThinking no longer run in a forked context.** SystemsThinking takes
  one position on interventions: it ends by saying where to act.
- **The three review skills.** Review is the default for one file and Quick runs only when asked.
  The Quick workflow has a step that applies the lenses it picks. The extraction tool is one
  identical file in all three, with three bugs fixed. VisualizeReview states its fixed-template
  rule once.
- **SlidePartner** gains rules for a deck talked through at a table, a stop rule that agrees with
  its worked example, and a lighter main file.
- **WritingPartner** gains a size test and fallbacks for its hand-off to the Dalio skills, examples
  that obey its own rule about invented facts, and a default place for voice profiles.
- **DalioDecisionMemo** puts the recommendation first, names roles in place of labels that rank
  the people in the room, and records a response to each dissent. The decision roles are credited
  to their source. Each Dalio skill has a sources note and says it is an adaptation.
- **BitterPillEngineering's** quick check reports every verdict the skill defines.
  **LearningConditions** says where its records live and drops material that instructed nothing.

**Housekeeping**

- No skill depends on one you do not have. Every skill outside this repository is named only as
  "if installed", with what to do without it, and `scripts/check.ts` now fails on any other mention.
- `scripts/check.ts` also fails when a description passes 1,300 characters.
- Leftovers from a private setup are removed, and examples are generic.
- Attributions were checked. Several were corrected or softened, and claims with no source were
  removed. Two examples lost figures that could not be confirmed.
- The README groups the skills and says how they fit together. NOTICE lists all fifteen.

**How it was tested.** After the fixes, a trigger test on the descriptions reached one clear skill
for 40 of 45 aimed requests, against 30 before, and the remaining ties were then reworded. Three
packages traced through PanelReview needed 5, 4 and 4 guesses, against 12, 7 and 8. Six skills were
followed literally by a reader who had not seen them, and none stated an invented fact. A model
from a second vendor reviewed the whole change. RedTeam was run live at its
Panel size on one idea: all eight agents returned in the set format, and every weakness carried a
consequence, a fix and a stated basis. Limits: no PanelReview panel was run live, RedTeam's Full
size was not run, and the trigger test was a reviewer's judgment from the descriptions.

## 0.7.0 - 2026-11-28

- **SlidePartner** gains a fifth mode, Hand-off. It passes an agreed slide spec to whatever builds
  the file (a slide skill, a deck artifact type, a connector, a script) as a self-contained build
  brief with ten rules for the builder, offers the same content as JSON for scripted builders, and
  then checks the built deck against the brief: count and order, titles, words, queries, visuals
  and fit, and whether each slide stands alone.
- A fresh agent tested the hand-off end to end by building a .pptx from the worked example. The
  first build added one axis value that was not in the brief and let a table run over a source
  line. Text extraction caught the first and only a rendered view caught the second, so the check
  now requires a rendered view for overlap and says so when none was available. Fourteen usability
  notes from that run and seven findings from a second model were fixed before release.

## 0.6.0 - 2026-11-25

- Added **SlidePartner**: a partner for working out how a slide deck should carry its content before
  any slide is built. It settles the medium (presented live, read alone, or both) and the purpose
  (a debrief or a decision), writes the deck as an ordered list of claim titles, and renders it for
  the medium. Four modes: Storyline, Slides (a slide-by-slide spec), Critique (a fixed rubric) and
  Convert. Nine storyline patterns, a checklist of what a speaker supplies that a reading deck must
  print, and six checks that keep persuasion honest.
- The skill rests on a graded evidence file: about ninety sources, each rule marked strong,
  experimental, consensus, contested or untested, with a folklore table and a list of what nobody
  has tested. Every DOI was resolved against Crossref before release.
- PanelReview routes a deck to the SlidePartner critique at the structure layer.
- A cold run by a fresh agent across all four modes logged twenty-six usability seams, and two
  independent reads by a second model found thirteen contradictions and overclaims. All were fixed
  before release, among them a title rule that had no room for question slides, a rubric that could
  flag a debrief for having no decision, and a pre-read followed by a meeting treated as one deck.

## 0.5.0 - 2026-11-09

- Added **PanelReview**: runs several review skills over one package as parallel seats, each in a
  fresh context, and merges their findings into one ranked review. Routing by package type, an
  identical facts brief for every seat, duplicates folded by citation, a stated precedence for
  conflicts (substance over structure over visuals over prose), and an order of work. Panel and Quick
  workflows, with a serial fallback where the host cannot start subagents.

## 0.4.0 - 2026-11-09

- Added **VisualizeReview**: a review of the visual layer of anything made for human eyes (decks,
  documents, pages, dashboards). Nine lenses from message and form fit through perception, integrity,
  cognitive load, narrative order, layout, diagram semantics and access, with a fixed-template rule
  for what the author cannot change. Missing visuals are findings, each with a sketch (Mermaid or a
  text layout) from a Sketches reference. The extractor gains `--inventory`, a per-slide or
  per-section count of pictures, charts, diagrams, tables and words for `.pptx` and `.docx`, and of
  figures, tables, callouts and code blocks per section for Markdown and HTML.
- A cold run against a public research brief found seventeen seams in the first draft, fixed before
  release: table and callout questions in the lenses, a Markdown inventory, the sketch cap rule, and
  a severity wording that contradicted Quick in all three review skills.

## 0.3.1 - 2026-11-09

- Prompt audit of all twelve skills. Descriptions trimmed under the listing cutoff (ResilienceReview
  was being truncated); thinker rosters moved out of descriptions and into the lens files.
- FirstPrinciples, RedTeam, RootCauseAnalysis and SystemsThinking bodies deduplicated: one
  statement of each method, one routing table, merged gotchas, stale date stamps and leftover
  notification lines removed. Attributions made precise (first principles predates its popularizer;
  the Five Whys credit is stated as contested; named works replace "tradition").
- BitterPillEngineering no longer names one harness's settings keys; LearningConditions treats the
  companion Internalize skill as optional.
- WritingPartner keeps every rule and template; the research sentences behind the rules now live
  only in References/evidence.md, which already carried them with sources.

## 0.3.0 - 2026-11-09

- Added **ResilienceReview**: a safety-science and resilience-engineering review of designs,
  architectures, operating models and defect or vulnerability programs. Nine lenses with the defect
  lifecycle as a first-class lens, an optional escape-point field on defect findings, two workflows
  (Review, Quick) and the same `.pptx`/`.docx` extractor as DeliveryReview.
- DeliveryReview now points its production lens at ResilienceReview for proposals whose subject is
  failure, recovery or defect handling.
- Both review skills: the Quick workflow now loads the finding rules, delivers its map, has its own
  chat skeleton with a lenses-applied line, and no longer conflicts with the format file over writing
  a file. Intake gains a README row, a citation convention for plain Markdown and a rule for dateless
  artifacts. Found by a cold run of ResilienceReview against a public README.

## 0.2.0 - 2026-11-09

- Added **DeliveryReview**: a lean and agile review of proposals that change how software is
  built, shipped or run. Two workflows (Review, Quick), nine lenses, a `.pptx`/`.docx` extractor.
- Added **WritingPartner**: drafting, critiquing and editing business writing, with a rubric,
  voice profile and reviewer prompts in its References.
- Added **DalioDecisionMemo**, **DalioStrategyAnalysis** and **DalioDiagnosisPrinciples**, moved here
  from a separate Dalio writing-skills repo.
- Skills can now be authored in this repo directly. The port script refuses to overwrite one from
  a private copy, and the install script links it back into the local config dir.

## 0.1.0 - 2026-11-04

- Initial public release: FirstPrinciples, RedTeam, SystemsThinking, RootCauseAnalysis,
  BitterPillEngineering, LearningConditions. Port, check and install scripts; leak guard with
  built-in patterns plus an out-of-repo personal denylist; pre-commit hook.
