// Teardown media (DESIGN-DIRECTION §4 "Teardown media"): keys the brand's own exploded-view photos into layers.
// Zero cost, no generated pixels: every part is cut from the JPG originals in source/assets/originals/products/
// (gitignored, so the outputs in public/img/parts/ and src/lib/parts.json are committed).
// Run from the repo root:  node clients/silwer/preview/scripts/parts.mjs   (≈ 20 s)
//
// Outputs (public/img/parts/)
//   active-{upper,insole,midsole,outsole}-{s,m,l}.webp   Ink Blue -8 parts at 0.65× / 1.0× / 1.5× of source
//   active-stack-open-{420,630,960,1200}.webp            the LCP still: the four parts at state O, transparent ground
//   ease-{upper,insole,midsole,outsole}-{s,m}.webp       Castle Grey -11 parts at 0.45× / 0.7×
//   active-side-{780,1200}.webp                          Ink Blue -4 side profile, crop y 300–1060 (not keyed)
//   active-toebox-600.webp                               Ink Blue -9 toe close-up, crop above its caption
// and src/lib/parts.json: every part's box in source px, the stack frames and the state offsets (O, C, E), so the
// sections place the layers exactly where the photo had them. Contact sheet for the eye check:
// clients/silwer/audit/parts/contact-sheet.jpg (each part on sage, ember, char and a checkerboard, plus the states).
//
// Recipes (motion director's tested scripts, 2026-11-21):
//   Active -8: colour distance from the row-sampled ground > 36 → the 4 largest components are the 4 parts (labels
//     and leader lines are separate components) → holes filled from each box edge (the toe's reflective strip) →
//     the baked floor shadow under the outsole dropped (distance > 60 in the bottom 30 px of its box) → soft edge
//     from the distance, colour un-mixed from the grey ground (no halo on sage), 1 px feather.
//   Ease -11: upper and insole by distance > 22; the white midsole by distance > 16 OR brightness > ground + 7,
//     closed (r 9), opened (r 2), smoothed; the outsole (the brand's plan drawing) keeps its outline and both pads
//     as one layer with a transparent interior.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.resolve(here, '../../source/assets/originals/products');
const OUT = path.resolve(here, '../public/img/parts');
const GEOM = path.resolve(here, '../src/lib/parts.json');
const SHEET = path.resolve(here, '../../audit/parts/contact-sheet.jpg');
const NAMES = ['upper', 'insole', 'midsole', 'outsole'];

/* ---------------------------------------------------------------- pixel helpers */
async function load(file) {
  const { data, info } = await sharp(path.join(SRC, file)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, W: info.width, H: info.height };
}
/** Ground colour per row: the mean of `k` px at the left and right edges (the studio grounds have a vertical fall-off). */
function rowGround({ data, W, H }, k = 12) {
  const bg = new Float32Array(H * 3);
  for (let y = 0; y < H; y++) {
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < k; i++) for (const x of [i, W - 1 - i]) { const o = (y * W + x) * 3; r += data[o]; g += data[o + 1]; b += data[o + 2]; }
    bg[y * 3] = r / (2 * k); bg[y * 3 + 1] = g / (2 * k); bg[y * 3 + 2] = b / (2 * k);
  }
  return bg;
}
function distance({ data, W, H }, bg) {
  const d = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 3;
    d[y * W + x] = Math.hypot(data[o] - bg[y * 3], data[o + 1] - bg[y * 3 + 1], data[o + 2] - bg[y * 3 + 2]);
  }
  return d;
}
/** 8-connected components of a binary mask: { lab, comps (largest first, with area and box) }. */
function components(mask, W, H) {
  const lab = new Int32Array(W * H); const st = new Int32Array(W * H); const comps = []; let n = 0;
  for (let p = 0; p < W * H; p++) {
    if (!mask[p] || lab[p]) continue;
    n++; let top = 0; st[top++] = p; lab[p] = n;
    const c = { id: n, area: 0, x0: W, y0: H, x1: 0, y1: 0 };
    while (top) {
      const q = st[--top]; const x = q % W, y = (q / W) | 0;
      c.area++; if (x < c.x0) c.x0 = x; if (x > c.x1) c.x1 = x; if (y < c.y0) c.y0 = y; if (y > c.y1) c.y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const r = ny * W + nx; if (mask[r] && !lab[r]) { lab[r] = n; st[top++] = r; }
      }
    }
    comps.push(c);
  }
  comps.sort((a, b) => b.area - a.area);
  return { lab, comps };
}
/** Binary mask of one component, holes filled: every pixel of its box not reachable from the box edge. */
function solid(lab, id, W, H, box, fill = true) {
  const m = new Uint8Array(W * H);
  const { x0, y0, x1, y1 } = box;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (lab[y * W + x] === id) m[y * W + x] = 1;
  if (!fill) return m;
  const bw = x1 - x0 + 3, bh = y1 - y0 + 3; const out = new Uint8Array(bw * bh); const st = new Int32Array(bw * bh); let top = 0;
  const inPart = (x, y) => { const gx = x + x0 - 1, gy = y + y0 - 1; return gx >= 0 && gy >= 0 && gx < W && gy < H && m[gy * W + gx]; };
  const seed = (x, y) => { const p = y * bw + x; if (!out[p] && !inPart(x, y)) { out[p] = 1; st[top++] = p; } };
  for (let x = 0; x < bw; x++) { seed(x, 0); seed(x, bh - 1); }
  for (let y = 0; y < bh; y++) { seed(0, y); seed(bw - 1, y); }
  while (top) {
    const q = st[--top]; const x = q % bw, y = (q / bw) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < bw && ny < bh) seed(nx, ny); }
  }
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const gx = x + x0 - 1, gy = y + y0 - 1;
    if (gx >= 0 && gy >= 0 && gx < W && gy < H && !out[y * bw + x]) m[gy * W + gx] = 1;
  }
  return m;
}
/** Disc dilation / erosion of a mask inside a box (enough for r ≤ 10 on these crops). */
function morph(src, W, H, r, dilate, box) {
  const o = new Uint8Array(W * H);
  const { x0 = 0, y0 = 0, x1 = W - 1, y1 = H - 1 } = box || {};
  const disc = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r) disc.push([dx, dy]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    let v = dilate ? 0 : 1;
    for (const [dx, dy] of disc) {
      const nx = x + dx, ny = y + dy; const s = nx < 0 || ny < 0 || nx >= W || ny >= H ? 0 : src[ny * W + nx];
      if (dilate && s) { v = 1; break; } if (!dilate && !s) { v = 0; break; }
    }
    o[y * W + x] = v;
  }
  return o;
}
/** Box blur of a 0..1 float field (separable, `r` px), used to smooth jagged mask edges and feather alpha. */
function blur(f, W, H, r) {
  const t = new Float32Array(W * H), o = new Float32Array(W * H); const n = 2 * r + 1;
  for (let y = 0; y < H; y++) { let s = 0; for (let x = -r; x <= r; x++) s += f[y * W + Math.min(W - 1, Math.max(0, x))];
    for (let x = 0; x < W; x++) { t[y * W + x] = s / n; s += f[y * W + Math.min(W - 1, x + r + 1)] - f[y * W + Math.max(0, x - r)]; } }
  for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[Math.min(H - 1, Math.max(0, y)) * W + x];
    for (let y = 0; y < H; y++) { o[y * W + x] = s / n; s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; } }
  return o;
}
const bboxOf = (m, W, H) => {
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { x0, y0, x1, y1 };
};

/**
 * RGBA layer for a solid mask. Alpha: 1 inside; in the 1 px band at the edge it follows the colour distance (natural
 * anti-aliasing), then a 1 px feather. Colour on the band is un-mixed from the ground, so no grey fringe shows on sage.
 * `mode: 'mask'` (white parts on a light ground: distance is unreliable) uses the smoothed mask eroded by 1 px instead.
 */
function layer(img, bg, dist, mask, { thr, mode = 'distance', pad = 3 } = {}) {
  const { data, W, H } = img;
  const b = bboxOf(mask, W, H);
  const X0 = Math.max(0, b.x0 - pad), Y0 = Math.max(0, b.y0 - pad), X1 = Math.min(W - 1, b.x1 + pad), Y1 = Math.min(H - 1, b.y1 + pad);
  const bw = X1 - X0 + 1, bh = Y1 - Y0 + 1;
  const a = new Float32Array(bw * bh);
  const inner = morph(mask, W, H, 1, false, { x0: X0, y0: Y0, x1: X1, y1: Y1 });
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const gp = (y + Y0) * W + (x + X0);
    if (mode === 'mask') { a[y * bw + x] = inner[gp] ? 1 : 0; continue; }
    if (inner[gp]) a[y * bw + x] = 1;
    else if (mask[gp]) a[y * bw + x] = Math.max(0, Math.min(1, (dist[gp] - thr * 0.35) / (thr * 1.05)));
  }
  const fa = blur(a, bw, bh, 1);
  const rgba = Buffer.alloc(bw * bh * 4);
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const p = y * bw + x, gp = (y + Y0) * W + (x + X0), o = gp * 3;
    // keep the interior crisp: only the band (and the 1 px ring outside it) takes the feathered value
    const al = mode === 'mask' ? fa[p] : inner[gp] ? 1 : fa[p];
    const gy = y + Y0;
    for (let c = 0; c < 3; c++) {
      let v = data[o + c];
      if (al > 0.02 && al < 0.98 && mode !== 'mask') v = (v - (1 - al) * bg[gy * 3 + c]) / al;
      rgba[p * 4 + c] = Math.max(0, Math.min(255, Math.round(v)));
    }
    rgba[p * 4 + 3] = Math.round(al * 255);
  }
  return { rgba, x: X0, y: Y0, w: bw, h: bh };
}
/** Line-art layer (the Ease outsole drawing): alpha from how much darker or more saturated a pixel is than the ground. */
function lineLayer(img, bg, dist, mask, solidMask, { pad = 3 } = {}) {
  const { data, W, H } = img;
  const b = bboxOf(mask, W, H);
  const X0 = Math.max(0, b.x0 - pad), Y0 = Math.max(0, b.y0 - pad), X1 = Math.min(W - 1, b.x1 + pad), Y1 = Math.min(H - 1, b.y1 + pad);
  const bw = X1 - X0 + 1, bh = Y1 - Y0 + 1;
  const near = morph(mask, W, H, 2, true, { x0: X0, y0: Y0, x1: X1, y1: Y1 });
  const solidIn = morph(solidMask, W, H, 1, false, { x0: X0, y0: Y0, x1: X1, y1: Y1 });
  const rgba = Buffer.alloc(bw * bh * 4);
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const p = y * bw + x, gp = (y + Y0) * W + (x + X0), o = gp * 3, gy = y + Y0;
    let al = 0;
    if (solidIn[gp]) al = 1;
    else if (near[gp]) al = Math.max(0, Math.min(1, (dist[gp] - 8) / 70));
    for (let c = 0; c < 3; c++) {
      let v = data[o + c];
      if (al > 0.02 && al < 0.98) v = (v - (1 - al) * bg[gy * 3 + c]) / al;
      rgba[p * 4 + c] = Math.max(0, Math.min(255, Math.round(v)));
    }
    rgba[p * 4 + 3] = Math.round(al * 255);
  }
  return { rgba, x: X0, y: Y0, w: bw, h: bh };
}
/** Column profiles of a layer's alpha: the first and last opaque row per source column (gap measurement). */
function profile(L, W) {
  const top = new Int32Array(W).fill(-1), bot = new Int32Array(W).fill(-1);
  for (let x = 0; x < L.w; x++) for (let y = 0; y < L.h; y++) if (L.rgba[(y * L.w + x) * 4 + 3] > 128) { const gx = x + L.x; if (top[gx] < 0) top[gx] = y + L.y; bot[gx] = y + L.y; }
  return { top, bot };
}
function minGap(A, B, W) {
  let g = 1e9; for (let x = 0; x < W; x++) if (A.bot[x] >= 0 && B.top[x] >= 0) g = Math.min(g, B.top[x] - A.bot[x]);
  return g;
}
const png = (L) => sharp(L.rgba, { raw: { width: L.w, height: L.h, channels: 4 } }).png().toBuffer();

async function exportScaled(buf, w, h, scale, file, { q = 76, sharpen = false } = {}) {
  let s = sharp(buf).resize(Math.round(w * scale), Math.round(h * scale), { kernel: 'lanczos3' });
  if (sharpen) s = s.sharpen({ sigma: 0.6 });
  const out = await s.webp({ quality: q, alphaQuality: 80, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, file), out);
  return { file, width: Math.round(w * scale), height: Math.round(h * scale), kb: +(out.length / 1024).toFixed(1) };
}

/* ---------------------------------------------------------------- Active Ink Blue -8 */
async function active() {
  const img = await load('silwer-active-ink-blue-8.jpg'); const { W, H } = img;
  const bg = rowGround(img); const dist = distance(img, bg); const THR = 36;
  const mask = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) mask[p] = dist[p] > THR ? 1 : 0;
  let { lab, comps } = components(mask, W, H);
  let parts = comps.slice(0, 4).sort((a, b) => (a.y0 + a.y1) - (b.y0 + b.y1));
  console.log('active: components', comps.slice(0, 6).map((c) => `${c.area}@${c.x0}-${c.x1}x${c.y0}-${c.y1}`).join('  '));
  // Outsole: drop the baked floor shadow. The plan's rule (distance > 60 in the bottom 30 px) left a grey smear: the
  // shadow is neutral grey (R = G = B, 140–220) and reaches 50 px under the raised toe, while the rubber is navy
  // (B − R ≥ 6) or near black. So inside the outsole's box every neutral pixel lighter than 115 is ground or shadow;
  // the largest piece left is the sole, and its holes are filled again below.
  const os = parts[3]; const { data } = img;
  for (let y = os.y0; y <= os.y1; y++) for (let x = os.x0; x <= os.x1; x++) {
    const p = y * W + x; if (lab[p] !== os.id) continue;
    const o = p * 3, r = data[o], g = data[o + 1], b = data[o + 2], lum = (r + g + b) / 3;
    if (lum > 115 && Math.abs(b - r) <= 5 && Math.abs(g - r) <= 5) lab[p] = 0;
  }
  const osMask = new Uint8Array(W * H); for (let y = os.y0; y <= os.y1; y++) for (let x = os.x0; x <= os.x1; x++) if (lab[y * W + x] === os.id) osMask[y * W + x] = 1;
  const osc = components(osMask, W, H); const keep = osc.comps[0];
  for (let y = os.y0; y <= os.y1; y++) for (let x = os.x0; x <= os.x1; x++) { const p = y * W + x; if (lab[p] === os.id && osc.lab[p] !== keep.id) lab[p] = 0; }
  parts[3] = { ...os, x0: keep.x0, x1: keep.x1, y0: keep.y0, y1: keep.y1, area: keep.area };

  const layers = parts.map((c) => layer(img, bg, dist, solid(lab, c.id, W, H, c), { thr: THR }));
  const prof = layers.map((L) => profile(L, W));
  const gaps = [0, 1, 2].map((k) => minGap(prof[k], prof[k + 1], W));
  console.log('active: min gaps', gaps.join(' / '), '(director: 45 / 47 / 102)');

  const geom = { source: 'silwer-active-ink-blue-8.jpg', width: W, height: H, parts: {}, gaps };
  const bufs = [];
  for (const [k, L] of layers.entries()) {
    const buf = await png(L); bufs.push(buf);
    const files = {};
    for (const [tag, sc] of [['s', 0.65], ['m', 1.0], ['l', 1.5]]) files[tag] = await exportScaled(buf, L.w, L.h, sc, `active-${NAMES[k]}-${tag}.webp`, { sharpen: tag === 'l' });
    geom.parts[NAMES[k]] = { x: L.x, y: L.y, w: L.w, h: L.h, files };
  }
  // States: upward shift per part (source px). C = 10 px gaps ("floating stack"); O = half of C; E = as photographed.
  // The plan's measured offsets (§4 "Three states"), kept exactly so every section and the doc agree; the computed
  // values (10 px gaps from the measured clearances) land within 1 px of them.
  const C = [0]; for (let k = 0; k < 3; k++) C.push(C[k] + (gaps[k] - 10));
  console.log('active: computed C', C.join(','));
  geom.states = { E: [0, 0, 0, 0], O: [0, 17, 36, 82], C: [0, 35, 72, 164] };
  console.log('active: states', JSON.stringify(geom.states), '(director: O 0,17,36,82 · C 0,35,72,164)');
  // Frames (the stack's box in source px): the still and the stack box use frame O; the static E figure frame E.
  const ob = layers[3].y + layers[3].h;
  geom.frames = { O: { x: 200, y: 230, w: 700, h: 878 }, E: { x: 200, y: 230, w: 700, h: Math.ceil((ob + 6 - 230) / 2) * 2 } };
  geom.shadow = { x: layers[3].x + 20, y: ob - 14, w: layers[3].w - 40, h: 28 };
  // Leader anchors on the parts (source px, §4.1; the builder checks them by eye).
  geom.anchors = { upper: [300, 560], insole: [700, 600], midsole: [420, 800], outsole: [700, 1000] };

  // LCP still: the four parts at state O on a transparent ground, box = frame O.
  const f = geom.frames.O; const off = geom.states.O;
  const comp = layers.map((L, k) => ({ input: bufs[k], left: L.x - f.x, top: L.y - f.y - off[k] })).reverse();
  const still = await sharp({ create: { width: f.w, height: f.h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(comp).png().toBuffer();
  geom.still = {};
  for (const w of [420, 630, 960, 1200]) {
    const out = await sharp(still).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 72, alphaQuality: 75, effort: 6 }).toBuffer();
    const file = `active-stack-open-${w}.webp`; await fs.writeFile(path.join(OUT, file), out);
    geom.still[w] = { file, width: w, height: Math.round((f.h * w) / f.w), kb: +(out.length / 1024).toFixed(1) };
  }
  return { geom, layers, bufs };
}

/* ---------------------------------------------------------------- Ease Castle Grey -11 */
async function ease() {
  const img = await load('silwer-ease-castle-grey-11.jpg'); const { data, W, H } = img;
  const bg = rowGround(img, 20); const dist = distance(img, bg); const THR = 22;
  const mask = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) mask[p] = dist[p] > THR ? 1 : 0;
  const { lab, comps } = components(mask, W, H);
  const inBox = (c, x0, x1, y0, y1) => c.x0 >= x0 && c.x1 <= x1 && c.y0 >= y0 && c.y1 <= y1;
  const upper = comps.find((c) => c.area > 50000 && inBox(c, 280, 1200, 240, 820));
  const insole = comps.find((c) => c.area > 20000 && inBox(c, 340, 1200, 700, 1060));
  console.log('ease: upper', upper && `${upper.x0}-${upper.x1}x${upper.y0}-${upper.y1}`, '· insole', insole && `${insole.x0}-${insole.x1}x${insole.y0}-${insole.y1}`);
  const L = {};
  L.upper = layer(img, bg, dist, solid(lab, upper.id, W, H, upper), { thr: THR });
  // Insole: pale mint on light grey; its heel tip is a highlight (distance ≈ 17) that notched at 22. Foreground =
  // distance > 22 or greener than the ground (G − R lifted ≥ 5), closed r 6, holes filled, rim smoothed.
  const IR = { x0: insole.x0 - 20, x1: insole.x1 + 20, y0: insole.y0 - 20, y1: insole.y1 + 20 };
  let im = new Uint8Array(W * H);
  for (let y = IR.y0; y <= IR.y1; y++) for (let x = IR.x0; x <= IR.x1; x++) {
    const p = y * W + x, o = p * 3;
    if (dist[p] > THR || (data[o + 1] - data[o]) - (bg[y * 3 + 1] - bg[y * 3]) >= 5) im[p] = 1;
  }
  im = morph(morph(im, W, H, 6, true, IR), W, H, 6, false, IR);
  im = morph(morph(im, W, H, 2, false, IR), W, H, 2, true, IR);
  const ic = components(im, W, H); let insMask = solid(ic.lab, ic.comps[0].id, W, H, ic.comps[0]);
  { const f = new Float32Array(W * H); for (let p = 0; p < W * H; p++) f[p] = insMask[p]; const sm = blur(f, W, H, 2); insMask = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) insMask[p] = sm[p] > 0.5 ? 1 : 0; }
  L.insole = layer(img, bg, dist, insMask, { thr: THR, mode: 'mask' });

  // Midsole: white on light grey. Foreground = distance > 16 or brightness > ground + 7, inside its region only.
  const R = { x0: 330, x1: 1200, y0: 915, y1: 1330 };
  let mm = new Uint8Array(W * H);
  for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) {
    const p = y * W + x, o = p * 3; const lum = (data[o] + data[o + 1] + data[o + 2]) / 3, blum = (bg[y * 3] + bg[y * 3 + 1] + bg[y * 3 + 2]) / 3;
    if (dist[p] > 16 || lum > blum + 7) mm[p] = 1;
  }
  const RB = { x0: R.x0 - 12, y0: R.y0 - 12, x1: R.x1 + 12, y1: R.y1 + 12 };
  mm = morph(morph(mm, W, H, 9, true, RB), W, H, 9, false, RB); // close r 9 (fills the heel-rim notch)
  mm = morph(morph(mm, W, H, 2, false, RB), W, H, 2, true, RB); // open r 2 (drops the hairline spikes on the rim)
  const mc = components(mm, W, H); const mid = mc.comps[0];
  let midMask = solid(mc.lab, mid.id, W, H, mid);
  // Smooth the rim: blur the mask (r 3) and re-threshold at one half.
  const fm = new Float32Array(W * H); for (let p = 0; p < W * H; p++) fm[p] = midMask[p];
  const sm = blur(fm, W, H, 3); midMask = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) midMask[p] = sm[p] > 0.5 ? 1 : 0;
  L.midsole = layer(img, bg, dist, midMask, { thr: 16, mode: 'mask' });

  // Outsole: the brand's plan drawing. Outline (thin dark line) + two pads, one layer, interior transparent.
  const O = { x0: 355, x1: 1222, y0: 1350, y1: 1712 };
  const om = new Uint8Array(W * H);
  for (let y = O.y0; y <= O.y1; y++) for (let x = O.x0; x <= O.x1; x++) if (dist[y * W + x] > THR) om[y * W + x] = 1;
  const oc = components(om, W, H);
  const big = oc.comps.filter((c) => c.area > 3000);
  console.log('ease: outsole components', big.map((c) => `${c.area}@${c.x0}-${c.x1}x${c.y0}-${c.y1}`).join('  '));
  const outline = big.reduce((a, c) => ((c.x1 - c.x0) * (c.y1 - c.y0) > (a.x1 - a.x0) * (a.y1 - a.y0) ? c : a));
  const pads = big.filter((c) => c !== outline);
  const lineMask = new Uint8Array(W * H); const padMask = new Uint8Array(W * H);
  for (let p = 0; p < W * H; p++) if (oc.lab[p] === outline.id) lineMask[p] = 1;
  for (const c of pads) { const s = solid(oc.lab, c.id, W, H, c); for (let p = 0; p < W * H; p++) if (s[p]) { padMask[p] = 1; lineMask[p] = 1; } }
  L.outsole = lineLayer(img, bg, dist, lineMask, padMask);

  const order = ['upper', 'insole', 'midsole', 'outsole'];
  const prof = order.map((n) => profile(L[n], W));
  const gaps = [0, 1, 2].map((k) => minGap(prof[k], prof[k + 1], W));
  console.log('ease: min gaps', gaps.join(' / '));
  const geom = { source: 'silwer-ease-castle-grey-11.jpg', width: W, height: H, parts: {}, gaps };
  const bufs = [];
  for (const n of order) {
    const buf = await png(L[n]); bufs.push(buf);
    const files = {};
    for (const [tag, sc] of [['s', 0.45], ['m', 0.7]]) files[tag] = await exportScaled(buf, L[n].w, L[n].h, sc, `ease-${n}-${tag}.webp`);
    geom.parts[n] = { x: L[n].x, y: L[n].y, w: L[n].w, h: L[n].h, files };
  }
  // Same rule as Active, gap scaled to the shoe's width in this photo (10 px on a 592 px upper → 1.7 %).
  const g = Math.round((10 * L.upper.w) / layersActiveUpperW);
  const C = [0]; for (let k = 0; k < 3; k++) C.push(C[k] + (gaps[k] - g));
  geom.states = { E: [0, 0, 0, 0], O: C.map((v) => Math.round(v / 2)), C, gap: g };
  const top = L.upper.y, left = Math.min(...order.map((n) => L[n].x)), right = Math.max(...order.map((n) => L[n].x + L[n].w));
  const bottomO = L.outsole.y + L.outsole.h - geom.states.O[3];
  const bottomE = L.outsole.y + L.outsole.h;
  const fx = left - 16, fw = Math.ceil((right + 16 - fx) / 2) * 2;
  geom.frames = { O: { x: fx, y: top - 16, w: fw, h: Math.ceil((bottomO + 16 - (top - 16)) / 2) * 2 }, E: { x: fx, y: top - 16, w: fw, h: Math.ceil((bottomE + 16 - (top - 16)) / 2) * 2 } };
  console.log('ease: states', JSON.stringify(geom.states));
  return { geom, layers: order.map((n) => L[n]), bufs };
}
let layersActiveUpperW = 592;

/* ---------------------------------------------------------------- crops (not keyed) */
async function crops() {
  const out = {};
  const side = sharp(path.join(SRC, 'silwer-active-ink-blue-4.jpg')).extract({ left: 0, top: 300, width: 1200, height: 760 });
  const sideBuf = await side.png().toBuffer();
  for (const w of [780, 1200]) {
    const b = await sharp(sideBuf).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 78, effort: 6 }).toBuffer();
    const file = `active-side-${w}.webp`; await fs.writeFile(path.join(OUT, file), b);
    out[file] = { width: w, height: Math.round((760 * w) / 1200), kb: +(b.length / 1024).toFixed(1) };
  }
  const toe = await sharp(path.join(SRC, 'silwer-active-ink-blue-9.jpg')).extract({ left: 0, top: 0, width: 1600, height: 1150 })
    .resize(600, null, { kernel: 'lanczos3' }).webp({ quality: 78, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(OUT, 'active-toebox-600.webp'), toe);
  out['active-toebox-600.webp'] = { width: 600, height: Math.round((1150 * 600) / 1600), kb: +(toe.length / 1024).toFixed(1) };
  return out;
}

/* ---------------------------------------------------------------- contact sheet (eye check) */
async function sheet(A, E) {
  const tile = 300, label = 26; const grounds = [['sage', '#c4d3ca'], ['ember', '#e2562a'], ['char', '#13110f'], ['check', null]];
  const checker = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tile}" height="${tile}"><defs><pattern id="p" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff"/><rect width="10" height="10" fill="#ccc"/><rect x="10" y="10" width="10" height="10" fill="#ccc"/></pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>`)).png().toBuffer();
  const rows = [];
  const fit = async (buf, w, h) => { const s = Math.min((tile - 20) / w, (tile - 20) / h); return sharp(buf).resize(Math.round(w * s), Math.round(h * s)).png().toBuffer(); };
  for (const [set, name] of [[A, 'active'], [E, 'ease']]) for (const [k, Lr] of set.layers.entries()) {
    const small = await fit(set.bufs[k], Lr.w, Lr.h); const m = await sharp(small).metadata();
    const cells = [];
    for (const [, col] of grounds) {
      const base = col ? sharp({ create: { width: tile, height: tile, channels: 3, background: col } }) : sharp(checker);
      cells.push(await base.composite([{ input: small, left: ((tile - m.width) / 2) | 0, top: ((tile - m.height) / 2) | 0 }]).png().toBuffer());
    }
    rows.push({ cells, text: `${name} ${NAMES[k]}  ${Lr.w}×${Lr.h} at ${Lr.x},${Lr.y}` });
  }
  // Stack states on sage (Active) and ember (Ease), drawn at frame E so every state fits.
  const states = [];
  for (const [set, col] of [[A, '#c4d3ca'], [E, '#e2562a']]) for (const st of ['E', 'O', 'C']) {
    const f = set.geom.frames.E; const off = set.geom.states[st];
    const comp = set.layers.map((L, k) => ({ input: set.bufs[k], left: L.x - f.x, top: L.y - f.y - off[k] })).reverse();
    const img = await sharp({ create: { width: f.w, height: f.h, channels: 3, background: col } }).composite(comp).png().toBuffer();
    states.push(await sharp(img).resize(tile, tile, { fit: 'contain', background: col }).png().toBuffer());
  }
  const still = await sharp(path.join(OUT, 'active-stack-open-630.webp')).resize(tile, tile, { fit: 'contain', background: '#c4d3ca' }).flatten({ background: '#c4d3ca' }).png().toBuffer();
  const side = await sharp(path.join(OUT, 'active-side-780.webp')).resize(tile * 2, null).png().toBuffer();
  const toe = await sharp(path.join(OUT, 'active-toebox-600.webp')).resize(tile, null).png().toBuffer();
  const W = tile * 4 + 40, H = rows.length * (tile + label) + (tile + label) * 3 + 40;
  const comp = [];
  const text = (s, w = W) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${label}"><rect width="100%" height="100%" fill="#13110f"/><text x="8" y="18" font-family="Helvetica" font-size="15" fill="#fbfaf6">${s}</text></svg>`);
  let y = 20;
  for (const r of rows) { comp.push({ input: text(r.text, tile * 4), left: 20, top: y }); y += label; r.cells.forEach((c, i) => comp.push({ input: c, left: 20 + i * tile, top: y })); y += tile; }
  comp.push({ input: text('states: Active E · O · C (sage), then Ease E (ember)', tile * 4), left: 20, top: y }); y += label;
  states.slice(0, 4).forEach((c, i) => comp.push({ input: c, left: 20 + i * tile, top: y })); y += tile;
  comp.push({ input: text('Ease O · C · LCP still (state O, on sage) · toe box crop', tile * 4), left: 20, top: y }); y += label;
  [states[4], states[5], still, toe].forEach((c, i) => comp.push({ input: c, left: 20 + i * tile, top: y })); y += tile;
  comp.push({ input: text('side profile crop (active-side-780)', tile * 4), left: 20, top: y }); y += label;
  comp.push({ input: side, left: 20, top: y });
  await fs.mkdir(path.dirname(SHEET), { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: '#fbfaf6' } }).composite(comp).jpeg({ quality: 82 }).toFile(SHEET);
}

/* ---------------------------------------------------------------- each colour's own parts (fix round 1, B5) */
// Tap a part shows each colour's OWN exploded photo where it keys cleanly (Kohl Black; see "Result" below), cut here:
//   node clients/silwer/preview/scripts/parts.mjs --colours     (adds to src/lib/parts.json; Ink Blue / Castle Grey
//   outputs are left untouched)
// Active -8 (Ice Blue, Lime White): the same render as Ink Blue's with other materials. Upper, insole and outsole key
//   by colour distance > 30 (labels and leader lines are small separate components, masked out everywhere, dilated
//   3 px). The white midsole splits on light grey, so it uses the Ease midsole rule inside its own band (distance > 16
//   OR brightness > ground + 7, other parts and labels excluded, close r 9, open r 2, largest piece, holes filled,
//   rim smoothed). The upper adds brightness > ground + 10 inside its box (Lime White's white toe bumper). Outsole:
//   the baked floor shadow is neutral grey; a tinted (navy) sole drops neutral pixels lighter than 115 as Ink Blue
//   does; Lime White's sole is itself neutral grey, so there only pixels lighter than 186 go (the shadow is 190–230,
//   the rubber 80–185), then the largest piece, holes filled.
// Ease -11 (Kohl Black): every part is dark on light grey, so upper, insole and midsole key cleanly by distance > 22
//   (largest piece in each band, holes filled); the outsole is the brand's plan drawing, kept as Castle Grey's is.
// Outputs: <colour>-{upper,insole,midsole,outsole}-{s,m}.webp (Active 0.65× / 1.0×, Ease 0.45× / 0.7×), and per
// colour in parts.json: parts, frames (E, the stack box for the exploded state), states, shadow, and `ringShift`: how
// far this colour's upper sits from its series' base photo (Ink Blue -8, Castle Grey -11), so the tile rings (lacing,
// lining, heel counter; strap, opening, heel) drawn in base-photo px land on this photo. Contact sheet for the eye
// check: clients/silwer/audit/parts/colours-sheet.jpg (each part on sage, ember, char and a checkerboard).
// Result (2026-11-22, checked by eye on colours-sheet.jpg): Kohl Black clean (all four parts), so it is the one colour
// written. Ice Blue and Lime White are NOT used: their white midsoles are as bright as the middle of the photo's light-
// grey ground (241–244 against 240–243; the ground has a vignette, so the edge-sampled ground reads 233), so the cut
// either bites into the midsole or keeps ground scallops; Lime White's white toe bumper loses a bite the same way and
// its grey sole keeps the floor shadow (both 130–185); Ice Blue's insole keeps a label's leader dot. Ink Blue's clean
// silhouettes do not transfer (each photo poses its parts differently: 17–48 % of the strong foreground falls outside
// the shifted masks). Those two pages keep Ink Blue's parts with "Shown in Ink Blue". Pass `--all` to re-run the test.
const TESTED = {
  'ice-blue': { series: 'active', file: 'silwer-active-ice-blue-8.jpg', sole: 'tinted' },
  'lime-white': { series: 'active', file: 'silwer-active-lime-white-8.jpg', sole: 'grey' },
};
const COLOURS = {
  ...(process.argv.includes('--all') ? TESTED : {}),
  'kohl-black': { series: 'ease', file: 'silwer-ease-kohl-black-11.jpg' },
};
const centre = (c) => [(c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2];
const grow = (c, d, W, H) => ({ x0: Math.max(0, c.x0 - d), y0: Math.max(0, c.y0 - d), x1: Math.min(W - 1, c.x1 + d), y1: Math.min(H - 1, c.y1 + d) });
const lumOf = (data, p) => (data[p * 3] + data[p * 3 + 1] + data[p * 3 + 2]) / 3;
const bgLum = (bg, y) => (bg[y * 3] + bg[y * 3 + 1] + bg[y * 3 + 2]) / 3;
/** Largest component of `m` inside box `R`, holes filled, optionally smoothed (blur r, threshold .5). */
function largestSolid(m, W, H, R, smooth = 0) {
  const c = components(m, W, H); const big = c.comps[0];
  let s = solid(c.lab, big.id, W, H, big);
  if (smooth) { const f = new Float32Array(W * H); for (let p = 0; p < W * H; p++) f[p] = s[p]; const b = blur(f, W, H, smooth); s = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) s[p] = b[p] > 0.5 ? 1 : 0; }
  return s;
}

async function activeColour(key, o) {
  const img = await load(o.file); const { data, W, H } = img;
  const bg = rowGround(img); const dist = distance(img, bg); const THR = 30;
  const mask = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) mask[p] = dist[p] > THR ? 1 : 0;
  const { lab, comps } = components(mask, W, H);
  // labels, leader lines and dots: every small component, grown 3 px; never part of a layer
  let labels = new Uint8Array(W * H); const small = new Set(comps.filter((c) => c.area < 3000).map((c) => c.id));
  for (let p = 0; p < W * H; p++) if (small.has(lab[p])) labels[p] = 1;
  labels = morph(labels, W, H, 3, true);
  const big = comps.filter((c) => c.area >= 15000);
  const pick = (y0, y1) => big.filter((c) => { const [, cy] = centre(c); return cy >= y0 && cy < y1; }).sort((a, b) => b.area - a.area)[0];
  const up = pick(0, 500), ins = pick(500, 700), out = pick(950, H);
  console.log(`${key}: upper ${up.x0}-${up.x1}x${up.y0}-${up.y1} · insole ${ins.x0}-${ins.x1}x${ins.y0}-${ins.y1} · outsole ${out.x0}-${out.x1}x${out.y0}-${out.y1}`);
  const L = {};
  // Upper: distance, or brighter than the ground (white trims), inside its box; close r 3; largest; holes filled
  { const R = grow(up, 16, W, H); let m = new Uint8Array(W * H);
    const core = new Uint8Array(W * H); for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) if (lab[y * W + x] === up.id) core[y * W + x] = 1;
    const near = morph(core, W, H, 6, true, R);
    for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) { const p = y * W + x; if (labels[p]) continue; if (core[p] || (near[p] && lumOf(data, p) > bgLum(bg, y) + 12)) m[p] = 1; }
    m = morph(morph(m, W, H, 3, true, R), W, H, 3, false, R);
    m = morph(morph(m, W, H, 2, false, R), W, H, 2, true, R);
    L.upper = layer(img, bg, dist, largestSolid(m, W, H, R), { thr: THR }); }
  // Insole: its component, holes filled, rim smoothed
  { const R = grow(ins, 12, W, H); let m = new Uint8Array(W * H);
    for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) { const p = y * W + x; if (!labels[p] && dist[p] > THR - 6 && lab[p] !== up.id) m[p] = 1; }
    m = morph(morph(m, W, H, 1, false, R), W, H, 1, true, R);
    L.insole = layer(img, bg, dist, largestSolid(m, W, H, R, 1), { thr: THR }); }
  // Outsole: drop the baked floor shadow (see above), largest piece, holes filled
  { const R = grow(out, 4, W, H); const m = new Uint8Array(W * H);
    for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) {
      const p = y * W + x; if (lab[p] !== out.id) continue;
      const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2], lum = (r + g + b) / 3, neutral = Math.abs(b - r) <= 5 && Math.abs(g - r) <= 5;
      if (o.sole === 'grey' ? lum > 186 : neutral && lum > 115) continue;
      m[p] = 1;
    }
    L.outsole = layer(img, bg, dist, largestSolid(m, W, H, R), { thr: THR }); }
  // Midsole: the white rule inside its band (between the insole and the outsole), other parts and labels excluded
  { const others = new Uint8Array(W * H);
    for (const n of ['upper', 'insole', 'outsole']) { const Lr = L[n]; for (let y = 0; y < Lr.h; y++) for (let x = 0; x < Lr.w; x++) if (Lr.rgba[(y * Lr.w + x) * 4 + 3] > 20) others[(y + Lr.y) * W + x + Lr.x] = 1; }
    const ex = morph(others, W, H, 6, true);
    const R = { x0: 120, x1: W - 120, y0: ins.y0 + 120, y1: out.y0 - 10 };
    let m = new Uint8Array(W * H);
    for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) { const p = y * W + x; if (labels[p] || ex[p]) continue; if (dist[p] > 16) m[p] = 1; }
    const RB = grow(R, 30, W, H);
    m = morph(morph(m, W, H, 2, false, RB), W, H, 2, true, RB); // drop specks first
    m = morph(morph(m, W, H, 24, true, RB), W, H, 24, false, RB); // bridge the white top between rim and wall
    L.midsole = layer(img, bg, dist, largestSolid(m, W, H, RB, 3), { thr: 16, mode: 'mask' }); }
  return L;
}

async function easeColour(key, o) {
  const img = await load(o.file); const { W, H } = img;
  const bg = rowGround(img, 20); const dist = distance(img, bg); const THR = 22;
  const mask = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) mask[p] = dist[p] > THR ? 1 : 0;
  const { lab, comps } = components(mask, W, H);
  const big = comps.filter((c) => c.area >= 30000 && c.y1 < 1340);
  const pick = (y0, y1) => big.filter((c) => { const [, cy] = centre(c); return cy >= y0 && cy < y1; }).sort((a, b) => b.area - a.area)[0];
  const parts = { upper: pick(0, 640), insole: pick(800, 1000), midsole: pick(1000, 1340) };
  const L = {};
  for (const [n, c] of Object.entries(parts)) {
    console.log(`${key}: ${n} ${c.x0}-${c.x1}x${c.y0}-${c.y1} (${c.area})`);
    L[n] = layer(img, bg, dist, solid(lab, c.id, W, H, c), { thr: THR });
  }
  // Outsole: the brand's plan drawing (outline + two pads, one layer, interior transparent), as Castle Grey's
  const O = { x0: 355, x1: 1222, y0: 1350, y1: 1712 };
  const om = new Uint8Array(W * H);
  for (let y = O.y0; y <= O.y1; y++) for (let x = O.x0; x <= O.x1; x++) if (dist[y * W + x] > THR) om[y * W + x] = 1;
  const oc = components(om, W, H);
  const bigO = oc.comps.filter((c) => c.area > 3000);
  const outline = bigO.reduce((a, c) => ((c.x1 - c.x0) * (c.y1 - c.y0) > (a.x1 - a.x0) * (a.y1 - a.y0) ? c : a));
  const lineMask = new Uint8Array(W * H); const padMask = new Uint8Array(W * H);
  for (let p = 0; p < W * H; p++) if (oc.lab[p] === outline.id) lineMask[p] = 1;
  for (const c of bigO.filter((c) => c !== outline)) { const s = solid(oc.lab, c.id, W, H, c); for (let p = 0; p < W * H; p++) if (s[p]) { padMask[p] = 1; lineMask[p] = 1; } }
  L.outsole = lineLayer(img, bg, dist, lineMask, padMask);
  return L;
}

async function colours() {
  await fs.mkdir(OUT, { recursive: true });
  const geomAll = JSON.parse(await fs.readFile(GEOM, 'utf8'));
  const sheetRows = [];
  for (const [key, o] of Object.entries(COLOURS)) {
    const L = o.series === 'active' ? await activeColour(key, o) : await easeColour(key, o);
    const base = geomAll[o.series];
    const order = NAMES;
    const prof = order.map((n) => profile(L[n], o.series === 'active' ? 1080 : 1600));
    const gaps = [0, 1, 2].map((k) => minGap(prof[k], prof[k + 1], o.series === 'active' ? 1080 : 1600));
    const g = { source: o.file, series: o.series, parts: {}, gaps };
    const scales = o.series === 'active' ? [['s', 0.65], ['m', 1.0]] : [['s', 0.45], ['m', 0.7]];
    for (const n of order) {
      const buf = await png(L[n]); const files = {};
      for (const [tag, sc] of scales) files[tag] = await exportScaled(buf, L[n].w, L[n].h, sc, `${key}-${n}-${tag}.webp`);
      g.parts[n] = { x: L[n].x, y: L[n].y, w: L[n].w, h: L[n].h, files };
      sheetRows.push({ buf, w: L[n].w, h: L[n].h, text: `${key} ${n}  ${L[n].w}×${L[n].h} at ${L[n].x},${L[n].y}` });
    }
    // the stack box for the exploded state: every part plus a margin (the series' own margins)
    const left = Math.min(...order.map((n) => L[n].x)), right = Math.max(...order.map((n) => L[n].x + L[n].w));
    const top = L.upper.y, bottom = L.outsole.y + L.outsole.h;
    const pad = o.series === 'active' ? 14 : 16;
    const fx = left - pad, fw = Math.ceil((right + pad - fx) / 2) * 2;
    g.frames = { E: { x: fx, y: top - pad, w: fw, h: Math.ceil((bottom + pad + (o.series === 'active' ? 6 : 0) - (top - pad)) / 2) * 2 } };
    const gap = o.series === 'active' ? 10 : base.states.gap;
    const C = [0]; for (let k = 0; k < 3; k++) C.push(C[k] + (gaps[k] - gap));
    g.states = { E: [0, 0, 0, 0], O: C.map((v) => Math.round(v / 2)), C };
    if (o.series === 'active') g.shadow = { x: L.outsole.x + 20, y: bottom - 14, w: L.outsole.w - 40, h: 28 };
    // where this upper sits against the base photo's upper (right edge = the heel, top = the collar)
    const bu = base.parts.upper;
    g.ringShift = [(L.upper.x + L.upper.w) - (bu.x + bu.w), L.upper.y - bu.y];
    console.log(`${key}: gaps ${gaps.join(' / ')} · frame E ${JSON.stringify(g.frames.E)} · ringShift ${g.ringShift} · -s ${order.reduce((s, n) => s + g.parts[n].files.s.kb, 0).toFixed(1)} KB · -m ${order.reduce((s, n) => s + g.parts[n].files.m.kb, 0).toFixed(1)} KB`);
    geomAll[key] = g;
  }
  await fs.writeFile(GEOM, JSON.stringify(geomAll, null, 1));
  // contact sheet: each part on sage, ember, char and a checkerboard
  const tile = 260, label = 26; const grounds = ['#c4d3ca', '#e2562a', '#13110f', null];
  const checker = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tile}" height="${tile}"><defs><pattern id="p" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff"/><rect width="10" height="10" fill="#ccc"/><rect x="10" y="10" width="10" height="10" fill="#ccc"/></pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>`)).png().toBuffer();
  const comp = []; let y = 10; const W = tile * 4 + 20;
  for (const r of sheetRows) {
    comp.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tile * 4}" height="${label}"><rect width="100%" height="100%" fill="#13110f"/><text x="8" y="18" font-family="Helvetica" font-size="15" fill="#fbfaf6">${r.text}</text></svg>`), left: 10, top: y }); y += label;
    const s = Math.min((tile - 16) / r.w, (tile - 16) / r.h); const small = await sharp(r.buf).resize(Math.round(r.w * s), Math.round(r.h * s)).png().toBuffer(); const m = await sharp(small).metadata();
    for (const [i, col] of grounds.entries()) {
      const base = col ? sharp({ create: { width: tile, height: tile, channels: 3, background: col } }) : sharp(checker);
      comp.push({ input: await base.composite([{ input: small, left: ((tile - m.width) / 2) | 0, top: ((tile - m.height) / 2) | 0 }]).png().toBuffer(), left: 10 + i * tile, top: y });
    }
    y += tile;
  }
  const SHEET2 = path.join(path.dirname(SHEET), 'colours-sheet.jpg');
  await sharp({ create: { width: W, height: y + 10, channels: 3, background: '#fbfaf6' } }).composite(comp).jpeg({ quality: 82 }).toFile(SHEET2);
  console.log('contact sheet', SHEET2);
}

export { load, rowGround, distance, components, solid, morph, blur, bboxOf, layer, lineLayer, profile, minGap, png, exportScaled };

async function main() {
await fs.mkdir(OUT, { recursive: true });
const A = await active();
layersActiveUpperW = A.geom.parts.upper.w;
const E = await ease();
const C = await crops();
const geom = { note: 'Generated by scripts/parts.mjs from source/assets/originals/products (DESIGN-DIRECTION §4 Teardown media). Source px.', active: A.geom, ease: E.geom, crops: C };
await fs.writeFile(GEOM, JSON.stringify(geom, null, 1));
await sheet(A, E);
const sum = (o) => Object.values(o).reduce((s, f) => s + f.kb, 0).toFixed(1);
for (const tag of ['s', 'm', 'l']) console.log(`active parts -${tag}: ${sum(Object.fromEntries(NAMES.map((n) => [n, A.geom.parts[n].files[tag]])))} KB per set of four`);
for (const tag of ['s', 'm']) console.log(`ease parts -${tag}: ${sum(Object.fromEntries(NAMES.map((n) => [n, E.geom.parts[n].files[tag]])))} KB per set of four`);
console.log('still', Object.values(A.geom.still).map((s) => `${s.width}w ${s.kb} KB`).join(' · '));
console.log('crops', Object.entries(C).map(([f, s]) => `${f} ${s.kb} KB`).join(' · '));
console.log('contact sheet', SHEET);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv.includes('--colours')) await colours(); else await main();
}
