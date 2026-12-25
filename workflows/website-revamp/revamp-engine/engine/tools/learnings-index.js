// Learnings index: a generated, fingerprinted router into LEARNINGS.md. A session reads the index, then only the
// sections its stage needs (by line range), instead of the whole log. LEARNINGS.md stays the only source of the
// learnings; the index is derived from it and is never edited by hand.
// Usage (engine root or a brand folder; --root defaults to the folder that holds this engine/):
//   node engine/tools/learnings-index.js --check [--root DIR] [--json]  fresh 0 · stale 1 · invalid 2 · absent 3 · no LEARNINGS.md 4
//   node engine/tools/learnings-index.js --write [--root DIR]           (re)generate LEARNINGS-INDEX.md: deterministic, atomic
//   node engine/tools/learnings-index.js --print [--root DIR]           print what --write would write
// Anything but `fresh` means: read LEARNINGS.md in full, as before. Regenerate only where writing is allowed (the
// engine root, or a brand being created by new-brand.js); never migrate an existing brand folder.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const VERSION = 1;
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const root = path.resolve(flag('root', path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')));
const SRC = path.join(root, 'LEARNINGS.md');
const OUT = path.join(root, 'LEARNINGS-INDEX.md');
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');

// Stage rows, in WORKFLOW.md order. Domains are matched on each section's own words; they only route, they decide nothing.
const STAGES = [
  ['always', 'Always (the distilled rules)'],
  ['0-2', '0–2 intake · crawl · scaffold'],
  ['pm', '3 PM brief · 5 sell plan'],
  ['research', '4 audit · research'],
  ['direction', '5 direction · motion plan'],
  ['6', '6 build loop · critic · fact-check · CRO'],
  ['7-8b', '7–8b pitch · owner review · outreach'],
  ['new', 'New site (`--new`)'],
  ['engine', 'Engine work · stage 9 · status'],
];
const DOMAINS = [
  ['crawl', ['0-2'], /\bcrawl\w*|\bparser\b|robots\.txt|user-agent|navigation\.json|products?\.json|contact-sheet|--resume|\b40[13]\b|sitemap/gi],
  ['pm', ['pm'], /\bPM\b|product manager|revamp-pm|sell[- ]plan|pm-check|playbook|sell-probe|growth-lead|sell path/gi],
  ['research', ['research'], /\bauditor\b|\bresearch(?:er)?\b|lighthouse|benchmark/gi],
  ['design', ['direction', '6'], /art director|direction|palette|typograph\w*|\bfonts?\b|concept|hinge|\bcritic\b|32\/40|design bar/gi],
  ['motion', ['direction', '6'], /motion|gsap|scrolltrigger|parity|animat\w*|\bfps\b|pinned/gi],
  ['build', ['6'], /\bbuilder\b|build loop|hydration|\bvite\b|\bcss\b|component|Run B|\bloop\b/gi],
  ['cro', ['direction', '6'], /\bCRO\b|conversion|add to cart|17\/20|cro-probe|checkout/gi],
  ['facts', ['6'], /fact[- ]check\w*|missing\.md|placeholder|invent\w*|\bclaims?\b/gi],
  ['pitch', ['7-8b'], /pitch|\bdeck\b|outreach|\bemail\b|video script|founder|\bslides?\b|rubric/gi],
  ['new-site', ['new'], /new site|new-site|--new\b|BRIEF\.md|reference sites?|landing page/gi],
  ['engine', ['engine'], /models\.json|\bopus\b|\bsonnet\b|\btiers?\b|credits|new-brand\.js|ENGINE\.json|engine\/tools/gi],
];
const STOP = new Set('a an and the of on in to for from by with at is are was were be it its our their his her this that what why how not no only one two three four first new'.split(' '));
const MONTHS = { jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06', jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12' };

const clean = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|__/g, '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const cut = (s, n) => {
  if (s.length <= n) return s;
  const sp = s.lastIndexOf(' ', n - 1);
  return s.slice(0, sp > n * 0.6 ? sp : n - 1).replace(/[\s,;:.·(–-]+$/, '') + '…';
};
const firstSentence = (s) => { const m = s.match(/^(.+?[.!?])(?=\s|$)/); return m ? m[1] : s; };
const cells = (row) => row.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => clean(c));

function sections(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const heads = [];
  let fence = false;
  lines.forEach((l, i) => {
    if (/^\s*```/.test(l)) fence = !fence;
    else if (!fence && /^#{2,3} /.test(l)) heads.push(i);
  });
  return {
    total: lines.length,
    list: heads.map((h, k) => {
      const end = k + 1 < heads.length ? heads[k + 1] : lines.length; // exclusive
      const body = lines.slice(h + 1, end);
      return { heading: lines[h].replace(/^#+\s*/, '').trim(), level: lines[h].match(/^#+/)[0].length, from: h + 1, to: end,
        text: lines.slice(h, end).join('\n'), body };
    }),
  };
}

function dateOf(heading) {
  let m = heading.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}${m[2]}${m[3]}`;
  m = heading.match(/\b(\d{1,2}) (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* (\d{4})/i);
  return m ? `${m[3]}${MONTHS[m[2].toLowerCase()]}${m[1].padStart(2, '0')}` : '';
}

function refOf(heading) {
  const date = dateOf(heading);
  let title = heading.includes('·') ? heading.slice(heading.indexOf('·') + 1) : heading;
  title = title.replace(/\d{4}-\d{2}-\d{2}|\b\d{1,2} (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* \d{4}/gi, ' ');
  const words = title.toLowerCase().normalize('NFKD').replace(/['’]s\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/)
    .filter((w) => w && !STOP.has(w) && !/^(evening|night|morning)$/.test(w));
  return 'L-' + [date, ...words.slice(0, 3)].filter(Boolean).join('-');
}

function kindOf(heading) {
  if (/open engine work/i.test(heading)) return 'open-work';
  if (/results so far/i.test(heading)) return 'results';
  if (/what went wrong/i.test(heading)) return 'fixes';
  if (dateOf(heading)) return 'lesson';
  return 'standing';
}

function domainsOf(s) {
  const scored = DOMAINS.map(([name, stages, re]) => {
    const h = (s.heading.match(re) || []).length, b = (s.body.join('\n').match(re) || []).length;
    return { name, stages, score: h * 3 + b };
  }).filter((d) => d.score > 0).sort((a, b) => b.score - a.score || DOMAINS.findIndex((x) => x[0] === a.name) - DOMAINS.findIndex((x) => x[0] === b.name));
  if (!scored.length) return [];
  const top = scored[0].score;
  const keep = scored.filter((d) => d.score >= 3 && d.score >= top * 0.3).slice(0, 3);
  // Shown: domains at >= 30% of the strongest. Routed: only those at >= 50%, so a stage row lists what the section is about.
  return (keep.length ? keep : scored.slice(0, 1)).map((d) => ({ ...d, routes: d.score >= top * 0.5 }));
}

function bulletGist(line) {
  const t = line.replace(/^\s*(?:[-*]|\d+\.)\s+/, '');
  const m = t.match(/^\*\*(.+?)\*\*\s*(.*)$/);
  if (m) {
    const lead = clean(m[1]).replace(/[.:]+$/, '');
    if (lead.split(' ').length >= 4 || !m[2]) return lead;
    return `${lead}: ${firstSentence(clean(m[2]))}`;
  }
  return firstSentence(clean(t));
}

function gistOf(s) {
  const items = [];
  const body = s.body.filter((l) => l.trim());
  const rows = body.filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l));
  if (rows.length >= 2 && body.length && /^\s*\|/.test(body[0])) {
    const head = cells(rows[0]);
    const firsts = rows.slice(1).map((r) => cut(cells(r)[0] || '', 48)).filter(Boolean);
    items.push({ table: true, text: `${head.slice(0, 3).join(' · ')}: ${firsts.slice(0, 4).join('; ')}` });
  }
  for (const l of body) {
    if (items.length >= 3) break;
    if (/^\s*\|/.test(l) || /^\s*```/.test(l)) continue;
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(l)) items.push(bulletGist(l));
    else if (/^\S/.test(l)) items.push(firstSentence(clean(l)));
  }
  return cut(items.filter(Boolean).map((x) => (x.table ? cut(x.text, 200) : cut(x, 90))).join(' · '), 230);
}

function filesOf(s) {
  const count = new Map();
  for (const m of s.text.matchAll(/`([^`\s]+)`/g)) {
    const t = m[1].replace(/[),.;:]+$/, '');
    if (!/^(?:[\w@.-]+\/)*[\w@.-]+\.(?:js|mjs|json|md|css|ts|tsx|jsx)$/.test(t) && !/^\/revamp(?:-[\w]+)?$/.test(t)) continue;
    const k = t.startsWith('/') ? t : path.basename(t);
    count.set(k, (count.get(k) || 0) + 1);
  }
  return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k]) => k);
}

function analyse(src) {
  const { total, list } = sections(src);
  const seen = new Map();
  // Section hashes ignore trailing blank lines, so appending a section does not mark the one before it as changed.
  const entries = list.map((s) => {
    let ref = refOf(s.heading);
    if (seen.has(ref)) ref = `${ref}-${sha(s.heading).slice(0, 3)}`;
    seen.set(ref, true);
    const kind = kindOf(s.heading);
    const doms = domainsOf(s);
    let stages = kind === 'standing' || kind === 'fixes' ? ['always'] : [...new Set(doms.filter((d) => d.routes).flatMap((d) => d.stages))];
    if (kind === 'open-work' || kind === 'results') stages = [...new Set(['engine', ...stages])];
    if (!stages.length) stages = ['engine'];
    return { ...s, ref, kind, domains: doms.map((d) => d.name), stages, hash: sha(s.text.replace(/\s+$/, '')).slice(0, 8), gist: gistOf(s), files: filesOf(s) };
  });
  return { total, entries };
}

function build(src) {
  const { total, entries } = analyse(src);
  const bytes = Buffer.byteLength(src);
  const first = entries.length ? entries[0].from : total + 1;
  const out = [];
  out.push('# LEARNINGS index (generated: do not edit)', '');
  out.push(`<!-- learnings-index v${VERSION} source-sha256=${sha(src)} sections=${entries.length} lines=${total} -->`, '');
  out.push(`Routes into \`LEARNINGS.md\` (${bytes.toLocaleString('en-US')} B, ${total} lines, ${entries.length} sections; lines 1–${first - 1} are its title). LEARNINGS.md stays the only source: add learnings there, then run \`node engine/tools/learnings-index.js --write\`. Gates, thresholds and non-negotiables live in \`CLAUDE.md\`, \`WORKFLOW.md\` and the probe scripts, never only here.`, '');
  out.push('**Use:** 1. `node engine/tools/learnings-index.js --check`: anything but `fresh` → read LEARNINGS.md in full. 2. Read the **Always** sections, then the rows for your stage, and any row whose gist or files match the task. 3. Open a section with Read: offset = first line, limit = the line count. Unsure whether a section matters → read it.', '');
  out.push('## By stage', '', '| Stage | Sections |', '|---|---|');
  for (const [id, label] of STAGES) {
    const refs = entries.filter((e) => e.stages.includes(id)).map((e) => e.ref);
    if (refs.length) out.push(`| ${label} | ${refs.join(', ')} |`);
  }
  out.push('', '## Sections', '', '| Ref | Lines | KB | Kind | Domains | Gist | Files and tools | Hash |', '|---|---|---|---|---|---|---|---|');
  for (const e of entries) {
    const kb = (Buffer.byteLength(e.text) / 1024).toFixed(1);
    out.push(`| ${e.ref} | ${e.from}–${e.to} (${e.to - e.from + 1}) | ${kb} | ${e.kind} | ${e.domains.join(', ') || '-'} | ${e.gist || clean(e.heading)} | ${e.files.map((f) => '`' + f + '`').join(' ') || '-'} | ${e.hash} |`);
  }
  out.push('');
  return out.join('\n');
}

function check() {
  if (!fs.existsSync(SRC)) return { status: 'no-source', code: 4, root };
  if (!fs.existsSync(OUT)) return { status: 'absent', code: 3, root, fallback: 'read LEARNINGS.md in full' };
  const src = fs.readFileSync(SRC, 'utf8');
  const idx = fs.readFileSync(OUT, 'utf8');
  const want = build(src);
  const { entries } = analyse(src);
  if (idx === want) return { status: 'fresh', code: 0, root, sections: entries.length, source_sha256: sha(src) };
  const m = idx.match(/<!-- learnings-index v(\d+) source-sha256=([0-9a-f]{64}) sections=(\d+)/);
  if (!m) return { status: 'invalid', code: 2, root, why: 'no generator header', fallback: 'read LEARNINGS.md in full' };
  if (m[2] !== sha(src) || Number(m[1]) !== VERSION) {
    const old = new Map([...idx.matchAll(/^\| (L-[\w-]+) \|.*\| ([0-9a-f]{8}) \|$/gm)].map((x) => [x[1], x[2]]));
    const now = new Map(entries.map((e) => [e.ref, e.hash]));
    return { status: 'stale', code: 1, root, why: m[2] !== sha(src) ? 'LEARNINGS.md changed since the index was generated' : `generator v${m[1]} → v${VERSION}`,
      changed: [...now].filter(([k, v]) => old.has(k) && old.get(k) !== v).map(([k]) => k),
      added: [...now.keys()].filter((k) => !old.has(k)), removed: [...old.keys()].filter((k) => !now.has(k)),
      fallback: 'read LEARNINGS.md in full, or --write where writing is allowed' };
  }
  return { status: 'invalid', code: 2, root, why: 'index differs from the generator output for this source (edited by hand, or the generator changed without a version bump)', fallback: 'read LEARNINGS.md in full' };
}

function write() {
  if (!fs.existsSync(SRC)) { console.error(`no LEARNINGS.md in ${root}`); process.exit(4); }
  const src = fs.readFileSync(SRC, 'utf8');
  const text = build(src);
  const tmp = `${OUT}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, text);
  if (sha(fs.readFileSync(SRC, 'utf8')) !== sha(src)) { fs.rmSync(tmp); console.error('LEARNINGS.md changed while indexing; nothing written'); process.exit(1); }
  fs.renameSync(tmp, OUT);
  return { status: 'written', file: OUT, bytes: Buffer.byteLength(text), sections: analyse(src).entries.length, source_sha256: sha(src) };
}

if (args.includes('--write')) {
  const r = write();
  console.log(args.includes('--json') ? JSON.stringify(r) : `written ${path.relative(process.cwd(), r.file) || r.file} (${r.sections} sections, ${r.bytes} B)`);
} else if (args.includes('--print')) {
  if (!fs.existsSync(SRC)) { console.error(`no LEARNINGS.md in ${root}`); process.exit(4); }
  process.stdout.write(build(fs.readFileSync(SRC, 'utf8')));
} else {
  const r = check();
  if (args.includes('--json')) console.log(JSON.stringify(r));
  else {
    const extra = r.status === 'stale' ? ` (${r.why}; changed ${r.changed.length}, added ${r.added.length}, removed ${r.removed.length})` : r.why ? ` (${r.why})` : '';
    console.log(`${r.status}${extra}${r.fallback ? ` → ${r.fallback}` : ''}`);
  }
  process.exit(r.code);
}
