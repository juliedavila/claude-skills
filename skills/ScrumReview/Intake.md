# Intake: Reading the Package

Read everything in the package before judging any of it, then build the process map and the event cost table. The review is only as good as the read, and a process review lives on the gap between what the documents say and what the data shows.

## Reading each artifact type

| Artifact | How to read it |
|---|---|
| Markdown, text, wiki or Confluence export, working agreement, team charter | Read directly. Note each rule the document sets (who attends, what a status means, what a field is for) with its section, so the ledger can cite it. |
| Jira CSV export | Run `Tools/jira_profile.ts` on it (see "Running the tools"). Read the profile, not the raw rows. Cite figures as `profile: <section>`. If the export is very large, the profile is enough; open raw rows only to check a surprising figure. |
| Jira screenshots: workflow diagram, board columns, field configuration, screen schemes, issue type list | Read with the Read tool. Transcribe every status, transition, required field and issue type into the process map. A workflow screenshot often shows approval transitions and statuses no document mentions. |
| Jira workflow XML, or JSON from the Jira API | Read directly. List statuses, transitions with their conditions and validators, and required fields. If it is the issue search JSON rather than configuration, ask for the CSV export instead or profile what you can by hand. |
| Calendar: `.ics` export, screenshot or a list of recurring meetings | List every recurring meeting the team attends: name, length, frequency, attendees by role. This feeds the event cost table. |
| Sprint reports, burndown or velocity charts, dashboards | Read with the Read tool. Note what each chart is used for and who looks at it, if the package says. A chart with no stated reader is a ledger entry marked "ask". |
| PDF or deck | Read with the Read tool, in page ranges of at most 20, to the end. Decks hide the real rules in speaker notes: for `.pptx`, run `Tools/extract.ts` as well. |
| `.docx` | Run `Tools/extract.ts` on it. |
| Links (Confluence, Jira, Google Docs, Notion) | Use whatever connector is available. If none can reach it, ask for an export. Never review from a title. |

## Running the tools

Both tools sit in this skill's own `Tools` folder, the folder beside this file. The working directory is the user's, so run them by the absolute path of this skill's folder:

```
bun <absolute path of this skill's folder>/Tools/jira_profile.ts export.csv
bun <absolute path of this skill's folder>/Tools/extract.ts deck.pptx
```

`jira_profile.ts` takes an optional `--today YYYY-MM-DD` for the age figures (default: today) and `--stale N` for the days after which an open item counts as stale (default: 90). It never prints per-person figures and never prints ticket titles.

Both need Bun; `extract.ts` also needs `unzip`. Without Bun, profile the CSV with whatever is available (a short Python script, or a spreadsheet) for the same figures, and say in the review header how it was done. Without Bun for `extract.ts`, `unzip -p deck.pptx 'ppt/slides/*.xml' 'ppt/notesSlides/*.xml'` prints the raw XML; the text sits inside `<a:t>` tags. Say in the review that the text was read from raw XML.

**What a Jira export can and cannot show.** A standard CSV export holds each issue's current state, its Sprint history (one Sprint column per Sprint it was in), creation and resolution dates, and its fields. It does not hold the status history, so time in each status, flow efficiency and wait time cannot be computed from it. Say so, and ask for a status-history export or a cumulative flow chart if a finding depends on them.

## The process map

Before any lens, write a short map. It becomes the second section of the review, after the Overall read.

1. **What it says it is.** Scrum, Kanban, a hybrid, a scaled framework, or no name. Quote where it says so.
2. **Who.** Number of teams and people, if known. Who holds the Product Owner and Scrum Master accountabilities, by role, and whether one person holds both or one PO spans several teams. Who else attends team events.
3. **The cadence.** Sprint length, or none. Release frequency, if known.
4. **Goals.** Is there a Product Goal? Do Sprints have a Sprint Goal, and where is it written? What does "done" mean, and where is that written?
5. **The tracker.** Issue types and hierarchy (initiative, epic, story, sub-task); statuses in order; transitions that need an approval; required fields; estimation fields. From the profile: how many fields are filled on almost every issue, and how many almost never.
6. **The events.** Every recurring meeting, mapped to the Scrum event it serves or marked "none".
7. **The numbers reported upward.** What leaves the team (velocity, points, burndown, percent complete, dates), to whom, and how often.
8. **Constraints.** Regulation, audit, a mandated tool configuration, a portfolio process the team does not control. Take them as given unless they contradict each other.
9. **The problem the process solves.** In its owners' terms. If no artifact says, write the most plausible reading and mark it inferred.
10. **Gaps.** What a reviewer would expect and cannot find. These become questions.

## The event cost table

Build it from the calendar and the documents. One row per recurring meeting the team attends.

| Meeting | Maps to | Length × frequency | Per-person hours per Sprint | Attendees by role | Guide timebox for this Sprint length |
|---|---|---|---|---|---|

Scale the Guide's one-month maxima to the Sprint length for comparison only: for a two-week Sprint, that is about 4 hours of Planning, 2 of Review and 1.5 of Retrospective. The Guide says shorter Sprints usually take shorter events; it does not fix the scaled figure, so an overrun is a question about why, not a violation.

Total the per-person hours per Sprint and state them as a share of the Sprint's working hours. Add meetings that map to no Scrum event in their own subtotal. This table is the evidence for most Lens 3 and Lens 9 findings.

## Multi-artifact packages

- When a document and the evidence of practice (calendar, export, screenshots) disagree, the evidence wins and the gap is a finding. Name both citations.
- Cite as `charter §Daily Scrum`, `workflow screenshot`, `profile: carry-over`, `calendar: Sprint Review`, `deck s7 notes`. For a Markdown file, cite the heading plus the line: `§Definition of Done, L22`.
- A contradiction about something the team is held to (what done means, who decides priority, what is reported upward) is High severity: different people are working to different rules.
