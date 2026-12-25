// Sell compare: the live site against the new store, number by number, from saved sell-probe runs.
// It re-judges the saved measurements with today's gate numbers (library/pm/gates.json and the brand's plan), so a
// changed gate never needs a new measurement. This is the table the PM audit, the owner gate and the pitch pack use.
//
// Usage (from a brand folder):
//   node engine/tools/sell-compare.js <slug>                    reads clients/<slug>/audit/sell-probe/<page>.json and <page>-live.json
//   node engine/tools/sell-compare.js --dir <folder> [--category <id>] [--store-type <type>]     any sell-probe output folder
// Options: --json (print JSON instead of tables) · --out <file.md> (also save the tables)
// Verdicts: FAILS (the new store breaks a gate; "live passes" is added when the live site meets it) and "behind live"
// (the new store passes but is clearly behind the live site: the PM has to say why). Exit 1 when a gate fails.
import fs from 'node:fs';
import path from 'node:path';
import { loadGates, gatesFor, readPlan, judge } from './pm-gates.js';

const argv = process.argv.slice(2);
const VALUE = ['dir', 'category', 'store-type', 'out'];
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : null; };
const slug = argv.find((a, i) => !a.startsWith('--') && !VALUE.includes((argv[i - 1] || '').replace(/^--/, '')));
const dir = path.resolve(flag('dir') || (slug ? `clients/${slug}/audit/sell-probe` : ''));
if (!fs.existsSync(dir)) { console.error('Usage: sell-compare <slug>   or   sell-compare --dir <folder> [--category id] [--store-type type]'); process.exit(2); }
const plan = slug && !flag('dir') ? readPlan(slug) : null;
const G = loadGates();

// Only sell-probe results: an agent's side file in the same folder (bnbme's product-live-overlay.json) has no metrics.
const read = (f) => { try { const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); return j && j.metrics ? j : null; } catch { return null; } };
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
const pages = [...new Set(files.map((f) => f.replace(/(-live)?\.json$/, '')))];
const order = (p) => (p.startsWith('home') ? 0 : p.startsWith('collection') ? 1 : p.startsWith('product') ? 2 : 3);
pages.sort((a, b) => order(a) - order(b) || a.localeCompare(b));

// One row per number. better: which direction is better for the shopper.
const ROWS = {
  list: [
    ['first product', 'First product with a price, screens down', (m) => m.firstProduct?.screens ?? null, 'low'],
    ['a choice of products', '4th different product, screens down', (m) => m.choice?.fourth ?? null, 'low'],
    ['products in the first 3 screens', 'Products in the first 3 screens', (m) => m.cards.first3, 'high'],
    ['longest stretch with nothing to buy', 'Longest stretch with nothing to buy, screens', (m) => m.longestNoSell.screens, 'low'],
    ['scroll pinned before the products', 'Scroll held before the products, screens', (m) => m.pinnedBeforeProductsScreens ?? 0, 'low'],
    ['scroll pinned', 'Scroll held in all, screens', (m) => m.pinnedScreens, 'low'],
    ['page length', 'Page length, screens', (m) => m.lengthScreens, 'low'],
    ['product pictures arrive', 'Product pictures still blank after 1.5 s', (m) => m.images.never, 'low'],
    ['first second', 'Headline and a button readable, seconds', (m) => (m.readyMs == null ? null : Math.round(m.readyMs / 100) / 10), 'low'],
  ],
  product: [
    ['price in the first screen', 'Price in the first phone screen', (m) => (m.firstScreen.price ? 'yes' : 'no'), 'yes'],
    ['buy button in the first screen', 'Buy button in the first phone screen', (m) => (m.firstScreen.buy && !m.firstScreen.buyCovered ? 'yes' : m.firstBuy ? `no (${m.firstBuy.screens} down)` : 'no'), 'yes'],
    ['scroll pinned', 'Scroll held, screens', (m) => m.pinnedScreens, 'low'],
    ['first second', 'Headline and a button readable, seconds', (m) => (m.readyMs == null ? null : Math.round(m.readyMs / 100) / 10), 'low'],
  ],
};
// Is the new store (a) clearly behind the live site (b)? Small differences are noise: half a screen and a fifth for
// distances, two products and a quarter for counts. Page length and load timing are judged by their limits only.
const behind = (id, a, b, better) => {
  if (a == null || b == null || id === 'page length' || id === 'first second') return false;
  if (better === 'yes') return String(b).startsWith('yes') && !String(a).startsWith('yes');
  if (better === 'high') return b - a >= 2 && a <= b * 0.75;
  return a - b >= 0.5 && a >= b * 1.2;
};

const result = { dir, category: null, storeType: null, pages: {}, fails: 0, worseThanLive: 0 };
for (const p of pages) {
  const now = read(`${p}.json`), live = read(`${p}-live.json`);
  const any = now || live; if (!any) continue;
  const type = any.type === 'landing' ? 'landing' : any.type === 'product' ? 'product' : 'list';
  const category = flag('category') || (plan && plan.category) || any.category;
  const storeType = flag('store-type') || (plan && plan.storeType) || any.storeType || null;
  result.category = category; result.storeType = storeType;
  const g = gatesFor(G, category === 'default' ? null : category, any.type, (plan && plan.gates) || {}, storeType);
  const jn = now ? judge(now.metrics, any.type, g) : [], jl = live ? judge(live.metrics, any.type, g) : [];
  const rows = [];
  for (const [id, label, get, better] of ROWS[type === 'landing' ? 'list' : type]) {
    const cn = jn.find((c) => c.id === id), cl = jl.find((c) => c.id === id);
    if (!cn && !cl && !['Page length, screens'].includes(label)) continue; // this gate is off for this page type
    const vNow = now ? get(now.metrics) : null, vLive = live ? get(live.metrics) : null;
    let limit = (cn || cl) && (cn || cl).limit != null ? (cn || cl).limit : better === 'yes' ? 'yes' : '';
    if (id === 'first second' && typeof limit === 'number') limit = limit / 1000;
    if (better === 'yes') limit = 'yes';
    const soft = !!((cn || cl) && (cn || cl).soft);
    const fail = cn ? !cn.ok && !soft : false, liveOk = cl ? (soft ? null : cl.ok) : null;
    const back = !fail && behind(id, vNow, vLive, better);
    rows.push({ id, label: soft ? `${label} (guide)` : label, live: vLive, now: vNow, limit, livePass: liveOk, nowPass: cn ? (soft ? null : cn.ok) : null, soft,
      verdict: !now ? 'not built' : fail && liveOk === true ? 'FAILS (live passes)' : fail ? 'FAILS' : soft && cn && !cn.ok ? 'over the guide' : back ? 'behind live' : 'ok' });
  }
  result.pages[p] = { type: any.type, url: now ? now.url : null, liveUrl: live ? live.url : null, rows,
    fails: rows.filter((r) => r.verdict.startsWith('FAILS')).length, liveFails: rows.filter((r) => r.livePass === false).length,
    worseThanLive: rows.filter((r) => r.verdict === 'FAILS (live passes)' || r.verdict === 'behind live').length,
    sellingShare: { live: live ? live.metrics.sellingShare : null, now: now ? now.metrics.sellingShare : null },
    stickyBar: { live: live ? live.metrics.stickyBar : null, now: now ? now.metrics.stickyBar : null } };
  result.fails += result.pages[p].fails; result.worseThanLive += result.pages[p].worseThanLive;
}

if (argv.includes('--json')) { console.log(JSON.stringify(result, null, 2)); process.exit(result.fails ? 1 : 0); }
const show = (v) => (v == null ? '–' : String(v));
const L = [`# Sell path: live site against the new store`, '', `Category \`${result.category}\`${result.storeType ? ` · ${result.storeType}` : ''} · phone 390 × 844 · one screen = 844 px. Limits: \`library/pm/gates.json\`${plan ? ' and `design/SELL-PLAN.json`' : ''}.`, ''];
for (const [p, d] of Object.entries(result.pages)) {
  L.push(`## ${p}`, '', '| Number | Live site | New store | Limit | Verdict |', '|---|---|---|---|---|');
  for (const r of d.rows) L.push(`| ${r.label} | ${show(r.live)}${r.livePass === false ? ' ✗' : ''} | ${show(r.now)}${r.nowPass === false ? ' ✗' : ''} | ${show(r.limit)} | ${r.verdict === 'ok' ? 'ok' : `**${r.verdict}**`} |`);
  L.push('', `Something to buy on screen at ${show(d.sellingShare.live)} % of scroll stops live, ${show(d.sellingShare.now)} % in the new store. Sticky bar: live ${d.stickyBar.live ? `"${d.stickyBar.live}"` : 'none'}, new ${d.stickyBar.now ? `"${d.stickyBar.now}"` : 'none'}.`, '');
}
L.push(result.fails || result.worseThanLive ? `**New store: ${result.fails} gate${result.fails === 1 ? '' : 's'} failed · ${result.worseThanLive} number${result.worseThanLive === 1 ? '' : 's'} where the live site is ahead.**` : '**The new store passes every gate and is not behind the live site on any number.**');
const text = L.join('\n');
console.log(text);
if (flag('out')) fs.writeFileSync(path.resolve(flag('out')), text + '\n');
process.exit(result.fails ? 1 : 0);
