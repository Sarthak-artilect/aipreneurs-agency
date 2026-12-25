// Generates, for every photo in public/img (resized -480/-960 copies skipped):
//   src/lib/lqip.json    a 24 px blurred webp (base64), painted behind media while the photo loads
//   src/lib/grounds.json the photo's flat ground (DESIGN-DIRECTION §7 "flat-ground trick"): the mean colour of the
//                        top-left and bottom-left corner patches, and `badge: true` when the top-right corner differs
//                        clearly from that ground (the "AS SEEN ON TV" box on some pack shots), so cards can clip it.
// Run: node clients/<slug>/preview/scripts/lqip.mjs (re-run after copying new images).
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, '../public/img');
const out = {}, grounds = {};
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

async function patch(file, w, h, fx, fy, size = 0.04) {
  const s = Math.max(4, Math.round(Math.min(w, h) * size));
  const left = Math.min(w - s, Math.max(0, Math.round(w * fx - s / 2)));
  const top = Math.min(h - s, Math.max(0, Math.round(h * fy - s / 2)));
  const { data, info } = await sharp(file).extract({ left, top, width: s, height: s }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const sum = [0, 0, 0];
  for (let i = 0; i < data.length; i += info.channels) { sum[0] += data[i]; sum[1] += data[i + 1]; sum[2] += data[i + 2]; }
  const n = data.length / info.channels;
  return sum.map((v) => v / n);
}

for (const f of (await fs.readdir(dir)).sort()) {
  if (!/\.(webp|jpe?g|png)$/i.test(f) || /^(logo|favicon)/.test(f) || /-(480|960)\.webp$/.test(f)) continue;
  const file = path.join(dir, f);
  const buf = await sharp(file).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  out[f] = `data:image/webp;base64,${buf.toString('base64')}`;
  const { width: w, height: h } = await sharp(file).metadata();
  const tl = await patch(file, w, h, 0.03, 0.03);
  const bl = await patch(file, w, h, 0.03, 0.97);
  const ground = tl.map((v, i) => (v + bl[i]) / 2);
  const flat = dist(tl, bl) < 18; // a flat studio ground (pack shots), not a lifestyle photo or an infographic
  const tr = await patch(file, w, h, 0.89, 0.08, 0.05);
  grounds[f] = { ground: hex(ground), flat, badge: flat && dist(tr, ground) > 70 };
}
await fs.writeFile(path.join(here, '../src/lib/lqip.json'), JSON.stringify(out, null, 0));
await fs.writeFile(path.join(here, '../src/lib/grounds.json'), JSON.stringify(grounds, null, 0));
console.log(`lqip: ${Object.keys(out).length} images · grounds: ${Object.values(grounds).filter((g) => g.flat).length} flat, ${Object.values(grounds).filter((g) => g.badge).length} with a corner badge`);
