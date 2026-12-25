// Shopify port: sections/pdp-reviews.liquid (rating summary from the review app's metafields; quote blocks filled
// from the client's export). Platform port: MEDIA_SLIDER "What real OWNers have to say" + REELS_SLIDER "Real Feedback".
// DESIGN-DIRECTION §5 product row 9 (audit P-10; V2-PLAN §3 "Reviews block"). Summary verbatim from products.json
// (rating, review_count, units_sold_label); the rating and count are the same as the 500 g pack's (missing.md: one
// shared pool). Review text, photos, the "verified" flag and the Real Feedback reels load client-side on the live site
// and were not captured: nothing is written here; the open item sits in the footer's needs list. "Write a review" →
// toast (no review app in the preview); "Read all" opens the live page.
import { escapeHtml, LIVE_ORIGIN } from '../../lib/data.js';
import { product, titles } from '../../lib/pdp.js';
import { pdpHead, titleLines } from '../../lib/pdp-ui.js';
import { toast } from '../../lib/ui.js';

export function render() {
  const p = product();
  const count = Number(p.review_count).toLocaleString('en-IN');
  return `
<section class="psec prev" id="reviews" aria-labelledby="rev-h" tabindex="-1">
  <div class="container">
    ${pdpHead('rev-h', 'Reviews', titleLines(titles.reviews))}
    <div class="prev__sum">
      <dl><dt class="t-eyebrow">Rating</dt><dd class="prev__big t-num"><span aria-hidden="true">★</span>${escapeHtml(p.rating)}<span class="visually-hidden"> out of 5</span></dd></dl>
      <dl><dt class="t-eyebrow">Reviews</dt><dd class="prev__big t-num">${count}</dd></dl>
      <dl><dt class="t-eyebrow">Sold</dt><dd class="prev__big t-num">${escapeHtml(p.units_sold_label)}<small> units</small></dd></dl>
      <div class="prev__act">
        <a class="btn btn--solid" href="${escapeHtml(`${LIVE_ORIGIN}/product/${p.handle}`)}" target="_blank" rel="noopener" data-track="pdp_read_reviews">Read all ${count} reviews<span class="visually-hidden"> (opens the live site)</span></a>
        <button class="btn btn--ghost" type="button" data-write-review data-track="pdp_write_review">Write a review</button>
      </div>
    </div>
    <p class="prev__note t-mono">Same rating and review count as the 500g pack. Review text and photos come from the brand's export.</p>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-write-review]')?.addEventListener('click', () => toast('Reviews are collected on the live store, not in this preview'));
}
