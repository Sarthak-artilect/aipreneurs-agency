// Shopify port: sections/product-reviews.liquid (the review app block; Judge.me on the live store).
// Product §9 Reviews (CRO P15): exactly what the live product page shows: "5 stars: 1 (100%)", "1 review", Roshini's
// review, verbatim (content/products__pretty-gangsta-tshirt-pjs-by-pc.md). No date (not in the crawl), nothing more.
// "Write a review" → toast (not in this preview). Quiet reveal below the fold. Layout: the shared .pdp-band
// (pdp-delivery/section.css), heading in columns 1–4, the card in 5–12.
import { escapeHtml } from '../../lib/data.js';
import { REVIEW } from '../../lib/pdp.js';
import { toast } from '../../lib/ui.js';

export function render() {
  const r = REVIEW;
  return `<section class="pdp-rev section" id="reviews" data-section="pdp-reviews" aria-labelledby="pdp-rev-h" tabindex="-1">
  <div class="container pdp-band">
    <div class="pdp-band__head pdp-rev__head">
      <p class="t-eyebrow">From the product page</p>
      <h2 class="t-h2" id="pdp-rev-h">Reviews</h2>
      <p class="pdp-rev__score"><span class="pdp-rev__stars" aria-hidden="true">★★★★★</span> <span class="t-num"><strong>${r.rating}</strong><span class="visually-hidden"> out of 5</span> · ${r.count} review</span></p>
    </div>
    <div class="pdp-band__body">
    <figure class="pdp-rev__card" data-reveal>
      <p class="pdp-rev__stars pdp-rev__stars--sm" aria-label="5 out of 5 stars">★★★★★</p>
      <blockquote>
        <p class="pdp-rev__title">${escapeHtml(r.title)}</p>
        <p class="pdp-rev__text">${escapeHtml(r.text)}</p>
      </blockquote>
      <figcaption class="pdp-rev__by"><span class="pdp-rev__av" aria-hidden="true">${escapeHtml(r.name[0])}</span>${escapeHtml(r.name)}</figcaption>
    </figure>
    <button class="btn btn--outline pdp-rev__write" type="button" data-write data-track="pdp_review_write">Write a review</button>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-write]').addEventListener('click', () => toast('Reviews are not part of this preview'));
}
