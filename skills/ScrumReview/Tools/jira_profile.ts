#!/usr/bin/env bun
// Profile Jira data for a process review: issue types, statuses, field use, Sprint carry-over, age of open
// items, created-to-resolved lead time, weekly throughput, estimate use and, when the data carries a
// changelog, time in each status.
// Input: a Jira CSV export, or JSON saved from the Jira REST search API or a Jira MCP search tool
// ({"issues": [...]}, a bare array of issues, or several such files). JSON fetched with the changelog
// expanded gives time in status, which a CSV export cannot.
// It never prints per-person figures and never prints ticket titles or descriptions: the review assesses
// a process, not people, and its output may travel further than the team.
// Usage: bun <this skill's folder>/Tools/jira_profile.ts [--today YYYY-MM-DD] [--stale DAYS]
//        [--points-field NAME_OR_ID] [--sprint-field NAME_OR_ID] <export.csv | issues.json> [...more files]

const args = process.argv.slice(2);
let today = new Date();
let staleDays = 90;
let pointsField = "";
let sprintField = "";
const files: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--today") today = new Date(`${args[++i]}T12:00:00Z`);
  else if (args[i] === "--stale") staleDays = Number(args[++i]);
  else if (args[i] === "--points-field") pointsField = args[++i];
  else if (args[i] === "--sprint-field") sprintField = args[++i];
  else files.push(args[i]);
}
if (!files.length) {
  console.error("Usage: jira_profile.ts [--today YYYY-MM-DD] [--stale DAYS] [--points-field F] [--sprint-field F] <file.csv|file.json> [...]");
  process.exit(1);
}

interface Transition { at: Date; from: string; to: string }
interface Issue {
  type: string; status: string; category: string;
  created: Date | null; resolved: Date | null; resolvedRaw: boolean;
  sprints: string[]; points: number | null; hasParent: boolean;
  fields: Set<string>; transitions: Transition[] | null;
}

// Fields that identify people or carry free text. Never read into the output.
const PERSONAL = /^(assignee|reporter|creator|watch(es|ers?)|votes?|summary|description|comments?|environment|worklog|log work|attachments?|issue key|key|id|self|expand|.*\bid\b.*)$/i;

// ---------- dates ----------
const MONTHS: Record<string, number> = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function parseDate(s: unknown): Date | null {
  if (typeof s !== "string") return null;
  s = s.trim();
  if (!s) return null;
  let m = s.match(/^(\d{1,2})\/([A-Za-z]{3})\/(\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?:\s*([AP]M))?)?/i); // 07/Dec/26 12:30 PM
  if (m) {
    const y = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
    let h = Number(m[4] ?? 0);
    if (m[6]) h = (h % 12) + (m[6].toUpperCase() === "PM" ? 12 : 0);
    const mon = MONTHS[m[2].toLowerCase()];
    return mon === undefined ? null : new Date(Date.UTC(y, mon, Number(m[1]), h, Number(m[5] ?? 0)));
  }
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) { const d = new Date(s.replace(/([+-]\d{2})(\d{2})$/, "$1:$2")); if (!isNaN(+d)) return d; } // REST: 2026-12-07T12:30:00.000-0500
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0)));
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); // 12/07/2026, assumed month first
  if (m) return new Date(Date.UTC(+m[3], +m[1] - 1, +m[2]));
  return null;
}

// ---------- CSV ----------
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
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

function fromCsv(text: string): Issue[] {
  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const header = rows[0].map((h) => h.trim());
  // Jira repeats a header once per value (Sprint, Labels, Watchers...). Group columns by name.
  const cols = new Map<string, number[]>();
  header.forEach((h, i) => cols.set(h, [...(cols.get(h) ?? []), i]));
  const find = (...names: string[]) => {
    for (const name of names) for (const [h, idx] of cols) if (name && h.toLowerCase() === name.toLowerCase()) return idx;
    return undefined;
  };
  const vals = (r: string[], idx?: number[]) => (idx ?? []).map((i) => (r[i] ?? "").trim()).filter(Boolean);
  const first = (r: string[], idx?: number[]) => vals(r, idx)[0] ?? "";
  const pIdx = find(pointsField, "Custom field (Story Points)", "Story Points", "Custom field (Story point estimate)", "Story point estimate")
    ?? [...cols].find(([h]) => /story ?point/i.test(h))?.[1];
  const sIdx = find(sprintField, "Sprint");
  const t = { type: find("Issue Type"), status: find("Status"), cat: find("Status Category"), created: find("Created"), resolved: find("Resolved"), parent: find("Parent", "Parent id", "Parent summary") };
  return rows.slice(1).filter((r) => r.some((c) => c.trim())).map((r) => {
    const fields = new Set<string>();
    for (const [h, idx] of cols) if (h && !PERSONAL.test(h) && vals(r, idx).length) fields.add(h);
    const p = Number(first(r, pIdx));
    return {
      type: first(r, t.type), status: first(r, t.status), category: first(r, t.cat),
      created: parseDate(first(r, t.created)), resolved: parseDate(first(r, t.resolved)), resolvedRaw: t.resolved ? !!first(r, t.resolved) : false,
      sprints: vals(r, sIdx), points: first(r, pIdx) && !isNaN(p) ? p : null, hasParent: !!first(r, t.parent),
      fields, transitions: null,
    };
  });
}

// ---------- JSON (REST search or MCP) ----------
const PERSONAL_JSON = /^(assignee|reporter|creator|watches|votes|summary|description|comment|environment|worklog|attachment|lastViewed|issuekey|thumbnail)$/i;
function fromJson(doc: any): { issues: Issue[]; hasChangelog: boolean } {
  const list: any[] = Array.isArray(doc) ? doc : doc.issues ?? doc.values ?? doc.data?.issues ?? [];
  const names: Record<string, string> = doc.names ?? {};
  const label = (id: string) => names[id] ?? id;
  const empty = (v: any) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0);
  const isSprintArray = (v: any) => Array.isArray(v) && v.length > 0 && typeof v[0] === "object" && v[0] && "name" in v[0] && ("state" in v[0] || "boardId" in v[0]);
  const matches = (id: string, want: string) => want && (id === want || label(id).toLowerCase() === want.toLowerCase());
  let hasChangelog = false;
  const issues = list.map((raw) => {
    const f = raw.fields ?? raw;
    const fields = new Set<string>();
    let sprints: string[] = [], points: number | null = null;
    for (const [id, v] of Object.entries<any>(f)) {
      if (PERSONAL_JSON.test(id) || PERSONAL.test(label(id)) || empty(v)) continue;
      fields.add(label(id));
      if ((sprintField && matches(id, sprintField)) || (!sprintField && isSprintArray(v))) sprints = (Array.isArray(v) ? v : [v]).map((s: any) => s?.name ?? String(s));
      if (pointsField ? matches(id, pointsField) : /story ?point/i.test(label(id)) || ((id === "customfield_10016" || id === "customfield_10026") && !names[id]))
        if (typeof v === "number") points = v;
    }
    const histories: any[] | undefined = raw.changelog?.histories;
    let transitions: Transition[] | null = null;
    if (Array.isArray(histories)) {
      hasChangelog = true;
      transitions = [];
      for (const h of histories) for (const it of h.items ?? []) if (it.field === "status") {
        const at = parseDate(h.created);
        if (at) transitions.push({ at, from: it.fromString ?? "", to: it.toString ?? "" });
      }
      transitions.sort((a, b) => +a.at - +b.at);
    }
    return {
      type: f.issuetype?.name ?? "", status: f.status?.name ?? "", category: f.status?.statusCategory?.name ?? "",
      created: parseDate(f.created), resolved: parseDate(f.resolutiondate), resolvedRaw: !!f.resolutiondate,
      sprints, points, hasParent: !!f.parent, fields, transitions,
    };
  });
  return { issues, hasChangelog };
}

// ---------- load ----------
let issues: Issue[] = [];
let hasChangelog = false;
for (const file of files) {
  const text = await Bun.file(file).text();
  if (/^\s*[\[{]/.test(text)) { const r = fromJson(JSON.parse(text)); issues.push(...r.issues); hasChangelog ||= r.hasChangelog; }
  else issues.push(...fromCsv(text));
}
const n = issues.length;
if (!n) { console.error("No issues found."); process.exit(1); }

// ---------- helpers ----------
const DAY = 86_400_000;
const days = (a: Date, b: Date) => (b.getTime() - a.getTime()) / DAY;
const pct = (x: number, d: number) => (d ? `${Math.round((100 * x) / d)}%` : "n/a");
function quantile(xs: number[], q: number) {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))];
}
const fmt = (x: number) => (Number.isNaN(x) ? "n/a" : x < 10 ? x.toFixed(1) : Math.round(x).toString());
const table = (head: string[], rows: (string | number)[][]) =>
  [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const isOpen = (i: Issue) => (i.resolvedRaw ? false : i.category ? i.category.toLowerCase() !== "done" : !/done|closed|resolved|complete|cancel/i.test(i.status));
const isSub = (i: Issue) => /sub-?task/i.test(i.type);

// ---------- report ----------
const out: string[] = [];
const created = issues.map((i) => i.created).filter((d): d is Date => !!d);
const span = created.length ? `${new Date(Math.min(...created.map(Number))).toISOString().slice(0, 10)} to ${new Date(Math.max(...created.map(Number))).toISOString().slice(0, 10)}` : "unknown";
out.push(`# Jira profile`, ``, `**Source:** ${files.map((f) => f.split("/").pop()).join(", ")} · **Issues:** ${n} · **Created between:** ${span} · **As of:** ${today.toISOString().slice(0, 10)} · **Status history:** ${hasChangelog ? "yes" : "no"}`);
out.push(``, `Not shown on purpose: anything per person, ticket titles and descriptions.${hasChangelog ? "" : " Not available without a changelog: time in status."}`);

function countBy(key: (i: Issue) => string, label: string) {
  const c = new Map<string, number>();
  for (const i of issues) { const v = key(i) || "(empty)"; c.set(v, (c.get(v) ?? 0) + 1); }
  return table([label, "Issues", "Share"], [...c].sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, pct(v, n)]));
}
out.push(``, `## Issue types`, ``, countBy((i) => i.type, "Issue type"));
out.push(``, `## Statuses`, ``, countBy((i) => i.status, "Status"));
if (issues.some((i) => i.category)) out.push(``, countBy((i) => i.category, "Status category"));

const fieldCount = new Map<string, number>();
for (const i of issues) for (const f of i.fields) fieldCount.set(f, (fieldCount.get(f) ?? 0) + 1);
const fieldRows = [...fieldCount].sort((a, b) => b[1] - a[1]);
const rare = fieldRows.filter(([, v]) => v / n < 0.1);
out.push(``, `## Field use`, ``, `${fieldRows.length} fields carry a value on at least one issue (people, titles and text fields excluded). ${fieldRows.filter(([, v]) => v / n >= 0.9).length} are filled on at least 90% of issues; ${rare.length} on fewer than 10%. A field never filled does not appear here; the field configuration shows those.`);
out.push(``, table(["Field", "Issues with a value", "Share"], fieldRows.map(([h, v]) => [h, v, pct(v, n)])));
if (rare.length) out.push(``, `Fields filled on fewer than 10% of issues are candidates for the ledger: ask who reads each one. Some may apply to one issue type only.`);

out.push(``, `## Sprint carry-over`, ``);
const inSprint = issues.filter((i) => i.sprints.length);
if (!inSprint.length) out.push(`No Sprint data: the team may not run Sprints, or the export omitted the field (try --sprint-field).`);
else {
  const dist = new Map<number, number>();
  for (const i of inSprint) dist.set(i.sprints.length, (dist.get(i.sprints.length) ?? 0) + 1);
  const carried = inSprint.filter((i) => i.sprints.length > 1).length;
  out.push(`${inSprint.length} issues were in at least one Sprint (${pct(inSprint.length, n)}). ${carried} of them (${pct(carried, inSprint.length)}) appear in two or more Sprints.`);
  out.push(``, table(["Sprints an issue appears in", "Issues"], [...dist].sort((a, b) => a[0] - b[0])));
  out.push(``, `${new Set(inSprint.flatMap((i) => i.sprints)).size} distinct Sprints in the data.`);
}

out.push(``, `## Lead time, created to resolved`, ``);
const resolved = issues.filter((i) => i.created && i.resolved);
if (!resolved.length) out.push(`No issues with both a creation and a resolution date.`);
else {
  const byType = new Map<string, number[]>();
  for (const i of resolved) {
    const d = days(i.created!, i.resolved!);
    for (const t of ["All types", i.type || "(empty)"]) byType.set(t, [...(byType.get(t) ?? []), d]);
  }
  out.push(`Days from creation to resolution. This includes time waiting in the backlog, so it is lead time, not cycle time.`);
  out.push(``, table(["Issue type", "Resolved", "Median days", "85th percentile", "95th percentile"],
    [...byType].sort((a, b) => b[1].length - a[1].length).map(([t, xs]) => [t, xs.length, fmt(quantile(xs, 0.5)), fmt(quantile(xs, 0.85)), fmt(quantile(xs, 0.95))])));
  const unparsed = issues.filter((i) => i.resolvedRaw && (!i.created || !i.resolved)).length;
  if (unparsed) out.push(``, `${unparsed} resolved issues had dates in a format the tool could not read.`);

  const weeks = new Map<string, number>();
  for (const i of resolved) {
    const d = i.resolved!;
    const monday = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10);
    weeks.set(monday, (weeks.get(monday) ?? 0) + 1);
  }
  const keys = [...weeks.keys()].sort();
  const counts: number[] = [];
  for (let t = Date.parse(keys[0]); t <= Date.parse(keys[keys.length - 1]); t += 7 * DAY) counts.push(weeks.get(new Date(t).toISOString().slice(0, 10)) ?? 0);
  out.push(``, `**Throughput:** ${counts.length} weeks from first to last resolution; median ${fmt(quantile(counts, 0.5))} items a week, 15th to 85th percentile ${fmt(quantile(counts, 0.15))} to ${fmt(quantile(counts, 0.85))}. Use these counts, not points, for a ranged forecast.`);
}

if (hasChangelog) {
  // Time in each status: from creation (in the first transition's "from" status) through each transition,
  // and the current status up to resolution or today for open issues.
  const per = new Map<string, number[]>();
  const add = (s: string, d: number) => { if (s && d >= 0) per.set(s, [...(per.get(s) ?? []), d]); };
  let withHistory = 0;
  for (const i of issues) {
    if (!i.transitions || !i.created) continue;
    withHistory++;
    let since = i.created;
    let status = i.transitions[0]?.from || i.status;
    const visited = new Map<string, number>();
    for (const t of i.transitions) { visited.set(status, (visited.get(status) ?? 0) + days(since, t.at)); since = t.at; status = t.to; }
    if (isOpen(i)) visited.set(status, (visited.get(status) ?? 0) + days(since, today));
    for (const [s, d] of visited) add(s, d);
  }
  const reopened = issues.filter((i) => i.transitions?.some((t) => /done|closed|resolved/i.test(t.from) && !/done|closed|resolved/i.test(t.to))).length;
  out.push(``, `## Time in status`, ``, `From the changelog of ${withHistory} issues. Each figure is the total days an issue spent in that status, counting only issues that entered it. A status where work waits for someone else (review, QA, approval, ready, blocked) is a queue: its time is delay, not work.`);
  out.push(``, table(["Status", "Issues that entered it", "Median days", "85th percentile"],
    [...per].sort((a, b) => b[1].length - a[1].length).map(([s, xs]) => [s, xs.length, fmt(quantile(xs, 0.5)), fmt(quantile(xs, 0.85))])));
  out.push(``, `Issues reopened after reaching a done-like status: ${reopened} (${pct(reopened, withHistory)}).`);
}

out.push(``, `## Open items`, ``);
const open = issues.filter(isOpen);
const ages = open.map((i) => i.created).filter((d): d is Date => !!d).map((d) => days(d, today));
const stale = ages.filter((a) => a > staleDays).length, year = ages.filter((a) => a > 365).length;
out.push(`${open.length} open issues. Median age ${fmt(quantile(ages, 0.5))} days, 85th percentile ${fmt(quantile(ages, 0.85))}. ${stale} (${pct(stale, ages.length)}) older than ${staleDays} days; ${year} (${pct(year, ages.length)}) older than a year.`);
const oldBy = new Map<string, number>();
for (const i of open) if (i.created && days(i.created, today) > staleDays) oldBy.set(i.status || "(empty)", (oldBy.get(i.status || "(empty)") ?? 0) + 1);
if (oldBy.size) out.push(``, table([`Status of items older than ${staleDays} days`, "Issues"], [...oldBy].sort((a, b) => b[1] - a[1])));

out.push(``, `## Estimates`, ``);
const pts = issues.filter((i) => i.points !== null);
if (!pts.length) out.push(`No story point values found (try --points-field).`);
else {
  const dist = new Map<number, number>();
  for (const i of pts) dist.set(i.points!, (dist.get(i.points!) ?? 0) + 1);
  out.push(`${pts.length} issues (${pct(pts.length, n)}) carry a story point value.`, ``, table(["Points", "Issues"], [...dist].sort((a, b) => a[0] - b[0])));
  const one = pts.filter((i) => i.sprints.length === 1 && i.points! > 0).map((i) => i.points!);
  const many = pts.filter((i) => i.sprints.length > 1 && i.points! > 0).map((i) => i.points!);
  if (one.length && many.length) out.push(``, `Median points of issues finished within one Sprint: ${fmt(quantile(one, 0.5))}; of issues carried over: ${fmt(quantile(many, 0.5))}. A large gap suggests larger items are the ones that slip.`);
}

const sub = issues.filter(isSub).length, parented = issues.filter((i) => i.hasParent).length;
out.push(``, `## Hierarchy`, ``, `Sub-tasks: ${sub} (${pct(sub, n)} of issues). Issues with a parent: ${parented} (${pct(parented, n)}).`);

console.log(out.join("\n"));
