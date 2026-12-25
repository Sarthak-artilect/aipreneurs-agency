// Tester photos for the catalogue's tester notes (Collection 6). The brand's own published images from the live
// catalogue's "Real walks · Real words" block (https://silwer.in/collections/all, fetched 2026-11-21 in one sequential,
// read-only pass, 500 ms apart), matched to each tester by the live markup: every <figure> holds the <img> whose alt
// names the tester ("Manoj Srivastava, Silwer wearer from Noida") and the <figcaption> with the same name and city.
//   sri_n.webp → manoj-srivastava · rohit_n.webp → rohit-rajkumar · Chopra_n.webp → sanjeev-chopra (941 × 1672 JPEGs)
// Originals: source/assets/originals/testers/ (gitignored). Web copies: source/assets/web/testers/<name>.webp (full
// frame) and public/img/<name>-480|720.webp, a 4:5 crop of the full frame (head to shoes kept; never graded or
// recoloured: resize and crop only; quality 60: busy outdoor frames, below the fold). Client to confirm use
// (source/missing.md hand note).
// Run from the repo root: node clients/silwer/preview/scripts/testers.mjs && node clients/silwer/preview/scripts/lqip.mjs
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const ORIG = path.resolve(here, '../../source/assets/originals/testers');
const WEB = path.resolve(here, '../../source/assets/web/testers');
const OUT = path.resolve(here, '../public/img');
// 4:5 crop of the 941 × 1672 frame (941 × 1176), top chosen by eye so the head and the shoes are both in frame
const CROP_TOP = { 'manoj-srivastava': 352, 'rohit-rajkumar': 240, 'sanjeev-chopra': 282 };

await fs.mkdir(WEB, { recursive: true });
for (const [name, top] of Object.entries(CROP_TOP)) {
  const src = path.join(ORIG, `${name}.jpg`);
  const meta = await sharp(src).metadata();
  await sharp(src).webp({ quality: 80, effort: 6 }).toFile(path.join(WEB, `${name}.webp`));
  const box = { left: 0, top, width: meta.width, height: Math.round(meta.width * 5 / 4) };
  for (const w of [480, 720]) {
    const buf = await sharp(src).extract(box).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 60, effort: 6, smartSubsample: true }).toBuffer();
    await fs.writeFile(path.join(OUT, `${name}-${w}.webp`), buf);
    console.log(`${name}-${w}.webp ${(buf.length / 1024).toFixed(1)} KB`);
  }
}
