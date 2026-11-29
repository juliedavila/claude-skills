// Tag the current version and publish its CHANGELOG entry as a GitHub Release.
//   bun scripts/release.ts            tag vX.Y.Z at HEAD if needed, push main and the tag, create the release
//   bun scripts/release.ts --notes    print the notes for the current version and stop
//   bun scripts/release.ts v0.8.0     publish a release for a tag that already exists
// Needs the GitHub CLI (gh), signed in. Refuses to run on a dirty tree or when scripts/check.ts fails.
import { $ } from "bun";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const arg = process.argv[2];
const current = JSON.parse(await Bun.file(join(ROOT, ".claude-plugin/plugin.json")).text()).version as string;
const version = arg && /^v\d/.test(arg) ? arg.slice(1) : current;
const tag = `v${version}`;

const changelog = await Bun.file(join(ROOT, "CHANGELOG.md")).text();
const start = changelog.search(new RegExp(`^## ${version.replace(/\./g, "\\.")} - `, "m"));
if (start < 0) { console.error(`✗ CHANGELOG.md has no entry for ${version}`); process.exit(1); }
const rest = changelog.slice(start);
const end = rest.slice(3).search(/^## \d/m);
const section = (end < 0 ? rest : rest.slice(0, end + 3)).trim();
const title = section.split("\n")[0].replace(/^## /, "");
const notes = section.split("\n").slice(1).join("\n").trim() + "\n";
if (arg === "--notes") { console.log(notes); process.exit(0); }

if ((await $`git -C ${ROOT} status --porcelain`.text()).trim()) { console.error("✗ the working tree has uncommitted changes"); process.exit(1); }
if (version === current) await $`bun ${join(ROOT, "scripts/check.ts")}`;
const hasTag = (await $`git -C ${ROOT} tag --list ${tag}`.text()).trim() === tag;
if (!hasTag) {
  if (version !== current) { console.error(`✗ tag ${tag} does not exist`); process.exit(1); }
  await $`git -C ${ROOT} tag -a ${tag} -m ${`${tag}: ${title}`}`;
}
await $`git -C ${ROOT} push origin main`.quiet();
await $`git -C ${ROOT} push origin ${tag}`.quiet();
const notesFile = join(ROOT, ".release-notes.tmp");
await Bun.write(notesFile, notes);
try {
  const latest = version === current ? ["--latest"] : ["--latest=false"];
  await $`gh release create ${tag} --repo juliedavila/claude-skills --title ${tag} --notes-file ${notesFile} --verify-tag ${latest}`;
} finally { await $`rm -f ${notesFile}`; }
console.log(`✓ released ${tag}`);
