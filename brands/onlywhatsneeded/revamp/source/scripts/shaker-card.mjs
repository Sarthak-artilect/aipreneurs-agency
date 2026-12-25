// Store-card shaker (W2 carry-over 6): the Metal Shaker (White) tile and the bundle plinths read blurred with the
// white-balanced shelf crop (scripts/shaker-paper.mjs: gain x1.6 and a neutralised body smear the bottle's texture).
// This is a plain tight crop of the brand's own pack shot, source/assets/web/products/metal-shaker-1.webp (2000 px),
// no colour change: the card shows it on the photo's own studio backdrop colour (sampled here, printed for the CSS).
// Widths stop at the crop's native width, so the browser never shows it above its native size.
import sharp from 'sharp';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.resolve(here, '../../source/assets/web/products/metal-shaker-1.webp');
const out = path.resolve(here, '../public/img');
const manifestFile = path.resolve(here, '../src/lib/cutouts.json');
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const px = (x, y) => { const o = (y * W + x) * 3; return [data[o], data[o + 1], data[o + 2]]; };
// Backdrop: median of the 40 px left strip.
const strip = []; for (let y = 0; y < H; y += 4) for (let x = 0; x < 40; x += 4) strip.push(px(x, y));
const bg = [0, 1, 2].map((c) => strip.map((p) => p[c]).sort((a, b) => a - b)[strip.length >> 1]);
// Bounding box of pixels that differ from the backdrop.
let x0 = W, x1 = 0, y0 = H, y1 = 0;
for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
  const p = px(x, y);
  if (Math.abs(p[0] - bg[0]) + Math.abs(p[1] - bg[1]) + Math.abs(p[2] - bg[2]) > 70) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
}
const pad = Math.round((x1 - x0) * 0.06);
const box = { left: Math.max(0, x0 - pad), top: Math.max(0, y0 - pad), width: 0, height: 0 };
box.width = Math.min(W - box.left, x1 - x0 + 2 * pad); box.height = Math.min(H - box.top, y1 - y0 + 2 * pad);
// Snap the crop to 800 px wide (centred), so the widest file is the crop itself, at 1x.
const CW = Math.min(800, box.width); box.left += Math.round((box.width - CW) / 2); box.width = CW;
console.log('backdrop', `rgb(${bg.join(' ')})`, 'box', box);
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
for (const w of [320, 640, CW]) {
  const file = path.join(out, `metal-shaker-1-card-${w}.webp`);
  const r = await sharp(src).extract(box).resize({ width: Math.min(w, box.width), withoutEnlargement: true }).webp({ quality: 84, effort: 6 }).toFile(file);
  manifest.files[path.basename(file)] = { width: r.width, height: r.height };
  console.log(`${path.basename(file)}  ${r.width}x${r.height}  ${(statSync(file).size / 1024).toFixed(1)} KB`);
}
manifest.shakerBackdrop = `rgb(${bg.join(' ')})`;
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
