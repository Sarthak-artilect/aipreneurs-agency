// Early-tap test: a real tap at time t after navigation start, on throttled networks with a 4× slower CPU.
import { launchBrowser } from '../../../../engine/tools/launch.js';
const BASE = 'http://localhost:4391';
const NET = { fast4g: { latency: 165, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 }, slow4g: { latency: 562.5, downloadThroughput: 1.6e6 / 8 * 0.9, uploadThroughput: 750e3 / 8 * 0.9 } };
const b = await launchBrowser();
const rows = [];
async function run(page, label, net, t, sel, check, { select } = {}) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, ...NET[net] });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const url = `${BASE}${page}`;
  const t0 = Date.now();
  p.goto(url, { waitUntil: 'commit' }).catch(() => {});
  // wait for the element to be painted, and for time t
  let ok = false;
  while (Date.now() - t0 < 15000) { try { ok = await p.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }, sel); } catch {} if (ok) break; await new Promise((r) => setTimeout(r, 20)); }
  const painted = Date.now() - t0;
  const wait = t * 1000 - (Date.now() - t0);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const at = Date.now() - t0;
  const ready = await p.evaluate(() => !!window.__appReady).catch(() => null);
  try {
    if (select) await p.selectOption(sel, select, { timeout: 3000 });
    else { const box = await p.locator(sel).first().boundingBox(); await p.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); }
  } catch (e) { rows.push({ page, label, net, t, painted, at, ready, result: 'TAP FAILED ' + e.message.split('\n')[0] }); await ctx.close(); return; }
  await p.waitForFunction(() => window.__appReady, null, { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(1500);
  const res = await check(p).catch((e) => 'ERR ' + e.message);
  const nav = p.url().includes('?') ? ' · NAVIGATED ' + p.url() : '';
  rows.push({ page, label, net, t, painted, at, ready, result: res + nav });
  await ctx.close();
}
const PDP = '/products/pureflow-nasal-strips/', COL = '/collections/frontpage/';
const bagOpen = (p) => p.evaluate(() => { const r = document.querySelector('.bag'); const n = document.querySelectorAll('[data-bag-list] > li').length; return `${r?.classList.contains('is-open') ? 'bag open' : 'bag closed'}, ${n} line(s): ${document.querySelector('[data-bag-list]')?.textContent.replace(/\s+/g, ' ').trim().slice(0, 70)}`; });
const cases = [];
for (const [net, ts] of [['fast4g', [0.3]], ['slow4g', [0.5, 0.9, 1.0, 1.6]]]) for (const t of ts) {
  cases.push([PDP, 'Add', net, t, '.pdp__add', bagOpen]);
  cases.push([PDP, 'Pack 20', net, t, 'label[for="pdp-size-20-Strips"]', (p) => p.evaluate(() => {
    const btn = document.querySelector('[data-o="btn"]').textContent; const bar = document.querySelector('.sbar [data-add]');
    const d = JSON.parse(bar.dataset.add); const bp = document.querySelector('[data-bar-pack]').textContent;
    return `button ${btn} · bar "${bp}" ${document.querySelector('[data-bar-price]').textContent} add=${d.size} ₹${d.price}`; })]);
  cases.push([PDP, 'Qty +', net, t, '[data-step="1"]', (p) => p.evaluate(() => `qty ${document.querySelector('[data-o="qty"]').textContent} · button ${document.querySelector('[data-o="btn"]').textContent}`)]);
  cases.push([COL, '"+" quick add', net, t, '.cgrid__list [data-quick]', (p) => p.evaluate(() => { const d = document.querySelector('.qa, [data-qa], .sheet'); const open = document.documentElement.classList.contains('dialog-open'); return open ? `sheet open: ${document.querySelector('[role="dialog"].is-open, .is-open[role="dialog"], .is-open')?.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)}` : 'nothing open'; })]);
  cases.push([COL, 'Chip', net, t, '[data-group]:not([aria-pressed="true"])', (p) => p.evaluate(() => { const c = document.querySelectorAll('[data-group]')[1]; return `chip "${c.textContent.trim()}" pressed=${c.getAttribute('aria-pressed')} busy=${c.getAttribute('aria-busy')}`; })]);
  cases.push([COL, 'Sort', net, t, 'select[data-sort]', (p) => p.evaluate(() => `sort=${document.querySelector('select[data-sort]').value} label="${document.querySelector('[data-sortval]').textContent}" first card="${document.querySelector('.cgrid__list .card__name, .cgrid__list h3')?.textContent.trim()}"`), { select: 'price-asc' }]);
}
const only = process.argv[2];
for (const c of cases) if (!only || c[1].includes(only) || c[0].includes(only)) await run(...c);
await b.close();
for (const r of rows) console.log(`${r.page.includes('products') ? 'PDP' : 'COL'} | ${r.label.padEnd(13)} | ${r.net} ${r.t}s | painted ${r.painted}ms tap@${r.at}ms appReady=${r.ready} | ${r.result}`);
