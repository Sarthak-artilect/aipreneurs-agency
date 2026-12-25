// B3: the top-left corner (128 x 52 css px, 2x) of every priced card photo (all 56) at 360, 390, 768, 1024, 1440, as a contact sheet per width, so each logo can be read.
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
import sharp from 'sharp';
import fs from 'node:fs';
fs.mkdirSync(SHOTS, { recursive: true });
const s = await serve(); const b = await launchBrowser();
try {
  for (const [w, h] of [[360, 800], [390, 844], [768, 1024], [1024, 768], [1440, 900]]) {
    const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h, { dpr: 2 });
    await page.waitForTimeout(1000);
    await page.evaluate(() => document.querySelector('[data-load-more]').click());
    await page.waitForTimeout(1500);
    await page.addStyleTag({ content: '[data-consent]{display:none!important}' });
    const n = await page.evaluate(() => [...document.querySelectorAll('[data-list="a"] .card, [data-list="b"] .card')].length);
    const tiles = [];
    for (let i = 0; i < n; i++) {
      const ph = page.locator('[data-list="a"] .card, [data-list="b"] .card').nth(i).locator('.card__photo');
      await ph.scrollIntoViewIfNeeded(); await page.waitForTimeout(60);
      const imgReady = await ph.locator('img').evaluate((im) => im.complete && im.naturalWidth > 0);
      const bb = await ph.boundingBox();
      const buf = await page.screenshot({ clip: { x: bb.x, y: bb.y, width: Math.min(128, bb.width), height: Math.min(52, bb.height) } });
      tiles.push({ buf, imgReady });
    }
    const cols = 8, tw = 256, th = 104, rows = Math.ceil(tiles.length / cols);
    const sheet = sharp({ create: { width: cols * (tw + 6), height: rows * (th + 6), channels: 3, background: '#888' } });
    await sheet.composite(tiles.map((t, i) => ({ input: t.buf, left: (i % cols) * (tw + 6), top: Math.floor(i / cols) * (th + 6) }))).png().toFile(`${SHOTS}/logos-${w}.png`);
    console.log(`${w}: ${tiles.length} photos, not loaded: ${tiles.filter((t) => !t.imgReady).length}`);
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
