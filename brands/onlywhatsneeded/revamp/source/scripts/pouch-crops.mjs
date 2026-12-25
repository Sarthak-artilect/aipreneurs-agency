// Product-grid pouch crops (home label cards): the pack-shot cut-outs are landscape (pouch + scoop), so in a 4:5 card the
// pouch read as a thin strip. Re-crop of the brand's own cut-outs only: keep the pouch whole, cut at 80 % of the width
// (the scoop bleeds off the card's right edge), add 6 % transparent room on the left. No upscaling, no generation.
// Run after scripts/cutouts.mjs (it reads the full-size cut-outs that script leaves in os.tmpdir()/own-cutouts).
import sharp from 'sharp';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.resolve(here, '../public/img');
const tmp = path.join(os.tmpdir(), 'own-cutouts');
const manifestFile = path.resolve(here, '../src/lib/cutouts.json');
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
const CUT_AT = 0.8, PAD_L = 0.06;

for (const n of [9, 10, 11, 12, 13]) {
  const cut = path.join(tmp, `home-image-${n}-cut.webp`);
  const m = await sharp(cut).metadata();
  const w = Math.round(m.width * CUT_AT), pad = Math.round(w * PAD_L);
  const crop = await sharp(cut).extract({ left: 0, top: 0, width: w, height: m.height })
    .extend({ left: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  for (const tw of [240, 480]) {
    if (tw > w + pad) { console.warn(`home-image-${n}: ${tw} w skipped (no upscaling)`); continue; }
    const file = path.join(out, `home-image-${n}-pouch-${tw}.webp`);
    const info = await sharp(crop).resize({ width: tw }).webp({ quality: 80, alphaQuality: 85, effort: 6 }).toFile(file);
    manifest.files[path.basename(file)] = { width: info.width, height: info.height };
    console.log(`${path.basename(file)}  ${info.width}x${info.height}  ${(statSync(file).size / 1024).toFixed(1)} KB`);
  }
}
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
