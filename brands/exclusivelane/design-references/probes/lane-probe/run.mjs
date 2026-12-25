import { createRequire } from 'node:module';
const req = createRequire(process.cwd() + '/package.json');
const { chromium } = req('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(4391);
const url = 'http://127.0.0.1:4391/';
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
async function run(name, vp, dsf, phone, throttle, stepPx) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: dsf, isMobile: phone, hasTouch: phone });
  const page = await ctx.newPage();
  if (throttle > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle }); }
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  const info = await page.evaluate(() => { const r = document.querySelector('.runway'); return { top: r.offsetTop, h: r.offsetHeight, vh: innerHeight, lane: window.__lane }; });
  const travel = info.h - info.vh + (phone ? info.top : 0);
  const shots = [];
  for (const p of [0, .12, .25, .45, .65, .85, 1]) {
    const y = phone ? Math.round(p * (info.h - info.vh + info.top)) : Math.round(info.top + p * (info.h - info.vh));
    await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(1100);
    const f = path.join(root, `shot-${name}-${String(p).replace('.', '')}.png`); await page.screenshot({ path: f }); shots.push(f);
  }
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(800);
  await page.evaluate(() => { window.__f = []; let last = 0; const tick = (t) => { if (last) window.__f.push(t - last); last = t; if (!window.__stop) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  const dist = info.top + info.h + 200;
  if (phone) { await page.mouse.move(195, 500); }
  for (let y = 0; y < dist; y += stepPx) { await page.mouse.wheel(0, stepPx); await page.waitForTimeout(16); }
  await page.waitForTimeout(700);
  const f = await page.evaluate(() => { window.__stop = true; return window.__f; });
  const s = f.slice().sort((a, b) => a - b), q = (k) => s[Math.floor(s.length * k)] || 0;
  const base = q(.25);
  const res = { name, frames: f.length, p25: +base.toFixed(1), p50: +q(.5).toFixed(1), p95: +q(.95).toFixed(1), over50: +(100 * f.filter((d) => d > 50).length / f.length).toFixed(1), over145: +(100 * f.filter((d) => d > base * 1.45 + 1).length / f.length).toFixed(1), lane: info.lane };
  await ctx.close();
  return res;
}
const out = [];
out.push(await run('phone', { width: 390, height: 844 }, 3, true, 4, 120));
out.push(await run('phone-short', { width: 390, height: 664 }, 2, true, 4, 120));
out.push(await run('mba2x', { width: 1470, height: 840 }, 2, false, 1, 160));
out.push(await run('fhd2x', { width: 1920, height: 1080 }, 2, false, 1, 160));
console.log(JSON.stringify(out, null, 1));
await browser.close(); srv.close();
