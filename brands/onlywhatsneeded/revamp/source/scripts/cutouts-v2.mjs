// V2 image recipes (design/V2-PLAN.md §6; audit/report/V1-VISUAL-AUDIT.md §2.7 and §4 "Images to lean on").
// Extends scripts/cutouts.mjs: the same pack cut-out pipeline (paint the baked "7 Critical Lab Tests PASSED" badge white
// → downscale to 1800 px → engine/tools/cutout.js edge-aware flood fill), then the V2 exports:
//   1. hero pouch + scoop cut-out at 480/828/1200/1600 w (products/whey-protein-2-1, badge removed; 1600 w = the
//      820 px hero at 2x) — the label layer stays scripts/cutouts.mjs's native 1x crop, never upscaled;
//   2. pouch-only "pack" cut-outs at 480/640 w for the store card (one baseline for all 14 tiles): the cut-out is cut at
//      the gap between the pouch and the scoop (alpha column scan; falls back to the left 78 %);
//   3. founder portrait (brand/home-image-19) re-cropped 4:5 with the full head in frame; the image's own headline band
//      is painted white and the flat lavender backdrop shifted to white (scripts/tally-portrait.mjs recipe);
//   4. Factory Tour poster (brand/video-poster-1) cropped to the forklift (left 62 %, letterbox bars cut);
//   5. GMP collage (brand/home-image-23) cropped to its 2 x 2 photo grid;
//   6. texture and use crops with the baked headings cut away: whey-protein-2-6 (four powders; the cocoa column as a
//      portrait), plant-cocoa-1kg-6 (cocoa pile), whey-protein-2-9 (full scoop), whey-isolate-500g-9 (shake glass),
//      yeast-cocoa-1kg-8 (pouring shake), whey-unflavoured-1kg-mix-3 (food bowls), home-image-15 (lab bench).
// Background removal, cropping and resizing only: nothing is upscaled, regenerated or AI-generated. Every file keeps
// its source name plus a suffix. Sizes are recorded in src/lib/cutouts.json (lib/data.js crop()/packCut()).
// Run from the brand folder: node clients/onlywhatsneeded/preview/scripts/cutouts-v2.mjs  (then scripts/lqip.mjs)
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const here = path.dirname(new URL(import.meta.url).pathname);
const repo = path.resolve(here, '../../../..');
const orig = path.resolve(here, '../../source/assets/originals');
const web = path.resolve(here, '../../source/assets/web');
const out = path.resolve(here, '../public/img');
const tmp = path.join(os.tmpdir(), 'own-cutouts');
mkdirSync(tmp, { recursive: true });
const manifestFile = path.resolve(here, '../src/lib/cutouts.json');
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
const kb = (f) => `${(statSync(f).size / 1024).toFixed(1)} KB`;
const record = (file, info) => { manifest.files[path.basename(file)] = { width: info.width, height: info.height }; console.log(`${path.basename(file)}  ${info.width}x${info.height}  ${kb(file)}`); };
const alpha0 = { r: 0, g: 0, b: 0, alpha: 0 };

/* ---------- 1 + 2. Pack cut-outs (same parameters as scripts/cutouts.mjs and collection-cutouts.mjs) ---------- */
// badge: [x0, y0, x1, y1] as fractions of the original; null = no baked badge.
const PACKS = [
  // prep 2502 = the hero is cut at its native size (the pouch + scoop are ~84 % of the frame, so an 1800 px prep gives
  // a 1504 w cut-out; native gives ~2090 w, enough for the 1600 w export without upscaling).
  { name: 'whey-protein-2-1', src: 'products/whey-protein-2-1.jpg', badge: [0.69, 0.30, 1, 0.53], t: 150, c: 14, erasePatch: true, hero: [480, 828, 1200, 1600], prep: 2502 },
  { name: 'home-image-11', src: 'brand/home-image-11.png', badge: null, t: 150, c: 14 },                  // whey 1 kg (no badge)
  { name: 'home-image-12', src: 'brand/home-image-12.png', badge: [0.70, 0.02, 1, 0.25], t: 120, c: 30 }, // isolate (warm backdrop)
  { name: 'home-image-10', src: 'brand/home-image-10.png', badge: [0.68, 0.14, 1, 0.44], t: 150, c: 14 }, // yeast
  { name: 'home-image-9', src: 'brand/home-image-9.png', badge: [0.68, 0.30, 1, 0.53], t: 150, c: 14 },   // plant
  { name: 'home-image-13', src: 'brand/home-image-13.jpg', badge: [0.58, 0.02, 1, 0.31], t: 150, c: 14 }, // unflavoured
  { name: 'whey-protein-1', src: 'products/whey-protein-1.png', badge: [0.69, 0.33, 1, 0.52], t: 150, c: 14 }, // whey 500 g
];
const PACK_W = [480, 640];

// The painted badge patch is pure white, brighter than the hero's grey backdrop, so a white rectangle can survive the
// fill beside the pouch: clear every connected pure-white pixel reachable from the transparent background.
async function erasePatch(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info, N = W * H;
  const white = (i) => data[i * 4 + 3] > 0 && data[i * 4] >= 246 && data[i * 4 + 1] >= 246 && data[i * 4 + 2] >= 246;
  const seen = new Uint8Array(N), q = new Int32Array(N); let h = 0, t = 0;
  for (let i = 0; i < N; i++) if (data[i * 4 + 3] === 0) { seen[i] = 1; q[t++] = i; }
  while (h < t) {
    const i = q[h++], x = i % W, y = (i / W) | 0;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
      if (j < 0 || seen[j] || !white(j)) continue;
      seen[j] = 1; data[j * 4 + 3] = 0; q[t++] = j;
    }
  }
  writeFileSync(file, await sharp(data, { raw: info }).webp({ quality: 82, alphaQuality: 90 }).toBuffer());
}

/** Full-size cut-out of a pack shot (cached in tmp). */
async function cutPack(j) {
  const cut = path.join(tmp, `${j.name}-v2-cut.webp`);
  if (existsSync(cut)) return cut;
  const src = path.join(orig, j.src);
  const m = await sharp(src).metadata();
  const comps = [];
  if (j.badge) {
    const [x0, y0, x1, y1] = j.badge;
    comps.push({ input: await sharp({ create: { width: Math.round((x1 - x0) * m.width), height: Math.round((y1 - y0) * m.height), channels: 3, background: '#ffffff' } }).png().toBuffer(),
      left: Math.round(x0 * m.width), top: Math.round(y0 * m.height) });
  }
  const prepped = path.join(tmp, `${j.name}-v2.png`);
  const flat = await sharp(src).removeAlpha().composite(comps).png().toBuffer();
  const prep = j.prep || 1800;
  await sharp(flat).resize(prep, prep, { fit: 'inside', withoutEnlargement: true }).png().toFile(prepped);
  execFileSync('node', [path.join(repo, 'engine/tools/cutout.js'), prepped, cut, '--height', String(prep),
    '--threshold', String(j.t), '--chroma', String(j.c), '--step', '3', '--keep', '0.02'], { encoding: 'utf8' });
  if (j.erasePatch) await erasePatch(cut);
  return cut;
}

/** Pouch-only crop. The scoop sits beside (often touching) the pouch and is short (its rim is below 50 % of the
 *  cut-out's height), so the pouch's right edge = the first column, scanning right from the middle, whose opaque
 *  pixels all lie in the bottom 48 % (nothing of the tall pouch left in it). Falls back to the left 78 %. */
async function pouchOnly(cut) {
  const { data, info } = await sharp(cut).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const tallIn = (x) => { for (let y = 0; y < Math.round(H * 0.52); y++) if (data[(y * W + x) * 4 + 3] > 24) return true; return false; };
  let edge = 0;
  for (let x = Math.round(W * 0.5); x < W * 0.97; x++) if (!tallIn(x)) { edge = x; break; }
  const cutAt = edge ? edge - 6 : Math.round(W * 0.78);
  console.log(`  pouch edge at ${(cutAt / W * 100).toFixed(1)} % of the cut-out`);
  const left = await sharp(cut).extract({ left: 0, top: 0, width: cutAt, height: H }).png().toBuffer(); // two calls: sharp trims before it extracts
  return sharp(left).trim({ threshold: 1 }).png().toBuffer();
}

for (const j of PACKS) {
  const cut = await cutPack(j);
  const cm = await sharp(cut).metadata();
  for (const w of j.hero || []) {
    if (w > cm.width) { console.warn(`${j.name}: ${w} w skipped (cut-out is ${cm.width} w; no upscaling)`); continue; }
    const file = path.join(out, `${j.name}-cut-${w}.webp`);
    record(file, await sharp(cut).resize({ width: w }).webp({ quality: w >= 1600 ? 74 : 80, alphaQuality: 85, effort: 6 }).toFile(file));
  }
  const pouch = await pouchOnly(cut);
  const pm = await sharp(pouch).metadata();
  for (const w of PACK_W) {
    if (w > pm.width) { console.warn(`${j.name}: pack ${w} w skipped (pouch is ${pm.width} w; no upscaling)`); continue; }
    const file = path.join(out, `${j.name}-pack-${w}.webp`);
    record(file, await sharp(pouch).resize({ width: w }).webp({ quality: 80, alphaQuality: 85, effort: 6 }).toFile(file));
  }
}

/* ---------- 3. Founder portrait with the full head (brand/home-image-19, 2000 x 2000) ---------- */
{
  const src = path.join(orig, 'brand/home-image-19.png');
  const box = { left: 40, top: 20, width: 1040, height: 1300 }; // 4:5; head at x 240-660, y 70-840 in the original
  // The image's own headline ("How we co-created this product.") sits on flat #fff at x >= 715, y < 640: painted white.
  const mask = await sharp({ create: { width: box.left + box.width - 715, height: 640 - box.top, channels: 3, background: '#ffffff' } }).png().toBuffer();
  const { data, info } = await sharp(src).removeAlpha().extract(box).composite([{ input: mask, left: 715 - box.left, top: 0 }]).raw().toBuffer({ resolveWithObject: true });
  // Flat lavender block (shoulders down) → the white of the top half, flood-filled from the frame edges (never the person).
  const W = info.width, H = info.height, N = W * H, L = [198, 208, 235], NEAR = 18, FAR = 70;
  const dist = (i) => Math.hypot(data[i * 3] - L[0], data[i * 3 + 1] - L[1], data[i * 3 + 2] - L[2]);
  const seen = new Uint8Array(N), q = new Int32Array(N); let h = 0, t = 0;
  for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { const i = y * W + x; if (!seen[i] && dist(i) < NEAR) { seen[i] = 1; q[t++] = i; } }
  for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { const i = y * W + x; if (!seen[i] && dist(i) < NEAR) { seen[i] = 1; q[t++] = i; } }
  while (h < t) {
    const i = q[h++], d = dist(i), k = d <= NEAR ? 1 : Math.max(0, 1 - (d - NEAR) / (FAR - NEAR));
    for (let c = 0; c < 3; c++) data[i * 3 + c] = Math.min(255, Math.round(data[i * 3 + c] + (255 - L[c]) * k));
    if (d > NEAR) continue;
    const x = i % W, y = (i / W) | 0;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
      if (j < 0 || seen[j] || dist(j) >= FAR) continue;
      seen[j] = 1; q[t++] = j;
    }
  }
  for (let i = 0; i < N; i++) { // pockets the fill cannot reach (neck / collar)
    if (seen[i]) continue;
    const d = dist(i); if (d >= 30) continue;
    for (let c = 0; c < 3; c++) data[i * 3 + c] = Math.min(255, Math.round(data[i * 3 + c] + (255 - L[c]) * (1 - d / 30)));
  }
  for (const w of [480, 960]) {
    const file = path.join(out, `home-image-19-head-${w}.webp`);
    record(file, await sharp(data, { raw: info }).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(file));
  }
}

/* ---------- 4. Factory Tour poster → the forklift (brand/video-poster-1, 1080 x 608, letterboxed) ---------- */
{
  const src = path.join(orig, 'brand/video-poster-1.png');
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const rowLum = (y) => { let s = 0; for (let x = 0; x < W; x++) { const i = (y * W + x) * 3; s += data[i] + data[i + 1] + data[i + 2]; } return s / (W * 3); };
  let top = 0, bottom = H - 1;
  while (top < H && rowLum(top) < 18) top++;
  while (bottom > top && rowLum(bottom) < 18) bottom--;
  const box = { left: 0, top, width: Math.round(W * 0.62), height: bottom - top + 1 };
  for (const w of [480, box.width]) {
    const file = path.join(out, `video-poster-1-fork-${w}.webp`);
    record(file, await sharp(src).removeAlpha().extract(box).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(file));
  }
}

/* ---------- 5. GMP collage → its 2 x 2 photo grid (brand/home-image-23, 1440 x 2522; grid lines measured) ---------- */
{
  const src = path.join(orig, 'brand/home-image-23.png');
  const box = { left: 57, top: 164, width: 1400 - 57, height: 1111 - 164 };
  for (const w of [480, 828, box.width]) {
    const file = path.join(out, `home-image-23-grid-${w}.webp`);
    record(file, await sharp(src).removeAlpha().extract(box).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(file));
  }
}

/* ---------- 6. Texture and use crops (baked headings cut away). Fractions of the source. ---------- */
const CROPS = [
  { name: 'whey-protein-2-6-powders', src: 'products/whey-protein-2-6.png', box: [0, 0.385, 1, 0.76], widths: [480, 828, 1600] },
  { name: 'whey-protein-2-6-cocoa', src: 'products/whey-protein-2-6.png', box: [0.255, 0.385, 0.49, 0.76], widths: [480, 640] },
  { name: 'plant-cocoa-1kg-6-pile', src: 'products/plant-cocoa-1kg-6.png', box: [0.04, 0.21, 0.96, 0.66], widths: [480, 828, 1600] },
  { name: 'whey-protein-2-9-scoop', src: 'products/whey-protein-2-9.jpg', box: [0.6, 0.44, 1, 1], widths: [480, 640] },
  { name: 'whey-isolate-500g-9-shake', src: 'products/whey-isolate-500g-9.png', box: [0, 0.42, 1, 1], widths: [480, 828] },
  { name: 'yeast-cocoa-1kg-8-pour', src: 'products/yeast-cocoa-1kg-8.png', box: [0.505, 0.17, 1, 0.99], widths: [480, 800] },
  { name: 'whey-unflavoured-1kg-mix-3-bowls', src: 'web:products/whey-unflavoured-1kg-mix-3.webp', box: [0.02, 0.3, 0.98, 0.9], widths: [480, 828, 1600] },
  { name: 'home-image-15-lab', src: 'brand/home-image-15.png', box: [0, 0, 1, 0.66], widths: [480, 828, 1600] },
];
for (const c of CROPS) {
  const src = c.src.startsWith('web:') ? path.join(web, c.src.slice(4)) : path.join(orig, c.src);
  const m = await sharp(src).metadata();
  const [x0, y0, x1, y1] = c.box;
  const box = { left: Math.round(x0 * m.width), top: Math.round(y0 * m.height), width: Math.round((x1 - x0) * m.width), height: Math.round((y1 - y0) * m.height) };
  for (const w of c.widths) {
    if (w > box.width) { console.warn(`${c.name}: ${w} w skipped (crop is ${box.width} w; no upscaling)`); continue; }
    const file = path.join(out, `${c.name}-${w}.webp`);
    record(file, await sharp(src).removeAlpha().extract(box).resize({ width: w }).webp({ quality: w >= 1600 ? 74 : 78, effort: 6 }).toFile(file));
  }
}

writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
console.log('cutouts-v2: done; now run scripts/lqip.mjs');
