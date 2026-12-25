// Shopify port: sections/collection-bundles.liquid (product pickers; saving computed from compare_at_price; offer
// richtext with an "as on the live site" tag).
// Collection §5 row 6 (CRO-SPEC C7): the two in-stock ways to buy smaller or together, as store cards with the saving
// against MRP (COMPUTED from products.json): the Laundry detergent 200ml trial pack ₹139 (MRP ₹169) and the Stain &
// Wrinkle Remover Duo ₹399 (MRP ₹678), in stock, a laundry bundle. Its contents line comes from its description's two
// parts ("Wrinkle Remover", "Stain Remover") and the 500ML printed on both packs in its photo. (Wardrobe Essentials is a
// cockroach repellent spray + air freshener, not laundry: not on this page.) The ALL-IN-ONE Laundry Bundle is sold out
// and never shown. One approved offer line from
// the live announcement bar, tagged "offer as on the live site" (owner decision 3). Cards reveal on entry.
import { escapeHtml, formatPrice } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardItem } from '../../lib/curation.js';
import { storeCard } from '../../lib/components/store-card.js';

const ITEMS = ['fragrance-detergents-trial-pack', 'stain-wrinkle-earaser-born-good'];
const CONTENTS = { 'stain-wrinkle-earaser-born-good': 'Fabric Wrinkle Remover + Fabric Stain Remover, 500 ml each' };

export function render() {
  const cards = ITEMS.map((h) => cardItem(h)).filter(Boolean);
  const offer = brand.offers.find((o) => /GET499/.test(o.text));
  return `<section class="cb section" aria-labelledby="cb-h">
  <div class="container cb__in">
    <header class="cb__head" data-reveal>
      <p class="cb__kicker">smaller, or together</p>
      <h2 class="t-h2" id="cb-h">try a 200ml pack, or bundle up</h2>
      <p class="cb__lede">Prices as listed in the store; each saving is computed against the MRP shown beside it.</p>
      ${offer ? `<p class="cb__offer"><span>${escapeHtml(offer.text)}</span> <span class="cb__tag">${escapeHtml(offer.tag)}</span></p>` : ''}
    </header>
    <ul class="cards cb__cards" role="list" data-reveal-group="90">${cards.map((c) => storeCard(c, {
      track: 'collection_bundle_add', bar: true, contents: CONTENTS[c.handle] || '',
      note: c.mrp > c.price ? `you save ${formatPrice(c.mrp - c.price)} on MRP (computed)` : '',
    })).join('')
      // Main pack photos load at once (never lazy): full-page captures and fast scrolls showed them empty. The hover
      // photo stays lazy (it is never fetched on phones).
      .replace(/(<img class="card__img" [^>]*?)loading="lazy"/g, '$1loading="eager"')}</ul>
  </div>
</section>`;
}
