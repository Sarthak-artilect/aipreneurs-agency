// Collection page (DESIGN-DIRECTION §5 collection row 5): grid crop of the 500 g cocoa whey pouch, from the brand's own
// pack shot products/whey-protein-1 ("NET QTY.: 500 g" on the pack). Same steps as scripts/cutouts.mjs + pouch-crops.mjs:
// paint the baked "7 Critical Lab Tests PASSED" badge white, engine/tools/cutout.js, keep the pouch whole and cut at 80 %
// of the width (the scoop bleeds off the card edge). Background removal and resizing only: never upscaled or generated.
// Run from the brand folder: node clients/onlywhatsneeded/preview/scripts/collection-cutouts.mjs
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const here = path.dirname(new URL(import.meta.url).pathname);
const repo = path.resolve(here, '../../../..');
const orig = path.resolve(here, '../../source/assets/originals');
const out = path.resolve(here, '../public/img');
const tmp = path.join(os.tmpdir(), 'own-cutouts');
mkdirSync(tmp, { recursive: true });
const manifestFile = path.resolve(here, '../src/lib/cutouts.json');
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));

const name = 'whey-protein-1';
const src = path.join(orig, 'products/whey-protein-1.png');
const m = await sharp(src).metadata();
const [x0, y0, x1, y1] = [0.69, 0.33, 1, 0.52]; // baked badge
const W = Math.round((x1 - x0) * m.width), H = Math.round((y1 - y0) * m.height);
const patch = await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } }).png().toBuffer();
const prepped = path.join(tmp, `${name}.png`);
const flat = await sharp(src).removeAlpha().composite([{ input: patch, left: Math.round(x0 * m.width), top: Math.round(y0 * m.height) }]).png().toBuffer();
await sharp(flat).resize(1800, 1800, { fit: 'inside', withoutEnlargement: true }).png().toFile(prepped);
const cut = path.join(tmp, `${name}-cut.webp`);
execFileSync('node', [path.join(repo, 'engine/tools/cutout.js'), prepped, cut, '--height', '1800',
  '--threshold', '150', '--chroma', '14', '--step', '3', '--keep', '0.02'], { encoding: 'utf8' });
const cm = await sharp(cut).metadata();
const w = Math.round(cm.width * 0.8), pad = Math.round(w * 0.06);
const crop = await sharp(cut).extract({ left: 0, top: 0, width: w, height: cm.height })
  .extend({ left: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
for (const tw of [240, 480]) {
  const file = path.join(out, `${name}-pouch-${tw}.webp`);
  const info = await sharp(crop).resize({ width: tw }).webp({ quality: 80, alphaQuality: 85, effort: 6 }).toFile(file);
  manifest.files[path.basename(file)] = { width: info.width, height: info.height };
  console.log(`${path.basename(file)}  ${info.width}x${info.height}  ${(statSync(file).size / 1024).toFixed(1)} KB`);
}
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
