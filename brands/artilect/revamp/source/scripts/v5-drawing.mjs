// Line to Room, fix round 2 (DESIGN-DIRECTION v5 §1, §4.3): the Key café's coloured elevation turned into a drawing:
// Sobel edges of the studio's own elevation (Assets/24-10-25/section/right.jpg, crop only), as terracotta linework on cream.
// Wide crop (≈1.93:1) so the frame can start at full measure; the 60 % column (6:5) shows its centre, the window bay.
// Run: node clients/artilect/preview/scripts/v5-drawing.mjs
import sharp from 'sharp';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.join(here, '../../../../../01_Artilect-AI/Website/Assets/24-10-25/section/right.jpg');
const out = path.join(here, '../public/img/v5');
const S = 5647 / 1440; // original px per 1440-file px
const crop = { left: Math.round(259 * S), top: 0, width: Math.round(850 * S), height: Math.round(440 * S) };
const TERRA = [169, 71, 46], CREAM = [245, 237, 224];
for (const [w, q] of [[1920, 76], [960, 74]]) {
  const h = Math.round(w * crop.height / crop.width);
  const { data, info } = await sharp(src).extract(crop).resize(w, h, { kernel: 'lanczos3' }).greyscale().blur(w > 1000 ? 0.9 : 0.6).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, mag = new Float32Array(W * H);
  const px = (x, y) => data[Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))];
  let max = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const gx = -px(x - 1, y - 1) - 2 * px(x - 1, y) - px(x - 1, y + 1) + px(x + 1, y - 1) + 2 * px(x + 1, y) + px(x + 1, y + 1);
    const gy = -px(x - 1, y - 1) - 2 * px(x, y - 1) - px(x + 1, y - 1) + px(x - 1, y + 1) + 2 * px(x, y + 1) + px(x + 1, y + 1);
    const m = Math.hypot(gx, gy); mag[y * W + x] = m; if (m > max) max = m;
  }
  const sorted = Float32Array.from(mag).sort(), lo = sorted[Math.floor(sorted.length * 0.70)], hi = sorted[Math.floor(sorted.length * 0.985)];
  const rgb = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const a = Math.min(1, Math.max(0, (mag[i] - lo) / (hi - lo))) ** 0.8; // ink
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(CREAM[c] + (TERRA[c] - CREAM[c]) * a);
  }
  const res = await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: q, effort: 6 }).toFile(path.join(out, `drawing-key-lines-${w}.webp`));
  console.log(`drawing-key-lines-${w}.webp ${res.width}×${res.height} ${(res.size / 1024).toFixed(0)} KB`);
}
