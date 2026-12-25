// Home hero image prep (DESIGN-DIRECTION §4.1 "Image prep", §7 "Persona images"). CROP ONLY: no regrade, retouch,
// mirror, blur or AI change to Bhuvan Bam's photos (client to confirm the use of his likeness).
// - Persona 4:5 crops of source/assets/web/products/{piece}-3.webp at 780w (phones, <= 70 KB), native max (desktop)
//   and 480w (static strip for unarmed visitors), into public/img/personas/.
// - Bottle box per crop, in % of the crop, into src/lib/persona-boxes.json (the hero's close + hand-off target).
// - Home scenes and set shots copied into public/img/ with their original names, resized to web width.
// Run: node clients/sarkar/preview/scripts/personas.mjs
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.resolve(here, '../../source/assets/web');
const pub = path.resolve(here, '../public/img');
await fs.mkdir(path.join(pub, 'personas'), { recursive: true });

// Crop window (x0..x1, % of the square source width; full height) chosen so face AND bottle stay in frame.
// Bottle boxes measured by eye on the square source (§2 imagery table), then re-expressed in crop %.
const PERSONAS = {
  throne: { crop: [12, 92], bottle: { x: [48, 100], y: [2, 90] } },  // face left (13-42 %), bottle right
  regal:  { crop: [6, 86],  bottle: { x: [0, 53],   y: [13, 76] } }, // bottle left, face right (38-89 %)
  noble:  { crop: [10, 90], bottle: { x: [23, 48],  y: [19, 46] } },
  orion:  { crop: [10, 90], bottle: { x: [30, 45],  y: [15, 49] } },
};
const boxes = {};
for (const [key, { crop, bottle }] of Object.entries(PERSONAS)) {
  const file = path.join(src, 'products', `${key}-3.webp`);
  const { width, height } = await sharp(file).metadata();
  const left = Math.round((crop[0] / 100) * width);
  const w = Math.round(((crop[1] - crop[0]) / 100) * width);
  const cw = Math.min(w, Math.round(height * 0.8));
  const region = { left, top: 0, width: cw, height: Math.round(cw / 0.8) };
  const span = crop[1] - crop[0];
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const bx = clamp(((bottle.x[0] - crop[0]) / span) * 100);
  const bx1 = clamp(((bottle.x[1] - crop[0]) / span) * 100);
  boxes[key] = { bx: +bx.toFixed(1), by: bottle.y[0], bw: +(bx1 - bx).toFixed(1), bh: bottle.y[1] - bottle.y[0] };
  const out = [];
  for (const [suffix, tw, q] of [['780', 780, 62], ['lg', Math.min(1080, cw), 70], ['480', 480, 58]]) {
    const dest = path.join(pub, 'personas', `${key}-3-${suffix}.webp`);
    await sharp(file).extract(region).resize({ width: tw }).webp({ quality: q, effort: 6 }).toFile(dest);
    const { size } = await fs.stat(dest);
    out.push(`${suffix}:${tw}w ${(size / 1024).toFixed(0)} KB`);
  }
  boxes[key].lg = Math.min(1080, cw);
  console.log(key, region, out.join(' · '), boxes[key]);
}
await fs.writeFile(path.resolve(here, '../src/lib/persona-boxes.json'), JSON.stringify(boxes, null, 2) + '\n');

// Scenes + set shots: same names, resized to web width (no other processing).
const COPIES = [
  ['brand/home-image-3.webp', 1400], ['brand/home-image-5.webp', 1400],   // desktop chapter scenes (Throne, Orion)
  ['brand/home-image-4.webp', 780], ['brand/home-image-7.webp', 780],     // phone chapter scenes (Throne, Orion)
  ['products/regal-7.webp', 1000], ['products/noble-9.webp', 1000],       // Regal + Noble chapter scenes (square)
  ['products/the-legacy-set-4-20ml-1.webp', 1200],
  ['products/pataka-red-gift-set-1.webp', 800], ['products/golden-glow-gift-set-1.webp', 800],
];
for (const [rel, w] of COPIES) {
  const dest = path.join(pub, path.basename(rel));
  const meta = await sharp(path.join(src, rel)).metadata();
  if (meta.width <= w) await fs.copyFile(path.join(src, rel), dest);
  else await sharp(path.join(src, rel)).resize({ width: w }).webp({ quality: 72, effort: 6 }).toFile(dest);
  const m = await sharp(dest).metadata();
  console.log(path.basename(rel), `${m.width}x${m.height}`, `${((await fs.stat(dest)).size / 1024).toFixed(0)} KB`);
}
