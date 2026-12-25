// Paths screenshots cannot show: roomFallback vs the CSS grow, no-JS, Save-Data, header and drawer on paper, mid-grow.
// node clients/artilect/audit/paths-v2.mjs [port]
import path from 'node:path';
import { launchBrowser } from '../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const port = process.argv[2] || '3460';
const url = `http://localhost:${port}/`;
const out = path.join(here, 'scrub', 'v2', 'measure');
const browser = await launchBrowser();
const views = { 1440: { viewport: { width: 1440, height: 900 } }, 390: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } };

const stops = [0, 0.25, 0.5, 0.75, 1];
async function sample(page) {
  return page.evaluate(async (stops) => {
    const lead = document.querySelector('#project-management .hp-lead');
    const settle = document.querySelector('#project-management .hp-settle');
    const v = innerHeight;
    const out = [];
    const read = async (box, y, sel) => { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 350)); return +getComputedStyle(box.querySelector(sel)).scale || 1; };
    const lh = lead.offsetHeight, lt = lead.getBoundingClientRect().top + scrollY;
    const a = v - 0.15 * lh, e = (v - lh) / 2, n = Math.min(0, v - lh);
    for (const s of stops) out.push(+(await read(lead, lt - (a + (e - a) * s), '.hp-lead__frame')).toFixed(4));
    for (const s of stops) out.push(+(await read(lead, lt - (a + (n - a) * s), '.hp-pic')).toFixed(4));
    const sh = settle.offsetHeight, st = settle.getBoundingClientRect().top + scrollY;
    const se = (v - sh) / 2;
    for (const s of stops) out.push(+(await read(settle, st - (v + (se - v) * s), '.hp-pic')).toFixed(4));
    return out;
  }, stops);
}
for (const [name, cfg] of Object.entries(views)) {
  const a = await browser.newContext(cfg);
  const p = await a.newPage();
  await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2500);
  const css = await sample(p);
  await a.close();
  const b = await browser.newContext(cfg);
  const q = await b.newPage();
  await q.addInitScript(() => { const o = CSS.supports.bind(CSS); CSS.supports = (...x) => (String(x[0]).includes('animation-timeline') ? false : o(...x)); });
  await q.goto(url, { waitUntil: 'load' });
  await q.addStyleTag({ content: 'html.hp-live * { animation: none !important; }' });
  await q.waitForTimeout(2500);
  const fb = await sample(q);
  await b.close();
  const delta = Math.max(...css.map((v, i) => Math.abs(v - fb[i])));
  console.log(name, JSON.stringify({ css, fallback: fb, maxDelta: +delta.toFixed(4) }));
}

// No JS
{
  const ctx = await browser.newContext({ ...views[390], javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'load' });
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(out, 'nojs-390.png'), fullPage: true, type: 'png' }).catch(() => {});
  const html = await p.content();
  console.log('no-js', { live: /class="[^"]*hp-live/.test(html.slice(0, 400)), sections: (html.match(/<section/g) || []).length });
  await ctx.close();
}
// Save-Data
{
  const ctx = await browser.newContext(views[390]);
  const p = await ctx.newPage();
  await p.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  console.log('save-data', await p.evaluate(() => ({ live: document.documentElement.classList.contains('hp-live'), rise: document.documentElement.classList.contains('hp-rise'), video: !!document.querySelector('video'), scale: getComputedStyle(document.querySelector('.hp-lead__frame')).scale })));
  await ctx.close();
}
// Header, drawer, mid-grow
for (const [name, cfg] of Object.entries(views)) {
  const ctx = await browser.newContext(cfg);
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  await p.evaluate(async () => {
    const b = document.querySelector('#sustainability .hp-lead');
    const v = innerHeight, h = b.offsetHeight, t = b.getBoundingClientRect().top + scrollY;
    const a = v - 0.15 * h, e = (v - h) / 2;
    window.scrollTo({ top: t - (a + e) / 2 + 200, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 900));
    window.scrollTo({ top: t - (a + e) / 2, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 1200));
  });
  await p.screenshot({ path: path.join(out, `midgrow-header-${name}.jpg`), type: 'jpeg', quality: 80 });
  await p.click('header button[aria-label="Open menu"]').catch((e) => console.log(e.message));
  await p.waitForTimeout(900);
  await p.screenshot({ path: path.join(out, `drawer-${name}.jpg`), type: 'jpeg', quality: 80 });
  await ctx.close();
}
await browser.close();
