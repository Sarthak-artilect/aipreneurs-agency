// Shoots the Today arrival in Version C: scrolls from the top of the page down to the stage the way a visitor would, then
// takes a frame every so often for two seconds. node tools/arrival.mjs <outDir> <desk|phone> [base=http://127.0.0.1:4520]
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [out = 'shots/arrival', kind = 'desk', base = 'http://127.0.0.1:4520'] = process.argv.slice(2); const phone = kind === 'phone';
const vp = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
const pg = await ctx.newPage(); const wait = (ms) => pg.waitForTimeout(ms);
const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await pg.goto(base + '/', { waitUntil: 'networkidle' }); await wait(1200);
const top = await pg.evaluate(() => document.getElementById('hero').getBoundingClientRect().top + scrollY);
// one quick wheel scroll down to the stage (Lenis glides it in); then frames as fast as the browser gives them for 2.6 s,
// named by the time since the wheel, so the sheet reads as a timeline
const t0 = Date.now(); let st = 0;
for (let i = 1; i <= 4; i++) { await pg.mouse.wheel(0, Math.round(top / 4)); await wait(16); }
while (Date.now() - t0 < 2600) { const ms = Date.now() - t0; await pg.screenshot({ path: path.join(out, `${kind}-${String(ms).padStart(4, '0')}.png`) }); st++; }
const started = t0;
const state = await pg.evaluate(() => ({ scrollY, stageClass: document.getElementById('stage').className, head: getComputedStyle(document.querySelector('.c-line.is-on .c-head')).opacity }));
console.log(JSON.stringify({ frames: st, state, errs }));
await ctx.close(); await b.close(); process.exit(0);
