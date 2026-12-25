// Product page images (DESIGN-DIRECTION §5 product rows 2, 5, 6; §3.5 "Product: tile 1 at 828 w <= 80 KB").
// Responsive WebP sets of the brand's own PDP gallery files (source/assets/web/products/whey-protein-2-N.webp):
// resized only, never upscaled, recropped or generated. Names keep the source name plus the width.
// Run: node clients/onlywhatsneeded/preview/scripts/pdp-images.mjs, then scripts/lqip.mjs.
import sharp from 'sharp';
import { statSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.resolve(here, '../../source/assets/web/products');
const out = path.resolve(here, '../public/img');

// index → widths. Gallery tiles also get a 160 w thumb; the label images (7, 8) get 1600 w for the zoom view.
const SETS = {
  1: [160, 480, 828, 1200], // pack front (LCP)
  12: [160, 480, 828, 1200], // back label
  11: [160, 480, 828, 1200], // gussets
  7: [480, 828, 1600], // nutrition table (image only: values never transcribed)
  8: [480, 828, 1600], // amino acid profile (image only)
  // V2 (audit "Images to retire"): -4, -5, -10 and the full -6 carry baked headings and are no longer exported; the
  // texture crops come from scripts/cutouts-v2.mjs (whey-protein-2-6-powders, whey-protein-2-9-scoop).
};

for (const [n, widths] of Object.entries(SETS)) {
  const file = path.join(src, `whey-protein-2-${n}.webp`);
  const meta = await sharp(file).metadata();
  for (const w of widths) {
    if (w > meta.width) { console.warn(`whey-protein-2-${n}: ${w} w skipped (no upscaling)`); continue; }
    const dest = path.join(out, `whey-protein-2-${n}-${w}.webp`);
    const q = n === '1' ? 76 : w <= 160 ? 70 : 78;
    const info = await sharp(file).resize({ width: w }).webp({ quality: q, effort: 6 }).toFile(dest);
    console.log(`${path.basename(dest)}  ${info.width}x${info.height}  ${(statSync(dest).size / 1024).toFixed(1)} KB`);
  }
}
