// The line-up pouches (DESIGN-DIRECTION §4.5): the three strip pouches keyed off their shot cyan, so they stand on the
// one flat --flow surface with no tile edges. Same scale (pouch width = OUT_W) and the same cut line (pouch top + K × width),
// which sits above every badge row (Pro "RELIEF UPTO 10 HOURS", classic "08 HOURS", Junior badges): the band's bottom edge
// takes the cut. Background removal only; the pouch art is never altered.
// Run: node clients/pureflow/preview/scripts/lineup-cutouts.mjs   (then scripts/lqip.mjs)
import sharp from 'sharp';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(here, '../../source/assets/web/products');
const OUT = path.join(here, '../public/img');
const K = 0.66; // visible height / pouch width: PURE FLOW and the name line; every badge row is below it
const OUT_W = [600, 320];
const files = ['pureflow-nasal-strips-10', 'pureflow-nasal-strips-classic-1', 'pureflow-junior-nasal-strips-1'];

for (const stem of files) {
  const { data, info } = await sharp(path.join(SRC, `${stem}.webp`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info; const N = W * H;
  // Backdrop colour: the bottom corners and the right-top corner (the classic shot has a badge top-left).
  const pts = [[8, H - 8], [W - 8, H - 8], [W - 8, 8], [W / 2, H - 8]].map(([x, y]) => (Math.round(y) * W + Math.round(x)) * 4);
  const bg = [0, 1, 2].map((c) => pts.reduce((s, o) => s + data[o + c], 0) / pts.length);
  const dist = (i) => { const o = i * 4; return Math.hypot(data[o] - bg[0], data[o + 1] - bg[1], data[o + 2] - bg[2]); };
  const step = (i, j) => { const a = i * 4, b = j * 4; return Math.abs(data[a] - data[b]) <= 14 && Math.abs(data[a + 1] - data[b + 1]) <= 14 && Math.abs(data[a + 2] - data[b + 2]) <= 14; };
  const T = 70;
  const isBg = new Uint8Array(N); const q = new Int32Array(N); let h = 0, t = 0;
  const seed = (i) => { if (!isBg[i] && dist(i) < T) { isBg[i] = 1; q[t++] = i; } };
  for (let x = 0; x < W; x++) { seed(x); seed((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { seed(y * W); seed(y * W + W - 1); }
  while (h < t) {
    const i = q[h++]; const x = i % W;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
      if (j < 0 || j >= N || isBg[j]) continue;
      if (dist(j) < T && step(i, j)) { isBg[j] = 1; q[t++] = j; }
    }
  }
  // Keep the largest opaque island (drops the classic shot's Shark Tank badge and specks).
  const lab = new Int32Array(N).fill(-1); let best = -1, bestN = 0;
  for (let s = 0; s < N; s++) {
    if (isBg[s] || lab[s] >= 0) continue;
    let qh = 0, qt = 0; q[qt++] = s; lab[s] = s;
    while (qh < qt) { const i = q[qh++]; const x = i % W;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < N && !isBg[j] && lab[j] < 0) { lab[j] = s; q[qt++] = j; } }
    if (qt > bestN) { bestN = qt; best = s; }
  }
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  for (let i = 0; i < N; i++) {
    const keep = lab[i] === best;
    if (!keep) { data[i * 4 + 3] = 0; continue; }
    const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  // Soft 1 px edge: kept pixels that touch the backdrop take partial alpha from their distance to the backdrop colour.
  for (let i = 0; i < N; i++) {
    if (lab[i] !== best) continue; const x = i % W;
    const edge = (x > 0 && lab[i - 1] !== best) || (x < W - 1 && lab[i + 1] !== best) || lab[i - W] !== best || lab[i + W] !== best;
    if (edge) data[i * 4 + 3] = Math.max(60, Math.min(255, Math.round(dist(i) / (T * 1.6) * 255)));
  }
  const pw = x1 - x0 + 1; const ch = Math.round(pw * K);
  for (const w of OUT_W) {
    const name = `${stem}-lineup${w === OUT_W[0] ? '' : `-w${w}`}.webp`;
    await sharp(data, { raw: info }).extract({ left: x0, top: y0, width: pw, height: ch }).resize({ width: w })
      .webp({ quality: 84, alphaQuality: 90 }).toFile(path.join(OUT, name));
    console.log(name, `pouch ${pw}px wide at x ${x0}, top ${y0}; cut at y ${y0 + ch} of ${H}`);
  }
}
