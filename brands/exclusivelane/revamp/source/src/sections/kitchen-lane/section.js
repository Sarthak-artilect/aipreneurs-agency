// Shopify port: sections/lane-kitchen.liquid (signboard block + collection rail + "Which box is mine?" chip links).
// Home #6 (DESIGN-DIRECTION §5, §4.3; CRO-SPEC H4, H3): the KITCHEN lane on haldi.
//   Signboard KITCHEN (kinetic: widens to mid-screen, narrows as it leaves; lib/motion.js axisScrub).
//   Line, verbatim (collections.json spice-boxes): "Add rich vibes of traditional flavours to your cooking space and
//   make your spice storage organized and aesthetic."
//   "Which box is mine?" teaser: 6 · 7 · 9 · 12 compartments with counts (lib/curation.js COMPARTMENTS), each a deep link
//   into the collection's filter (?spices=9).
//   Rail of 8 spice boxes (lib/curation.js HOME_KITCHEN) with quick add; "Shop all 20 spice boxes". The best-seller's
//   card here uses another of its photos (KITCHEN_PICK), so the hero photo is not shown three times.
import { escapeHtml, route, linkAttrs, collectionPath, getProduct, cardItem, inStockCount, productsIn, fmtCount } from '../../lib/data.js';
import { kitchenLine } from '../../lib/brand.js';
import { HOME_KITCHEN, COMPARTMENTS, KITCHEN_PICK } from '../../lib/curation.js';
import { stallCard } from '../../lib/components/stall-card.js';
import { signboard } from '../../lib/components/signboard.js';
import { moreLink } from '../../lib/components/more-link.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { axisScrub, preloadNear } from '../../lib/motion.js';

export function render() {
  const live = collectionPath('spice-boxes');
  const href = route(live);
  const inStock = new Set(productsIn('spice-boxes').map((p) => p.handle));
  const counts = {};
  for (const [h, n] of Object.entries(COMPARTMENTS)) if (inStock.has(h)) counts[n] = (counts[n] || 0) + 1;
  const chips = Object.keys(counts).map(Number).sort((a, b) => a - b).map((n) => {
    const attrs = href !== null ? `href="${href}?spices=${n}"` : linkAttrs(live);
    return `<li><a class="chip" ${attrs} data-track="home_kitchen_chip" data-track-value="spices:${n}" aria-label="${n} compartments: ${counts[n]} ${counts[n] === 1 ? 'box' : 'boxes'}">${n} <span class="chip__n">${counts[n]} ${counts[n] === 1 ? 'box' : 'boxes'}</span></a></li>`;
  }).join('');
  const cards = HOME_KITCHEN.map(getProduct).filter((p) => p?.available).map((p) => cardItem(p, { pick: KITCHEN_PICK[p.handle] }));
  const n = fmtCount(inStockCount('spice-boxes'));
  return `<section class="chapter chapter--haldi chapter--wash kl" data-section="kitchen-lane" aria-labelledby="kl-h">
  <div class="container">
    ${signboard({ word: 'Kitchen', tint: 'haldi', id: 'kl-h' })}
    <div class="chapter__intro" data-reveal>
      <p class="t-lead chapter__line">${escapeHtml(kitchenLine)}</p>
      <div class="chapter__tools">${moreLink({ live, label: `Shop all ${n} spice boxes`, track: 'home_kitchen_all' })}${railArrows('spice boxes', 'kl-rail')}</div>
    </div>
    <div class="kl__chooser" data-reveal>
      <h3 class="kl__q">Which box is mine? <span class="kl__sub">How many spices?</span></h3>
      <ul class="kl__chips" role="list">${chips}</ul>
    </div>
  </div>
  <ul class="rail rail--page" id="kl-rail" role="list" data-reveal>${cards.map((c) => stallCard(c, { track: 'home_card_add' })).join('')}</ul>
</section>`;
}

export function mount(el) {
  preloadNear(el);
  axisScrub(el.querySelector('.board__word'), { axes: { wdth: [75, 125] }, peak: true });
  mountRailArrows(el, () => el.querySelector('#kl-rail'));
}
