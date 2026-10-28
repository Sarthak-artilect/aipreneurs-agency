// Contact sheet of the first image of every product, labelled, for judging visual direction at a glance.
// Usage: node engine/tools/contact-sheet.js clients/<slug>/source [out.jpg]
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const src = process.argv[2]; const out = process.argv[3] || path.join(src, 'contact-sheet.jpg');
const man = JSON.parse(await fs.readFile(path.join(src, 'assets/manifest.json'), 'utf8'));
const firsts = man.products.filter((p) => p.index === 1 && p.web);
const W = 260, H = 330, cols = 8, rows = Math.ceil(firsts.length / cols);
const tiles = await Promise.all(firsts.map(async (p, i) => {
  const img = await sharp(path.join(src, 'assets', p.web)).resize(W, H - 30, { fit: 'cover' }).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="30"><rect width="100%" height="100%" fill="#111"/><text x="8" y="20" font-family="Helvetica" font-size="14" fill="#eee">${p.product.replace(/&/g, '')}</text></svg>`);
  return [{ input: img, left: (i % cols) * W, top: Math.floor(i / cols) * H }, { input: label, left: (i % cols) * W, top: Math.floor(i / cols) * H + H - 30 }];
}));
await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: '#222' } }).composite(tiles.flat()).jpeg({ quality: 80 }).toFile(out);
console.log(out, firsts.length, 'products');
