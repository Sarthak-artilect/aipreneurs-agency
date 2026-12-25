// B13: the six views (Dubai, Downtown, Palm Jumeirah, Dubai Marina, Business Bay, Jumeirah Village Circle) at 390, 768, 1440 as one contact sheet per width (window only).
import { serve, launchBrowser, SHOTS } from './lib.mjs';
import sharp from 'sharp';
const areas = ['', 'downtown', 'palm-jumeirah', 'dubai-marina', 'business-bay', 'jumeirah-village-circle'];
const s = await serve(); const b = await launchBrowser();
try {
  for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: w < 768 ? 2 : 1, timezoneId: 'Asia/Dubai' });
    const tiles = [];
    for (const a of areas) {
      const page = await ctx.newPage();
      await page.goto(s.base + '/stays/dubai/' + (a ? `?area=${a}` : ''), { waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
      await page.addStyleTag({ content: '[data-consent]{display:none!important}' });
      const r = await page.evaluate(() => { const e = document.querySelector('.coll-head'); const x = e.getBoundingClientRect(); const p = document.querySelector('.coll-pill__btn').getBoundingClientRect(); return { x: 0, y: x.top - 4, width: innerWidth, height: Math.max(x.height, p.bottom - x.top) + 8 }; });
      tiles.push(await page.screenshot({ clip: r })); await page.close();
    }
    const meta = await Promise.all(tiles.map((t) => sharp(t).metadata()));
    const tw = meta[0].width, th = Math.max(...meta.map((m) => m.height)), cols = w < 768 ? 3 : 2, rows = Math.ceil(tiles.length / cols);
    await sharp({ create: { width: cols * (tw + 8), height: rows * (th + 8), channels: 3, background: '#777' } }).composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * (tw + 8), top: Math.floor(i / cols) * (th + 8) }))).png().toFile(`${SHOTS}/views-${w}.png`);
    console.log(w, 'sheet written');
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
