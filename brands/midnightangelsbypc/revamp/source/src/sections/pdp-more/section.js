// Shopify port: sections/related-products.liquid (the product's line collection, minus itself).
// Product §11 More Slay sets (CRO P17 + "never a dead end"): the other 15 Tshirt PJs by PC sets at ₹1,799
// (collections.json tshirt-pjs-by-pc, store order), each the one store card (lib/card.js: print window §4.3, quick add
// "+" → size sheet → bag; events pdp_pairs_quick / pdp_pairs_add), then two next-step tiles: "All 77 sets for her"
// (the built collection page) and the line's own collection. Phone: native snap rail, the centred card opens its print
// window; desktop: 4 across with arrows. Card → PDP View Transition from base.css.
import { productsIn, countOf, linkAttrs, route } from '../../lib/data.js';
import { storeCard } from '../../lib/card.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { HANDLE } from '../../lib/pdp.js';

export function render() {
  const others = productsIn('tshirt-pjs-by-pc').filter((p) => p.handle !== HANDLE);
  const forHer = route('/collections/all-sleepwear-women');
  return `<section class="pdp-more section chapter" data-section="pdp-more" data-chapter="slay" aria-labelledby="pdp-more-h">
  <div class="container">
    <div class="pdp-more__head">
      <p class="t-eyebrow">Same line, other prints</p>
      <h2 class="t-h2" id="pdp-more-h">More Slay sets · <span class="t-num">${others.length}</span></h2>
    </div>
    <div class="hrail-wrap">${railArrows('more T-shirt PJs', 'more-rail')}
      <ul class="hrail" id="more-rail" role="list" data-rail aria-label="More T-shirt PJs">
        ${others.map((p) => storeCard(p.handle, { track: 'pdp_pairs_add', cls: 'hrail__card', reveal: false })).join('')}
        <li class="hrail__end"><a class="hrail__endlink" ${forHer ? `href="${forHer}"` : linkAttrs('/collections/all-sleepwear-women')} data-track="pdp_next" data-track-value="all-sleepwear-women"><span class="hrail__endn t-num">${countOf('all-sleepwear-women')}</span>All sets for her <span aria-hidden="true">→</span></a></li>
      </ul>
    </div>
    <div class="pdp-more__next">
      <a class="btn btn--outline" ${forHer ? `href="${forHer}"` : linkAttrs('/collections/all-sleepwear-women')} data-track="pdp_next" data-track-value="all-sleepwear-women">Shop all sleepwear for her · <span class="t-num">${countOf('all-sleepwear-women')}</span></a>
      <a class="pdp-more__line link-underline" ${linkAttrs('/collections/tshirt-pjs-by-pc')} data-track="pdp_next" data-track-value="tshirt-pjs-by-pc">All Tshirt PJs by PC · <span class="t-num">${countOf('tshirt-pjs-by-pc')}</span></a>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  mountRailArrows(el.querySelector('.hrail-wrap'), () => el.querySelector('[data-rail]'));
}
