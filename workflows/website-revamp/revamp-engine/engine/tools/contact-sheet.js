// Contact sheet of the first image of every product, labelled, for judging visual direction at a glance.
// Usage: node engine/tools/contact-sheet.js clients/<slug>/source [out.jpg] [--collection handle[,handle]] [--limit 240]
// Large catalogues (ExclusiveLane: 1,444 products) make an unreadable sheet: pick collections, or the first --limit
// products are used and the rest are named in the log.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const pos = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const src = pos[0]; const out = pos[1] || path.join(src, 'contact-sheet.jpg');
const man = JSON.parse(await fs.readFile(path.join(src, 'assets/manifest.json'), 'utf8'));
let firsts = man.products.filter((p) => p.index === 1 && p.web);
const wanted = flag('collection');
if (wanted) {
  const cols = JSON.parse(await fs.readFile(path.join(src, 'collections.json'), 'utf8'));
  const order = [...new Set(wanted.split(',').flatMap((h) => cols.find((c) => c.handle === h.trim())?.product_handles || []))];
  firsts = order.map((h) => firsts.find((p) => p.product === h)).filter(Boolean);
}
const limit = Number(flag('limit', 240));
if (firsts.length > limit) { console.log(`${firsts.length} products; sheet shows the first ${limit}. Use --collection to choose.`); firsts = firsts.slice(0, limit); }
const W = 260, H = 330, cols = 8, rows = Math.ceil(firsts.length / cols);
const esc = (s) => s.replace(/[&<>"]/g, '');
const tiles = await Promise.all(firsts.map(async (p, i) => {
  const img = await sharp(path.join(src, 'assets', p.web)).resize(W, H - 30, { fit: 'cover' }).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="30"><rect width="100%" height="100%" fill="#111"/><text x="8" y="20" font-family="Helvetica" font-size="14" fill="#eee">${esc(p.product)}</text></svg>`);
  return [{ input: img, left: (i % cols) * W, top: Math.floor(i / cols) * H }, { input: label, left: (i % cols) * W, top: Math.floor(i / cols) * H + H - 30 }];
}));
await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: '#222' } }).composite(tiles.flat()).jpeg({ quality: 80 }).toFile(out);
console.log(out, firsts.length, 'products');
