// Renders the 18 sample covers (one per sample video) from code: no stock, no people, no paid media.
// Usage (from the site root): node clients/viralfind/preview/scripts/render-covers.mjs <dir with scene.html and node_modules/three> [key ...]
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const [src, ...only] = process.argv.slice(2);
const out = path.resolve('clients/viralfind/preview/public/img/covers');
await fs.mkdir(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.route('http://covers.local/**', async (r) => {
  const f = path.join(src, new URL(r.request().url()).pathname);
  try { await r.fulfill({ body: await fs.readFile(f), contentType: f.endsWith('.html') ? 'text/html' : 'text/javascript' }); } catch { await r.fulfill({ status: 404, body: '' }); }
});
await p.goto('http://covers.local/scene.html');
await p.waitForFunction(() => window.ready, null, { timeout: 30000 });
const keys = only.length ? only : await p.evaluate(() => window.keys);
for (const k of keys) {
  const png = Buffer.from((await p.evaluate((x) => window.shot(x), k)).split(',')[1], 'base64');
  const info = await sharp(png).resize(432, 768).webp({ quality: 84 }).toFile(path.join(out, `${k}.webp`));
  await sharp(png).resize(216, 384).webp({ quality: 82 }).toFile(path.join(out, `${k}-s.webp`));
  const large = await sharp(png).webp({ quality: 84 }).toFile(path.join(out, `${k}-l.webp`)); // 720 x 1280, for large sharp screens
  console.log(k, info.size, large.size);
}
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]);
process.exit(0);
