// Shopify port: sections/bundle-offers.liquid (blocks: a bundle product + the products it replaces, for the computed
// difference; an offer block with its code, terms and page link).
// Collection 6 · Pouch bundles + the Buy 1 Get 1 offer (DESIGN-DIRECTION §5 Collection row 6) · CRO C7.
//   Eyebrow "With their name pouch"; H2 "A pouch as unique as your little one!" (verbatim, products__personalized-
//   pouch.md); the name note "*Our team will call you for name confirmation" (verbatim, same file).
//   Two bundles, each shown as its own sum: the kit + the Personalized Pouch = the set, with the computed difference
//   (products.json prices):
//     Kids Makeup Set with Personalised Pouch ₹2,499 = ₹48 less than Natural Radiance (₹1,998) and the pouch (₹549)
//       bought separately, named by product (fix round 1); the page never says Natural Radiance comes with a pouch;
//     Sunshine Glow Makeup with Pouch ₹1,999 = ₹249 less than Sunshine Glow Makeup Combo (₹1,699) + the pouch (₹549):
//       the same four pieces (both Net Quantity lines) plus "Personalized Name Pouch – 1 unit".
//   Rating verbatim, price + compare-at + % off, a ghost "Add · ₹2,499" (collection_bundle_add), the policy line.
//   "Buy 1 Get 1 Free" as ONE offer block, never as cards (offer SKUs are never products, missing.md note 1), scoped
//   to what pages__buy1-get1.md lists (fix round 1, facts): "Buy 1 Get 1 FREE • Code b1g1 auto-applied" and its "13
//   products", which are offer copies of single makeup pieces and body care at ₹575–₹699 (no kits, duos, trios, pouch or
//   travel kit). So the block says "On the 13 products listed on the offer page", never "any". Terms and dates: needs
//   client input (one short tag; open question 17 asks whether it applies to the regular SKUs). The brand's own offer
//   page, marked ↗ (collection_offer_b1g1).
// No motion beyond the reveal (an offer never moves).
import { escapeHtml, formatPrice, img, info, addPayload, productLink, liveAttrs, liveMark, needsInput, POUCH_SET, NR, POUCH } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ratingHtml, priceHtml } from '../../lib/card.js';
import { policyLine } from '../../lib/shell.js';
/** = lib/pouch.js POUCH_SRC (the pouch cut-out). Not imported: that module (trace + print code) would add 1.5 KB gz to
 *  this page's JS for one path (§4 budget: collection ≤ 85 KB). */
const POUCH_SRC = 'cutouts/pouch-front';

const BUNDLES = [
  { set: POUCH_SET, kit: NR },
  { set: 'sunshine-glow-makeup-with-pouch', kit: 'sunshine-glow-makeup-combo' },
];

function bundle({ set, kit }) {
  const s = info(set), k = info(kit), p = info(POUCH);
  const less = k.price + p.price - s.price;
  return `<article class="bund__card" data-reveal>
        <div class="bund__sum" aria-hidden="true">
          <span class="bund__tile" data-ground="${kit === NR ? 'pink' : 'peach'}"><img src="${img(`${k.img}-400.webp`)}" width="400" height="400" alt="" loading="lazy" decoding="async"></span>
          <span class="bund__op">+</span>
          <span class="bund__tile bund__tile--pouch"><img src="${img(`${POUCH_SRC}-600.webp`)}" width="900" height="589" alt="" loading="lazy" decoding="async"></span>
        </div>
        <div class="bund__txt">
          <h3 class="bund__name t-name"><a ${productLink(s)}>${escapeHtml(s.name)}</a></h3>
          <p class="bund__meta">${escapeHtml(s.inside)}${s.rating ? ` · <span class="t-rating">${ratingHtml(s.rating)}</span>` : ''}</p>
          <p class="bund__price">${priceHtml(s, { cls: 't-price--lg' })}</p>
          <p class="bund__less"><strong><span class="num">${formatPrice(less)}</span> less</strong> than <a ${productLink(k)}>${escapeHtml(k.name)}</a> (<span class="num">${formatPrice(k.price)}</span>) and the pouch (<span class="num">${formatPrice(p.price)}</span>) bought separately</p>
          <button class="btn btn--ghost bund__add" type="button" data-add="${addPayload(s)}" data-track="collection_bundle_add" aria-label="Add ${escapeHtml(s.name)} to bag, ${formatPrice(s.price)}"><span>Add · <span class="num">${formatPrice(s.price)}</span></span></button>
        </div>
      </article>`;
}

export function render() {
  return `<section class="bund section" data-section="bundles" aria-labelledby="bund-h">
  <div class="container">
    <div class="bund__head">
      <p class="t-eyebrow bund__eyebrow"><span class="bund__dot" aria-hidden="true"></span>With their name pouch</p>
      <h2 class="t-h2 bund__h" id="bund-h">A pouch as unique as your little one!</h2>
      <p class="bund__note">${escapeHtml(brand.nameNote)}</p>
    </div>
    <div class="bund__grid">
      ${BUNDLES.map(bundle).join('\n      ')}
      <aside class="offer" aria-labelledby="offer-h" data-reveal>
        <p class="offer__code"><span class="offer__k">Code</span> <span class="num">b1g1</span> auto-applied</p>
        <h3 class="offer__h" id="offer-h">Buy 1 Get 1 Free</h3>
        <p class="offer__d">On the <span class="num">13</span> products listed on the offer page: single makeup pieces and body care, priced <span class="num">₹575–₹699</span> there.</p>
        <p class="offer__terms">${needsInput('offer terms and dates')}</p>
        <a class="link link--block offer__link" ${liveAttrs('/pages/buy1-get1')} data-track="collection_offer_b1g1">See the <span class="num">13</span> products${liveMark()}</a>
      </aside>
    </div>
    ${policyLine('bund__policy')}
  </div>
</section>`;
}
