# Review Workflow (default)

Full review of a team's or group's working process across the applicable lenses, with the alignment table and the practice ledger.

## Steps

1. **Check the canon.** Per `SKILL.md`, "Check the canon is current". Note the editions for the header.

2. **Collect the package.** List every artifact the user gave or linked. If a link cannot be reached, say so and continue; do not stop over one missing artifact unless it is the only description of the process.

3. **Read everything.** Follow `Intake.md` for each artifact type. If a Jira connector is available, pull the data through it as `Intake.md` says, read only, and save it to files. Run `Tools/jira_profile.ts` on the Jira data (connector JSON or CSV) and `Tools/extract.ts` on any `.pptx` or `.docx`. Note citations as you go; do not judge yet.

4. **Write the process map and the event cost table.** Per `Intake.md`. Mark every inference. If the problem the process solves is unclear, write the most plausible reading and make it the first question.

5. **Steelman.** Two or three sentences stating the strongest fair case for the process as it stands, including the problem each heavy element was likely added to solve. It goes under "The process as we read it".

6. **Choose lenses.** Read `Canon.md` and `Lenses.md` in full, and the "Rules for each finding" section of `ReviewFormat.md`. Lens 9 always applies. Pick every other lens the package gives evidence on; record skipped lenses with a reason. A team that does not run Scrum skips the Sprint-specific questions and keeps the rest.

7. **Apply each lens.** Work its questions against the map, the cost table and the profile. Collect candidate strengths and holes with citations. Check each candidate hole against the lens's "Where this lens breaks" paragraph, the package's constraints, and the "Where the sources disagree" section before keeping it.

8. **Build the ledger.** Run Lens 9's purpose test, including the sync-or-async step under the stance in force, on every practice in the process map: every recurring meeting, status, required field, issue type level, approval, report and metric. Verdict each one. A practice with no evidence either way is "Ask", not "Cut".

9. **Build the alignment tables.** From `Canon.md`, one row per Guide element and Manifesto value or principle the package gives evidence on. Fill each from the findings, not from a fresh judgement; if a row has no finding behind it, look again or drop it to "No evidence on".

10. **Merge and rank.** Several lenses will flag one root cause from different sides (a manager-run Daily Scrum is an events problem, an accountability problem and a cost problem). Merge into one hole named by the root cause and list the lenses. Rank by severity, then confidence. Small ledger cuts that are not worth a hole stay in the ledger.

11. **Write the review** to file per `ReviewFormat.md`, with questions for every Low-confidence hole and every "Ask" verdict that matters. Then reread it once as the team: is every finding cited, is every concern a mechanism rather than a label, does every hole have an owner, did the review rate a person anywhere, did it argue with a process the team does not run? Fix what fails.

12. **Report** in chat: the overall read in two sentences, the top two holes by name, the hours a Sprint the Cut and Change verdicts and the async alternatives would return if known, the path to the review file, and anything that could not be read (status history, calendar, speaker notes). When a release, integration or pipeline problem was found, add one line naming DeliveryReview as the review it also needs.

## Several teams at once

When the package covers several teams, profile each team's export separately if the data allows (the tool reads one file at a time; split by project or board first). Write one review with a column per team in the alignment tables and the ledger, and keep holes that apply to all teams separate from those that apply to one. Do not rank teams against each other.

## For large packages

When the package is long, parallel subagents can each apply a subset of lenses to the same process map. Give each the map, the cost table, the profile, the artifact paths, its lenses from `Lenses.md`, the matching rows of `Canon.md` and the finding rules from `ReviewFormat.md`. Build the ledger and merge yourself (steps 8 to 11); never paste subagent output in unread.
