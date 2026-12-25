// v5 media (DESIGN-DIRECTION §4.3, §4.9): Key render WebPs (resize only, ungraded) and the elevation bar grids.
// Run: node clients/artilect/preview/scripts/v5-media.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const v5 = path.join(here, '../public/img/v5');
for (const [w, q] of [[1920, 68], [960, 70]]) {
  const info = await sharp(path.join(v5, 'key-02-2880.jpg')).resize({ width: w }).webp({ quality: q, effort: 6 }).toFile(path.join(v5, `key-02-${w}.webp`));
  console.log(`key-02-${w}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
/* Drawing (fix round 1): the Key café's coloured drawing, Assets/24-10-25/section/right.jpg (5647 px), crop only, no grading */
for (const [w, q] of [[1600, 74], [800, 72]]) {
  const info = await sharp(path.join(here, '../../../../../01_Artilect-AI/Website/Assets/24-10-25/section/right.jpg')).extract({ left: 1647, top: 0, width: 2071, height: 1725 }).resize({ width: w }).webp({ quality: q, effort: 6 }).toFile(path.join(v5, `drawing-key-${w}.webp`));
  console.log(`drawing-key-${w}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
/* PM still: Joe & The Juice, Manchester (site/public/media/completed/manchester-02.jpg), 4:3 native, resize only */
for (const [w, q] of [[1600, 72], [800, 70]]) {
  const info = await sharp(path.join(v5, 'manchester-02.jpg')).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(path.join(v5, `manchester-02-${w}.webp`));
  console.log(`manchester-02-${w}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
