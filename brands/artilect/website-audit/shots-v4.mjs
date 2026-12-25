// Key frames for the owner review (audit/after-v4/). Real scroll on the served preview :4380, films left playing.
// node clients/artilect/audit/shots-v4.mjs
import path from 'node:path'; import fs from 'node:fs'; import sharp from 'sharp';
import { launchBrowser } from '../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'after-v4'); fs.mkdirSync(out, { recursive: true });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const b = await launchBrowser();
const grab = async (cfg, list) => {
  const ctx = await b.newContext(cfg); const p = await ctx.newPage();
  await p.goto('http://localhost:4380/?probe=1', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const st = await p.evaluate(() => window.__walk.stops());
  for (const [name, y] of list(st)) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(1800); await p.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 82 }); }
  await ctx.close();
};
await grab({ viewport: { width: 1440, height: 900 } }, (s) => [['hero-1440.jpg', 0], ['dock-1440.jpg', s.dockEnd + 4], ['index-pm-1440.jpg', s.s2 + 8]]);
await grab({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: UA }, (s) => [['hero-390.jpg', 0], ['index-390.jpg', s.s2 + 8]]);
await b.close();
// final sheets from the v4 wheel frames
const sheet = async (dir, file, tw, cols) => {
  const fsx = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort().map((f) => path.join(dir, f));
  const m = await sharp(fsx[0]).metadata(); const th = Math.round(tw * m.height / m.width);
  const tiles = await Promise.all(fsx.map((f) => sharp(f).resize(tw, th).toBuffer()));
  const rows = Math.ceil(tiles.length / cols);
  await sharp({ create: { width: cols * (tw + 6), height: rows * (th + 6), channels: 3, background: '#888' } })
    .composite(tiles.map((t, k) => ({ input: t, left: (k % cols) * (tw + 6), top: Math.floor(k / cols) * (th + 6) }))).jpeg({ quality: 78 }).toFile(path.join(out, file));
};
await sheet(path.join(here, 'scrub/v4r2/1440x900'), 'final-sheet-desktop.jpg', 360, 7);
await sheet(path.join(here, 'scrub/v4r2/390x844'), 'final-sheet-phone.jpg', 180, 12);
console.log(fs.readdirSync(out).join(' '));
