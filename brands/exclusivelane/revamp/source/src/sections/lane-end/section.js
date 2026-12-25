// Shopify port: sections/lane-end.liquid (two button settings + the trust snippet).
// Home #14 (DESIGN-DIRECTION §5, §4.9; CRO-SPEC H11): "End of the lane", the close. The dashed cyan lane line runs to
// "Shop spice boxes · from ₹999" (primary) and "Shop Best-Sellers"; "from 1342 reviews" (pages__reviews.md) and the trust
// strip sit beside the ask. A full-width jute band that runs into the footer (whose own copy of the strip is hidden on
// this page, so the four facts are not said twice in a row).
// Motion: the lane line draws to the button once, on entry (900 ms, ease in-out). Reduced motion: drawn.
import { escapeHtml, linkAttrs, collectionPath, productsIn, formatPrice } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { trustStrip } from '../../lib/components/trust.js';
import { gsap, prefersReduced } from '../../lib/motion.js';

export function render() {
  const from = formatPrice(Math.min(...productsIn('spice-boxes').map((p) => p.price_min)));
  return `<section class="le" data-section="lane-end" aria-labelledby="le-h">
  <div class="container le__in">
    <p class="t-eyebrow">End of the lane</p>
    <h2 class="le__h" id="le-h">Take a piece of the lane home.</h2>
    <div class="le__road">
      <span class="le__line" aria-hidden="true"></span>
      <div class="le__acts">
        <a class="btn btn--solid le__cta" ${linkAttrs(collectionPath('spice-boxes'))} data-track="home_end_shop">Shop spice boxes · from ${from}</a>
        <a class="btn btn--ghost" ${linkAttrs(collectionPath('best-sellers'))} data-track="home_end_best">Shop Best-Sellers</a>
      </div>
    </div>
    <div class="le__proof">
      <p class="le__count">${escapeHtml(brand.storeReviews)}</p>
      ${trustStrip({ cls: 'le__trust' })}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const line = el.querySelector('.le__line');
  if (!line || prefersReduced()) return;
  // One shot, and it always finishes: a fast scroll past the band must not leave the line half drawn.
  gsap.fromTo(line, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power2.inOut',
    scrollTrigger: { trigger: el.querySelector('.le__road'), start: 'top 85%', once: true } });
}
