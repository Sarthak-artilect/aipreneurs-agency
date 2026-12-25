// Shaker (home-image-14) for the product grid, polish pass: the same tight crop as scripts/cutouts.mjs, white-balanced so
// its flat light-grey backdrop maps to pure white (per-channel gain: backdrop -> 255, then a white-anchored contrast stretch). With mix-blend-mode: multiply the
// tile then shows plain label paper (--paper) behind the bottle, no grey box. Gain only: the brand's own pixels, nothing
// generated. Adds a 640 w file so the scaled-up tile stays sharp. Run after scripts/cutouts.mjs (overwrites its crops).
import sharp from 'sharp';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.resolve(here, '../../source/assets/originals/brand/home-image-14.png');
const out = path.resolve(here, '../public/img');
const manifestFile = path.resolve(here, '../src/lib/cutouts.json');
const m = await sharp(src).metadata();
const box = { left: Math.round(0.30 * m.width), top: Math.round(0.02 * m.height), width: Math.round(0.42 * m.width), height: Math.round(0.96 * m.height) };
// Backdrop colour: median of a 40 px strip down the crop's left edge (flat studio grey).
const strip = await sharp(src).removeAlpha().extract({ left: box.left, top: box.top, width: 40, height: box.height }).raw().toBuffer();
const bg = [0, 1, 2].map((c) => { const v = []; for (let i = c; i < strip.length; i += 3) v.push(strip[i]); v.sort((a, b) => a - b); return v[v.length >> 1]; });
const gain = bg.map((v) => 255 / Math.max(1, v - 2));
// Then stretch away from white by K (white stays white), so the white bottle's own shading still reads on paper.
const K = 1.6;
console.log('backdrop', bg, 'gain', gain.map((g) => g.toFixed(3)));
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
for (const w of [160, 320, 640]) {
  const file = path.join(out, `home-image-14-crop-${w}.webp`);
  const { data, info: raw } = await sharp(src).removeAlpha().extract(box).linear(gain.map((g) => g * K), gain.map(() => -255 * (K - 1))).resize({ width: w }).raw().toBuffer({ resolveWithObject: true });
  // Neutralise the white body (fix: a lavender cast from the studio light read as a purple smear on paper). Bright,
  // near-neutral pixels blend to their own luminance; the black cap and the brown logo (dark) keep their colour.
  for (let o = 0; o < data.length; o += 3) {
    const lo = Math.min(data[o], data[o + 1], data[o + 2]);
    const t = Math.max(0, Math.min(1, (lo - 150) / 60));
    if (!t) continue;
    const y = 0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2];
    for (let c = 0; c < 3; c++) data[o + c] = Math.round(data[o + c] + (y - data[o + c]) * t);
  }
  const info = await sharp(data, { raw }).webp({ quality: 82, effort: 6 }).toFile(file);
  manifest.files[path.basename(file)] = { width: info.width, height: info.height };
  console.log(`${path.basename(file)}  ${info.width}x${info.height}  ${(statSync(file).size / 1024).toFixed(1)} KB`);
}
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
