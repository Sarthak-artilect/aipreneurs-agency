// Shopify port: sections/product-reviews.liquid (an app block, e.g. Judge.me or Shopify Product Reviews, renders
// into [data-reviews-list]). No reviews or ratings exist in public data (source/missing.md), so the preview shows
// the block's structure with an honest empty state: no stars, no counts, no invented quotes.
import { getProduct, escapeHtml, brand } from '../../lib/data.js';

export function render({ handle = 'medusa' } = {}) {
  const p = getProduct(handle);
  const t = escapeHtml(p?.title || '');
  return `
<section class="revs section" data-sky-follow aria-labelledby="revs-title">
  <div class="container revs__inner">
    <div class="revs__head" data-reveal>
      <p class="eyebrow">Reviews</p>
      <h2 class="h2" id="revs-title">Worn <span class="italic metal">by you</span></h2>
    </div>
    <div class="revs__body" data-reveal>
      <div class="revs__empty">
        <p class="revs__lead">No reviews yet.</p>
        <p class="revs__tag"><span class="needs-input">[customer reviews and photos — needs client export]</span></p>
        <p class="small revs__ask">Own a piece? Share how you wear it with us on
          <a class="link-underline" href="https://www.instagram.com/${brand.instagram}/" target="_blank" rel="noopener">Instagram @${brand.instagram} <span aria-hidden="true">↗</span></a>
          or <a class="link-underline" href="${brand.whatsapp.url}" target="_blank" rel="noopener">WhatsApp <span aria-hidden="true">↗</span></a>.</p>
      </div>
      <ul class="revs__list" role="list" data-reviews-list aria-label="Reviews of ${t}"></ul>
    </div>
  </div>
</section>`;
}
