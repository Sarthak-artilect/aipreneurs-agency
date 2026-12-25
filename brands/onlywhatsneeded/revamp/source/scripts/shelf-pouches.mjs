// Shop All V2 (W2): small pouch-only files for the Colour Code shelf (pouches 100-110 px tall, 240 w = 2x) and the
// filter chips (the pouch inside a 48-56 px chip, 120 w = 2x+). Downscaled from the V2 pouch-only cut-outs
// (scripts/cutouts-v2.mjs `${base}-pack-640.webp`, alpha kept), so the shelf, the chips and the store cards show the
// same pouch. Never upscaled.
import sharp from 'sharp';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.resolve(here, '../public/img');
const manifestFile = path.resolve(here, '../src/lib/cutouts.json');
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
for (const base of ['home-image-11', 'home-image-12', 'home-image-10', 'home-image-9', 'home-image-13']) {
  for (const w of [120, 240]) {
    const file = path.join(dir, `${base}-pack-${w}.webp`);
    const r = await sharp(path.join(dir, `${base}-pack-640.webp`)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72, effort: 6, alphaQuality: 80 }).toFile(file);
    manifest.files[path.basename(file)] = { width: r.width, height: r.height };
    console.log(`${path.basename(file)}  ${r.width}x${r.height}  ${(statSync(file).size / 1024).toFixed(1)} KB`);
  }
}
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
