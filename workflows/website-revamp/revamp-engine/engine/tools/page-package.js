// Page package: a generated, fingerprinted build brief for ONE page. It copies only the page's own part of the sell plan,
// the design direction and the conversion spec, and points (file · line range · sha256) to the shared parts: tokens and
// typography, motion principles, the shell, the facts. The sources stay the only truth: the package is derived from them,
// never edited by hand, and a package that differs from what the sources produce now is stale.
// Usage (engine root or a brand folder; --root defaults to the folder that holds this engine/):
//   node engine/tools/page-package.js <slug> <page> --check [--root DIR] [--json]  fresh 0 · stale 1 · invalid 2 · absent 3 · no sources 4
//   node engine/tools/page-package.js <slug> <page> --write [--root DIR] [--json]  (re)generate clients/<slug>/design/packages/<page>.md
//   node engine/tools/page-package.js <slug> <page> --print [--root DIR]           print what --write would write
// Anything but `fresh` means: build from the full sources, as before. `invalid` names the part the sources lack.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const VERSION = 1;
const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const has = (n) => argv.includes(`--${n}`);
const VALUE_FLAGS = ['root'];
const positional = argv.filter((a, i) => !a.startsWith('--') && !VALUE_FLAGS.includes((argv[i - 1] || '').replace(/^--/, '')));
const [slug, page] = positional;
const root = path.resolve(flag('root', path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')));
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const NAME = /^[a-z0-9][a-z0-9_-]{0,63}$/i;

const CODES = { fresh: 0, written: 0, stale: 1, invalid: 2, absent: 3, 'no-sources': 4 };

/* ---------- markdown helpers ---------- */

// Headings outside fenced code, with 1-based line numbers.
function headings(lines) {
  const out = [];
  let fence = false;
  lines.forEach((l, i) => {
    if (/^\s*(```|~~~)/.test(l)) { fence = !fence; return; }
    const m = !fence && /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l);
    if (m) out.push({ level: m[1].length, text: m[2], line: i + 1 });
  });
  return out;
}
// The block a heading owns: its line to the line before the next heading of the same or a higher level, trailing blanks trimmed.
function block(lines, hs, h) {
  const next = hs.find((x) => x.line > h.line && x.level <= h.level);
  let end = next ? next.line - 1 : lines.length;
  while (end > h.line && !lines[end - 1].trim()) end--;
  return { start: h.line, end, text: lines.slice(h.line - 1, end).join('\n'), heading: h.text };
}
const within = (hs, b, level) => hs.filter((x) => x.level === level && x.line > b.start && x.line <= b.end);
// A numbered section ("## 5. Pages") by its number first, then by a keyword.
function section(lines, hs, num, kw) {
  const h2 = hs.filter((h) => h.level === 2);
  const h = h2.find((x) => new RegExp(`^${num}(\\.|\\)|\\s|$)`).test(x.text)) || (kw && h2.find((x) => kw.test(x.text)));
  return h ? block(lines, hs, h) : null;
}
const firstWord = (s) => ((String(s).toLowerCase().match(/[a-z][a-z0-9-]*/) || [])[0] || '');
const same = (w, k) => !!w && !!k && (w === k || w === `${k}s` || `${w}s` === k);
// Subsections that belong to this page: the page key first, then the page type. Several type matches are all kept.
function pageBlocks(lines, hs, parent, key, type) {
  const subs = within(hs, parent, 3).map((h) => block(lines, hs, h));
  const byKey = subs.filter((b) => same(firstWord(b.heading), key));
  if (byKey.length) return byKey;
  return subs.filter((b) => same(firstWord(b.heading), type));
}
function table(text) {
  const rows = text.split('\n').filter((l) => /^\s*\|/.test(l));
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const isSep = (l) => /^\s*\|[\s:|-]+\|?\s*$/.test(l);
  const head = rows.length ? cells(rows[0]) : [];
  return { head, rows: rows.slice(1).filter((l) => !isSep(l)).map(cells), lines: rows };
}
const ID = /^[A-Z]{1,3}\d{1,3}$/;
// "S2, S4", "H1–H11", "P3–P8": every ID a cell names, ranges expanded.
function idsIn(s) {
  const out = [];
  for (const m of String(s).matchAll(/\b([A-Z]{1,3})(\d{1,3})(?:\s*[–—-]\s*(?:[A-Z]{1,3})?(\d{1,3}))?\b/g)) {
    const a = +m[2], b = m[3] ? +m[3] : a;
    for (let i = a; i <= Math.min(Math.max(a, b), a + 60); i++) out.push(`${m[1]}${i}`);
  }
  return out;
}
function carries(b) {
  const t = table(b.text);
  const col = t.head.findIndex((h) => /carries/i.test(h));
  return col < 0 ? [] : t.rows.flatMap((r) => idsIn(r[col] || ''));
}
const natural = (a, b) => a.localeCompare(b, 'en', { numeric: true });
const uniq = (xs) => [...new Set(xs)].sort(natural);
const short = (h) => h.slice(0, 16);

/* ---------- generation ---------- */

function generate() {
  const rel = {
    client: `clients/${slug}/client.json`,
    plan: `clients/${slug}/design/SELL-PLAN.json`,
    direction: `clients/${slug}/design/DESIGN-DIRECTION.md`,
    cro: `clients/${slug}/design/CRO-SPEC.md`,
  };
  const optional = {
    checklist: 'engine/templates/CRO-CHECKLIST.md',
    rubric: `clients/${slug}/design/RUBRIC.md`,
    measurement: `clients/${slug}/design/MEASUREMENT.md`,
    missing: `clients/${slug}/source/missing.md`,
    parity: 'library/motion/MOBILE-PARITY.md',
    patterns: 'library/conversion/PATTERNS.md',
  };
  const read = (r) => { try { return fs.readFileSync(path.join(root, r), 'utf8'); } catch { return null; } };
  const src = Object.fromEntries(Object.entries(rel).map(([k, r]) => [k, read(r)]));
  const absent = Object.entries(src).filter(([, t]) => t == null).map(([k]) => rel[k]);
  if (absent.length) return { status: 'no-sources', reasons: absent.map((r) => `missing ${r}`) };
  const opt = Object.fromEntries(Object.entries(optional).map(([k, r]) => [k, read(r)]));
  const reasons = [], warnings = [];
  const fileSha = {};
  for (const [k, r] of Object.entries(rel)) fileSha[r] = sha(src[k]);
  for (const [k, r] of Object.entries(optional)) fileSha[r] = opt[k] == null ? 'absent' : sha(opt[k]);
  const sourcesSha = sha(Object.keys(fileSha).sort().map((r) => `${r}:${fileSha[r]}`).join('\n'));

  let client, plan;
  try { client = JSON.parse(src.client); } catch { reasons.push(`${rel.client} does not parse`); }
  try { plan = JSON.parse(src.plan); } catch { reasons.push(`${rel.plan} does not parse`); }
  if (reasons.length) return { status: 'invalid', reasons, sourcesSha };
  if (!client.pages || !client.pages[page]) reasons.push(`${rel.client} has no page "${page}"`);
  const pagePlan = plan.pages && plan.pages[page];
  if (!pagePlan) reasons.push(`${rel.plan} has no pages.${page}`);
  if (reasons.length) return { status: 'invalid', reasons, sourcesSha };
  const type = String(pagePlan.type || page).toLowerCase();
  const key = page.toLowerCase();
  const core = ['home', 'collection', 'product'].includes(type);

  // Design direction: §5 page subsection (required), §2 tokens and typography (required, by pointer), the rest by pointer.
  const dl = src.direction.split('\n'), dh = headings(dl);
  const d = { concept: section(dl, dh, 1, /concept/i), tokens: section(dl, dh, 2, /tokens/i), motion: section(dl, dh, 3, /motion/i),
    moments: section(dl, dh, 4, /signature/i), pages: section(dl, dh, 5, /^pages/i), facts: section(dl, dh, 6, /facts/i), tech: section(dl, dh, 7, /tech/i) };
  if (!d.tokens) reasons.push(`${rel.direction} has no §2 Tokens (tokens and typography)`);
  if (!d.pages) reasons.push(`${rel.direction} has no §5 Pages`);
  const pageDir = d.pages ? pageBlocks(dl, dh, d.pages, key, type) : [];
  if (d.pages && !pageDir.length) reasons.push(`${rel.direction} §5 has no subsection for "${page}" (type ${type})`);
  if (pageDir.length > 1) warnings.push(`${pageDir.length} subsections of DESIGN-DIRECTION §5 match type "${type}"; all are included`);
  const shell = d.pages ? within(dh, d.pages, 3).map((h) => block(dl, dh, h)).find((b) => /shell|every page/i.test(b.heading)) : null;
  for (const [k, label] of [['concept', '§1 Concept'], ['motion', '§3 Motion principles'], ['moments', '§4 Signature moments'], ['facts', '§6 Facts and gaps'], ['tech', '§7 Tech']]) {
    if (!d[k]) warnings.push(`${rel.direction} has no ${label}; nothing to point to`);
  }
  if (d.pages && !shell) warnings.push(`${rel.direction} §5 has no Shell (every page) subsection`);
  // Signature moments that name this page in brackets: "1. **Name** (home)."
  const moments = [];
  if (d.moments) {
    const items = [];
    let cur = null;
    for (const l of d.moments.text.split('\n').slice(1)) {
      if (/^\s*\d+[.)]\s/.test(l)) { cur = [l]; items.push(cur); }
      else if (!l.trim()) cur = null;
      else if (cur) cur.push(l);
    }
    const names = new RegExp(`\\b(${[key, type].map((x) => x.replace(/[^a-z0-9-]/g, '')).join('|')})s?\\b`, 'i');
    for (const it of items) {
      const brackets = [...it.join(' ').matchAll(/\(([^)]*)\)/g)].map((m) => m[1]);
      if (brackets.some((b) => names.test(b))) moments.push(it.join('\n'));
    }
  }

  // Conversion spec: §4 every page (required) + this page's table (required for home, collection, product) + add-ons; §5 first screen row.
  const cl = src.cro.split('\n'), ch = headings(cl);
  const must = section(cl, ch, 4, /must-have/i);
  const first = section(cl, ch, 5, /first phone screen/i);
  const facts = section(cl, ch, 1, /verified facts/i), holes = section(cl, ch, 2, /placeholder|not available/i);
  let every = null, own = [], addons = null;
  if (!must) reasons.push(`${rel.cro} has no §4 Must-have elements`);
  else {
    const subs = within(ch, must, 3).map((h) => block(cl, ch, h));
    every = subs.find((b) => /every page/i.test(b.heading)) || null;
    addons = subs.find((b) => /add-on/i.test(b.heading)) || null;
    own = pageBlocks(cl, ch, must, key, type).filter((b) => b !== every && b !== addons);
    if (!every) reasons.push(`${rel.cro} §4 has no "Every page" table`);
    if (!own.length) (core ? reasons : warnings).push(`${rel.cro} §4 has no table for "${page}" (type ${type})`);
  }
  let firstRows = [];
  if (first) {
    const t = table(first.text);
    const mine = (l) => { const c = l.trim().replace(/^\|/, '').split('|')[0].trim(); return same(firstWord(c), key) || same(firstWord(c), type); };
    const rows = t.lines.slice(1).filter(mine);
    if (!rows.length) (core ? reasons : warnings).push(`${rel.cro} §5 has no first-phone-screen row for "${page}"`);
    else firstRows = [...t.lines.slice(0, 2).filter((l, i) => i === 0 || /^\s*\|[\s:|-]+\|?\s*$/.test(l)), ...rows];
  } else (core ? reasons : warnings).push(`${rel.cro} has no §5 First phone screen`);
  if (reasons.length) return { status: 'invalid', reasons, warnings, sourcesSha };

  // ★ items of the checklist (shared by every page; listed so none is dropped).
  const stars = [];
  if (opt.checklist) {
    for (const r of table(opt.checklist).rows) if (/^\d+$/.test(r[0] || '') && /★/.test(r[1] || '')) stars.push(`#${r[0]} ${r[2]}`);
    if (!stars.length) warnings.push(`${optional.checklist} lists no ★ items`);
  } else warnings.push(`${optional.checklist} is missing; the ★ items are not listed`);

  // Coverage: every required row is placed by the plan or carried by a section of the direction (page or shell).
  const rowIds = (b) => (b ? table(b.text).rows.map((r) => r[0]).filter((x) => ID.test(x)) : []);
  const required = uniq([...rowIds(every), ...own.flatMap(rowIds)]);
  const planned = uniq((pagePlan.sections || []).flatMap((s) => Array.isArray(s.mustHaves) ? s.mustHaves : []).flatMap(idsIn));
  const carried = uniq([...pageDir.flatMap(carries), ...(shell ? carries(shell) : [])]);
  const uncovered = required.filter((x) => !planned.includes(x) && !carried.includes(x));

  // Shared parts by pointer.
  const ptr = [];
  const lineRef = (file, b, what) => ptr.push([what, file, `${b.start}–${b.end}`, short(sha(b.text))]);
  if (d.tokens) lineRef(rel.direction, d.tokens, 'Tokens and typography (§2)');
  if (d.concept) lineRef(rel.direction, d.concept, 'Concept (§1)');
  if (d.motion) lineRef(rel.direction, d.motion, 'Motion principles (§3)');
  if (d.moments) lineRef(rel.direction, d.moments, 'Signature moments, every page (§4)');
  if (shell) lineRef(rel.direction, shell, 'Shell, every page (§5)');
  if (d.facts) lineRef(rel.direction, d.facts, 'Facts and gaps (§6)');
  if (d.tech) lineRef(rel.direction, d.tech, 'Tech (§7)');
  if (facts) lineRef(rel.cro, facts, 'Verified facts to use (CRO-SPEC §1)');
  if (holes) lineRef(rel.cro, holes, 'Placeholders and client questions (CRO-SPEC §2)');
  const shared = ['shopper', 'diagnosis', 'heroProducts', 'gates', 'landing'].filter((k) => plan[k] !== undefined);
  if (shared.length) ptr.push([`Plan context: ${shared.join(', ')}`, rel.plan, `keys ${shared.join(', ')}`, short(sha(JSON.stringify(shared.map((k) => plan[k]))))]);
  for (const [k, what] of [['rubric', 'Design rubric'], ['missing', 'Facts that do not exist'], ['measurement', 'Event names (data-track)'], ['checklist', 'CRO checklist (20 items)'], ['parity', 'Mobile motion parity'], ['patterns', 'Conversion patterns (§2)']]) {
    if (opt[k] != null) ptr.push([what, optional[k], 'whole file', short(fileSha[optional[k]])]);
  }

  const L = [];
  L.push(`<!-- page-package v${VERSION} slug=${slug} page=${page} type=${type} sources-sha256=${sourcesSha} -->`);
  L.push(`# Page package: ${page} (${slug})`, '');
  L.push(`Generated by \`engine/tools/page-package.js\` from the files below; never edit it by hand. Use it only while`);
  L.push(`\`node engine/tools/page-package.js ${slug} ${page} --check\` prints \`fresh\`; otherwise read the full sources. The sources stay`);
  L.push(`in charge: where this package and a source differ, the source wins. Sections 1–3 are this page's own part, copied`);
  L.push(`verbatim; section 5 points to the shared parts. Read each pointer by its line range before you build.`, '');
  L.push('## Sources', '', '| File | sha256 |', '|---|---|');
  for (const r of Object.keys(fileSha).sort()) L.push(`| ${r} | ${fileSha[r] === 'absent' ? 'absent' : short(fileSha[r])} |`);
  L.push('', `## 1. Plan for this page (SELL-PLAN.json → pages.${page}, verbatim)`, '', '```json', JSON.stringify(pagePlan, null, 2), '```', '');
  L.push('## 2. Direction for this page (DESIGN-DIRECTION.md §5, verbatim)', '');
  for (const b of pageDir) L.push(`<!-- lines ${b.start}–${b.end} -->`, b.text, '');
  L.push('### Signature moments that name this page (§4, verbatim)', '');
  L.push(...(moments.length ? moments : ['None names this page in brackets. The whole list is a pointer in section 5.']), '');
  L.push('## 3. Conversion requirements (CRO-SPEC.md, verbatim)', '');
  for (const b of [every, ...own, addons].filter(Boolean)) L.push(`<!-- lines ${b.start}–${b.end} -->`, b.text, '');
  if (firstRows.length) L.push(`### First phone screen (§5, this page's row)`, '', ...firstRows, '');
  L.push('### ★ checklist items (engine/templates/CRO-CHECKLIST.md: each must score 1)', '');
  L.push(...(stars.length ? stars.map((s) => `- ${s}`) : ['- (not listed: see warnings)']), '');
  L.push('## 4. Coverage', '');
  L.push(`- Required rows (CRO-SPEC §4, every page + ${type}): ${required.length ? required.join(', ') : 'none'}`);
  L.push(`- Placed by the plan (mustHaves): ${planned.length ? planned.join(', ') : 'none'}`);
  L.push(`- Carried by the direction (§5 page + shell): ${carried.length ? carried.join(', ') : 'none'}`);
  L.push(uncovered.length
    ? `- **Placed nowhere: ${uncovered.join(', ')}.** Build each one or report why: CRO-SPEC drops a row only with a recorded reason.`
    : '- Placed nowhere: none.', '');
  L.push('## 5. Shared: read by line range, not copied here', '', '| What | File | Lines | sha256 |', '|---|---|---|---|');
  for (const p of ptr) L.push(`| ${p.join(' | ')} |`);
  L.push('', '## 6. Warnings', '', ...(warnings.length ? warnings.map((w) => `- ${w}`) : ['- none']), '');
  return { status: 'ok', text: L.join('\n'), type, sourcesSha, uncovered, warnings, reasons: [] };
}

/* ---------- commands ---------- */

const out = path.join(root, 'clients', String(slug), 'design', 'packages', `${page}.md`);
const relOut = path.relative(root, out);
function report(r) {
  if (has('json')) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`${r.status}  ${relOut}${r.bytes ? ` (${r.bytes} B)` : ''}`);
    for (const x of r.reasons || []) console.log(`  ✗ ${x}`);
    for (const x of r.warnings || []) console.log(`  ~ ${x}`);
    if (r.uncovered && r.uncovered.length) console.log(`  ! placed nowhere: ${r.uncovered.join(', ')}`);
  }
  process.exit(CODES[r.status] ?? 2);
}
const base = { slug, page, path: relOut };

if (!slug || !page || !NAME.test(slug) || !NAME.test(page) || !(has('check') || has('write') || has('print'))) {
  console.error('Usage: page-package.js <slug> <page> --check|--write|--print [--root DIR] [--json]');
  process.exit(2);
}
const g = generate();
const summary = (status, extra = {}) => ({ status, ...base, type: g.type, sourcesSha: g.sourcesSha, uncovered: g.uncovered || [], warnings: g.warnings || [], reasons: g.reasons || [], ...extra });
if (has('print')) {
  if (g.status !== 'ok') report(summary(g.status));
  process.stdout.write(g.text);
  process.exit(0);
}
if (has('write')) {
  if (g.status !== 'ok') report(summary(g.status));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const tmp = `${out}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, g.text);
  const again = generate();
  if (again.status !== 'ok' || again.text !== g.text) { fs.rmSync(tmp, { force: true }); report(summary('stale', { reasons: ['sources changed while packaging; nothing written'] })); }
  fs.renameSync(tmp, out);
  report(summary('written', { bytes: Buffer.byteLength(g.text) }));
}
// --check: fresh only when the file is exactly what the sources produce now.
if (g.status === 'no-sources') report(summary('no-sources'));
if (!fs.existsSync(out)) report(summary(g.status === 'ok' ? 'absent' : g.status));
if (g.status !== 'ok') report(summary('invalid'));
const cur = fs.readFileSync(out, 'utf8');
if (cur === g.text) report(summary('fresh', { bytes: Buffer.byteLength(cur) }));
const head = /sources-sha256=([0-9a-f]{64})/.exec(cur.split('\n')[0] || '');
report(summary('stale', { reasons: [head && head[1] !== g.sourcesSha ? 'sources changed since the package was written' : 'the package was edited by hand'] }));
