// Records a walk-through of test D as a video (desk or phone): the cover plays on its own, the pointer crosses the lines,
// holds to blast, then the page scrolls: the shell drifts off the logo, the offer, the film frame grows.
// node tools/film-d.mjs <outDir> [desk|phone] [base=http://localhost:4414] [query, e.g. lines=parallel]   ->  <outDir>/<name>/*.webm  (convert with ffmpeg)
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [out = 'video', name = 'desk', base = 'http://localhost:4414', query = ''] = process.argv.slice(2); const phone = name === 'phone'; // query: e.g. lines=parallel
const vp = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const dir = path.join(out, name); fs.rmSync(dir, { recursive: true, force: true });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, recordVideo: { dir, size: phone ? { width: 780, height: 1688 } : vp } });
await ctx.addInitScript((phone) => addEventListener('DOMContentLoaded', () => { // a visible pointer, for the recording only
  const c = document.createElement('div'); c.style.cssText = `position:fixed;z-index:999;left:0;top:0;width:${phone ? 34 : 18}px;height:${phone ? 34 : 18}px;margin:${phone ? -17 : -9}px;border-radius:50%;border:1.5px solid #fff;background:rgb(255 255 255 / .18);pointer-events:none;opacity:0;transition:opacity .2s, scale .15s`;
  document.body.append(c); window.__cur = (x, y, on = 1, down = 0) => { c.style.transform = `translate(${x}px,${y}px)`; c.style.opacity = on; c.style.scale = down ? 0.7 : 1; };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') window.__cur(e.clientX, e.clientY, 1, e.buttons ? 1 : 0); });
}), phone);
const pg = await ctx.newPage(); const wait = (ms) => pg.waitForTimeout(ms);
await pg.goto(`${base}/d-trio.html${query ? '?' + query : ''}`);
const glide = (to, ms) => pg.evaluate(({ to, ms }) => new Promise((res) => { const from = scrollY, t0 = performance.now(); const step = (now) => { const k = Math.min(1, (now - t0) / ms); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); }), { to, ms });
await wait(9300); // the cover plays by itself, the stage settles
const { aim, mark, H, film } = await pg.evaluate(() => { const d = document.getElementById('stage').dataset; return { aim: (d.aim || '').split(';').filter(Boolean).map((p) => p.split(',').map(Number)), mark: d.mark.split(',').map(Number), H: document.getElementById('hero').offsetHeight - document.getElementById('stage').clientHeight, film: document.getElementById('grow').getBoundingClientRect().top + scrollY }; });
const mid = [mark[0] + mark[2] / 2, mark[1] + mark[3] / 2];
if (!phone) {
  const to = (x, y, ms = 500) => pg.mouse.move(x, y, { steps: Math.max(2, Math.round(ms / 16)) });
  await pg.mouse.move(mid[0] - mark[2], mid[1] + 110);
  for (const [x, y] of aim) { await to(x - 60, y + 50, 520); await to(x + 50, y - 46, 420); await wait(1100); } // across each line in turn
  await to(mid[0] - mark[2] * 0.28, mid[1], 600); await wait(700); await to(mid[0], mid[1] - 20, 500); await wait(700); await to(mid[0] + mark[2] * 0.3, mid[1] - 30, 500); await wait(800); // over each chevron: its line of the title lights up
  await to(mid[0], mid[1], 400); await wait(500); await pg.mouse.click(mid[0], mid[1]); // a click on the logo: it blasts, then the page scrolls itself on to the film
} else {
  const c = await ctx.newCDPSession(pg); const touch = async (x, y, ms) => { await pg.evaluate(([x, y]) => window.__cur(x, y, 1, 1), [x, y]); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await wait(ms); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await pg.evaluate(() => window.__cur(0, 0, 0)); };
  for (const [x, y] of aim) { await touch(x, y, 90); await wait(1300); }
  await touch(mid[0], mid[1], 90); // a tap on the logo
}
await wait(1900 + 5200 + 2800); // blast, the scroll by itself, the film in full
await ctx.close(); await b.close();
const f = fs.readdirSync(dir).find((x) => x.endsWith('.webm')); console.log(path.join(dir, f));
