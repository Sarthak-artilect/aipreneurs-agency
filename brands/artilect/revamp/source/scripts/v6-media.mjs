// v6 media (DIRECTION-v6 §3–5): resize only, never graded. Sources: site/public/media (the Next.js base).
// Run: node clients/artilect/preview/scripts/v6-media.mjs   → public/img/v6/<name>-960.webp and -1600.webp (1x / 2x)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const media = path.join(here, '../../../../site/public/media');
const out = path.join(here, '../public/img/v6');
fs.mkdirSync(out, { recursive: true });
const SRC = {
  'chicago-02': 'completed/chicago-02.jpg', // §3 PM site walk: counter, pendants, ceiling slats
  // §4 Green Thread (owner fix): one project per frame, none used elsewhere on the page; bright, daylit, planting / timber
  'gt-kimbo': 'projects/kimbo-cafe-al-zahia/hero.jpg',
  'gt-manchester': 'completed/manchester-01.jpg',
  'gt-pret': 'projects/pret-a-manger-al-jabriya/04.jpg',
  'gt-riyadh-park': 'renders/riyadh-park-interior.jpg',
  'gt-360-mall': 'projects/joe-the-juice-360-mall-kuwait/04.jpg',
  'gt-manhattan': 'projects/joe-the-juice-manhattan/hero.jpg',
  'rak': 'projects/joe-the-juice-ras-al-khaimah/hero.jpg', // §5 plates
  'pittsburgh': 'completed/pittsburgh-01.jpg',
  'salt-abha': 'completed/salt-abha-03.jpg',
  'makkah': 'projects/salt-makkah/hero.jpg',
  'aggreko': 'projects/aggreko-jebel-ali/hero.jpg',
};
for (const [name, rel] of Object.entries(SRC)) {
  for (const [w, q] of [[960, 72], [1600, 72]]) {
    const info = await sharp(path.join(media, rel)).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(path.join(out, `${name}-${w}.webp`));
    console.log(`${name}-${w}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
  }
}
