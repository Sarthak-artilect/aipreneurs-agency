// Re-exports the alpha cut-outs at 480w and 720w (DESIGN-DIRECTION §4.5 / new media: cut-outs 480w + 720w).
// Source: public/img/cutouts/{piece}.webp (the brand's {piece}-1.webp, background removed). Resize only: no recut,
// no other source images. The Orion source is 298 × 731, so these are smooth lanczos3 upscales (accepted: the
// browser's own stretch stair-stepped the alpha edges). Keeps alpha, WebP.
// Run: node clients/<slug>/preview/scripts/cutouts.mjs [piece ...]   (default: orion), then re-run lqip.mjs.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img/cutouts');
const pieces = process.argv.slice(2).length ? process.argv.slice(2) : ['orion'];
for (const piece of pieces) {
  const src = path.join(dir, `${piece}.webp`);
  const meta = await sharp(src).metadata();
  for (const w of [480, 720]) {
    const out = path.join(dir, `${piece}-${w}.webp`);
    const info = await sharp(src)
      .resize({ width: w, kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 74, alphaQuality: 85, effort: 6, smartSubsample: true })
      .toFile(out);
    console.log(`${piece}-${w}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(1)} KB (from ${meta.width}×${meta.height})`);
  }
}
