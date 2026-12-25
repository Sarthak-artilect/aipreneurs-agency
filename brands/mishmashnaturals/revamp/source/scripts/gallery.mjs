// Product gallery frames (DESIGN-DIRECTION §5 Product row 1; src/lib/gallery.js lists them and why the rest are held
// back). Exports each listed frame of the brand's own crawled images (source/assets/web/products, resize only: nothing
// cropped, generated or graded) to public/img/gallery/<handle>-<n>-{600,1000}.webp, and writes audit/pdp-frames.jpg: a
// contact sheet of EVERY frame a product page shows (lead, hover frame, gallery frames), labelled, for the by-eye check.
// Run from the repo root:  node clients/mishmashnaturals/preview/scripts/gallery.mjs
import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { GALLERY, GALLERY_W } from '../src/lib/gallery.js';
import { CARD_FRAMES } from '../src/lib/curation.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.resolve(here, '../../source/assets/web/products');
const PUB = path.resolve(here, '../public/img');
const OUT = path.join(PUB, 'gallery');
const SHEET = path.resolve(here, '../../audit/pdp-frames.jpg');
// start clean: a frame dropped from gallery.js must not linger in public/ (fix round 1)
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
let bytes = 0, files = 0;

const cardFile = (h, i) => { const f = CARD_FRAMES[h]?.[i]; return f ? path.join(PUB, `cards/${h}-${f.n}-720.webp`) : null; };
/** A card frame that is a crop of a photo (not a cut-out composite) is exported again for the gallery at its own aspect:
 *  the same crop box (curation.js CARD_FRAMES, vetted for the cards), without the card's square padding band, as
 *  gallery/<handle>-c<i>-{600,1000}.webp. Returns the 600 file, or null for a composite. */
const boxOf = async (src, crop) => {
  const meta = await sharp(src).metadata();
  const [x0, y0, x1, y1] = crop;
  return { left: Math.round(x0 * meta.width), top: Math.round(y0 * meta.height), width: Math.round((x1 - x0) * meta.width), height: Math.round((y1 - y0) * meta.height) };
};
async function cropFile(h, i) {
  const f = CARD_FRAMES[h]?.[i];
  if (!f || f.n === 'kit') return null;
  const src = path.join(SRC, `${h}-${f.n}.webp`);
  const meta = await sharp(src).metadata();
  // tile 1 may use the gallery's own crop of image 1 (GALLERY[h].leadCrop, fix round 1: clear of a printed claim)
  const [x0, y0, x1, y1] = (i === 0 && GALLERY[h]?.leadCrop) || f.crop;
  const box = { left: Math.round(x0 * meta.width), top: Math.round(y0 * meta.height), width: Math.round((x1 - x0) * meta.width), height: Math.round((y1 - y0) * meta.height) };
  for (const w of GALLERY_W) {
    const buf = await sharp(src).extract(box).resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 700 ? 70 : 74, effort: 6 }).toBuffer();
    await fs.writeFile(path.join(OUT, `${h}-c${i}-${w}.webp`), buf);
    bytes += buf.length; files++;
  }
  return path.join(OUT, `${h}-c${i}-600.webp`);
}
// Natural Radiance's lead (the LCP, cutouts/nr-staged-4x3.webp, 900 w): a 700 w copy for phones (resize only), so a
// 1.75–2× phone screen 360 px wide does not fetch the 900 w file (Lighthouse "Properly size images").
{
  const buf = await sharp(path.join(PUB, 'cutouts/nr-staged-4x3.webp')).resize({ width: 700 }).webp({ quality: 82, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, 'nr-staged-4x3-700.webp'), buf);
  bytes += buf.length; files++;
}
// og:image per product (fix round 1, F3): the clean lead as a JPG (link previews do not all read WebP), never the frame
// with the baked "INDIA'S 1ST AYURVEDIC" strip: img/og/<handle>.jpg (Natural Radiance: its staged crop).
const OG = path.join(PUB, 'og');
await fs.mkdir(OG, { recursive: true });
async function ogFile(h, g) {
  let pipe;
  const f = CARD_FRAMES[h]?.[0];
  if (g.lead === 'nr') pipe = sharp(path.join(PUB, 'cutouts/nr-staged-4x3.webp'));
  else if (f && f.n !== 'kit') { const src = path.join(SRC, `${h}-${f.n}.webp`); pipe = sharp(src).extract(await boxOf(src, g.leadCrop || f.crop)); }
  else pipe = sharp(path.join(PUB, `cards/${h}-kit-720.webp`));
  const buf = await pipe.resize({ width: 1200, withoutEnlargement: true }).flatten({ background: '#FFF7E6' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  await fs.writeFile(path.join(OG, `${h}.jpg`), buf);
  bytes += buf.length; files++;
}
const sheet = [];
for (const [handle, g] of Object.entries(GALLERY)) {
  await ogFile(handle, g);
  const row = { handle, tiles: [] };
  row.tiles.push({ label: 'lead', file: g.lead === 'nr' ? path.join(PUB, 'cutouts/nr-staged-4x3.webp') : (await cropFile(handle, 0)) || cardFile(handle, 0) });
  if (g.hover && cardFile(handle, 1)) row.tiles.push({ label: 'hover', file: (await cropFile(handle, 1)) || cardFile(handle, 1) });
  for (const [n] of g.frames) {
    const src = path.join(SRC, `${handle}-${n}.webp`);
    if (!existsSync(src)) throw new Error(`[gallery] missing ${src}`);
    for (const w of GALLERY_W) {
      const out = path.join(OUT, `${handle}-${n}-${w}.webp`);
      const buf = await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 700 ? 70 : 74, effort: 6 }).toBuffer();
      await fs.writeFile(out, buf);
      bytes += buf.length; files++;
    }
    row.tiles.push({ label: `-${n}`, file: path.join(OUT, `${handle}-${n}-600.webp`) });
  }
  sheet.push(row);
}
console.log(`[gallery] ${files} files, ${(bytes / 1024 / 1024).toFixed(2)} MB`);

// Contact sheet: one row per product, every tile it shows, 200 px, labelled.
const T = 200, HDR = 24, COLS = 10;
const comps = [];
let y = 0;
for (const row of sheet) {
  comps.push({ input: Buffer.from(`<svg width="${COLS * (T + 4)}" height="${HDR}"><rect width="100%" height="100%" fill="#331414"/><text x="8" y="17" font-size="15" font-family="Arial" fill="#FFF7E6">${row.handle} · ${row.tiles.length} frames</text></svg>`), left: 0, top: y });
  y += HDR;
  for (const [i, t] of row.tiles.entries()) {
    const im = await sharp(t.file).resize(T, T, { fit: 'contain', background: '#fff7e6' }).toBuffer();
    const lab = Buffer.from(`<svg width="${T}" height="${T}"><rect width="${t.label.length * 9 + 10}" height="22" fill="#000"/><text x="5" y="16" font-size="14" font-family="Arial" fill="#ff0">${t.label}</text></svg>`);
    comps.push({ input: await sharp(im).composite([{ input: lab }]).toBuffer(), left: (i % COLS) * (T + 4), top: y + Math.floor(i / COLS) * (T + 4) });
  }
  y += Math.ceil(row.tiles.length / COLS) * (T + 4) + 4;
}
await sharp({ create: { width: COLS * (T + 4), height: y, channels: 3, background: '#555' } }).composite(comps).jpeg({ quality: 80 }).toFile(SHEET);
console.log(`[gallery] contact sheet ${path.relative(process.cwd(), SHEET)}`);
