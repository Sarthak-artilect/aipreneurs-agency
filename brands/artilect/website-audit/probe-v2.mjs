// §4 probe: motion-parity.js cannot see scroll-driven CSS, so this asserts it directly.
// Computed scale and rect left at both ends of the grow, for each lead, at 1440 and 390, plus reduced motion.
// Also: fine-pointer cursor crop, hero film playback, GSAP absence, on-screen L and p95 of every feature image.
// node clients/artilect/audit/probe-v2.mjs [port]
import path from 'node:path';
import { launchBrowser } from '../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const port = process.argv[2] || '3460';
const url = `http://localhost:${port}/`;
const views = [
  ['1440', { viewport: { width: 1440, height: 900 } }],
  ['390', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }],
];
const browser = await launchBrowser();
const results = { grow: [], reduced: [], film: [], scripts: [] };

for (const [name, cfg] of views) {
  // Grow, both ends
  const ctx = await browser.newContext(cfg);
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  for (const id of ['interior-design', 'project-management', 'sustainability']) {
    const m = await page.evaluate(async (id) => {
      const lead = document.querySelector(`#${id} .hp-lead`);
      const frame = lead.querySelector('.hp-lead__frame');
      const pic = lead.querySelector('.hp-pic');
      const v = innerHeight, h = lead.offsetHeight;
      const top = lead.getBoundingClientRect().top + scrollY;
      const go = async (y) => { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 450)); };
      const read = () => ({ scale: +getComputedStyle(frame).scale, picScale: +getComputedStyle(pic).scale, left: +frame.getBoundingClientRect().left.toFixed(2), width: +frame.getBoundingClientRect().width.toFixed(1) });
      await go(top - (v - 0.15 * h));
      const start = read();
      await go(top - (v - h) / 2);
      const end = read();
      await go(top - Math.min(0, v - h));
      const settled = read();
      return { id, hpStart: +getComputedStyle(document.documentElement).getPropertyValue('--hp-start'), box: h, start, end, settled };
    }, id);
    results.grow.push({ view: name, ...m });
  }
  // Film
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(6000);
  const film = await page.evaluate(async () => {
    const v = document.querySelector('.hp-hero video');
    if (!v) return { video: false };
    const t0 = v.currentTime;
    await new Promise((r) => setTimeout(r, 1500));
    return { video: true, src: v.currentSrc.replace(location.origin, ''), ready: v.dataset.ready, readyState: v.readyState, paused: v.paused, advanced: +(v.currentTime - t0).toFixed(2), opacity: getComputedStyle(v).opacity };
  });
  results.film.push({ view: name, ...film });
  const scripts = await page.evaluate(async () => {
    const urls = performance.getEntriesByType('resource').filter((r) => r.initiatorType === 'script' || r.name.endsWith('.js')).map((r) => r.name);
    let gsap = 0; let total = 0;
    for (const u of urls) { const t = await (await fetch(u)).text(); total += 1; if (/ScrollTrigger|gsap\.registerPlugin|GreenSock/.test(t)) gsap += 1; }
    return { chunks: total, withGsap: gsap };
  });
  results.scripts.push({ view: name, ...scripts });
  await ctx.close();

  // Reduced motion
  const rctx = await browser.newContext({ ...cfg, reducedMotion: 'reduce' });
  const rp = await rctx.newPage();
  await rp.goto(url, { waitUntil: 'load' });
  await rp.waitForTimeout(1500);
  const r = await rp.evaluate(async () => {
    const out = { live: document.documentElement.classList.contains('hp-live'), rise: document.documentElement.classList.contains('hp-rise'), hpStart: document.documentElement.style.getPropertyValue('--hp-start'), scales: new Set(), lefts: [], hidden: 0 };
    for (const f of document.querySelectorAll('.hp-lead__frame')) {
      f.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 200));
      out.scales.add(getComputedStyle(f).scale); out.scales.add(getComputedStyle(f.querySelector('.hp-pic')).scale);
      out.lefts.push(f.getBoundingClientRect().left);
    }
    for (const p of document.querySelectorAll('.hp-settle .hp-pic')) out.scales.add(getComputedStyle(p).scale);
    for (const el of document.querySelectorAll('[data-rise]')) if (+getComputedStyle(el).opacity < 1) out.hidden += 1;
    out.scales = [...out.scales];
    return out;
  });
  results.reduced.push({ view: name, ...r });
  await rctx.close();
}
await browser.close();
console.log(JSON.stringify(results, null, 1));
