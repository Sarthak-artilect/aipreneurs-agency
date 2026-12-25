// Luna night plates: packshot-only pieces (white studio ground) re-grounded on --luna-haze (#151821)
// so they sit inside the night sky instead of glaring as white boxes.
// The white ground is found by flood-fill from the frame edge (so silver highlights inside the piece stay),
// eroded 3 px and feathered ~7 px, then composited onto the flat haze with a synthetic soft contact shadow
// (the studio's own white/grey shadow is discarded). Output: public/img/<name>-luna.webp.
// Run: node clients/kritika-khurana-jewels/preview/scripts/luna-plates.mjs, then re-run scripts/lqip.mjs.
import sharp from 'sharp';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const src = path.join(here, '../../source/assets/web/products');
const out = path.join(here, '../public/img');
// grow: how far the ground may eat into its drop shadow (min grey value, max local gradient). Ondre C's polished side
// is nearly as smooth as its shadow, so it gets a stricter limit. seeds: ground visible through the ring's opening.
// hole: traced polygon of floor seen through the ring's opening (always ground).
// floor: the piece's traced base outline (x, y in source px). Everything below it is studio floor + shadow, so the
// soft contact shadow, which has no hard edge for the flood fill to stop at, can never survive as a white halo.
const FILES = [
  { f: 'ondre-a-1.webp', grow: { v: 170, g: 5 },
    floor: [[0, 1500], [215, 1500], [225, 1530], [260, 1553], [330, 1562], [450, 1558], [600, 1553], [700, 1562], [780, 1573], [860, 1583], [920, 1572], [960, 1528], [992, 1470], [1333, 1470]] },
  { f: 'ondre-b-1.webp', grow: { v: 170, g: 5 },
    floor: [[0, 1640], [335, 1640], [345, 1663], [380, 1674], [600, 1675], [640, 1688], [680, 1716], [800, 1726], [900, 1732], [960, 1722], [990, 1698], [1004, 1650], [1014, 1600], [1333, 1600]] },
  { f: 'ondre-c-1.webp', grow: { v: 224, g: 2.5 }, seeds: [[667, 1000]],
    hole: [[455, 922], [560, 924], [640, 942], [700, 962], [760, 994], [800, 1040], [700, 1050], [455, 1050]],
    floor: [[0, 1250], [160, 1250], [200, 1338], [250, 1392], [300, 1425], [400, 1463], [500, 1484], [600, 1493], [700, 1493], [800, 1484], [900, 1467], [1000, 1434], [1050, 1400], [1100, 1340], [1140, 1270], [1333, 1270]] },
];
const PLATE = [0x15, 0x18, 0x21];
const ERODE = 3; // px the piece is eroded before feathering
const FEATHER = 3.2; // blur sigma on the alpha edge (~7 px visible feather)

const inPoly = (poly, x, y) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
/** Square dilation of a 0/255 mask by r px (separable max filter). */
function dilate(m, w, h, r) {
  const a = new Uint8Array(w * h), b = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = 0; for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r) && !v; k++) v = m[y * w + k];
    a[y * w + x] = v;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = 0; for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r) && !v; k++) v = a[k * w + x];
    b[y * w + x] = v;
  }
  return b;
}

for (const { f, grow: growOn, seeds = [], floor, hole } of FILES) {
  const { data, info } = await sharp(path.join(src, f)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const isBg = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) > 238;
  const mask = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
  for (const [sx, sy] of seeds) stack.push(sy * w + sx);
  while (stack.length) {
    const p = stack.pop();
    if (mask[p] || !isBg(p)) continue;
    mask[p] = 255;
    const x = p % w, y = (p / w) | 0;
    if (x > 0) stack.push(p - 1); if (x < w - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - w); if (y < h - 1) stack.push(p + w);
  }
  // Grow the ground into its soft drop shadow: lighter pixels whose local gradient is low (shadows are smooth;
  // the piece's own edges are sharp, so growth stops at the outline).
  const blur = await sharp(data, { raw: { width: w, height: h, channels: 3 } }).greyscale().blur(1.5).extractChannel(0).raw().toBuffer();
  const grad = (p) => { const x = p % w; const y = (p / w) | 0;
    if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1) return 0;
    return Math.max(Math.abs(blur[p + 1] - blur[p - 1]), Math.abs(blur[p + w] - blur[p - w])); };
  const grow = [];
  if (growOn) for (let p = 0; p < w * h; p++) if (mask[p]) grow.push(p);
  while (grow.length) {
    const p = grow.pop();
    const x = p % w;
    for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) {
      if (q < 0 || q >= w * h || mask[q]) continue;
      if (blur[q] > growOn.v && grad(q) < growOn.g) { mask[q] = 255; grow.push(q); }
    }
  }
  // The studio frame often has a 1-3 px darker edge: always treat a 4 px frame as ground.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x < 4 || y < 4 || x >= w - 4 || y >= h - 4) mask[y * w + x] = 255;
  // Feathered matte (piece alpha = not ground): erode the piece 3 px so no studio-white fringe survives at the
  // outline, then blur the alpha edge (~7 px) so the cut melts into the night plate.
  if (floor) for (let x = 0; x < w; x++) {
    const j = floor.findIndex(([fx]) => fx >= x);
    const [[ax, ay], [bx, by]] = j <= 0 ? [floor[0], floor[0]] : [floor[j - 1], floor[j]];
    const fy = bx === ax ? ay : ay + ((x - ax) / (bx - ax)) * (by - ay);
    for (let y = Math.max(0, Math.ceil(fy)); y < h; y++) mask[y * w + x] = 255;
  }
  if (hole) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inPoly(hole, x, y)) mask[y * w + x] = 255;
  const ground = dilate(mask, w, h, ERODE);
  const pieceA = Buffer.alloc(w * h);
  for (let p = 0; p < w * h; p++) pieceA[p] = ground[p] ? 0 : 255;
  const alpha = await sharp(pieceA, { raw: { width: w, height: h, channels: 1 } }).blur(FEATHER).extractChannel(0).raw().toBuffer();
  // Synthetic contact shadow: a soft dark ellipse under the piece's base (the studio's white shadow is discarded).
  let x0 = w, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!ground[y * w + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  const cx = (x0 + x1) / 2, rx = (x1 - x0) * 0.46, ry = Math.max(18, (x1 - x0) * 0.05), cy = y1 - ry * 0.2;
  // Gaussian falloff from the ellipse centre: densest right under the base, fading to nothing (no hard edge).
  const shadow = new Float32Array(w * h);
  for (let y = Math.max(0, Math.floor(cy - ry * 3)); y < Math.min(h, cy + ry * 3); y++)
    for (let x = Math.max(0, Math.floor(cx - rx * 1.6)); x < Math.min(w, cx + rx * 1.6); x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      shadow[y * w + x] = Math.exp(-d * 1.6);
    }
  const px = Buffer.alloc(w * h * 3);
  for (let p = 0; p < w * h; p++) {
    const a = alpha[p] / 255;
    const sh = 1 - shadow[p] * 0.7;
    for (let c = 0; c < 3; c++) {
      // Piece: a touch darker and crisper so chrome reads against the night plate.
      const v = Math.min(255, Math.max(0, (data[p * 3 + c] - 128) * 1.05 + 128) * 0.94);
      const g = PLATE[c] * sh;
      px[p * 3 + c] = Math.round(v * a + g * (1 - a));
    }
  }
  const name = f.replace(/\.webp$/, '-luna.webp');
  await sharp(px, { raw: { width: w, height: h, channels: 3 } }).webp({ quality: 82 }).toFile(path.join(out, name));
  console.log('plate', name, w, h);
}
