// Section-by-section screenshots of the full site at desktop and phone: the hero at its story stops, then every
// section with its top at the top of the screen (scroll stages at a few points). For before/after sheets.
// node tools/walk.mjs <outDir> <tag> [url=http://127.0.0.1:4520/] [kinds=desk,phone]  -> <outDir>/<tag>-<kind>-<nn>-<label>.jpg + a report
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [out, tag = 'walk', url = 'http://127.0.0.1:4520/', kindsArg = 'desk,phone'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const report = {};
for (const kind of kindsArg.split(',')) {
  const phone = kind === 'phone', small = kind === 'small', laptop = kind === 'laptop', tablet = kind === 'tablet', wide = kind === 'wide';
  const vp = phone ? { width: 390, height: 844 } : small ? { width: 320, height: 568 } : laptop ? { width: 1280, height: 620 } : tablet ? { width: 834, height: 1112 } : wide ? { width: 1920, height: 1080 } : { width: 1440, height: 900 };
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: phone || small ? 2 : 1, isMobile: phone || small || tablet, hasTouch: phone || small || tablet, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  const pg = await ctx.newPage(); if (process.env.NAVTIMEOUT) pg.setDefaultNavigationTimeout(+process.env.NAVTIMEOUT); const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); pg.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(2500);
  const shots = []; let n = 0;
  const small14 = []; // visible text under 14 px, per shot (the site's floor)
  const shoot = async (label, wait = 1100) => {
    await pg.waitForTimeout(wait); const f = `${tag}-${kind}-${String(++n).padStart(2, '0')}-${label}.jpg`; await pg.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 82 }); shots.push(f);
    const c = await pg.evaluate(() => { const vis = (el) => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el); return b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && +cs.opacity > 0.05 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };
      let k = 0; for (const el of document.querySelectorAll('body *')) { const own = [...el.childNodes].some((x) => x.nodeType === 3 && x.textContent.trim()); if (own && vis(el) && parseFloat(getComputedStyle(el).fontSize) < 14) k++; } return k; });
    if (c) small14.push(`${label}:${c}`);
  };
  const glide = (to, ms = 700) => pg.evaluate(({ to, ms }) => new Promise((res) => { const from = scrollY, t0 = performance.now(); const step = (now) => { const k = Math.min(1, (now - t0) / ms); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); }), { to, ms });
  // hero stops: shares of the pinned range
  const hero = await pg.evaluate(() => { const h = document.querySelector('#hero'), s = document.querySelector('#stage'); return { top: h.getBoundingClientRect().top + scrollY, range: h.offsetHeight - s.offsetHeight }; });
  for (const [label, p] of [['hero-rest', 0], ['hero-today', 0.12], ['hero-build', 0.3], ['hero-automate', 0.5], ['hero-converse', 0.68], ['hero-ahead', 0.86], ['hero-mark', 0.99]]) { await glide(hero.top + hero.range * p, 900); await shoot(label, 1600); }
  // every section after the hero, top-aligned; pinned sections also at a few points along their runway
  const secs = await pg.evaluate(() => [...document.querySelectorAll('#app > *, #footer-root')].map((el) => { const r = el.getBoundingClientRect(); return { name: el.dataset.section || el.id || el.className.split(' ')[0], top: r.top + scrollY, h: r.height }; }).filter((s) => s.h > 10));
  for (const s of secs) {
    if (process.env.HERO) break; // HERO=1: the hero stops only
    if (s.name === 'hero-c') { // the offer and the film after the stage
      const film = await pg.evaluate(() => { const f = document.querySelector('#filmSec'), g = document.querySelector('#grow'); return { offer: f.getBoundingClientRect().top + scrollY, grow: g.getBoundingClientRect().top + scrollY, growH: g.offsetHeight }; });
      await glide(film.offer, 700); await shoot('offer'); await glide(film.grow + film.growH * 0.55, 900); await shoot('film');
      continue;
    }
    const stops = s.h > vp.height * 2.2 ? [0, 0.3, 0.6, 0.85] : s.h > vp.height * 1.3 ? [0, 0.5] : [0];
    for (const k of stops) { await glide(s.top + Math.max(0, s.h - vp.height) * k, 800); await shoot(`${s.name}${k ? '-' + Math.round(k * 100) : ''}`); }
  }
  report[kind] = { errors: errs, shots, sideways: await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth), textUnder14: small14 };
  await Promise.race([ctx.close(), new Promise((res) => setTimeout(res, 4000))]);
}
fs.writeFileSync(path.join(out, `${tag}-report.json`), JSON.stringify(report, null, 1));
console.log(JSON.stringify(Object.fromEntries(Object.entries(report).map(([k, v]) => [k, { shots: v.shots.length, errors: v.errors, sideways: v.sideways, textUnder14: v.textUnder14 }]))));
await Promise.race([b.close(), new Promise((res) => setTimeout(res, 4000))]); process.exit(0);
