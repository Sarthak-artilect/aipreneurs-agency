// After-v5 exports: hero, press mid, interior (Line to Room resolved), full-page sheets at 1440 and 390.
import { chromium } from 'playwright'; import sharp from 'sharp'; import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const b = await chromium.launch({ channel: 'chrome' });
const V = { 1440: { viewport: { width: 1440, height: 900 } }, 390: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA } };
for (const [w, cfg] of Object.entries(V)) {
  const p = await (await b.newContext(cfg)).newPage();
  await p.goto('http://localhost:4380/?probe=1', { waitUntil: 'load' });
  if (w === '1440') { await p.waitForTimeout(1950); await p.screenshot({ path: path.join(here, 'idle-1440.jpg'), type: 'jpeg', quality: 86 }); } // the 1.4 s breath, mid-lift
  await p.waitForTimeout(w === '1440' ? 1600 : 3500);
  await p.screenshot({ path: path.join(here, `hero-${w}.jpg`), type: 'jpeg', quality: 86 });
  await p.evaluate(() => window.__press.seek(0.5)); await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(here, `press-mid-${w}.jpg`), type: 'jpeg', quality: 86 });
  await p.evaluate(() => window.__press.release());
  if (w === '1440') {
    await p.evaluate(() => { const e = document.querySelector('#interior-design .svc__media'), r = e.getBoundingClientRect(); window.scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight * 0.5); }); await p.waitForTimeout(800);
    await p.evaluate(() => window.__line.seek(0)); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(here, 'drawing-1440.jpg'), type: 'jpeg', quality: 86 });
    await p.evaluate(() => window.__line.seek(0.8)); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(here, 'interior-1440.jpg'), type: 'jpeg', quality: 86 });
    await p.evaluate(() => window.__line.release()); // the sheet shows the scroll-driven state
  }
  // full-page sheet: scroll through so reveals fire, then stitched viewport tiles in columns
  const H = await p.evaluate(() => document.documentElement.scrollHeight), vh = cfg.viewport.height;
  const tiles = [];
  for (let y = 0; y < H; y += vh) {
    await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(y === 0 ? 300 : 1300);
    tiles.push(await p.screenshot({ type: 'jpeg', quality: 80 }));
  }
  const tw = w === '1440' ? 480 : 220, th = Math.round(tw * vh / cfg.viewport.width), cols = w === '1440' ? 4 : 8;
  const rs = await Promise.all(tiles.map((t) => sharp(t).resize(tw, th).toBuffer()));
  const rows = Math.ceil(rs.length / cols);
  await sharp({ create: { width: cols * (tw + 8) + 8, height: rows * (th + 8) + 8, channels: 3, background: '#7a7a7a' } })
    .composite(rs.map((t, k) => ({ input: t, left: 8 + (k % cols) * (tw + 8), top: 8 + Math.floor(k / cols) * (th + 8) })))
    .jpeg({ quality: 80 }).toFile(path.join(here, `final-sheet-${w === '1440' ? 'desktop' : 'phone'}.jpg`));
}
await b.close();
