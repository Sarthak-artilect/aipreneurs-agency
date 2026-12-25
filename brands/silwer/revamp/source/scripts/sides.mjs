// Side profiles for MEASURED (DESIGN-DIRECTION §4.6) on every product page, one per colour, each the colour's own
// photo (-4, the side view on its series ground), never another colour's. Ink Blue keeps parts.mjs's crop
// (active-side-{780,1200}.webp: source y 300–1060, unscaled). The other four are NORMALISED to the same frame: the
// photo is scaled uniformly (no recolouring, no filter; 0.78–1.04×) and cropped so that the shoe's toe tip lands at
// x 99, its heel at x 1103 and the ground under its tread at y 692 of a 1200 × 760 crop, as on Ink Blue. So one set of
// dimension-line coordinates serves a series (Active: Ink Blue, Ice Blue, Lime White; Ease: Castle Grey, Kohl Black),
// and every line is checked by eye on every colour (audit/measured/*.jpg, written by this script with the lines drawn).
// Boxes in SOURCE px, measured on the originals (toe tip, heel back above the sole, ground under the tread): Active by
// colour distance from the row-sampled ground; Ease by colour class (Castle Grey: grey/white against ember; Kohl Black:
// near-black against ember), because the dark Kohl Black sole meets its own floor shadow.
// Run from the repo root:  node clients/silwer/preview/scripts/sides.mjs
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { FEATURES, linesFor } from '../src/lib/measured-lines.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.resolve(here, '../../source/assets/originals/products');
const OUT = path.resolve(here, '../public/img/parts');
const AUDIT = path.resolve(here, '../../audit/measured');
const FRAME = { left: 99, right: 1103, ground: 692, w: 1200, h: 760 };
const SIDES = {
  'ink-blue': { file: 'silwer-active-ink-blue-4.jpg', series: 'active', box: { left: 99, right: 1103, ground: 992 } }, // = parts.mjs crop (y 300–1060)
  'ice-blue': { file: 'silwer-active-ice-blue-4.jpg', series: 'active', box: { left: 100, right: 1071, ground: 1004 } },
  'lime-white': { file: 'silwer-active-lime-white-4.jpg', series: 'active', box: { left: 109, right: 1071, ground: 999 } },
  'castle-grey': { file: 'silwer-ease-castle-grey-4.jpg', series: 'ease', box: { left: 140, right: 1403, ground: 1325 } },
  'kohl-black': { file: 'silwer-ease-kohl-black-4.jpg', series: 'ease', box: { left: 129, right: 1410, ground: 1335 } },
};

/** The source rectangle that maps onto the 1200 × 760 frame. */
function region({ left, right, ground }) {
  const s = (FRAME.right - FRAME.left) / (right - left);
  const x0 = left - FRAME.left / s, y0 = ground - FRAME.ground / s;
  return { left: Math.round(x0), top: Math.round(y0), width: Math.round(FRAME.w / s), height: Math.round(FRAME.h / s), s };
}

/** Eye-check sheet: the frame plus its band, with the colour's lines drawn as in the section (cream casing under
 *  slate), the leaders dotted and an empty capsule where each number sits (desktop). */
function overlay(handle) {
  const L = linesFor(handle);
  const seg = (d, extra = '', w = 3) => `<path d="${d}" fill="none" stroke="#fbfaf6" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#3f5961" stroke-width="${w}"${extra}/>`;
  const cap = ([x, y]) => `<rect x="${x - 57}" y="${y - 22}" width="114" height="44" rx="22" fill="#fbfaf6" stroke="#13110f" stroke-width="2"/>`;
  let body = `<rect x="0" y="760" width="1200" height="60" fill="${FEATURES[handle].band}"/>`;
  for (const l of Object.values(L)) {
    if (l.ext) body += seg(l.ext, ' stroke-dasharray="6 6"', 2);
    if (l.dash) body += seg(l.dash, ' stroke-dasharray="12 9"');
    if (l.d) body += seg(l.d);
    if (l.lead) body += seg(l.lead, ' stroke-dasharray="2 6"');
    if (l.meter) body += `<rect x="${l.meter.x0}" y="${l.meter.y - 6}" width="${l.meter.x1 - l.meter.x0}" height="12" rx="6" fill="#fbfaf6" stroke="#13110f" stroke-width="2"/>`;
    body += cap(l.cap);
  }
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="820">${body}</svg>`);
}

await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(AUDIT, { recursive: true });
for (const [key, side] of Object.entries(SIDES)) {
  const r = region(side.box);
  const base = sharp(path.join(SRC, side.file)).extract({ left: r.left, top: r.top, width: r.width, height: r.height }).resize(FRAME.w, FRAME.h, { kernel: 'lanczos3' });
  const frame = await base.png().toBuffer();
  if (key !== 'ink-blue') {
    for (const w of [780, 1200]) {
      const buf = await sharp(frame).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: w === 780 ? 76 : 74, effort: 6 }).toBuffer();
      await fs.writeFile(path.join(OUT, `${key}-side-${w}.webp`), buf);
      console.log(`${key}-side-${w}.webp ${(buf.length / 1024).toFixed(1)} KB (scale ${r.s.toFixed(3)}, source ${r.left},${r.top} ${r.width}×${r.height})`);
    }
  }
  const tall = await sharp({ create: { width: 1200, height: 820, channels: 3, background: '#000' } }).composite([{ input: frame, top: 0, left: 0 }]).png().toBuffer();
  await sharp(tall).composite([{ input: overlay(side.file.replace(/-\d+\.jpg$/, '')) }]).jpeg({ quality: 80 }).toFile(path.join(AUDIT, `${key}.jpg`));
}
