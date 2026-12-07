# claude-skills

Thinking, analysis and writing skills for [Claude Code](https://docs.claude.com/en/docs/claude-code/overview).
Each skill is a folder with a `SKILL.md` that Claude loads when a request matches its description.

## The skills

**Think: work a problem through**

| Skill | Use it when |
|---|---|
| **FirstPrinciples** | A constraint everyone accepts needs testing, or a problem should be rebuilt from fundamentals. It prices each commitment the rebuilt solution would break. |
| **RootCauseAnalysis** | Something broke, or the same failure keeps happening, and you need to know why. It writes the engineering record of the incident. |
| **SystemsThinking** | Different problems keep coming from the same area, or a fix made things worse. It says where an intervention would change the most. |
| **RedTeam** | An idea, plan or strategy should be attacked hard to find where it breaks. It returns the weaknesses ranked, with a fix for each. |

**Review: get a critique of something that exists**

| Skill | Use it when |
|---|---|
| **DeliveryReview** | A proposal, RFC or plan changes a process, pipeline, platform or team, and you want a lean and agile review of it. |
| **ScrumReview** | A team's working process (Jira projects and workflows, Sprints, events, roles, estimation, team metrics) should be audited against the current Scrum Guide and the Agile Manifesto. It reads Jira through a connector when one is available, leans toward async collaboration, and returns an alignment table, a ledger of every practice marked keep, change, cut or ask (with an async alternative for each meeting), and the anti-patterns ranked with the mechanism behind each. |
| **ResilienceReview** | A new system, architecture or program should be reviewed for how it fails, how its defects get found and fixed, and how it recovers. |
| **VisualizeReview** | A document, page or deck should be reviewed for whether its charts, diagrams, tables and layout carry the claims, and for what should have been a visual. |
| **PanelReview** | A package should be reviewed from several angles at once. The review skills run in separate fresh contexts and their findings merge into one ranked review. |
| **PrinciplesReview** | A memo, proposal, plan, strategy or set of team principles should be assessed against Ray Dalio's Principles. Fourteen lenses cover every numbered principle of the Life and Work Principles: nine for general work and five for meeting records, hiring and pay, assessments of people, personal writing and arguments from economic cycles. The review says where the principles do not fit the case. |
| **BitterPillEngineering** | A prompt, rules file, `CLAUDE.md` or skill has grown and needs auditing for dead weight. |

**Write: make something for a reader**

| Skill | Use it when |
|---|---|
| **WritingPartner** | A piece of workplace writing needs drafting, a critique or an edit. Also where an approval request starts when you have not chosen a format. |
| **SlidePartner** | A deck needs its argument and order worked out before the slides, a review, a conversion between a pre-read and a presented version, or a hand-off to a deck builder. |
| **DalioDecisionMemo** | A standalone document asks someone to make a decision. |
| **DalioStrategyAnalysis** | You are writing a standalone strategy, a landscape analysis, or a recurring status or risk report. |
| **DalioDiagnosisPrinciples** | The causes of a problem are understood and need writing up for leadership, or you are drafting team operating principles. |

**Learn**

| Skill | Use it when |
|---|---|
| **LearningConditions** | You are deciding what in a pile of material deserves real study, or setting up, repairing or checking a study practice. |

## How they fit together

- **One failure or many.** One failure, or the same failure repeating, goes to RootCauseAnalysis. Different failures from the same area, or fixes that backfire, go to SystemsThinking.
- **An incident, start to finish.** RootCauseAnalysis investigates and writes the engineering record. DalioDiagnosisPrinciples turns that into the version leadership reads, or into operating principles.
- **A decision.** With no format chosen, start in WritingPartner. It calls DalioDecisionMemo when a standalone memo is the right form, and SlidePartner takes it when you want slides.
- **A deck.** SlidePartner owns the argument, the order and the titles. VisualizeReview owns whether the charts, diagrams and layout carry the claims. WritingPartner edits the words.
- **A review.** A new system or architecture goes to ResilienceReview. A change to process, pipeline, platform or teams goes to DeliveryReview. How a team plans, tracks and inspects its work, in Jira and in its events, goes to ScrumReview. For several angles at once, PanelReview seats the reviewers that fit the package and merges what they find.
- **Attacking an idea.** RedTeam uses the first two steps of FirstPrinciples to surface an idea's assumptions before it attacks, when that skill is installed.

Every skill that writes for you follows one rule about facts: where a number, a name, a date or a probability is missing, it writes a visible question in its place and never fills it in.

## Install

Several of the review skills, and SlidePartner through them, read `.pptx` and `.docx` files with a small [Bun](https://bun.sh) script, and ScrumReview profiles Jira data with another. Install Bun if you will work with Office files or Jira exports. Everything else needs nothing.

**As a plugin (recommended).** In Claude Code:

```
/plugin marketplace add juliedavila/claude-skills
/plugin install claude-skills@juliedavila-skills
```

Plugin skills are namespaced, so they appear as `claude-skills:RedTeam` and so on.

**Without plugins.** Clone the repo and link the skills into your Claude config directory.
Links follow `git pull`. This route runs on Bun.

```
git clone https://github.com/juliedavila/claude-skills
cd claude-skills
bun scripts/install.ts
```

Pass `--copy` to copy the folders instead of linking them. Pass `--remove` to remove the links
the script created; it does not delete copied folders, so remove those by hand. A copied skill is
not updated when you run the script again.

Plain copying works too: put each folder under `skills/` into the `skills/` folder of your
Claude config directory.

Use one route. Installing as a plugin and also linking the folders lists every skill twice.

## Updating

Each release has a version number, a tag and an entry in [CHANGELOG.md](CHANGELOG.md), and is
published under [Releases](https://github.com/juliedavila/claude-skills/releases). Read the entry
before you update: Claude Code shows no release notes when a plugin changes. An entry that changes
what a skill does, or which requests it takes, is marked **Changes behaviour**.

**Plugin install.** Claude Code does not update a plugin from a marketplace like this one unless
you ask. Either update by hand:

```
/plugin marketplace update juliedavila-skills
/reload-plugins
```

or turn on auto-update once, under `/plugin`, then Marketplaces, then `juliedavila-skills`. With
it on, Claude Code fetches a new version during a session and loads it at the next start or
after `/reload-plugins`.

**Linked install.** Run `git pull` in your clone. The links follow it, and new skills appear
after you run `bun scripts/install.ts` again.

**Copied install.** Nothing updates a copied folder. Delete the copies and run
`bun scripts/install.ts --copy` again, or switch to links.

**Staying on a version, or going back.** Claude Code has no rollback command. To hold a version
with the plugin route, remove the marketplace and add it again at a tag:

```
/plugin marketplace remove juliedavila-skills
/plugin marketplace add juliedavila/claude-skills#v0.7.0
/plugin install claude-skills@juliedavila-skills
```

With a clone, check out the tag: `git checkout v0.7.0`.

## Adding a skill

Most skills are written in a private setup first, then ported here. A skill can also be
authored in this repo directly (DeliveryReview is one); run `bun scripts/install.ts` to link it
into your Claude config directory, and the port script will refuse to overwrite it from there.

1. `bun scripts/port.ts SkillName` copies the skill from `~/.claude/skills` (or `$SKILLS_SOURCE`) <!-- guard:allow -->
   and strips the private-system sections it knows about.
2. Fix whatever it reports by hand. Porting overwrites the repo copy, so make lasting fixes in the
   source skill too, or redo them after each re-port.
3. `bun scripts/check.ts` must pass. It also runs as the pre-commit hook once you set
   `git config core.hooksPath .githooks`.

Skills whose names start with an underscore are private by convention and the port script refuses
them.

## Releasing

1. Bump `version` in `.claude-plugin/plugin.json` and add a `## X.Y.Z - YYYY-MM-DD` entry to
   `CHANGELOG.md`. Mark the entry **Changes behaviour** when a skill returns something different
   or takes different requests. `scripts/check.ts` fails if anything under `skills/` changed
   since the last tag and the version did not.
2. Commit.
3. `bun scripts/release.ts` tags the version, pushes, and publishes the changelog entry as a
   GitHub Release. It needs the GitHub CLI.

## Checks before every commit

`scripts/check.ts` runs three kinds of check.

**Leaks.** It scans every file for secrets, local paths, private addresses, email addresses,
first-person workplace phrasing, and private-system wiring. It also reads a personal term
denylist kept **outside** the repo, at `~/.config/claude-skills/denylist.txt`, because a public <!-- guard:allow -->
list of forbidden words would publish the words. One term per line; `/regex/flags` lines are
regular expressions. Set `SKILLS_DENYLIST` to a colon-separated list of paths to use other files.
Without a denylist the check still runs and warns. Keep one on every machine that commits here.

**Descriptions.** Claude sees every skill's description in every session, and the listing cuts
long ones off. The check fails when a description passes 1,300 characters and prints the total
for the set.

**Skills outside this repo.** A skill that is not in this repo may be named only conditionally,
as in "If the Art skill is installed, use it to render the diagram. If it is not, give the
Mermaid block." The check fails on any other mention, so no skill here depends on one you do not
have.

A line can opt out of one false positive with `guard:allow` in a trailing comment. Never put the
marker inside a code block, where it renders as text.

## License

MIT. See [NOTICE](NOTICE) for the skills adapted from Personal AI Infrastructure.
