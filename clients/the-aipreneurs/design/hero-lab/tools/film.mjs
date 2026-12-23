// Records a short walk-through of one hero (baseline, a, b, c, c-final) on desktop or phone, with real pointer, touch and scroll.
// node tools/film.mjs <outDir> <which> <desk|phone> [base=http://127.0.0.1:4520]  ->  <outDir>/<which>-<kind>.mp4
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const [out = 'rec', which = 'a', kind = 'desk', base = 'http://127.0.0.1:4520'] = process.argv.slice(2); const phone = kind === 'phone';
const vp = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const dir = path.join(out, `.tmp-${which}-${kind}`); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, recordVideo: { dir, size: vp } });
await ctx.addInitScript((phone) => addEventListener('DOMContentLoaded', () => { // a visible pointer, for the recording only
  const c = document.createElement('div'); c.style.cssText = `position:fixed;z-index:9999;left:0;top:0;width:${phone ? 34 : 20}px;height:${phone ? 34 : 20}px;margin:${phone ? -17 : -10}px;border-radius:50%;border:1.5px solid #fff;background:rgb(120 120 120 / .45);pointer-events:none;opacity:0;transition:opacity .2s, scale .15s`;
  document.body.append(c); window.__cur = (x, y, on = 1, down = 0) => { c.style.transform = `translate(${x}px,${y}px)`; c.style.opacity = on; c.style.scale = down ? 0.7 : 1; };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') window.__cur(e.clientX, e.clientY, 1, e.buttons ? 1 : 0); });
}), phone);
const pg = await ctx.newPage(); const wait = (ms) => pg.waitForTimeout(ms);
const glide = (to, ms) => pg.evaluate(({ to, ms }) => new Promise((res) => { const from = scrollY, t0 = performance.now(); const step = (now) => { const k = Math.min(1, (now - t0) / ms); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); }), { to, ms });
const mid = async (sel) => pg.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
const to = (x, y, ms = 500) => pg.mouse.move(x, y, { steps: Math.max(2, Math.round(ms / 16)) });
const tap = async (x, y) => { await pg.evaluate(([x, y]) => window.__cur(x, y, 1, 1), [x, y]); await wait(120); await pg.touchscreen.tap(x, y); await wait(160); await pg.evaluate(() => window.__cur(0, 0, 0)); };
const t0 = Date.now();

if (which === 'baseline') {
  await pg.goto('https://the-aipreneurs-green.vercel.app/', { waitUntil: 'domcontentloaded' });
  await wait(10500); // the cover plays by itself, then the hero settles
  if (!phone) { await pg.mouse.move(980, 430); await to(1040, 400, 700); await wait(900); }
  await glide(vp.height * 1.9, 5200); await wait(1500);
} else if (which === 'a') {
  await pg.goto(`${base}/a/`); await wait(3000);
  // the chevrons lean over one another, so aim at a point that really belongs to chevron n: walk in from its right edge along the apex line
  const inside = (n) => pg.evaluate((n) => { const g = document.querySelector(`.a-c--${n}`), r = g.querySelector('.a-c__hit').getBoundingClientRect(), y = r.top + r.height * 0.36;
    for (let x = r.right - 2; x > r.left; x -= 2) { const t = document.elementFromPoint(x, y); if (t && t.closest('.a-c') === g) return [x - 7, y]; } return [r.left + r.width / 2, y]; }, n);
  for (const n of [1, 2, 3]) { const [x, y] = await inside(n); if (phone) await tap(x, y); else await to(x, y, 520); await wait(n === 3 ? 2400 : 1900); }
  if (phone) await tap(195, 60); else { const [x, y] = await mid('#book'); await to(x, y, 700); } await wait(1200);
  await glide(vp.height * 0.78, 1800); await wait(1300);
} else if (which === 'b') {
  await pg.goto(`${base}/b/`); await wait(700);
  if (phone) { await wait(900); await glide(470, 1300); }
  await wait(5600); // the three switches come on by themselves, once
  const [bx, by] = await mid('.b-sw[data-k="build"]');
  if (phone) { await tap(bx, by); await wait(1500); await tap(bx, by); await wait(1400); await glide(0, 1200); await wait(400); const [ix, iy] = await mid('#store'); await tap(ix, iy); }
  else { await pg.mouse.move(bx - 220, by + 160); await to(bx, by, 600); await pg.mouse.click(bx, by); await wait(1500); await pg.mouse.click(bx, by); await wait(1400); const [ix, iy] = await mid('#store'); await to(ix, iy, 800); await pg.mouse.click(ix, iy); }
  await pg.keyboard.type('yourstore.com', { delay: 85 }); await wait(500);
  if (!phone) { const [cx, cy] = await mid('#book'); await to(cx, cy, 600); } await wait(1500);
} else if (which === 'c') {
  await pg.goto(`${base}/c/`); await wait(2600);
  if (!phone) await pg.mouse.move(420, 560);
  const H = await pg.evaluate(() => document.getElementById('hero').offsetHeight - innerHeight);
  for (const [p, ms, hold] of [[0.13, 1500, 1500], [0.30, 1900, 2100], [0.52, 2400, 2000], [0.69, 2200, 2000], [0.97, 3000, 2600]]) { await glide(H * p, ms); await wait(hold); }
  await glide(H + vp.height * 0.55, 1700); await wait(1100);
} else if (which === 'full' || which === 'full-v2') { // the full site with the hero in it: the whole hero scroll, then into the offer
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(2800);
  const H = await pg.evaluate(() => document.getElementById('hero').offsetHeight - document.getElementById('stage').offsetHeight);
  for (const [p, ms, hold] of [[0.14, 1500, 2000], [0.25, 1300, 2600], [0.42, 2200, 1300], [0.47, 900, 2600], [0.61, 2000, 1100], [0.66, 900, 2600], [0.975, 3600, 3200]]) { await glide(H * p, ms); await wait(hold); }
  await glide(H + vp.height * 0.6, 1800); await wait(1200);
} else if (which === 'full-r2') { // 12 Dec: the opening cover on its own clock, the whole hero scroll, the offer, the film to full screen, into the founder
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(2800); // (the cover is gone again, owner 12 Dec evening)
  const H = await pg.evaluate(() => document.getElementById('hero').offsetHeight - document.getElementById('stage').offsetHeight);
  for (const [p, ms, hold] of [[0.14, 1500, 1800], [0.25, 1300, 2400], [0.42, 2200, 1200], [0.47, 900, 2400], [0.61, 2000, 1000], [0.66, 900, 2400], [0.975, 3600, 3000]]) { await glide(H * p, ms); await wait(hold); }
  const m = await pg.evaluate(() => { const g = document.getElementById('grow'), t = document.getElementById('team'); return { grow: g.getBoundingClientRect().top + scrollY, growH: g.offsetHeight, team: t.getBoundingClientRect().top + scrollY }; });
  await glide(m.grow - vp.height * 0.4, 2600); await wait(1400); // the offer
  await glide(m.grow, 2200); await wait(1600); // the film frame grows to full screen: Stay three steps ahead
  await glide(m.grow + m.growH * 0.5, 1600); await wait(1400);
  await glide(m.team - vp.height * 0.4, 2400); await wait(2600); // into the founder
} else if (which === 'v3') { // 23 Dec: the white hero with the green mark, the pointer tilting it, then the whole Version C scroll into the offer
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(3200); // the entry plays, the live mark takes over from the still
  if (!phone) { const [lx, ly] = await mid('.hw__logo'); await pg.mouse.move(lx + 420, ly + 260); await to(lx - 300, ly - 120, 1400); await wait(500); await to(lx + 320, ly + 90, 1500); await wait(500); await to(lx, ly + 300, 1100); await wait(900); const [bx, by] = await mid('.hw__book'); await to(bx, by, 700); await wait(1200); }
  else await wait(2600);
  const m = await pg.evaluate(() => { const h = document.getElementById('hero'), s = document.getElementById('stage'); return { top: h.getBoundingClientRect().top + scrollY, H: h.offsetHeight - s.offsetHeight }; });
  await glide(m.top, 2200); await wait(1600); // Version C at rest
  for (const [p, ms, hold] of [[0.14, 1500, 1800], [0.25, 1300, 2400], [0.42, 2200, 1200], [0.47, 900, 2400], [0.61, 2000, 1000], [0.66, 900, 2400], [0.975, 3600, 3000]]) { await glide(m.top + m.H * p, ms); await wait(hold); }
  const o = await pg.evaluate(() => document.getElementById('offer').getBoundingClientRect().top + scrollY);
  await glide(o, 2400); await wait(2400); // the offer
} else if (which === 'nav-v3') { // 23 Dec: the pill nav: hover each group, click, keyboard, the night scheme over the cases; phone: the sheet and its groups
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(2600);
  if (!phone) {
    const item = (g) => mid(`.nav__item[data-group="${g}"]`);
    let [x, y] = await item('services'); await pg.mouse.move(x - 200, y + 300); await to(x, y, 800); await wait(1900);
    [x, y] = await item('work'); await to(x, y, 500); await wait(1900);
    [x, y] = await item('company'); await to(x, y, 500); await wait(1900);
    const [rx, ry] = await mid('.nav__group[data-group="company"] .nav__row'); await to(rx, ry, 600); await wait(900);
    await to(x, y + 420, 700); await wait(1200); // leave: the panel closes
    [x, y] = await item('services'); await to(x, y, 500); await pg.mouse.click(x, y); await wait(1400); await pg.mouse.click(x, y); await wait(1000); // click toggles
    await pg.mouse.move(x, y + 500); await wait(400);
    await pg.keyboard.press('Tab'); await pg.keyboard.press('Tab'); await pg.keyboard.press('Enter'); await wait(1000); await pg.keyboard.press('ArrowDown'); await wait(700); await pg.keyboard.press('ArrowDown'); await wait(700); await pg.keyboard.press('Escape'); await wait(1000); // keyboard
    const cases = await pg.evaluate(() => document.getElementById('work').getBoundingClientRect().top + scrollY + 200);
    await glide(cases, 2600); await wait(1200); [x, y] = await item('work'); await to(x, y, 700); await wait(2000); await to(x, y + 420, 700); await wait(900); // the dark pill over the cases
  } else {
    await tap(344, 50); await wait(1300); // the Menu button
    const g = async (n) => { const [x, y] = await mid(`.site-menu__group:nth-of-type(${n}) summary`); await tap(x, y); await wait(1100); };
    await g(2); await g(3); await wait(600);
    await tap(344, 50); await wait(1200); // Menu again: the sheet closes
  }
} else if (which === 'v4' || which === 'gloss-v4' || which === 'logo-v4') { // 23 Dec evening: the entry with the pass of light (gloss-v4 stops there), the mark woken by the pointer (logo-v4 stops there), then the whole white -> black -> green transformation into the offer
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(which === 'gloss-v4' ? 5200 : 4600);
  if (which === 'gloss-v4') { /* the sweep ran once; nothing else */ }
  else {
    const [lx, ly] = await mid('.hw__logo');
    if (!phone) { await pg.mouse.move(lx + 420, ly + 300); await wait(300); await to(lx - 20, ly + 10, 900); await wait(2200); await to(lx + 300, ly - 120, 1200); await wait(500); await to(lx + 500, ly + 320, 900); await wait(900); await to(lx - 10, ly - 10, 800); await wait(2400); }
    else { await tap(lx, ly); await wait(2600); }
    if (which === 'logo-v4') { if (!phone) { const [bx, by] = await mid('.hw__book'); await to(bx, by, 700); } await wait(900); }
    else {
      const m = await pg.evaluate(() => { const h = document.getElementById('hero'), s = document.getElementById('stage'); return { top: h.getBoundingClientRect().top + scrollY, H: h.offsetHeight - s.offsetHeight }; });
      await glide(m.top, 2200); await wait(1800); // Today, white
      for (const [p, ms, hold] of [[0.16, 1600, 1800], [0.40, 2400, 1200], [0.45, 900, 2400], [0.60, 1900, 1000], [0.66, 900, 2400], [0.975, 3600, 3000]]) { await glide(m.top + m.H * p, ms); await wait(hold); }
      const o = await pg.evaluate(() => document.getElementById('offer').getBoundingClientRect().top + scrollY);
      await glide(o, 2400); await wait(2000);
    }
  }
} else if (which === 'rush-v5') { // 23 Dec night: the rush. Slow scroll into the stage (the orders pour in and pile up), back out and in again (no second rush), then a fresh page and a fast scroll straight toward Build (the rush resolves early)
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(2600);
  const m = await pg.evaluate(() => { const h = document.getElementById('hero'), s = document.getElementById('stage'); return { top: h.getBoundingClientRect().top + scrollY, H: h.offsetHeight - s.offsetHeight }; });
  await glide(m.top, 1500); await wait(2200);
  await glide(0, 900); await wait(700); await glide(m.top, 900); await wait(1400);
  await pg.goto(`${base}/`, { waitUntil: 'load' }); await wait(2400);
  await glide(m.top + m.H * 0.2, 650); await wait(1800);
} else if (which === 'c-final') { // the whole scroll, start to finish: rest, Today, the three switches (each seen by hand first), the mark, the next section
  await pg.goto(`${base}/c-final/`); await wait(2800); // no pointer in this one: nothing in the hero needs it, and the marker would sit on the line
  const H = await pg.evaluate(() => document.getElementById('hero').offsetHeight - document.getElementById('stage').offsetHeight);
  for (const [p, ms, hold] of [[0.14, 1500, 2000], [0.25, 1300, 2600], [0.42, 2200, 1300], [0.47, 900, 2600], [0.61, 2000, 1100], [0.66, 900, 2600], [0.975, 3600, 3200]]) { await glide(H * p, ms); await wait(hold); }
  await glide(H + vp.height * 0.6, 1800); await wait(1200);
}
const log = (m) => process.stderr.write(`[${which}-${kind}] ${m} ${((Date.now() - t0) / 1000).toFixed(1)}s\n`);
const within = (p, ms, name) => Promise.race([p.then(() => log(name + ' ok')), new Promise((r) => setTimeout(() => { log(name + ' timed out, moving on'); r(); }, ms))]);
log('walk-through done'); await within(ctx.close(), 15000, 'context close'); await within(b.close(), 5000, 'browser close');
const webm = path.join(dir, fs.readdirSync(dir).find((x) => x.endsWith('.webm'))); const mp4 = path.join(out, `${which}-${kind}.mp4`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', which === 'baseline' ? '0.6' : '0.5', '-i', webm, '-vf', phone ? 'scale=390:-2' : 'scale=1200:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
fs.rmSync(dir, { recursive: true, force: true });
console.log(mp4, (fs.statSync(mp4).size / 1e6).toFixed(2) + ' MB', ((Date.now() - t0) / 1000).toFixed(1) + ' s');
process.exit(0);
