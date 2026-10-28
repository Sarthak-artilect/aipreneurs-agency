// Builds public/img/og.jpg (1200 x 630): the generated OG base (G7, no logo) + the real white wordmark (logo-11.svg,
// never edited) composited onto its clear left area. Run: node clients/<slug>/preview/scripts/og.mjs
// Alt (COPY.md Meta, G7) is set in vite.config.js as og:image:alt / twitter:image:alt.
import sharp from 'sharp';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const img = (f) => path.join(here, '../public/img', f);
const W = 560; // wordmark width; viewBox 1040.21 x 133.42
const H = Math.round((W * 133.42) / 1040.21);
const mark = await sharp(img('logo-11.svg'), { density: 300 }).resize(W, H).png().toBuffer();
await sharp(img('og-base.webp'))
  .resize(1200, 630, { fit: 'cover' })
  .composite([{ input: mark, left: 72, top: Math.round(630 * 0.42 - H / 2) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(img('og.jpg'));
console.log(`og: img/og.jpg 1200x630, wordmark ${W}x${H}`);
