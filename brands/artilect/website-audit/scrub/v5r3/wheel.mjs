// v5 fix round 3 (adds 768×1024 and 1024×1366 portrait tablets): first 5 s idle frames (breath at 1.4 s), an Interior Design scrub pass (id-NN.jpg), (idle-NN.jpg), then real wheel-scrolled frames per viewport + contact sheets (from v4/wheel.mjs).
// First a pass through the Press runway in tenths of T (press-NN.jpg), then the whole page from the top (NNN.jpg).
import path from 'node:path'; import fs from 'node:fs'; import sharp from 'sharp';
import { launchBrowser } from '../../../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const V = { '1440x900': {viewport:{width:1440,height:900}}, '1920x1080': {viewport:{width:1920,height:1080}},
 '820x1100': {viewport:{width:820,height:1100},isMobile:true,hasTouch:true,deviceScaleFactor:1,userAgent:UA},
 '768x1024': {viewport:{width:768,height:1024},isMobile:true,hasTouch:true,deviceScaleFactor:1,userAgent:UA},
 '1024x1366': {viewport:{width:1024,height:1366},isMobile:true,hasTouch:true,deviceScaleFactor:1,userAgent:UA},
 '390x844': {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA},
 '390x657': {viewport:{width:390,height:657},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA} };
const only = process.argv[2]; const b = await launchBrowser();
async function sheet(files, vw, vh, file, cols = 8, tw = 300) {
  const th = Math.round(tw * vh / vw);
  const tiles = await Promise.all(files.map((f) => sharp(f).resize(tw, th).toBuffer()));
  const rows = Math.ceil(tiles.length / cols);
  await sharp({ create: { width: cols * (tw + 6), height: rows * (th + 6), channels: 3, background: '#888' } })
    .composite(tiles.map((t, k) => ({ input: t, left: (k % cols) * (tw + 6), top: Math.floor(k / cols) * (th + 6) }))).jpeg({ quality: 72 }).toFile(file);
}
for (const [name, cfg] of Object.entries(V)) { if (only && only !== name) continue;
  const dir = path.join(here, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const vh = cfg.viewport.height, vw = cfg.viewport.width;
  /* First 5 seconds, no input: load-in, then the 2.2 s breath */
  { const ctx = await b.newContext(cfg); const p = await ctx.newPage();
    const t0 = Date.now(); await p.goto('http://localhost:4380/', { waitUntil: 'commit' });
    const files = [];
    for (const at of [300, 800, 1300, 1500, 1700, 1900, 2100, 2300, 2600, 3000, 4000, 5000]) {
      const w = at - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w);
      const f = path.join(dir, `idle-${String(at).padStart(4, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 78 }); files.push(f);
    }
    await sheet(files, vw, vh, path.join(here, `_idle-${name}.jpg`), 6, 320);
    await ctx.close(); }
  /* Interior Design: wheel through the scrub, frame top at 70 % → centre at 35 % */
  { const ctx = await b.newContext(cfg); const p = await ctx.newPage();
    await p.goto('http://localhost:4380/', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    await p.evaluate(() => { const e = document.querySelector('#interior-design .svc__media'), r = e.getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - innerHeight * 0.75); });
    await p.waitForTimeout(1200); await p.mouse.move(vw / 2, vh / 2);
    const files = [];
    for (let k = 0; k < 12; k++) {
      const f = path.join(dir, `id-${String(k).padStart(2, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 80 }); files.push(f);
      await p.mouse.wheel(0, Math.round(vh * 0.07)); await p.waitForTimeout(600);
    }
    await sheet(files, vw, vh, path.join(here, `_id-${name}.jpg`), 6, 320);
    await ctx.close(); }
  /* Press runway, tenths of T */
  { const ctx = await b.newContext(cfg); const p = await ctx.newPage();
    await p.goto('http://localhost:4380/?probe=1', { waitUntil: 'load' }); await p.waitForTimeout(2500);
    const T = await p.evaluate(() => window.__press.T); await p.mouse.move(vw / 2, vh / 2);
    const files = [];
    for (let k = 0; k <= 11; k++) {
      const f = path.join(dir, `press-${String(k).padStart(2, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 78 }); files.push(f);
      await p.mouse.wheel(0, Math.round(T / 10)); await p.waitForTimeout(700);
    }
    await sheet(files, vw, vh, path.join(here, `_press-${name}.jpg`), 6, 320);
    await ctx.close(); }
  /* Whole page */
  const ctx = await b.newContext(cfg); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:4380/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  const files = []; let i = 0, y = -1;
  await p.mouse.move(vw / 2, vh / 2);
  while (i < 120) { const f = path.join(dir, String(i).padStart(3, '0') + '.jpg'); await p.screenshot({ path: f, type: 'jpeg', quality: 70 }); files.push(f);
    let ny = await p.evaluate(() => scrollY); if (ny === y && i > 0) { await p.evaluate((d) => scrollBy(0, d), Math.round(vh * 0.6)); await p.waitForTimeout(500); ny = await p.evaluate(() => scrollY); if (ny === y) break; } y = ny;
    const step = Math.round(vh * (ny < vh * 3 ? 0.22 : 0.6)); await p.mouse.wheel(0, step); await p.waitForTimeout(650); i++; }
  console.log(name, { H, pages: (H / vh).toFixed(1), frames: files.length, overflow: ov, errs });
  await sheet(files, vw, vh, path.join(here, `_sheet-${name}.jpg`));
  await ctx.close(); }
await b.close();
