// Web images for the shell and the pages (DESIGN-DIRECTION §4 performance budget), exported from the originals in
// source/assets/originals (gitignored; the outputs in public/img/ are committed). Names keep the source file name and
// add the width: silwer-active-ink-blue-1-780.webp. Run from the repo root:
//   node clients/silwer/preview/scripts/images.mjs && node clients/silwer/preview/scripts/lqip.mjs
// Cards (one component everywhere): image 1 (the pair on its series ground) and image 4 (side profile, the hover
// image), 480w and 720w. Product galleries (all five product pages, one template): every image at 780w (phones,
// 2×) and 1200w (desktop), with its ground colour (the median of its border pixels) in src/lib/grounds.json, so a
// photo that is shown whole (object-fit: contain) sits on its own ground, never on a band of another colour.
// Product page extras: photo swatches (the side view -4, cropped to the shoe, 96 px for a 48 px swatch at 2×) and the
// brand's four line icons (brand/home-image-5…8, 128 px) for the highlights.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const ORIG = path.resolve(here, '../../source/assets/originals');
const OUT = path.resolve(here, '../public/img');
const HANDLES = ['silwer-active-ink-blue', 'silwer-active-ice-blue', 'silwer-active-lime-white', 'silwer-ease-castle-grey', 'silwer-ease-kohl-black'];
const GALLERY = { 'silwer-active-ink-blue': 14, 'silwer-active-ice-blue': 14, 'silwer-active-lime-white': 14, 'silwer-ease-castle-grey': 13, 'silwer-ease-kohl-black': 13 };

async function original(base) {
  for (const ext of ['jpg', 'png', 'jpeg', 'webp']) {
    const f = path.join(ORIG, 'products', `${base}.${ext}`);
    try { await fs.access(f); return f; } catch {}
  }
  throw new Error(`no original for ${base}`);
}
async function out(src, file, w, q) {
  const img = sharp(src);
  const meta = await img.metadata();
  let s = img.resize(w, null, { kernel: 'lanczos3', withoutEnlargement: true });
  if (meta.hasAlpha) s = s.flatten({ background: '#fbfaf6' }); // gallery PNGs: no transparency needed on cream
  const buf = await s.webp({ quality: q, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, file), buf);
  return buf.length;
}

await fs.mkdir(OUT, { recursive: true });
let total = 0; const rows = [];
for (const h of HANDLES) for (const n of [1, 4]) for (const w of [480, 720]) {
  const b = await out(await original(`${h}-${n}`), `${h}-${n}-${w}.webp`, w, 72);
  total += b; rows.push(`${h}-${n}-${w}: ${(b / 1024).toFixed(1)} KB`);
}
/** The median colour of an image's border (2 % in from each edge): the ground a contained photo sits on. */
async function ground(src) {
  const { data, info } = await sharp(src).removeAlpha().resize(200, null).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, px = [];
  for (let x = 0; x < W; x++) for (const y of [2, H - 3]) px.push(x, y);
  for (let y = 0; y < H; y++) for (const x of [2, W - 3]) px.push(x, y);
  const ch = [[], [], []];
  for (let i = 0; i < px.length; i += 2) { const o = (px[i + 1] * W + px[i]) * 3; for (let c = 0; c < 3; c++) ch[c].push(data[o + c]); }
  return '#' + ch.map((a) => a.sort((p, q) => p - q)[a.length >> 1].toString(16).padStart(2, '0')).join('');
}
const grounds = {};
for (const [h, count] of Object.entries(GALLERY)) for (let n = 1; n <= count; n++) {
  const src = await original(`${h}-${n}`);
  grounds[`${h}-${n}`] = await ground(src);
  for (const w of [780, 1200]) {
    const b = await out(src, `${h}-${n}-${w}.webp`, w, 74);
    total += b; rows.push(`${h}-${n}-${w}: ${(b / 1024).toFixed(1)} KB`);
  }
}
await fs.writeFile(path.resolve(here, '../src/lib/grounds.json'), JSON.stringify(grounds, null, 0));
// Swatches: the side view (-4) cropped to the shoe (its toe-to-heel box plus a margin), 96 × 96.
const SWATCH_BOX = { // source px: a square around each shoe's side view (scripts/sides.mjs measured the boxes)
  'silwer-active-ink-blue': { left: 80, top: 236, size: 1040 }, 'silwer-active-ice-blue': { left: 70, top: 260, size: 1020 },
  'silwer-active-lime-white': { left: 80, top: 260, size: 1020 }, 'silwer-ease-castle-grey': { left: 110, top: 420, size: 1320 },
  'silwer-ease-kohl-black': { left: 100, top: 420, size: 1340 },
};
for (const [h, b] of Object.entries(SWATCH_BOX)) {
  const buf = await sharp(await original(`${h}-4`)).extract({ left: b.left, top: b.top, width: b.size, height: b.size }).resize(96, 96, { kernel: 'lanczos3' }).webp({ quality: 78, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, `${h}-sw-96.webp`), buf); total += buf.length; rows.push(`${h}-sw-96: ${(buf.length / 1024).toFixed(1)} KB`);
}
// The brand's line icons (transparent PNGs), as is: 128 px for a 56–64 px tile at 2×.
for (const n of [5, 6, 7, 8]) {
  const buf = await sharp(path.join(ORIG, 'brand', `home-image-${n}.png`)).resize(128, 128, { kernel: 'lanczos3' }).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, `icon-${n}-128.webp`), buf); total += buf.length; rows.push(`icon-${n}-128: ${(buf.length / 1024).toFixed(1)} KB`);
}
// Home lifestyle photos (brand/home-image-2 balcony, -3 badminton), never graded: only resized and cropped. The brand
// shot both with a white fade on the left; the full frame of -2 keeps it (the desktop copy sits in it), the phone crops
// frame the man. Captions never call them customers (unknown).
//   home-image-2 (2000 × 900): full frame 1440w / 2000w (close band, desktop); phone crop x 830–2000 (1170 × 900 → 390 × 300).
//   home-image-3 (2500 × 900): desktop crop x 905–2500 (1595 × 900, the photo panel, 1200w); phone crop x 1000–2500
//   (1500 × 900 → 390 × 234 / 780 × 468), clear of the brand's white fade (fix round 2).
const BRAND = path.join(ORIG, 'brand');
async function crop(src, file, box, w, q = 74) {
  const buf = await sharp(src).extract(box).resize(w, null, { kernel: 'lanczos3', withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, file), buf);
  total += buf.length; rows.push(`${file}: ${(buf.length / 1024).toFixed(1)} KB`);
}
const h2 = path.join(BRAND, 'home-image-2.jpg'), h3 = path.join(BRAND, 'home-image-3.jpg');
for (const w of [1440, 2000]) await crop(h2, `home-image-2-${w}.webp`, { left: 0, top: 0, width: 2000, height: 900 }, w, 72);
for (const w of [390, 780]) await crop(h2, `home-image-2-crop-${w}.webp`, { left: 830, top: 0, width: 1170, height: 900 }, w);
await crop(h3, 'home-image-3-crop-1200.webp', { left: 905, top: 0, width: 1595, height: 900 }, 1200);
for (const w of [390, 780]) await crop(h3, `home-image-3-crop-${w}.webp`, { left: 1000, top: 0, width: 1500, height: 900 }, w);
// Silwer Lining ⑤ Heel counter: the heel of the side profile (-4), heel counter and pull tab as the subject, on the
// photo's own ground (#b6cabe–#bdcfc1). Native pixels only (a 380 × 540 crop of the 1200 px frame).
await crop(await original('silwer-active-ink-blue-4'), 'parts/active-heel-380.webp', { left: 760, top: 470, width: 380, height: 540 }, 380, 80);

// Brand: the logo as is (never redrawn or recoloured), the favicon, the share image.
await fs.copyFile(path.join(ORIG, 'brand/logo-1.svg'), path.join(OUT, 'logo-1.svg'));
await sharp(path.join(ORIG, 'brand/favicon-1.png')).resize(32, 32).png().toFile(path.join(OUT, 'favicon-32.png'));
await sharp(path.join(ORIG, 'brand/favicon-1.png')).resize(180, 180).png().toFile(path.join(OUT, 'apple-touch-icon.png'));
await sharp(path.join(ORIG, 'brand/og-image-1.png')).resize(1200, null).jpeg({ quality: 80 }).toFile(path.join(OUT, 'og-image-1.jpg'));
console.log(rows.join('\n'));
console.log(`total ${(total / 1024).toFixed(0)} KB`);
