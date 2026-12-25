// Shopify port: sections/product-reviews.liquid (rating summary from the product's review metafields; the Nector
// reviews app block renders in the .prev__app slot).
// Product §5 row 9. Rating summary only, verbatim "4.7" and "2708 Reviews" (source/content/products__strapless-butt-
// lifting-bodysuit.md, via lib/curation.js RATINGS). No review text, names, photos or star breakdown: none are in
// source/. The live number comes from the app on Shopify (the crawl screenshot already reads 2709, DESIGN-DIRECTION §6).
// "Nector" is the store's reviews app (source/navigation.json and pages.json link to #nector-reviews).
// The 5-segment bar is a picture of the same verbatim score (each segment filled to value - i).
// Sits in the evening part of the page (below the pdp-nine hinge), so it paints evening itself.
// Motion: the bar segments fill left to right once when the band enters (CSS transition, --t-slow, staggered);
// reduced motion and no-JS: filled from the start.
import { escapeHtml, client } from '../../lib/data.js';
import { ratingOf } from '../../lib/curation.js';
import { HANDLE } from '../pdp-main/section.js';

const bar = (value) => {
  const v = Number.parseFloat(value);
  return `<span class="prev__bar" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) =>
    `<span class="prev__seg" style="--f:${Math.max(0, Math.min(1, v - i))};--i:${i}"></span>`).join('')}</span>`;
};

export function render() {
  const r = ratingOf(HANDLE);
  const live = `${client.liveOrigin}/products/${HANDLE}#nector-reviews`;
  return `
<section class="prev section" id="reviews" data-scheme="evening" aria-labelledby="prev-h">
  <div class="container prev__inner">
    <div class="prev__sum" data-reveal>
      <p class="t-eyebrow">Reviews</p>
      <h2 class="prev__h" id="prev-h">Customer rating</h2>
      ${r ? `<p class="prev__score">
        <span class="prev__value" aria-hidden="true">${escapeHtml(r.value)}</span>
        <span class="prev__meta" aria-hidden="true">${bar(r.value)}<span class="prev__count"><span>out of 5</span><span class="prev__dot">·</span><span>${escapeHtml(r.count)} Reviews</span></span></span>
        <span class="visually-hidden">Rated ${escapeHtml(r.value)} out of 5, ${escapeHtml(r.count)} Reviews</span>
      </p>
      <p class="t-cite prev__src">Rating and count as shown on the live product page</p>` : ''}
    </div>

    <aside class="prev__app" aria-label="Full reviews" data-reveal>
      <p class="prev__applabel"><span class="prev__live" aria-hidden="true"></span>Reviews app · Nector</p>
      ${r ? `<a class="btn btn--solid prev__link" href="${live}" target="_blank" rel="noopener">Read all ${escapeHtml(r.count)} reviews<span class="visually-hidden"> on underneat.in (opens in a new tab)</span></a>` : ''}
      <p class="t-cite prev__note">The full reviews load here from Nector, the store’s reviews app, when this page runs on Shopify.</p>
    </aside>
  </div>
</section>`;
}

export function mount(el) {
  const barEl = el.querySelector('.prev__bar');
  if (!barEl || !('IntersectionObserver' in window)) return;
  el.classList.add('is-armed');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    el.classList.add('is-in');
    io.disconnect();
  }, { threshold: 0.35 });
  io.observe(barEl);
}
