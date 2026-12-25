// WebP derivatives of the v3 room and project images (resize and crop only, ungraded: no sharpen, no colour change).
// Run after changing public/img/v3/*.jpg: node clients/artilect/preview/scripts/webp.mjs
import sharp from 'sharp';
import path from 'node:path';
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), '../public/img/v3');
const jobs = [
  ['key-arches', 2000, 64], ['pittsburgh-01', 1800, 72], ['pittsburgh-01', 1200, 68], ['pret-jabriya', 1800, 70], ['pret-jabriya', 1200, 66],
  ['pittsburgh', 1604, 74], ['streeterville', 1560, 68],
  ['work-lead', 2000, 72], ['work-lead', 1200, 70],
  ['work-makkah', 900, 74], ['work-riyadh', 960, 72], ['interior-second', 960, 72],
  ['manchester', 960, 72], ['salt-abha', 1400, 72], ['girish', 880, 74],
];
/* First-screen arches: 240×340, one crop per service */
const thumbs = [['key-arches', 1, 0.5], ['pittsburgh-01', 0, 0.5], ['pret-jabriya', 0, 0.5]];
let total = 0;
for (const [name, w, q] of jobs) {
  const info = await sharp(path.join(dir, `${name}.jpg`)).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(path.join(dir, `${name}-${w}.webp`));
  console.log(`${name}-${w}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
  total += info.size;
}
for (const [name, px, py] of thumbs) {
  const src = sharp(path.join(dir, `${name}.jpg`)), m = await src.metadata();
  const ch = m.height, cw = Math.round(ch * 240 / 340);
  const info = await src.extract({ left: Math.round((m.width - cw) * px), top: 0, width: cw, height: ch }).resize(240, 340).webp({ quality: 68, effort: 6 }).toFile(path.join(dir, `thumb-${name}.webp`));
  console.log(`thumb-${name}.webp ${(info.size / 1024).toFixed(0)} KB`);
  total += info.size;
}
console.log(`total ${(total / 1024).toFixed(0)} KB`);
