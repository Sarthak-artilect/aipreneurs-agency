// Shopify port: sections/product-when-to-wear.liquid (blocks: image, label, richtext; two per section).
// Product, under the highlights: "When to wear?" as a full-bleed pair, side by side on every width (the two uses at once,
// never a day/night flip). Copy verbatim from content/products__pureflow-nasal-strips.md ("When to wear?").
// Photos (fix round 2): no photo of the strip worn in sleep exists in source/ (open question in lib/brand.js), so
// "While Sleeping" shows the Pro strip itself on the brand's cyan (products/pureflow-nasal-strips-18.webp, the gallery's
// -18-gal crop above its infographic) instead of the Deep Sleep Pillow model, who wears no strip. "During Exercise": the
// athlete with the black Pro strip (products/pureflow-nasal-strips-16.webp, the widest cut above its benefit box,
// 700 px), shown at most 640 CSS px wide on cyan so it stays sharp: scripts/pdp-crops.mjs. Motion: quiet reveal
// (initReveals), the same on phones and desktop; reduced motion shows it at once.
import { escapeHtml, img, lqipStyle } from '../../lib/data.js';

const PAIR = [
  {
    file: 'pureflow-nasal-strips-18-gal', w: 1000, h: 625,
    alt: 'The PureFlow Pro strip, black, printed PURE and FLOW, on cyan',
    k: 'While Sleeping:', v: 'To reduce snoring, improve airflow, and enhance sleep quality.',
  },
  {
    file: 'pureflow-nasal-strips-16-wear', w: 700, h: 438,
    alt: 'An athlete wearing a black PureFlow Pro strip',
    k: 'During Exercise:', v: 'To boost oxygen intake and optimize athletic performance.',
  },
];

export function render() {
  return `
<section class="wear" id="wear" data-section="pdp-wear" aria-labelledby="wear-h">
  <div class="container wear__head">
    <h2 class="t-h3" id="wear-h">When to wear?</h2>
  </div>
  <ul class="wear__pair" role="list" data-reveal-group="120">
    ${PAIR.map((p) => `<li class="wear__item" data-reveal>
      <figure class="wear__fig">
        <div class="wear__img"${lqipStyle(`${p.file}-w640.webp`)}>
          <img src="${img(`${p.file}-w640.webp`)}" srcset="${img(`${p.file}-w640.webp`)} 640w, ${img(`${p.file}.webp`)} ${p.w}w" sizes="(min-width: 768px) 640px, 50vw" width="${p.w}" height="${p.h}" alt="${escapeHtml(p.alt)}" loading="lazy" decoding="async">
        </div>
        <figcaption class="wear__cap"><strong>${escapeHtml(p.k)}</strong> ${escapeHtml(p.v)}</figcaption>
      </figure>
    </li>`).join('')}
  </ul>
</section>`;
}
