// Shared by scripts/images-plugin.mjs and scripts/lqip.mjs. Generic: no brand knowledge.
// Image names the sections emit (lib/data.js img()/srcset()/picture()):
//   <base>.webp           the source web copy as is (≤ 1500 px), from source/assets/web/{products,brand}/
//   <base>-<w>.webp       a resized copy, w ∈ WIDTHS (never enlarged past the source)
//   <base>-<w>.avif       the same as AVIF (hero and LCP photos only)
//   <base>.avif           the source at its own width as AVIF (the hero's largest file when no bigger master exists)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

export const WIDTHS = [160, 360, 480, 720, 960, 1280];
const Q = { webp: { 160: 60, 360: 66, 480: 68, 720: 70, 960: 70, 1280: 72 }, avif: { 160: 45, 360: 48, 480: 50, 720: 50, 960: 50, 1280: 50 } };
const VARIANT = new RegExp(`^(.+)-(${WIDTHS.join('|')})\\.(webp|avif)$`);

/** Map base name → absolute source path, for every .webp under the source web folders. */
export function sourceIndex(webDir) {
  const map = new Map();
  for (const sub of ['products', 'brand']) {
    const dir = path.join(webDir, sub);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.webp')) map.set(f.slice(0, -5), path.join(dir, f));
  }
  return map;
}

/** Crops (bnbme: the hero band and the chapter strips, DESIGN-DIRECTION §4.14): <base>-c<w> is 15:7 (960 x 448), <base>-s<w> is 24:5
 *  (960 x 200), <base>-t<w> is 36:7 (1440 x 280). CROP_FOCUS gives the point of the photo kept in the frame ([x, y] in 0..1, default centre). */
const CROP = /^(.+)-([cstdvw])(\d+)\.(webp|avif)$/;
// v: the collection window view, 13:5 (780 x 300, 1170 x 450); w: the collection window from 1024 px, 10:3 (1280 x 384). Focus values: DESIGN-DIRECTION §5 Collection "Image crops".
const CROP_RATIO = { c: 7 / 15, s: 5 / 24, t: 7 / 36, d: 4 / 3, v: 5 / 13, w: 3 / 10 }; // d: the portrait door (3:4), 270 x 360 and 540 x 720; keys 'base:d' in CROP_FOCUS / CROP_ZOOM apply to that crop only
// Window views: [focus for v, focus for w] ([x, y] of the photo kept in the frame).
const WIN = { '4-bedroom-apartment-downtown-dubai-b999b-1': [[0.5, 0.332], [0.5, 0.384]], '3-bedroom-apartment-downtown-dubai-d95c1-2': [[0.5, 0.691], [0.5, 0.702]], 'studio-palm-jumeirah-dubai-e8b42-1': [[0.5, 0.575], [0.5, 0.578]],
  '2-bedroom-apartment-marina-dubai-6b2c8-5': [[0.5, 0.388], [0.5, 0.512]], '2-bedroom-apartment-business-bay-dubai-0ea91-1': [[0.5, 0.446], [0.5, 0.578]], 'studio-jumeirah-village-circle-dubai-79890-2': [[0.5, 0.281], [0.5, 0.369]] };
export const CROP_FOCUS = {
  ...Object.fromEntries(Object.entries(WIN).flatMap(([b, [h, w]]) => [[`${b}:v`, h], [`${b}:w`, w]])),
  '3-bedroom-apartment-jumeirah-beach-residence-dubai-87fc0-1:s': [0.5, 0.42], '3-bedroom-apartment-jumeirah-beach-residence-dubai-87fc0-1:t': [0.5, 0.42], // the living room and its window, groups strip
  '3-bedroom-apartment-downtown-dubai-d95c1-2:d': [0.45, 0.3], '1-bedroom-apartment-palm-jumeirah-dubai-09e63-1:d': [0.55, 0.6], '2-bedroom-apartment-marina-dubai-6b2c8-5:d': [0.62, 1],
  '2-bedroom-apartment-business-bay-dubai-0ea91-1:d': [0.08, 0.78], 'studio-jumeirah-village-circle-dubai-79890-2:d': [0.45, 0.5], '4-bedroom-apartment-downtown-dubai-b999b-1': [1, 0] };
/** CROP_ZOOM: the photo is enlarged before the crop. b999b-1 (1280 x 853, the Burj Khalifa spire at x 848, y 8) is cut 600 x 280 from x 680, y 0 (zoom 2.13, frame at the right edge, top at the top): the tower stands at 28 % from the left of the band,
 *  the bnbme mark (x 10-120) is far outside the crop, and the home hero's depth layer (.window__front, polygon traced in source px) lines up with it. */
export const CROP_ZOOM = {
  ...Object.fromEntries(Object.keys(WIN).flatMap((b) => [[`${b}:v`, 1], [`${b}:w`, 1]])),
  '1-bedroom-apartment-palm-jumeirah-dubai-09e63-1:d': 1.1, '2-bedroom-apartment-marina-dubai-6b2c8-5:d': 1.2, '2-bedroom-apartment-business-bay-dubai-0ea91-1:d': 1.35, '4-bedroom-apartment-downtown-dubai-b999b-1': 2.13 };

/** Parse a referenced file name into { base, width, ext } if it maps to a source photo, else null. */
export function parseName(name, index) {
  const c = name.match(CROP);
  if (c && index.has(c[1])) return { base: c[1], width: Number(c[3]), ext: c[4], crop: c[2] };
  if (name.endsWith('.webp') && index.has(name.slice(0, -5))) return { base: name.slice(0, -5), width: 0, ext: 'webp' };
  if (name.endsWith('.avif') && index.has(name.slice(0, -5))) return { base: name.slice(0, -5), width: 0, ext: 'avif' };
  const m = name.match(VARIANT);
  if (m && index.has(m[1])) return { base: m[1], width: Number(m[2]), ext: m[3] };
  return null;
}

/** Every image-like file name in a text (HTML, JSON). */
export function namesIn(text) {
  return new Set(String(text).match(/[A-Za-z0-9][\w.-]*\.(?:webp|avif)\b/g) || []);
}

/** Write `name` into outDir from its source. Returns true if a file was written. */
export async function generate(name, index, outDir) {
  const p = parseName(name, index);
  if (!p) return false;
  const dest = path.join(outDir, name);
  if (fs.existsSync(dest)) return false;
  const src = index.get(p.base);
  if (p.crop) {
    const w = p.width, h = Math.round(w * CROP_RATIO[p.crop]);
    const meta = await sharp(src).metadata();
    const k = Math.max(w / meta.width, h / meta.height) * (CROP_ZOOM[`${p.base}:${p.crop}`] ?? CROP_ZOOM[p.base] ?? 1);
    const rw = Math.max(w, Math.round(meta.width * k)), rh = Math.max(h, Math.round(meta.height * k));
    const [fx, fy] = CROP_FOCUS[`${p.base}:${p.crop}`] || CROP_FOCUS[p.base] || [0.5, 0.5];
    const img = sharp(src).resize(rw, rh).extract({ left: Math.round((rw - w) * fx), top: Math.round((rh - h) * fy), width: w, height: h });
    if (p.ext === 'avif') await img.avif({ quality: 50, effort: 4 }).toFile(dest); else await img.webp({ quality: 68, effort: 5 }).toFile(dest);
    return true;
  }
  if (!p.width && p.ext === 'avif') { await sharp(src).avif({ quality: 50, effort: 4 }).toFile(dest); return true; }
  if (!p.width) { fs.copyFileSync(src, dest); return true; }
  const img = sharp(src).resize({ width: p.width, withoutEnlargement: true });
  if (p.ext === 'avif') await img.avif({ quality: Q.avif[p.width] ?? 50, effort: 4 }).toFile(dest);
  else await img.webp({ quality: Q.webp[p.width] ?? 68, effort: 5 }).toFile(dest);
  return true;
}

/** 24 px blurred placeholder (data URL) and a white-ground flag (border pixels near white: the card multiplies these
 *  onto the jute well so the white box disappears; lifestyle photos on wood are never blended). */
export async function analyse(file) {
  const buf = await sharp(file).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  const { data, info } = await sharp(file).resize(32, 32, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let n = 0, sum = 0, min = 255;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (x > 1 && y > 1 && x < info.width - 2 && y < info.height - 2) continue; // border ring only
    const i = (y * info.width + x) * 3;
    const v = Math.min(data[i], data[i + 1], data[i + 2]);
    sum += v; n++; min = Math.min(min, v);
  }
  return { lqip: `data:image/webp;base64,${buf.toString('base64')}`, white: sum / n > 238 && min > 205 };
}

/** Placeholders for every photo family a page shows (a ≥ 360 px size of it in publicImg), computed from the SOURCE file and keyed by
 *  base name. Keys for photos no longer in use are dropped. Returns the count added. */
export async function updatePlaceholders(publicImg, libDir, index, { rebuild = false } = {}) {
  const lqipFile = path.join(libDir, 'lqip.json');
  const groundFile = path.join(libDir, 'grounds.json');
  const lqip = rebuild ? {} : readJson(lqipFile);
  const grounds = rebuild ? {} : readJson(groundFile);
  const bases = new Set();
  for (const f of fs.readdirSync(publicImg)) {
    const p = parseName(f, index);
    // Page photos only: a family present just as 160 px thumbs (search rows) needs no placeholder.
    if (p && (!p.width || p.width >= 360) && !/^(logo|favicon)/.test(p.base)) bases.add(p.base);
  }
  let added = 0, dropped = 0;
  for (const base of [...bases].sort()) {
    if (lqip[base]) continue;
    const a = await analyse(index.get(base));
    lqip[base] = a.lqip;
    if (a.white) grounds[base] = 'white'; else delete grounds[base];
    added++;
  }
  for (const k of Object.keys(lqip)) if (!bases.has(k)) { delete lqip[k]; delete grounds[k]; dropped++; }
  if (added || dropped || rebuild) {
    fs.writeFileSync(lqipFile, JSON.stringify(sortKeys(lqip)));
    fs.writeFileSync(groundFile, JSON.stringify(sortKeys(grounds), null, 0));
  }
  return added;
}

const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return {}; } };
const sortKeys = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
