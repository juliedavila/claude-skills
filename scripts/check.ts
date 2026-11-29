// Gate for every commit: leak guard over all files; coupling scan, frontmatter, description length and outside-skill checks over skills; a version bump whenever skills change.
//   bun scripts/check.ts        (also wired as the pre-commit hook)
// A line may opt out of one false positive with the marker  guard:allow  in a trailing comment.
import { $ } from "bun";
import { join } from "node:path";
import { guard, denylistsFound, COUPLING } from "./guard.ts";

const ROOT = join(import.meta.dir, "..");
const SELF = new Set(["scripts/guard.ts", "scripts/port.ts", "scripts/check.ts"]);
const files = (await $`git -C ${ROOT} ls-files --cached --others --exclude-standard`.text()).split("\n").filter(Boolean);
const problems: string[] = [];
const DESC_MAX = 1300;
let descTotal = 0;

for (const f of files) {
  if (SELF.has(f)) continue;
  const file = Bun.file(join(ROOT, f));
  if (!(await file.exists())) continue;
  const text = await file.text();
  const lines = text.split("\n");
  for (const { line, rule, excerpt } of await guard(text)) {
    if (!lines[line - 1].includes("guard:allow")) problems.push(`${f}:${line} [${rule}] ${excerpt}`);
  }
  if (f.startsWith("skills/")) lines.forEach((l, i) => {
    for (const [rule, re] of COUPLING) if (re.test(l) && !l.includes("guard:allow")) problems.push(`${f}:${i + 1} [${rule}]`);
  });
}

const skillDirs = [...new Set(files.filter((f) => f.startsWith("skills/")).map((f) => f.split("/")[1]))];
for (const dir of skillDirs) {
  const path = join(ROOT, "skills", dir, "SKILL.md");
  if (!(await Bun.file(path).exists())) { problems.push(`skills/${dir}: missing SKILL.md`); continue; }
  const fm = (await Bun.file(path).text()).match(/^---\n([\s\S]*?)\n---/);
  const name = fm?.[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  if (!fm) problems.push(`skills/${dir}/SKILL.md: no frontmatter`);
  else if (name !== dir) problems.push(`skills/${dir}/SKILL.md: name "${name}" does not match directory`);
  if (fm && !/^description:/m.test(fm[1])) problems.push(`skills/${dir}/SKILL.md: no description`);
  // Every description is shown in every session, and the listing cuts long ones off, so the boundary at the end is what gets lost.
  const desc = fm?.[1].match(/^description:\s*"?(.*?)"?\s*$/m)?.[1] ?? "";
  descTotal += desc.length;
  if (desc.length > DESC_MAX) problems.push(`skills/${dir}/SKILL.md: description is ${desc.length} characters (limit ${DESC_MAX})`);
}

// A skill outside this repository may be named only conditionally ("If the X skill is installed ..."), with what to do without it.
const OUTSIDE = /\b(?:the |an? )?`?([A-Z][A-Za-z]+)`? skill\b/g;
const ARTICLE = new Set(["The", "This", "That", "Each", "Every", "Another", "One", "Any", "Which", "Your", "Its", "A", "An"]);
for (const f of files.filter((f) => f.startsWith("skills/") && f.endsWith(".md"))) {
  const lines = (await Bun.file(join(ROOT, f)).text()).split("\n");
  lines.forEach((l, i) => {
    for (const m of l.matchAll(OUTSIDE)) {
      const name = m[1];
      // A family name counts too: "a Dalio skill" means one of the Dalio* skills here.
      if (skillDirs.some((d) => d.startsWith(name)) || ARTICLE.has(name) || l.includes("guard:allow")) continue;
      const near = [lines[i - 1] ?? "", l, lines[i + 1] ?? ""].join(" ");
      if (!/\binstalled\b/.test(near)) problems.push(`${f}:${i + 1} [outside-skill] "${name} skill" is named without "if installed" and a fallback`);
    }
  });
}

// A plugin user receives a release only when the manifest version changes, so a change under skills/ must come with a bump.
const version = JSON.parse(await Bun.file(join(ROOT, ".claude-plugin/plugin.json")).text()).version as string;
const lastTag = (await $`git -C ${ROOT} describe --tags --abbrev=0`.nothrow().quiet().text()).trim();
if (!lastTag) console.warn("⚠ no tag found; the version-bump check did not run (a shallow clone has no tags)");
else if (lastTag === `v${version}`) {
  const changed = (await $`git -C ${ROOT} diff --name-only ${lastTag} -- skills`.quiet().text()).split("\n").filter(Boolean);
  const added = (await $`git -C ${ROOT} ls-files --others --exclude-standard skills`.quiet().text()).split("\n").filter(Boolean);
  const n = changed.length + added.length;
  if (n) problems.push(`version: ${n} file(s) under skills/ changed since ${lastTag} and the version is still ${version}; bump it in .claude-plugin/plugin.json and add a CHANGELOG entry (first: ${[...changed, ...added][0]})`);
}
const changelog = await Bun.file(join(ROOT, "CHANGELOG.md")).text();
if (!new RegExp(`^## ${version.replace(/\./g, "\\.")} - \\d{4}-\\d{2}-\\d{2}$`, "m").test(changelog)) problems.push(`version: CHANGELOG.md has no "## ${version} - YYYY-MM-DD" entry`);

const lists = await denylistsFound();
if (!lists.length) console.warn("⚠ no personal denylist found; only built-in patterns ran (see README § Leak guard)");
if (problems.length) { console.error(`✗ ${problems.length} problem(s):\n` + problems.join("\n")); process.exit(1); }
console.log(`✓ ${files.length} files, ${skillDirs.length} skills clean (${lists.length} denylist file(s)); descriptions total ${descTotal} characters`);
