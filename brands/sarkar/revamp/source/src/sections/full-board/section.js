// Shopify port: sections/featured-product.liquid (product = the-legacy-set-4-20&nbsp;ml; richtext lead).
// DESIGN-DIRECTION §5 home #4 "full-board": The Legacy Set (4 × 20ml) as the trial entry, on a stone surface.
// Copy verbatim from products.json description_text (crawl 26 Nov): "Four signatures. One legacy. The whole of Sarkar, in one box." /
// "From refreshing mornings to unforgettable nights, this luxury perfume gift set captures every side of you in one collection.". The box line
// "REGAL · NOBLE · ORION · THRONE" is printed on the box (the-legacy-set-4-20ml-1.webp). The tester offer stays in source/missing.md + PITCH.md, not on the page.
import './section.css';
import { escapeHtml, getProduct, img, lqipStyle, linkAttrs, priceBlock } from '../../lib/data.js';

const HANDLE = 'the-legacy-set-4-20ml';
const BOX_ORDER = ['regal', 'noble', 'orion', 'throne'];

/** `label` replaces the eyebrow (product page: "Not sure yet? Try all four", §5 product #8). */
export function render({ label = 'The full board · All four pieces, 20 ml each' } = {}) {
  const p = getProduct(HANDLE);
  if (!p) return '';
  const file = 'the-legacy-set-4-20ml-1.webp';
  return `<section class="fullb" id="full-board" data-square="stone" aria-labelledby="fullb-title">
  <div class="fullb__inner container">
    <a class="fullb__media media" ${linkAttrs(`/products/${HANDLE}`)} data-carry${lqipStyle(file)} data-reveal>
      <img data-carry-img src="${img(file)}" width="1200" height="1200" loading="lazy" decoding="async"
        sizes="(min-width: 1024px) 50vw, 100vw" alt="${escapeHtml(p.title)}: premium leather textured case marked SARKAR with four 20ml chess-king bottles, Regal, Noble, Orion and Throne">
    </a>
    <div class="fullb__body" data-reveal-group="90">
      <p class="t-label" data-reveal>${escapeHtml(label)}</p>
      <h2 class="fullb__title t-h2" id="fullb-title" data-reveal>${escapeHtml(p.title)}</h2>
      <p class="fullb__lead t-lead" data-reveal>Four signatures. One legacy. The whole of Sarkar, in one box.</p>
      <p class="t-body t-soft t-measure" data-reveal>From refreshing mornings to unforgettable nights, this luxury perfume gift set captures every side of you in one collection.</p>
      <ul class="fullb__box" role="list" aria-label="On the box" data-reveal>
        ${BOX_ORDER.map((k) => `<li data-piece="${k}"><span class="pdot" aria-hidden="true"></span>${k.toUpperCase()}</li>`).join('')}
      </ul>
      <div class="fullb__buy" data-reveal>
        ${priceBlock(p, { size: 'lg' })}
        <button class="btn btn--solid fullb__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
      </div>
    </div>
  </div>
</section>`;
}
