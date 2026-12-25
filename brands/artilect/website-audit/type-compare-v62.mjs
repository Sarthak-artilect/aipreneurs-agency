// Display-weight comparison (v6.2): the three names + enquiry plate at 200 / 300 / 400 in logo teal and deep teal, 1440 and 390.
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const b = await chromium.launch({ channel: 'chrome' });
const tiles = [];
for (const [w, h, label] of [[1440, 900, 'd'], [390, 844, 'p']]) {
  for (const wt of [200, 300, 400]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: label === 'p' ? 2 : 1, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    await pg.goto('http://127.0.0.1:4380/', { waitUntil: 'load' });
    await pg.addStyleTag({ content: `:root{--dw:${wt} !important}` });
    await pg.waitForTimeout(500);
    const y = await pg.evaluate(() => { const e = document.querySelector('#design-pm .svc__head'); return e.getBoundingClientRect().top + scrollY - 30; });
    await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(300);
    tiles.push({ label, wt, img: await pg.screenshot({ clip: { x: 0, y: 0, width: w, height: label === 'p' ? 380 : 300 } }) });
    await ctx.close();
  }
}
await b.close();
const outW = 1440, comp = []; let y = 0;
for (const t of tiles.filter((t) => t.label === 'd')) { const buf = await sharp(t.img).resize({ width: outW }).toBuffer(); const m = await sharp(buf).metadata(); comp.push({ input: buf, left: 0, top: y }); y += m.height + 10; }
const dH = y; let x = 0;
for (const t of tiles.filter((t) => t.label === 'p')) { const buf = await sharp(t.img).resize({ width: 390 }).toBuffer(); comp.push({ input: buf, left: x, top: dH + 10 }); x += 400; }
await sharp({ create: { width: outW, height: dH + 10 + 380, channels: 3, background: '#fff' } }).composite(comp).jpeg({ quality: 82 }).toFile(path.join(here, 'after-v6', 'type-weights-v62.jpg'));
