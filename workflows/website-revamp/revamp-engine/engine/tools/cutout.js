// Cut a product out of a studio shot on white: flood-fill near-white from the borders, feather the edge, trim, WebP with alpha.
// Usage: node engine/tools/cutout.js <src.png> <out.webp> [--height 900] [--threshold 228] [--chroma 14] [--step 4] [--keep 0.01]. Background removal only, never regenerate the product.
// --chroma N: a pixel is background only if max-min of RGB <= N (keeps pastel packs that are brighter than the threshold).
// --step N: the fill only crosses to a neighbour whose RGB differs by <= N per channel (stops at the pack's edge; white products on grey).
import sharp from 'sharp';
const args = process.argv.slice(2); const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? +args[i + 1] : d; };
const [src, out] = args;
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info; const N = W * H;
const probe = data;
const lum = (i) => { const o = i * 4; return Math.min(probe[o], probe[o + 1], probe[o + 2]); };
const C = flag('chroma', 255), S = flag('step', 255);
const chroma = (i) => { const o = i * 4; return Math.max(probe[o], probe[o + 1], probe[o + 2]) - Math.min(probe[o], probe[o + 1], probe[o + 2]); };
const near = (i, j) => { const a = i * 4, b = j * 4; return Math.abs(probe[a] - probe[b]) <= S && Math.abs(probe[a + 1] - probe[b + 1]) <= S && Math.abs(probe[a + 2] - probe[b + 2]) <= S; };
const isBg = (j, from = -1) => lum(j) > T && chroma(j) <= C && (from < 0 || near(from, j));
const bg = new Uint8Array(N); const q = new Int32Array(N); let h = 0, t = 0;
const T = flag('threshold', 228); // near-white threshold
for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { const i = y * W + x; if (!bg[i] && isBg(i)) { bg[i] = 1; q[t++] = i; } }
for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { const i = y * W + x; if (!bg[i] && isBg(i)) { bg[i] = 1; q[t++] = i; } }
while (h < t) { const i = q[h++]; const x = i % W, y = (i / W) | 0;
  for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) if (j >= 0 && !bg[j] && isBg(j, i)) { bg[j] = 1; q[t++] = j; } }
for (let i = 0; i < N; i++) if (bg[i]) data[i * 4 + 3] = 0;
// 1-px feather: background pixels touching the object get partial alpha from their darkness
for (let i = 0; i < N; i++) if (bg[i]) { const x = i % W; const near = (x > 0 && !bg[i - 1]) || (x < W - 1 && !bg[i + 1]) || (i >= W && !bg[i - W]) || (i < N - W && !bg[i + W]);
  if (near) data[i * 4 + 3] = Math.max(0, Math.min(255, (255 - lum(i)) * 6)); }
// --keep F: drop opaque islands smaller than F x the largest one (specks left on the backdrop, which also stop the trim).
const KEEP = flag('keep', 0);
if (KEEP > 0) {
  const lab = new Int32Array(N).fill(-1); const sizes = [];
  for (let s0 = 0; s0 < N; s0++) {
    if (lab[s0] >= 0 || data[s0 * 4 + 3] === 0) continue;
    const id = sizes.length; let qh = 0, qt = 0; q[qt++] = s0; lab[s0] = id;
    while (qh < qt) { const i = q[qh++]; const x = i % W, y = (i / W) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) if (j >= 0 && lab[j] < 0 && data[j * 4 + 3] > 0) { lab[j] = id; q[qt++] = j; } }
    sizes.push(qt);
  }
  const min = Math.max(...sizes, 0) * KEEP;
  for (let i = 0; i < N; i++) if (lab[i] >= 0 && sizes[lab[i]] < min) data[i * 4 + 3] = 0;
}
const res = await sharp(data, { raw: info }).trim({ threshold: 1 }).resize({ height: flag('height', 900), withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(out);
// One JSON line: the trim box in source pixels, so callers can map rectangles (e.g. a label) from the source to the cut-out.
console.log(JSON.stringify({ out, width: res.width, height: res.height, srcWidth: W, srcHeight: H, trimLeft: -(res.trimOffsetLeft || 0), trimTop: -(res.trimOffsetTop || 0) }));
