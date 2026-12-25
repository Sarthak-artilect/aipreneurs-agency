// Shared by scripts/images-plugin.mjs and scripts/lqip.mjs. Generic: no brand knowledge.
// Image names the sections emit (lib/data.js img()/srcset()/picture()):
//   <base>.webp           the source web copy as is (≤ 1500 px), from source/assets/web/{products,brand}/
//   <base>-<w>.webp       a resized copy, w ∈ WIDTHS (never enlarged past the source)
//   <base>-<w>.avif       the same as AVIF (hero and LCP photos only)
//   <base>.avif           the source at its own width as AVIF (the hero's largest file when no bigger master exists)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

export const WIDTHS = [160, 360, 480, 720, 960];
const Q = { webp: { 160: 60, 360: 66, 480: 68, 720: 70, 960: 70 }, avif: { 160: 45, 360: 48, 480: 50, 720: 50, 960: 50 } };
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

/** Parse a referenced file name into { base, width, ext } if it maps to a source photo, else null. */
export function parseName(name, index) {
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
