// Card frames for the one product card (DESIGN-DIRECTION §5 "Card component"), exported from the crawled web images in
// source/assets/web/products (the brand's own photos; crop and resize only, nothing generated or graded).
// Reads src/lib/curation.js CARD_FRAMES: per curated product, frame 0 (the card image) and frame 1 (the hover frame),
// each { n: gallery image number, crop: [x0, y0, x1, y1] as fractions, any aspect }. The card is square (fix round 1):
// every crop is kept WHOLE (nothing trimmed, so no product is cut), scaled to the square's width (or height) and placed
// top-aligned; the rest of the square is one flat colour, the median of the crop's bottom rows (round 2: no blurred copy),
// and the photo's last 12 % fades into it. That leaves a calm band at the bottom under the quick-add. Written as public/img/cards/<handle>-<n>-{400,720}.webp
// (400 × 400, 720 × 720). Run from the repo root:
//   node clients/mishmashnaturals/preview/scripts/cards.mjs && node clients/mishmashnaturals/preview/scripts/lqip.mjs
// Also writes audit/card-frames.jpg (a contact sheet of every frame) for the by-eye check.
// Composite frames ({ n: 'kit', kit: { pieces, ground, pouch } }, close-out round): for kits whose staged photo carries the
// Shark Tank badge beside a product top, the card frame is built from the brand's own committed cut-outs
// (public/img/cutouts/piece-*-360.webp; pouch-front-900.webp + pouch-zip.webp for a pouch kit): only that kit's pieces,
// in real size order (curation.js PIECES scale), standing on a baseline at 77 % of the square on a flat pastel pedestal
// ground, with one static contact shadow (a drawn ellipse), the same language as the Play tiles and the Colour cards.
// The pouch's blank name band carries "Your Kid's Name" as vector outlines of our own Nunito 900 (scripts/
// pouch-name-path.json, from public/fonts by fontTools), exactly like the live print. Nothing generated, no badges, and
// the bottom-right quick-add corner (below 80 %) stays empty.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { CARD_FRAMES, KIT_PIECES } from '../src/lib/curation.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.resolve(here, '../../source/assets/web/products');
const OUT = path.resolve(here, '../public/img/cards');
const SHEET = path.resolve(here, '../../audit/card-frames.jpg');
await fs.mkdir(OUT, { recursive: true });

const boxOf = ([x0, y0, x1, y1], W, H) => ({ left: Math.round(x0 * W), top: Math.round(y0 * H), width: Math.round((x1 - x0) * W), height: Math.round((y1 - y0) * H) });
/** The crop, whole and top-aligned, on a square of side S over a blurred stretch of itself. */
async function square(src, box, S, q) {
  const crop = await sharp(src).extract(box).toBuffer();
  const k = Math.min(S / box.width, S / box.height);
  const w = Math.round(box.width * k), h = Math.round(box.height * k);
  let fg = await sharp(crop).resize(w, h, { kernel: 'lanczos3' }).ensureAlpha().toBuffer();
  if (h < S - 2) {
    // a band follows: the photo's last 12 % fades into it, so there is no hard seam
    const fade = Buffer.from(`<svg width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.88" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
    fg = await sharp(fg).composite([{ input: fade, blend: 'dest-in' }]).toBuffer();
  }
  // flat fill: the per-channel median of the crop's bottom 4 % of rows
  const rows = Math.max(2, Math.round(box.height * 0.04));
  const { data, info } = await sharp(crop).extract({ left: 0, top: box.height - rows, width: box.width, height: rows }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const med = [0, 1, 2].map((c) => { const v = []; for (let i = c; i < data.length; i += info.channels) v.push(data[i]); v.sort((a, b) => a - b); return v[v.length >> 1]; });
  const bg = await sharp({ create: { width: S, height: S, channels: 3, background: { r: med[0], g: med[1], b: med[2] } } }).png().toBuffer();
  return sharp(bg).composite([{ input: fg, left: Math.round((S - w) / 2), top: 0 }]).webp({ quality: q, effort: 6 }).toBuffer();
}

const CUT = path.resolve(here, '../public/img/cutouts');
const TRACE = JSON.parse(await fs.readFile(path.join(CUT, 'pouch-print-trace.json'), 'utf8'));
const NAME = JSON.parse(await fs.readFile(path.join(here, 'pouch-name-path.json'), 'utf8'));

/** A kit's frame, composed from the brand's own cut-outs on a pastel pedestal ground. Three or four pieces stand on two
 *  tiers (the tallest one or two behind, the rest in front, as in the brand's pedestal shots); two stand in one row; with
 *  a pouch, the pieces stand in front of its lower third. Neighbours may overlap a little; the tallest is drawn last. */
async function composite({ pieces, ground, pouch = false }, S, q) {
  const items = await Promise.all(pieces.map(async (key) => {
    const p = KIT_PIECES.find((x) => x.key === key);
    const file = path.join(CUT, `${p.cutout}-360.webp`);
    const m = await sharp(file).metadata();
    return { file, ar: m.width / m.height, s: p.scale };
  }));
  const pyramid = (list) => { const r = []; [...list].sort((a, b) => b.s - a.s || b.ar - a.ar).forEach((it, i) => (i % 2 ? r.unshift(it) : r.push(it))); return r; };
  const width = (row, u, gap) => row.reduce((a, r) => a + r.s * u * r.ar, 0) + gap * (row.length - 1);
  const fit = (row, u, gap, maxW) => { const w = width(row, u, gap); if (w <= maxW) return u; const fixed = gap * (row.length - 1); return (u * (maxW - fixed)) / (w - fixed); };
  const [FW, FH] = TRACE.frame;
  const layers = [];
  const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${0.024 * S}" fill="url(#s)"/>`;
  const rows = []; // { row, B, u, gap }
  if (pouch) {
    const pw = 0.58 * S, ph = (pw * FH) / FW, B = 0.79 * S;
    const P = { x: (S - pw) / 2, y: B - 0.02 * S - ph, w: pw, k: pw / FW };
    const row = pyramid(items), gap = -0.03 * S, tall = Math.max(...row.map((r) => r.s));
    rows.push({ row, B, gap, u: fit(row, (0.36 * ph + 0.02 * S) / tall, gap, 0.94 * S) });
    layers.push({ input: await sharp(path.join(CUT, 'pouch-front-900.webp')).resize(Math.round(P.w)).toBuffer(), left: Math.round(P.x), top: Math.round(P.y) });
    const z = TRACE.zipPull;
    layers.push({ input: await sharp(path.join(CUT, 'pouch-zip.webp')).resize(Math.round((z.x1 - z.x0) * P.k)).toBuffer(), left: Math.round(P.x + z.x0 * P.k), top: Math.round(P.y + z.y0 * P.k) });
    const t = TRACE.nameBand.text;
    const f = (0.94 * (t.x1 - t.x0) * P.k) / NAME.advance;
    const x0 = P.x + ((t.x0 + t.x1) / 2) * P.k - (NAME.advance * f) / 2;
    const yb = P.y + ((t.y0 + t.y1) / 2) * P.k + (NAME.capHeight * f) / 2;
    layers.push({ input: Buffer.from(`<svg width="${S}" height="${S}" xmlns="http://www.w3.org/2000/svg"><path d="${NAME.d}" fill="#1F308E" transform="translate(${x0.toFixed(2)} ${yb.toFixed(2)}) scale(${f.toFixed(5)})"/></svg>`), left: 0, top: 0 });
  } else if (items.length >= 3) {
    const byH = [...items].sort((a, b) => b.s - a.s || a.ar - b.ar);
    const nBack = items.length >= 4 ? 2 : 1;
    const back = pyramid(byH.slice(0, nBack)), front = pyramid(byH.slice(nBack));
    const gap = 0.02 * S, tall = Math.max(...back.map((r) => r.s));
    let u = (0.5 * S) / tall;
    u = Math.min(fit(back, u, gap, 0.62 * S), fit(front, u, gap, 0.9 * S));
    rows.push({ row: back, B: 0.6 * S, gap, u }, { row: front, B: 0.79 * S, gap, u });
  } else {
    const row = pyramid(items), gap = items.length === 3 ? -0.02 * S : 0.03 * S, tall = Math.max(...row.map((r) => r.s));
    rows.push({ row, B: 0.77 * S, gap, u: fit(row, (0.56 * S) / tall, gap, 0.92 * S) });
  }
  // shadows first, then each tier's pieces (back tier first), the tallest of a tier drawn last
  layers.push({ input: Buffer.from(`<svg width="${S}" height="${S}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="s"><stop offset="0" stop-color="#331414" stop-opacity="0.24"/><stop offset="1" stop-color="#331414" stop-opacity="0"/></radialGradient></defs>${rows.map((r) => shadow(S / 2, r.B, width(r.row, r.u, r.gap) / 2 + 0.03 * S)).join('')}</svg>`), left: 0, top: 0 });
  for (const { row, B, gap, u } of rows) {
    let x = (S - width(row, u, gap)) / 2;
    const placed = row.map((r) => { const h = Math.round(r.s * u), w = Math.round(h * r.ar); const p = { r, w, h, left: Math.round(x), top: Math.round(B - h) }; x += w + gap; return p; });
    for (const p of [...placed].sort((a, b) => a.h - b.h)) {
      layers.push({ input: await sharp(p.r.file).resize(p.w, p.h, { kernel: 'lanczos3' }).toBuffer(), left: p.left, top: p.top });
    }
  }
  return sharp({ create: { width: S, height: S, channels: 3, background: ground } }).composite(layers).webp({ quality: q, effort: 6 }).toBuffer();
}

let bytes = 0, files = 0;
const tiles = [];
for (const [handle, frames] of Object.entries(CARD_FRAMES)) {
  for (const fr of frames) {
    const src = fr.kit ? null : path.join(SRC, `${handle}-${fr.n}.webp`);
    let box = null;
    if (!fr.kit) { const meta = await sharp(src).metadata(); box = boxOf(fr.crop, meta.width, meta.height); }
    for (const [w, q] of [[400, 76], [720, 72]]) {
      const buf = fr.kit ? await composite(fr.kit, w, q) : await square(src, box, w, q);
      await fs.writeFile(path.join(OUT, `${handle}-${fr.n}-${w}.webp`), buf);
      bytes += buf.length; files++;
    }
    tiles.push({ file: path.join(OUT, `${handle}-${fr.n}-400.webp`), label: `${handle.slice(0, 34)} #${fr.n}` });
  }
}
// contact sheet: 6 per row, 300 × 300 + label
const S = 300, LH = 22, cols = 6, rows = Math.ceil(tiles.length / cols);
const comp = [];
for (const [i, t] of tiles.entries()) {
  const x = (i % cols) * S, y = Math.floor(i / cols) * (S + LH);
  comp.push({ input: await sharp(t.file).resize(S, S).toBuffer(), left: x, top: y });
  comp.push({ input: Buffer.from(`<svg width="${S}" height="${LH}"><rect width="100%" height="100%" fill="#222"/><text x="6" y="16" font-family="Helvetica" font-size="13" fill="#fff">${t.label}</text></svg>`), left: x, top: y + S });
}
await sharp({ create: { width: cols * S, height: rows * (S + LH), channels: 3, background: '#444' } }).composite(comp).jpeg({ quality: 78 }).toFile(SHEET);
console.log(`cards: ${files} files, ${(bytes / 1024).toFixed(0)} KB total → ${path.relative(process.cwd(), OUT)}; sheet ${path.relative(process.cwd(), SHEET)}`);
