#!/usr/bin/env bun
// Profile a Jira CSV export for a process review: issue types, statuses, field use, Sprint carry-over,
// age of open items, created-to-resolved lead time and estimate use. Prints Markdown.
// It never prints per-person figures and never prints ticket titles or descriptions: the review assesses
// a process, not people, and its output may travel further than the team.
// A Jira CSV holds each issue's current state, not its status history, so time in status cannot be computed.
// Usage: bun <this skill's folder>/Tools/jira_profile.ts [--today YYYY-MM-DD] [--stale DAYS] export.csv

const args = process.argv.slice(2);
let today = new Date();
let staleDays = 90;
let file = "";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--today") today = new Date(`${args[++i]}T12:00:00Z`);
  else if (args[i] === "--stale") staleDays = Number(args[++i]);
  else file = args[i];
}
if (!file) {
  console.error("Usage: jira_profile.ts [--today YYYY-MM-DD] [--stale DAYS] export.csv");
  process.exit(1);
}

// RFC 4180 parser: quoted fields, doubled quotes, newlines inside quotes.
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const MONTHS: Record<string, number> = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

// Jira writes dates in the exporting user's format. Handle the common ones; return null otherwise.
function parseDate(s: string): Date | null {
  s = s.trim();
  if (!s) return null;
  let m = s.match(/^(\d{1,2})\/([A-Za-z]{3})\/(\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?:\s*([AP]M))?)?/i); // 07/Dec/26 12:30 PM
  if (m) {
    const y = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
    let h = Number(m[4] ?? 0);
    if (m[6]) h = (h % 12) + (m[6].toUpperCase() === "PM" ? 12 : 0);
    const mon = MONTHS[m[2].toLowerCase()];
    if (mon === undefined) return null;
    return new Date(Date.UTC(y, mon, Number(m[1]), h, Number(m[5] ?? 0)));
  }
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/); // 2026-12-07 12:30 or ISO
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0)));
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); // 12/07/2026, assumed month first
  if (m) return new Date(Date.UTC(+m[3], +m[1] - 1, +m[2]));
  return null;
}

const DAY = 86_400_000;
const days = (a: Date, b: Date) => (b.getTime() - a.getTime()) / DAY;
function pct(n: number, d: number) { return d ? `${Math.round((100 * n) / d)}%` : "n/a"; }
function quantile(xs: number[], q: number) {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))];
}
const fmt = (x: number) => (Number.isNaN(x) ? "n/a" : x < 10 ? x.toFixed(1) : Math.round(x).toString());
function table(head: string[], rows: (string | number)[][]) {
  return [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
}

const rows = parseCsv(await Bun.file(file).text());
if (rows.length < 2) { console.error("No data rows found."); process.exit(1); }
const header = rows[0].map((h) => h.trim());
const data = rows.slice(1).filter((r) => r.some((c) => c.trim()));
const n = data.length;

// Jira repeats a header once per value (Sprint, Labels, Watchers...). Group columns by name.
const cols = new Map<string, number[]>();
header.forEach((h, i) => cols.set(h, [...(cols.get(h) ?? []), i]));
const find = (...names: string[]) => {
  for (const name of names) for (const [h, idx] of cols) if (h.toLowerCase() === name.toLowerCase()) return idx;
  return undefined;
};
const findLike = (re: RegExp) => [...cols].find(([h]) => re.test(h))?.[1];
const values = (r: string[], idx?: number[]) => (idx ?? []).map((i) => (r[i] ?? "").trim()).filter(Boolean);
const first = (r: string[], idx?: number[]) => values(r, idx)[0] ?? "";

// Never read these into the output.
const PERSONAL = /^(assignee|reporter|creator|watchers?|summary|description|comment|environment|.*\bid\b.*|issue key|log work|attachment)/i;

const typeIdx = find("Issue Type");
const statusIdx = find("Status");
const catIdx = find("Status Category");
const createdIdx = find("Created");
const resolvedIdx = find("Resolved");
const sprintIdx = find("Sprint");
const pointsIdx = find("Custom field (Story Points)", "Story Points", "Custom field (Story point estimate)", "Story point estimate") ?? findLike(/story ?point/i);
const parentIdx = find("Parent", "Parent id", "Parent summary");

const out: string[] = [];
const dates = data.map((r) => parseDate(first(r, createdIdx))).filter((d): d is Date => !!d);
const span = dates.length ? `${new Date(Math.min(...dates.map(Number))).toISOString().slice(0, 10)} to ${new Date(Math.max(...dates.map(Number))).toISOString().slice(0, 10)}` : "unknown";
out.push(`# Jira export profile`, ``, `**File:** ${file.split("/").pop()} · **Issues:** ${n} · **Created between:** ${span} · **Columns:** ${header.length} (${cols.size} distinct) · **As of:** ${today.toISOString().slice(0, 10)}`);
out.push(``, `Not shown on purpose: anything per person, ticket titles and descriptions. Not available from a CSV export: status history, so time in status and flow efficiency.`);

function countBy(idx: number[] | undefined, label: string) {
  if (!idx) return `${label}: column not found.`;
  const c = new Map<string, number>();
  for (const r of data) { const v = first(r, idx) || "(empty)"; c.set(v, (c.get(v) ?? 0) + 1); }
  return table([label, "Issues", "Share"], [...c].sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, pct(v, n)]));
}

out.push(``, `## Issue types`, ``, countBy(typeIdx, "Issue type"));
out.push(``, `## Statuses`, ``, countBy(statusIdx, "Status"));
if (catIdx) out.push(``, countBy(catIdx, "Status category"));

// Field use: share of issues with any value in each distinct column.
const fieldRows: [string, number][] = [];
for (const [h, idx] of cols) if (h && !PERSONAL.test(h)) fieldRows.push([h, data.filter((r) => values(r, idx).length).length]);
fieldRows.sort((a, b) => b[1] - a[1]);
const almostAlways = fieldRows.filter(([, v]) => v / n >= 0.9).length;
const rare = fieldRows.filter(([, v]) => v / n < 0.1);
out.push(``, `## Field use`, ``, `${fieldRows.length} distinct fields (people, titles and text fields excluded). ${almostAlways} are filled on at least 90% of issues; ${rare.length} on fewer than 10%.`);
out.push(``, table(["Field", "Issues with a value", "Share"], fieldRows.map(([h, v]) => [h, v, pct(v, n)])));
if (rare.length) out.push(``, `Fields filled on fewer than 10% of issues are candidates for the ledger: ask who reads each one. Some may be required only on one issue type.`);

// Sprint carry-over: an issue listed in more than one Sprint column was carried over.
out.push(``, `## Sprint carry-over`, ``);
if (!sprintIdx) out.push(`No Sprint column: the team may not run Sprints, or the export omitted it.`);
else {
  const inSprint = data.map((r) => values(r, sprintIdx).length).filter((k) => k > 0);
  const dist = new Map<number, number>();
  for (const k of inSprint) dist.set(k, (dist.get(k) ?? 0) + 1);
  const carried = inSprint.filter((k) => k > 1).length;
  out.push(`${inSprint.length} issues were in at least one Sprint (${pct(inSprint.length, n)}). ${carried} of them (${pct(carried, inSprint.length)}) appear in two or more Sprints.`);
  out.push(``, table(["Sprints an issue appears in", "Issues"], [...dist].sort((a, b) => a[0] - b[0]).map(([k, v]) => [k, v])));
  const sprints = new Map<string, number>();
  for (const r of data) for (const s of values(r, sprintIdx)) sprints.set(s, (sprints.get(s) ?? 0) + 1);
  out.push(``, `${sprints.size} distinct Sprints in the export.`);
}

// Lead time (created to resolved) and age of open items.
const resolvedOf = (r: string[]) => parseDate(first(r, resolvedIdx));
const isOpen = (r: string[]) => {
  if (resolvedIdx) return !first(r, resolvedIdx);
  if (catIdx) return first(r, catIdx).toLowerCase() !== "done";
  return !/done|closed|resolved|complete|cancel/i.test(first(r, statusIdx));
};
out.push(``, `## Lead time, created to resolved`, ``);
if (!createdIdx || !resolvedIdx) out.push(`Created or Resolved column not found.`);
else {
  const byType = new Map<string, number[]>();
  let unparsed = 0;
  for (const r of data) {
    const c = parseDate(first(r, createdIdx)), d = resolvedOf(r);
    if (!first(r, resolvedIdx)) continue;
    if (!c || !d) { unparsed++; continue; }
    const t = first(r, typeIdx) || "(all)";
    byType.set(t, [...(byType.get(t) ?? []), days(c, d)]);
    byType.set("All types", [...(byType.get("All types") ?? []), days(c, d)]);
  }
  out.push(`Days from creation to resolution. This includes time waiting in the backlog, so it is lead time, not cycle time.`);
  out.push(``, table(["Issue type", "Resolved", "Median days", "85th percentile", "95th percentile"],
    [...byType].sort((a, b) => b[1].length - a[1].length).map(([t, xs]) => [t, xs.length, fmt(quantile(xs, 0.5)), fmt(quantile(xs, 0.85)), fmt(quantile(xs, 0.95))])));
  if (unparsed) out.push(``, `${unparsed} resolved issues had dates in a format the tool could not read.`);

  // Throughput by week, for forecasting from counts rather than estimates.
  const weeks = new Map<string, number>();
  for (const r of data) {
    const d = resolvedOf(r);
    if (!d) continue;
    const monday = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10);
    weeks.set(monday, (weeks.get(monday) ?? 0) + 1);
  }
  // Count every week from the first resolution to the last, including weeks with none.
  const keys = [...weeks.keys()].sort();
  const counts: number[] = [];
  if (keys.length) for (let t = Date.parse(keys[0]); t <= Date.parse(keys[keys.length - 1]); t += 7 * DAY) counts.push(weeks.get(new Date(t).toISOString().slice(0, 10)) ?? 0);
  if (counts.length) out.push(``, `**Throughput:** ${counts.length} weeks from first to last resolution; median ${fmt(quantile(counts, 0.5))} items a week, 15th to 85th percentile ${fmt(quantile(counts, 0.15))} to ${fmt(quantile(counts, 0.85))}. Use these counts, not points, for a ranged forecast.`);
}

out.push(``, `## Open items`, ``);
if (!createdIdx) out.push(`Created column not found.`);
else {
  const ages = data.filter(isOpen).map((r) => parseDate(first(r, createdIdx))).filter((d): d is Date => !!d).map((d) => days(d, today));
  const stale = ages.filter((a) => a > staleDays).length;
  const year = ages.filter((a) => a > 365).length;
  out.push(`${ages.length} open issues. Median age ${fmt(quantile(ages, 0.5))} days, 85th percentile ${fmt(quantile(ages, 0.85))}. ${stale} (${pct(stale, ages.length)}) older than ${staleDays} days; ${year} (${pct(year, ages.length)}) older than a year.`);
  if (statusIdx) {
    const oldByStatus = new Map<string, number>();
    for (const r of data.filter(isOpen)) {
      const c = parseDate(first(r, createdIdx));
      if (c && days(c, today) > staleDays) { const s = first(r, statusIdx) || "(empty)"; oldByStatus.set(s, (oldByStatus.get(s) ?? 0) + 1); }
    }
    if (oldByStatus.size) out.push(``, table([`Status of items older than ${staleDays} days`, "Issues"], [...oldByStatus].sort((a, b) => b[1] - a[1])));
  }
}

out.push(``, `## Estimates`, ``);
if (!pointsIdx) out.push(`No story point column found.`);
else {
  const pts = data.map((r) => first(r, pointsIdx)).filter(Boolean).map(Number).filter((x) => !Number.isNaN(x));
  const dist = new Map<number, number>();
  for (const p of pts) dist.set(p, (dist.get(p) ?? 0) + 1);
  out.push(`${pts.length} issues (${pct(pts.length, n)}) carry a story point value.`);
  if (pts.length) out.push(``, table(["Points", "Issues"], [...dist].sort((a, b) => a[0] - b[0])));
  if (sprintIdx && pts.length) {
    const carriedPts = data.filter((r) => values(r, sprintIdx).length > 1).map((r) => Number(first(r, pointsIdx))).filter((x) => !Number.isNaN(x) && x > 0);
    const onePts = data.filter((r) => values(r, sprintIdx).length === 1).map((r) => Number(first(r, pointsIdx))).filter((x) => !Number.isNaN(x) && x > 0);
    if (carriedPts.length && onePts.length) out.push(``, `Median points of issues finished within one Sprint: ${fmt(quantile(onePts, 0.5))}; of issues carried over: ${fmt(quantile(carriedPts, 0.5))}. A large gap suggests larger items are the ones that slip.`);
  }
}

if (typeIdx) {
  const sub = data.filter((r) => /sub-?task/i.test(first(r, typeIdx))).length;
  const parented = parentIdx ? data.filter((r) => first(r, parentIdx)).length : 0;
  out.push(``, `## Hierarchy`, ``, `Sub-tasks: ${sub} (${pct(sub, n)} of issues).${parentIdx ? ` Issues with a parent: ${parented} (${pct(parented, n)}).` : ""}`);
}

console.log(out.join("\n"));
