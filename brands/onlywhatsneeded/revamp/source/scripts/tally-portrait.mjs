// Tally portrait (home-image-19, 2000 x 2000), fix round 3: the original has a flat white top and a flat lavender
// (#C6D0EB) block from the shoulders down, which read as a hard seam. Same 4:5 crop as before; the flat lavender backdrop
// (flood-filled from the frame edges, so the shirt and skin are never touched) is shifted to the white of the top half,
// with a soft ramp on its anti-aliased edge. Backdrop recolour only: the person is the brand's own pixels, nothing generated.
// Also re-paints the image's own headline band white (x >= 715, y < 640) as scripts/cutouts.mjs did.
// Run: node clients/onlywhatsneeded/preview/scripts/tally-portrait.mjs (from the brand folder; needs source/assets/originals).
import sharp from 'sharp';
import { statSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.resolve(here, '../../source/assets/originals/brand/home-image-19.png');
const out = path.resolve(here, '../public/img');
const box = { left: 150, top: 225, width: 1000, height: 1250 };
const L = [198, 208, 235], NEAR = 18, FAR = 70; // full shift within NEAR of the lavender, none beyond FAR

const mask = await sharp({ create: { width: 1150 - 715, height: 640 - 225, channels: 3, background: '#ffffff' } }).png().toBuffer();
const flat = await sharp(src).removeAlpha().extract(box).composite([{ input: mask, left: 715 - box.left, top: 0 }]).raw().toBuffer({ resolveWithObject: true });
const { data, info } = flat; const W = info.width, H = info.height, N = W * H;
const dist = (i) => Math.hypot(data[i * 3] - L[0], data[i * 3 + 1] - L[1], data[i * 3 + 2] - L[2]);
const seen = new Uint8Array(N), q = new Int32Array(N); let h = 0, t = 0;
for (let x = 0; x < W; x++) for (const y of [0, H - 1]) { const i = y * W + x; if (!seen[i] && dist(i) < NEAR) { seen[i] = 1; q[t++] = i; } }
for (let y = 0; y < H; y++) for (const x of [0, W - 1]) { const i = y * W + x; if (!seen[i] && dist(i) < NEAR) { seen[i] = 1; q[t++] = i; } }
let n = 0;
while (h < t) {
  const i = q[h++], d = dist(i), k = d <= NEAR ? 1 : Math.max(0, 1 - (d - NEAR) / (FAR - NEAR));
  for (let c = 0; c < 3; c++) data[i * 3 + c] = Math.min(255, Math.round(data[i * 3 + c] + (255 - L[c]) * k));
  n++;
  if (d > NEAR) continue; // edge pixels are shifted but do not spread the fill further
  const x = i % W, y = (i / W) | 0;
  for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
    if (j < 0 || seen[j] || dist(j) >= FAR) continue;
    seen[j] = 1; q[t++] = j;
  }
}
// Second pass: small pockets of the flat backdrop the fill cannot reach (between the neck and the collar).
for (let i = 0; i < N; i++) {
  if (seen[i]) continue;
  const d = dist(i); if (d >= 30) continue;
  for (let c = 0; c < 3; c++) data[i * 3 + c] = Math.min(255, Math.round(data[i * 3 + c] + (255 - L[c]) * (1 - d / 30)));
  n++;
}
console.log(`recoloured ${n} backdrop px`);
for (const w of [360, 720]) {
  const file = path.join(out, `home-image-19-crop-${w}.webp`);
  const i = await sharp(data, { raw: info }).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(file);
  console.log(`${path.basename(file)}  ${i.width}x${i.height}  ${(statSync(file).size / 1024).toFixed(1)} KB`);
}
