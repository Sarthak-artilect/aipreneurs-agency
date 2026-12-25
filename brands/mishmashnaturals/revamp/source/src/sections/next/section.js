// Shopify port: sections/collection-next-step.liquid (settings: heading, a ladder anchor, a collection filter link, the
// contact phone, one priced product button).
// Collection 7 · Next step (DESIGN-DIRECTION §5 Collection row 7) · CRO C8. A marigold band: "Not sure which kit?" →
//   Block by Block (#ladder); "Explore Body care" (filters the grid in place, ?type=body); "Call us · Mon–Sat 10–6"
//   (tel:, brand.js contact); and the closing button "Shop the 5-piece kit · ₹1,998" (Natural Radiance, the bar's same
//   ask) with its proof beside it (★ 4.9 (310) verbatim; the shipping policy's free shipping and dispatch time).
//   The pair is a [data-cta-pair]: the sticky phone bar steps aside while it is on screen (one buy pair per screen).
// No motion beyond the reveal.
import { escapeHtml, keep, formatPrice, info, linkAttrs, categoryPath, categoryOf, NR } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ratingHtml } from '../../lib/card.js';
import { icon } from '../../lib/icons.js';
import { smoothScrollTo } from '../../lib/motion-core.js';

export function render() {
  const kit = info(NR);
  const body = categoryOf('body');
  return `<section class="cnext" data-section="next" aria-labelledby="cnext-h">
  <div class="container cnext__in">
    <div class="cnext__txt">
      <h2 class="t-h2 cnext__h" id="cnext-h">Not sure which kit?</h2>
      <ul class="cnext__links" role="list">
        <li><a class="cnext__a" href="#ladder" data-ladder-jump data-track="collection_next_ladder"><span class="cnext__ic" aria-hidden="true">${icon.sparkle()}</span><span>Compare the kits, block by block</span><span class="cnext__go" aria-hidden="true">↑</span></a></li>
        <li><a class="cnext__a" ${linkAttrs(`${categoryPath('body')}#shop`)} data-track="collection_next_body"><span class="cnext__ic" aria-hidden="true">${icon.sparkle()}</span><span>Explore ${escapeHtml(body.label)} · <span class="num">${body.count}</span></span><span class="cnext__go" aria-hidden="true">${icon.chevron()}</span></a></li>
        <li><a class="cnext__a" href="${brand.contact.tel}" data-track="collection_call"><span class="cnext__ic" aria-hidden="true">${icon.phone()}</span><span>Call us · ${escapeHtml(brand.contact.hoursShort)}</span><span class="cnext__go" aria-hidden="true">${icon.chevron()}</span></a></li>
      </ul>
    </div>
    <div class="cnext__pair" data-cta-pair>
      <a class="btn btn--solid cnext__cta" ${linkAttrs(kit.path)} data-track="collection_close_kit"><span>Shop the 5-piece kit · <span class="num">${formatPrice(kit.price)}</span></span></a>
      <p class="cnext__proof"><span class="nw"><span class="t-rating">${ratingHtml(kit.rating)}</span> ${escapeHtml(kit.name)} ·</span> <span class="nw">Free shipping within India ·</span> <span class="nw">${keep('Usually dispatched in 1–2 business days')}</span></p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // "Compare the kits": a smooth jump back up to Block by Block
  el.querySelector('[data-ladder-jump]')?.addEventListener('click', (e) => {
    const t = document.getElementById('ladder');
    if (!t) return;
    e.preventDefault();
    smoothScrollTo(t, { offset: -8 });
  });
}
