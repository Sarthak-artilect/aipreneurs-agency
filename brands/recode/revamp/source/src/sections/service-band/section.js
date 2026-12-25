// Shopify port: sections/promise-band.liquid (text blocks; lines from shop policies). Home §5 row 11 (pattern: KK
// "Promise band"). Every line is a short form of the live policy pages: pages__shipping-policy.md (owner decision 2
// shipping rule, 3 to 20 days by ground courier, COD on most pin codes), policies__refund-policy.md (damaged,
// defective, expired or wrong items only, unboxing video; no exchange on opened products: the final-sale rule is
// shown, not hidden), pages__contact-us.md (support hours). Ends with the page's next step. Static.
import './section.css';
import { brand } from '../../lib/brand.js';
import { escapeHtml, linkAttrs, route, formatPrice, getProduct } from '../../lib/data.js';

const CELLS = [
  ['Shipping', brand.announcement, 'Ground courier across India, in 3 to 20 days. We do not currently ship internationally.', '/pages/shipping-policy'],
  ['Pay', 'Pay with Multiple Payment Options', 'COD service may not be available for certain pin codes.', '/pages/shipping-policy'],
  ['Returns', 'Only for damaged, defective, expired or wrong items', 'Returned unused and sealed, in their original packaging. Raise a complaint within 2 days of delivery, with a video made while unboxing. We will not exchange opened or used products.', '/policies/refund-policy'],
  ['Support', 'Monday to Friday, 10:00 AM to 05:00 PM', `${brand.contact.email} · Toll free ${brand.contact.tollFree}`, '/pages/contact-us'],
];

const nw = (s) => s.replace(/(05:00 PM|1800 419 4959)/g, '<span style="white-space:nowrap">$1</span>');

/** `page` names the events (home_end_shop, collection_end_shop). On the collection the ghost CTA goes back up to the
 *  shelf's filters instead of linking the page to itself. */
export function render({ page = 'home' } = {}) {
  const onShelf = page === 'collection';
  const vv = getProduct('recode-velvet-vibes-lip-crayon-1-5-g');
  return `<section class="svc section" aria-labelledby="svc-h">
  <div class="container">
    <h2 class="visually-hidden" id="svc-h">How we ship, take payment and handle returns</h2>
    <ul class="svc__grid" role="list">
      ${CELLS.map(([k, h, p, href]) => `<li class="svc__cell${k === 'Returns' || k === 'Support' ? ' svc__cell--wide' : ''}"><p class="t-label">${k}</p><p class="svc__h">${nw(escapeHtml(h))}</p><p class="svc__p">${nw(escapeHtml(p))}</p><a class="svc__a" ${linkAttrs(href)}>Read the policy</a></li>`).join('')}
    </ul>
    <div class="svc__end">
      <p class="svc__line t-h3">Start with today's shade.</p>
      <a class="btn btn--solid" href="${route('/products/recode-velvet-vibes-lip-crayon-1-5-g')}" data-track="${page}_end_shop">Shop Velvet Vibes · ${formatPrice(vv.price_min)}</a>
      ${onShelf ? `<a class="btn btn--ghost" href="#shelf-h" data-track="collection_end_top">Back to all lipsticks</a>`
        : `<a class="btn btn--ghost" ${linkAttrs('/collections/best-lipsticks')} data-track="home_end_lips">Shop all lips</a>`}
    </div>
  </div>
</section>`;
}
