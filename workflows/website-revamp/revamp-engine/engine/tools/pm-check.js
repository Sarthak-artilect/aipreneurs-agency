// PM check: is the sell plan complete, and does its page structure obey this category's gate numbers, before anything is
// designed or built? A plan that puts three screens of story above the first product fails here, in a second, instead of
// after a build. It also renders the plan as design/SELL-PLAN.md, the tables the owner reads at the gate.
//
// Usage (from a brand folder): node engine/tools/pm-check.js <slug> [--plan <file>] [--no-render]
// Exit 1 when a check fails. Gate numbers: library/pm/gates.json (see engine/tools/pm-gates.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadGates, gatesFor, looser } from './pm-gates.js';

const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : null; };
const slug = argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--plan');
if (!slug) { console.error('Usage: pm-check <slug> [--plan file] [--no-render]'); process.exit(2); }
const planFile = path.resolve(flag('plan') || `clients/${slug}/design/SELL-PLAN.json`);
if (!fs.existsSync(planFile)) { console.error(`No plan at ${planFile}. The PM writes it from engine/templates/SELL-PLAN.json.`); process.exit(2); }
let plan;
try { plan = JSON.parse(fs.readFileSync(planFile, 'utf8')); } catch (e) { console.error(`The plan is not valid JSON: ${e.message}`); process.exit(1); }
const clientFile = path.resolve(`clients/${slug}/client.json`);
const client = fs.existsSync(clientFile) ? JSON.parse(fs.readFileSync(clientFile, 'utf8')) : { pages: {} };
const G = loadGates();
const here = path.dirname(fileURLToPath(import.meta.url));
const playbook = [path.resolve('library/pm/categories'), path.join(here, '../../library/pm/categories')].map((d) => path.join(d, `${plan.category}.md`)).find((f) => fs.existsSync(f));

const STORE = ['single-hero', 'small-range', 'mid-catalogue', 'wide-catalogue', 'landing'];
const DECISION = ['impulse', 'considered', 'fit-anxious', 'replenish', 'gift', 'lead'];
const AWARE = ['unaware', 'problem', 'solution', 'product', 'most'];
const JOBS = ['sell', 'choose', 'prove', 'reassure', 'explain', 'story', 'capture', 'navigate'];
const MOTION = ['none', 'reveal', 'signature'];
const FACT_JOBS = ['sell', 'prove', 'reassure', 'explain', 'story'];

const checks = [];
const add = (area, ok, text, soft = false) => checks.push({ area, ok: !!ok, text, soft });
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const typeOfKey = (k) => (/^(home|collection|product|landing)/.exec(k) || [])[1] || 'landing';
const r1 = (n) => Math.round(n * 10) / 10;
// Revamp PXL (library/pm/PM-MINDSET.md §5): 11 answers, each with its own maximum. 12+ do now · 8–11 next round · 7 or less park.
const PXL_MAX = [1, 2, 2, 1, 1, 1, 1, 1, 1, 3, 3];
const pxlOk = (a) => Array.isArray(a) && a.length === PXL_MAX.length && a.every((n, i) => Number.isInteger(n) && n >= 0 && n <= PXL_MAX[i]);
const pxl = (a) => (pxlOk(a) ? a.reduce((x, y) => x + y, 0) : 0);
const verdict = (n) => (n >= 12 ? 'do now' : n >= 8 ? 'next round' : 'park');
const exists = (src) => { const f = String(src).split(/[#:]/)[0].trim(); return !/^(clients|library|engine)\//.test(f) || fs.existsSync(path.resolve(f)); };

// A. Nothing left unfilled.
const todos = [];
(function walk(v, at) {
  if (typeof v === 'string') { if (/\bTODO\b/.test(v) && !at.endsWith('_doc')) todos.push(at); return; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, at ? `${at}.${k}` : k);
})(plan, '');
add('complete', todos.length === 0, todos.length ? `${todos.length} TODO left, e.g. ${todos.slice(0, 4).join(', ')}` : 'no TODO left');

// B. The shopper and the category.
add('category', !!playbook, playbook ? `playbook library/pm/categories/${plan.category}.md` : `no playbook named "${plan.category}" in library/pm/categories/ (research it first, or pick the closest and say so in openQuestions)`);
add('category', STORE.includes(plan.storeType), `storeType "${plan.storeType}" (one of ${STORE.join(', ')})`);
const sh = plan.shopper || {};
add('shopper', ['who', 'from', 'landsOn', 'job', 'nextAction'].every((k) => str(sh[k])), 'who, from, landsOn, job and nextAction answered');
add('shopper', DECISION.includes(sh.decision) && AWARE.includes(sh.awareness), `decision "${sh.decision}", awareness "${sh.awareness}"`);
add('shopper', Array.isArray(sh.mustBelieve) && sh.mustBelieve.length >= 2 && sh.mustBelieve.length <= 4, `${(sh.mustBelieve || []).length} beliefs (2 to 4)`);
if (plan.mode !== 'new') {
  const d = plan.diagnosis || [];
  const good = d.filter((x) => str(x.problem) && str(x.measured) && str(x.source) && exists(x.source) && pxlOk(x.pxl));
  add('diagnosis', good.length >= 3, `${good.length} of ${d.length} problems carry a measured number, a source file that exists and the 11 PXL answers of PM-MINDSET §5 (need 3)`);
}
if (plan.storeType !== 'landing') add('products', (plan.heroProducts || []).length >= 1 && plan.heroProducts.every((p) => str(p.handle) && str(p.why)), `${(plan.heroProducts || []).length} hero products named with a reason`);

// C. Every page type in client.json has a plan, and the plan obeys the gates.
const types = [...new Set(Object.keys(client.pages || {}).map(typeOfKey))];
const pageOrder = [...new Set([...types, ...Object.keys(plan.pages || {})])];
const layout = {};
for (const key of pageOrder) {
  const p = (plan.pages || {})[key];
  if (!p) { add(key, false, `client.json has a ${key} page and the plan has no "${key}" entry`); continue; }
  const type = p.type || typeOfKey(key);
  const g = gatesFor(G, plan.category, type, plan.gates || {}, plan.storeType);
  const secs = Array.isArray(p.sections) ? p.sections : [];
  add(key, str(p.job) && str(p.primaryAction), 'job and primary action stated');
  const fs1 = p.firstScreen || {}, shows = (fs1.shows || []).map((s) => String(s).toLowerCase());
  add(key, str(fs1.headline) && str(fs1.cta), 'first phone screen: headline and button wording written');
  if (type === 'product') add(key, ['name', 'price', 'buy'].every((w) => shows.some((s) => s.includes(w))), `first phone screen shows name, price and buy (has: ${shows.join(', ') || 'nothing'})`);
  if (type === 'collection') add(key, shows.some((s) => s.includes('card')), 'first phone screen shows the first product card');
  add(key, secs.length >= 3, `${secs.length} sections (need at least 3)`);
  const bad = secs.filter((s) => !str(s.id) || !JOBS.includes(s.job) || typeof s.sells !== 'boolean' || !(s.screens > 0 && s.screens <= 4) || !MOTION.includes(s.motion || 'none') || !str(s.acceptance));
  add(key, bad.length === 0, bad.length ? `${bad.length} sections miss an id, a job (${JOBS.join(' | ')}), sells true/false, screens (0 to 4), motion (${MOTION.join(' | ')}) or an acceptance check: ${bad.map((s) => s.id || '?').join(', ')}` : 'every section has a job, a size, a motion level and an acceptance check');
  const noSource = secs.filter((s) => FACT_JOBS.includes(s.job) && (!str(s.source) || !exists(s.source)));
  add(key, noSource.length === 0, noSource.length ? `sections with no source file, or one that does not exist: ${noSource.map((s) => s.id).join(', ')}` : 'every fact-carrying section names a source file that exists');
  add(key, secs.filter((s) => s.motion === 'signature').length <= 1, 'at most one signature moment on the page');

  // A sticky bar with a real buy action covers a run of sections: they count against the stretch with nothing to buy,
  // as sell-probe counts them (a bar that only navigates does not). Page field: stickyBuyBar { from, to, action }.
  const bar = p.stickyBuyBar && str(p.stickyBuyBar.from) && str(p.stickyBuyBar.action) ? p.stickyBuyBar : null;
  const fromI = bar ? secs.findIndex((s) => s.id === bar.from) : -1;
  const toI = bar ? (bar.to && bar.to !== 'end' ? secs.findIndex((s) => s.id === bar.to) : secs.length - 1) : -1;
  if (p.stickyBuyBar) add(key, !!bar && fromI >= 0 && toI >= fromI, bar && fromI >= 0 && toI >= fromI ? `sticky buy bar "${bar.action}" from ${bar.from} to ${bar.to || 'end'}` : 'stickyBuyBar needs from (a section id on this page), to (a section id or "end") and action (the buy wording)');
  // Positions in phone screens. A pinned section costs its own height plus the scroll it holds.
  let y = 0, firstSell = null, leadIn = 0, run = 0, worst = { len: 0, from: 0 }, runStart = 0;
  const rows = secs.map((s, i) => {
    const len = (s.screens || 0) + (s.pinScreens || 0), row = { ...s, start: r1(y), len: r1(len), barBuy: fromI >= 0 && i >= fromI && i <= toI };
    if (s.sells || row.barBuy) { if (s.sells && firstSell == null) firstSell = y; run = 0; }
    else {
      if (firstSell == null && ['story', 'explain', 'prove', 'capture'].includes(s.job)) leadIn += len;
      if (!run) runStart = y;
      run += len;
      if (run > worst.len) worst = { len: run, from: runStart };
    }
    y += len; return row;
  });
  const total = y, pinned = secs.reduce((a, s) => a + (s.pinScreens || 0), 0);
  layout[key] = { type, rows, total: r1(total), firstSell: firstSell == null ? null : r1(firstSell), g };
  if (type === 'home' || type === 'collection' || type === 'landing') {
    const what = type === 'landing' ? 'the primary action' : 'a buyable product';
    if (g.firstProductMaxScreens != null || type === 'landing') {
      const limit = type === 'landing' ? 1 : g.firstProductMaxScreens;
      add(key, firstSell != null && firstSell < limit, firstSell == null ? `no section carries ${what} (sells: true)` : `the first section with ${what} starts ${r1(firstSell)} screens down (limit ${limit})`);
    }
    if (g.maxLeadInScreens != null) add(key, leadIn <= g.maxLeadInScreens, `${r1(leadIn)} screens of story, explanation or proof before ${what} (limit ${g.maxLeadInScreens})`);
    if (g.maxLengthScreens != null) add(key, total <= g.maxLengthScreens, `planned length ${r1(total)} phone screens (guide ${g.maxLengthScreens}; a guide, not a gate: say in openQuestions why the page needs more)`, true);
    if (g.maxNoSellStretchScreens != null) add(key, worst.len <= g.maxNoSellStretchScreens, worst.len ? `longest stretch with nothing to buy: ${r1(worst.len)} screens from screen ${r1(worst.from)} (limit ${g.maxNoSellStretchScreens})` : 'something to buy in every section');
  }
  if (type === 'product') add(key, secs[0] && secs[0].sells, 'the product page opens on the buy block');
  if (g.maxPinnedBeforeProductsScreens != null && type !== 'product') {
    // scroll held by sections that come before the first one a visitor can buy from
    let early = 0, hit = false;
    for (const s of secs) { if (s.sells) hit = true; if (!hit) early += s.pinScreens || 0; }
    add(key, early <= g.maxPinnedBeforeProductsScreens, `${r1(early)} screens of pinned scroll before the first section a visitor can buy from (limit ${g.maxPinnedBeforeProductsScreens})`);
  }
  if (g.maxPinnedScreens != null) add(key, pinned <= g.maxPinnedScreens, `${r1(pinned)} screens of pinned scroll planned (limit ${g.maxPinnedScreens})`);
}

// D. Gate overrides: tighter needs a reason, looser needs the senior.
const overrides = [];
for (const [type, o] of Object.entries(plan.gates || {})) {
  if (type.startsWith('_') || !o || typeof o !== 'object') continue;
  const base = gatesFor(G, plan.category, type, {}, plan.storeType);
  for (const [k, v] of Object.entries(o)) { if (k.startsWith('_')) continue; overrides.push({ type, k, v, base: base[k], loose: looser(k, v, base[k]), why: o._why }); }
}
const noWhy = overrides.filter((o) => !str(o.why));
if (overrides.length) add('gates', noWhy.length === 0, noWhy.length ? `overrides with no "_why": ${noWhy.map((o) => `${o.type}.${o.k}`).join(', ')}` : `${overrides.length} gate overrides, each with a reason`);
const loose = overrides.filter((o) => o.loose);
if (loose.length) add('gates', plan.senior && plan.senior.asked === true && str(plan.senior.answer), `${loose.map((o) => `${o.type}.${o.k} ${o.base} → ${o.v}`).join(', ')} is looser than the category allows: needs the senior's recorded answer (revamp-growth-lead)`);

// E. The team.
const team = plan.team || [];
const badTeam = team.filter((m) => !str(m.role) || !str(m.task) || !str(m.deliverable) || !Array.isArray(m.acceptance) || !m.acceptance.length);
add('team', team.length > 0 && badTeam.length === 0, team.length ? (badTeam.length ? `${badTeam.length} team rows miss a role, task, deliverable or acceptance list` : `${team.length} team members, each with a task, a deliverable and acceptance checks`) : 'no team named');

const failed = checks.filter((c) => !c.ok && !c.soft);

// Render the owner's view.
if (!argv.includes('--no-render')) {
  const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const L = [];
  L.push(`# Sell plan: ${plan.brand || slug}`, '', `> Rendered from \`design/SELL-PLAN.json\` by \`pm-check.js\`. Edit the JSON, not this file. Status: **${plan.status || 'draft'}** · check: **${failed.length ? `${failed.length} FAILED` : 'PASS'}**`, '');
  L.push('| | |', '|---|---|', `| Category | ${esc(plan.category)}${plan.subtype ? ` · ${esc(plan.subtype)}` : ''} (\`library/pm/categories/${esc(plan.category)}.md\`) |`, `| Store type | ${esc(plan.storeType)} · confidence ${esc(plan.confidence)} |`,
    `| Who lands | ${esc(sh.who)} |`, `| From | ${esc(sh.from)} |`, `| Lands on | ${esc(sh.landsOn)} |`, `| Decision | ${esc(sh.decision)} · awareness: ${esc(sh.awareness)} |`, `| Job | ${esc(sh.job)} |`,
    `| Must believe | ${(sh.mustBelieve || []).map(esc).join(' · ')} |`, `| The one action | ${esc(sh.nextAction)} |`, '');
  if ((plan.diagnosis || []).length) {
    L.push('## What stops the sale today', '', '| # | Problem | Measured | What the shopper does | Fix | Score /17 | Verdict |', '|---|---|---|---|---|---|---|');
    for (const d of [...plan.diagnosis].sort((a, b) => pxl(b.pxl) - pxl(a.pxl))) L.push(`| ${esc(d.id)} | ${esc(d.problem)} | ${esc(d.measured)} | ${esc(d.cost)} | ${esc(d.fix)} | ${pxl(d.pxl)} | ${verdict(pxl(d.pxl))} |`);
    L.push('');
  }
  if ((plan.heroProducts || []).length) L.push('## Products the site leads with', '', '| Product | Why |', '|---|---|', ...plan.heroProducts.map((p) => `| ${esc(p.handle)} | ${esc(p.why)} |`), '');
  for (const [key, lay] of Object.entries(layout)) {
    const p = plan.pages[key], f = p.firstScreen || {};
    L.push(`## ${key[0].toUpperCase()}${key.slice(1)}: ${esc(p.job)}`, '', `**First phone screen:** "${esc(f.headline)}" · shows ${(f.shows || []).map(esc).join(', ')} · button "${esc(f.cta)}"${f.proof ? ` · proof: ${esc(f.proof)}` : ''}`, '',
      '| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |', '|---|---|---|---|---|---|---|---|');
    for (const r of lay.rows) L.push(`| ${r.start} | ${esc(r.id)} | ${esc(r.job)} | ${r.sells ? '● yes' : r.barBuy ? '◐ buy bar' : '–'} | ${r.len}${r.pinScreens ? ` (${r.pinScreens} pinned)` : ''} | ${esc(r.motion || 'none')} | ${esc(r.content)}${(r.mustHaves || []).length ? ` \`${r.mustHaves.join(' ')}\`` : ''} | ${esc(r.acceptance)} |`);
    L.push('', `Planned length: **${lay.total} screens** · first thing to buy at screen **${lay.firstSell ?? 'none'}**${p.stickyBuyBar ? ` · sticky buy bar "${esc(p.stickyBuyBar.action)}" from ${esc(p.stickyBuyBar.from)} to ${esc(p.stickyBuyBar.to || 'end')}` : ''}`, '');
  }
  if ((plan.landing || []).length) L.push('## Where a paid click lands', '', '| Ad | Lands on | Why |', '|---|---|---|', ...plan.landing.map((l) => `| ${esc(l.ad)} | ${esc(l.landOn)} | ${esc(l.why)} |`), '');
  L.push('## Gate numbers for this brand', '', '| Page | Gate | Category number | This brand | Why |', '|---|---|---|---|---|');
  for (const [key, lay] of Object.entries(layout)) for (const [k, v] of Object.entries(lay.g)) { const o = overrides.find((x) => x.type === lay.type && x.k === k); L.push(`| ${key} | ${k} | ${o ? esc(o.base) : esc(v)} | ${o ? `**${esc(o.v)}**${o.loose ? ' (looser)' : ''}` : 'same'} | ${o ? esc(o.why) : ''} |`); }
  L.push('');
  if (team.length) L.push('## Team', '', '| Role | Task | Delivers | Accepted when |', '|---|---|---|---|', ...team.map((m) => `| ${esc(m.role)} | ${esc(m.task)} | ${esc(m.deliverable)} | ${(m.acceptance || []).map(esc).join(' · ')} |`), '');
  if (plan.senior && plan.senior.asked) L.push('## Asked the senior', '', `**Question:** ${esc(plan.senior.question)}`, '', `**Answer:** ${esc(plan.senior.answer)}`, '');
  if ((plan.openQuestions || []).length) L.push('## Open questions for the owner', '', ...plan.openQuestions.map((q) => `- ${q}`), '');
  L.push('## Plan check', '', ...checks.map((c) => `- ${c.ok ? '✓' : c.soft ? '~' : '✗'} **${c.area}**: ${c.text}`), '');
  fs.writeFileSync(planFile.replace(/\.json$/, '.md'), L.join('\n'));
}

console.log(`${failed.length ? 'FAIL' : 'PASS'}  sell plan for ${plan.brand || slug}  (category ${plan.category}, ${plan.storeType})`);
for (const c of checks) console.log(`  ${c.ok ? '✓' : c.soft ? '~' : '✗'} [${c.area}] ${c.text}`);
if (!argv.includes('--no-render')) console.log(`  rendered: ${path.relative(process.cwd(), planFile.replace(/\.json$/, '.md'))}`);
process.exit(failed.length ? 1 : 0);
