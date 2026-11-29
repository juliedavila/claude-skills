# Audit Workflow

A full audit of every instruction file that loads in every session.

## Steps

### 1. List what loads every session

First name the host. The host decides where instructions load from and what question 1 is measured against (see "Default behaviours" in SKILL.md).

**In Claude Code**, list these:

- The CLAUDE.md files: the user file (`CLAUDE.md` in the `.claude` folder of the home directory), the project file (`./CLAUDE.md` or `./.claude/CLAUDE.md`), the personal project file (`./CLAUDE.local.md`), and an organization's managed-policy CLAUDE.md if the machine has one.
- Every file those pull in with an `@path` import. An imported file loads with the file that imports it, so it costs context every session.
- Rules files in `.claude/rules/`, both in the project and in the home directory. A rules file whose frontmatter has a `paths:` entry loads only when a matching file is in play, so record it as on-demand.
- Auto memory, if it is on: the opening part of its `MEMORY.md` loads at the start of each session.
- Anything a hook adds. Hooks are set under the `hooks` key of a settings file. There are three to read: the user settings file (`.claude/settings.json` in the home directory), the project settings file (`.claude/settings.json` in the project) and the local project settings file (`.claude/settings.local.json`). A `SessionStart` or `UserPromptSubmit` hook can add text to the context. Read the command each one runs to see which files it prints.
- Any system prompt text the user adds when launching. You cannot see this from files, so ask.

Settings files do not list CLAUDE.md files. Do not look for them there.

**On any other host**, ask the user what is sent to the model at the start of every session, and audit that.

### 2. Read every file on the list

Read each one completely. Count lines, and count rules using the definition under "What counts as a rule" in SKILL.md.

### 3. Apply the five questions to every rule

Use the five questions from SKILL.md. For question 1, follow "Default behaviours" there: it gives the baseline list for Claude Code, says when the list was written, and says what to do on another host. For question 4, follow the first gotcha in SKILL.md on failure history.

Then apply the core test from SKILL.md to each rule that passed all five.

### 4. Check across files

Compare the rules in all files for:
- the same idea stated differently in two places
- rules that contradict each other
- references that are out of date (skill names, file paths, tool names)

### 5. Weigh each always-loaded file

For each file, and for each large section inside one, estimate:
- how many tokens it uses (characters divided by four; say that it is an estimate)
- in how many sessions its content changes what the model does. Ask the user if you cannot tell.
- whether it could load on demand instead

A file or section that is loaded every session and used in few of them gets MOVE to on-demand.

### 6. Produce the report

Use the output format in SKILL.md. Give every rule exactly one verdict.

### 7. Offer trimmed versions

If the user approves, produce cleaned versions of the files. Apply CUT, MERGE, RESOLVE and SHARPEN verdicts the user agreed to. Leave every EVALUATE rule in place until its test has been run.
