// Shopify port: sections/product-reviews.liquid (summary from the reviews app's product metafields; the Judge.me widget
// block renders the full list under it).
// Product #7 (DESIGN-DIRECTION §5; CRO-SPEC P4, P15): the product page's own review widget, verbatim. "67 reviews",
// bars 5 ★ 34 (51 %) · 4 ★ 33 (49 %) · 3–1 ★ 0, no average (the page shows none; client question 11), no stars per quote
// (the crawl carries none), no photos (none in source). Quotes: Preeti Singh, Aisha Khan, Riya Singh, Rishi Sharma,
// word for word (titles where the widget shows one). Not quoted: Blessy (a coupon mention). "Write a review" → toast.
// From 768 px a compact "Add to bag · ₹999" sits beside "Write a review" under the summary (fix round 2, CRO A1: the
// stretch from Buy now to the FAQ's button was 5.7 screens). It reads the buy block's quantity (data-qty-from) and its
// price follows it; event pdp_reviews_add_to_bag. Phones keep the sticky bar instead.
// Motion §4.9: the bars fill once in view (meterFill, 900 ms); quotes fade up. Reduced motion / no JS: filled, shown.
import { escapeHtml, fmtCount, getProduct, cardItem, formatPrice } from '../../lib/data.js';
import { REVIEW_COUNT, REVIEW_BARS, REVIEWS, HANDLE } from '../../lib/pdp.js';
import { addPayload } from '../../lib/components/stall-card.js';
import { meterFill } from '../../lib/motion.js';
import { toast } from '../../lib/ui.js';

export function render() {
  const p = getProduct(HANDLE);
  const bars = REVIEW_BARS.map((b) => `<li class="prv__bar">
        <span class="prv__stars">${b.stars} star</span>
        <span class="cmeter" style="--v:${b.pct / 100}" aria-hidden="true"><span class="cmeter__fill"></span></span>
        <span class="prv__n t-num">${b.pct}% (${b.n})</span>
      </li>`).join('');
  const quotes = REVIEWS.map((r) => `<li class="prv__q" data-reveal>
        <blockquote>${r.title ? `<p class="prv__t">${escapeHtml(r.title)}</p>` : ''}<p>${escapeHtml(r.text)}</p></blockquote>
        <p class="prv__by">${escapeHtml(r.name)}</p>
      </li>`).join('');
  return `<section class="prv section" id="reviews" data-section="pdp-reviews" aria-labelledby="prv-h" tabindex="-1">
  <div class="container prv__in">
    <div class="prv__sum">
      <p class="t-eyebrow">Customer reviews</p>
      <h2 id="prv-h">${fmtCount(REVIEW_COUNT)} reviews</h2>
      <p class="prv__line">34 five-star, 33 four-star</p>
      <ul class="prv__bars" role="list" aria-label="Reviews by star rating: 5 stars 34, 4 stars 33, 3 to 1 stars none">${bars}</ul>
      <div class="prv__acts">
        <button class="btn btn--solid prv__add" type="button" data-add="${addPayload(cardItem(p))}" data-qty-from="#pdp-qty" data-track="pdp_reviews_add_to_bag">Add to bag · <span class="btn__price" data-line-price>${formatPrice(p.price_min)}</span></button>
        <button class="btn btn--ghost prv__write" type="button" data-review data-track="pdp_review_write">Write a review</button>
      </div>
    </div>
    <ul class="prv__list" role="list" data-reveal-group="90">${quotes}</ul>
  </div>
</section>`;
}

export function mount(el) {
  meterFill(el);
  el.querySelector('[data-review]')?.addEventListener('click', () => toast('Writing a review is not part of this preview'));
}
