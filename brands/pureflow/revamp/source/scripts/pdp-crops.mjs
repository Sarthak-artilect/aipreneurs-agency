// Product page gallery crops (DESIGN-DIRECTION §5 image register, Product row 2). 16:10 crops of the brand's own photos,
// at the source's native pixels (never upscaled), plus a 640 w copy for phones. Each crop leaves out baked claims:
// the pouch badge row ("RELIEF UPTO 10 HOURS", owner decision 4), benefit overlays, the named review card, the
// "12 hr hold" label. Where a crop needed room, the flat studio backdrop is extended by copying its edge pixels; the
// product itself is never altered.
// Run: node clients/pureflow/preview/scripts/pdp-crops.mjs (from the brand folder), then scripts/lqip.mjs.
import sharp from 'sharp';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.resolve(here, '../../source/assets/web/products');
const OUT = path.resolve(here, '../public/img');

// [source stem, out stem, crop {left, top, width, height} in source px, optional extend {top, bottom, left, right}]
export const CROPS = [
  // 16:10 throughout (the phone frame is ≈ 1.6:1), so `cover` never trims the subject and no backdrop seam shows.
  // Gallery tile 1, Black pouch on cyan, ABOVE its badge row (owner decision 4: the badge row starts at y ≈ 665; at the
  // whole-pouch size even a phone at DPR 3 renders "RELIEF UPTO 10 HOURS" legibly, so the pouch's lower part stays out).
  // The full pouch width shows; the pouch runs off the tile's bottom edge. Desktop: near-square for the large tile.
  // Fix round 2: one 16:9 cut for both widths. The pouch top sits 10 % below the tile top (pouch top y ≈ 210), the full
  // width shows, and the crop line falls just under "PREMIUM NOSE STRIPS" (text ends y ≈ 585) and above the side "PRO"
  // print (starts y ≈ 618), so no stray letters; CSS fades that line into the tile's flow surface.
  ['pureflow-nasal-strips-10', 'pureflow-nasal-strips-10-lead', { left: 236, top: 165, width: 809, height: 455 }],
  ['pureflow-nasal-strips-10', 'pureflow-nasal-strips-10-lead-m', { left: 236, top: 165, width: 809, height: 455 }],
  // (The pack back, -8, is no longer used: its instructions say "20 MINUTES BEFORE YOUR WORKOUT" against the FAQ's "at
  // least 30 minutes", and "Breathe easier instantly". Its safety line is quoted in pdp-for-whom instead.)
  // The strip itself on cyan, above the "NASAL STRIPS Reimagined" infographic (y < 400); backdrop extended to 16:10.
  ['pureflow-nasal-strips-18', 'pureflow-nasal-strips-18-gal', { left: 140, top: 0, width: 1000, height: 400 }, { top: 113, bottom: 112 }],
  // Athlete wearing the strip: head and shoulder, above the benefit overlay box (box: x < 640, y > 437).
  ['pureflow-nasal-strips-16', 'pureflow-nasal-strips-16-gal', { left: 360, top: 20, width: 640, height: 400 }],
  // Athlete with sunglasses, right of the benefit list (list ends at x ≈ 590).
  ['pureflow-nasal-strips-3', 'pureflow-nasal-strips-3-gal', { left: 596, top: 300, width: 684, height: 428 }],
  // Runner, head and shoulders: below the named review card (card ends at y ≈ 205), above the T-shirt print (y ≈ 757).
  ['pureflow-nasal-strips-4', 'pureflow-nasal-strips-4-gal', { left: 300, top: 208, width: 720, height: 450 }],
  // The exploded render, right of its labels (the "12 hr hold" label sits at x < 310) and between its title and icon
  // row; its clean right side extended to 16:10.
  ['pureflow-nasal-strips-19', 'pureflow-nasal-strips-19-gal', { left: 330, top: 330, width: 920, height: 690 }, { right: 184 }],
  // Layer by layer (pdp-layers): the render right of its callout labels and arrows (the "12 hr hold" label ends at
  // x ≈ 300, the arrowheads at x ≈ 450), between the title and the icon row. Polish pass: from x 462, so the printed
  // "PURE" (x ≈ 470–520) shows whole; the layers' left tabs still run off the frame.
  ['pureflow-nasal-strips-19', 'pureflow-nasal-strips-19-lyr', { left: 462, top: 250, width: 792, height: 790 }],
  // "When to wear?" pair (pdp-wear): the athlete's head with the strip, above the benefit overlay box (box starts y ≈ 440).
  // Fix round 2: the widest 16:10 cut the source allows above the box (700 px), shown at most 640 CSS px wide.
  ['pureflow-nasal-strips-16', 'pureflow-nasal-strips-16-wear', { left: 340, top: 0, width: 700, height: 438 }],
  // Phone image beat between "How to use?" and "Who is PureFlow for?" (pdp-for-whom): 4:5, the man in sunglasses with the
  // strip, right of the benefit list (ends x ≈ 590) and above the T-shirt print (starts y ≈ 1040).
  ['pureflow-nasal-strips-3', 'pureflow-nasal-strips-3-beat', { left: 650, top: 280, width: 600, height: 750 }, null, 0],
  // Transparent pouch on wall white: its top, above the badge row (its curved text starts at y ≈ 630).
  ['pureflow-nasal-strips-14', 'pureflow-nasal-strips-14-gal', { left: 170, top: 40, width: 920, height: 575 }],
  // "When to wear?" pair: the Deep Sleep Pillow photo, the sleeper only (right of the Shark Tank badge, below the title,
  // above the wordmark).
  ['deep-sleep-pillow-by-pureflow-1', 'deep-sleep-pillow-by-pureflow-1-wear', { left: 290, top: 430, width: 880, height: 652 }],
];

const only = process.argv.slice(2);
for (const [src, out, box, ext, small = 640] of CROPS) {
  if (only.length && !only.includes(out)) continue;
  let img = sharp(path.join(SRC, `${src}.webp`)).extract(box);
  if (ext) img = sharp(await img.png().toBuffer()).extend({ top: 0, bottom: 0, left: 0, right: 0, ...ext, extendWith: 'copy' });
  const buf = await img.png().toBuffer();
  const meta = await sharp(buf).metadata();
  await sharp(buf).webp({ quality: 80 }).toFile(path.join(OUT, `${out}.webp`));
  if (small) await sharp(buf).resize(small).webp({ quality: 78 }).toFile(path.join(OUT, `${out}-w640.webp`)); // 0: no small copy (never upscale)
  console.log(out, `${meta.width}x${meta.height}`);
}
