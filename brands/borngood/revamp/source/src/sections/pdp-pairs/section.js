// Shopify port: sections/product-recommendations.liquid (complementary products from a product metafield list).
// Product §5 row 8 (CRO-SPEC P17). Same collection, in stock, as store cards with quick add (the pack sheet where the
// product has more than one pack): Plant-Based Fabric Conditioner, Fabric Stain Remover, Laundry detergent 200ml trial
// pack (₹139, MRP ₹169) and the Stain & Wrinkle Remover Duo (₹399, MRP ₹678) with its saving against MRP (computed).
// Change from the direction's list: Wardrobe Essentials is a cockroach repellent spray + air freshener (products.json
// description), not a laundry pair, so the laundry bundle the collection page also uses takes its place.
// Motion: plain reveals, the same on every screen size. Phones: a swipe rail; desktop: four across.
// Photos are lazy (lib/motion.js preloadNear starts them ~800 px early, after the load event).
import { formatPrice } from '../../lib/data.js';
import { cardItem } from '../../lib/curation.js';
import { storeCard } from '../../lib/components/store-card.js';

const ITEMS = ['fabric-conditioner-born-good', 'eco-friendly-stain-remover-for-all-clothes', 'fragrance-detergents-trial-pack', 'stain-wrinkle-earaser-born-good'];
const CONTENTS = { 'stain-wrinkle-earaser-born-good': 'Fabric Wrinkle Remover + Fabric Stain Remover, 500 ml each' };

export function render() {
  const cards = ITEMS.map((h) => cardItem(h)).filter(Boolean);
  return `<section class="ppr section" aria-labelledby="ppr-h">
  <div class="container">
    <header class="ppr__head" data-reveal>
      <h2 class="t-h2" id="ppr-h">pairs well with</h2>
      <p class="ppr__lede">For the laundry too. Prices as listed; savings computed against the MRP shown.</p>
    </header>
    <ul class="ppr__rail" role="list" data-reveal-group="90">${cards.map((c) => storeCard(c, {
      track: 'pdp_pairs_add', bar: true, contents: CONTENTS[c.handle] || '',
      note: c.handle === 'stain-wrinkle-earaser-born-good' || c.handle === 'fragrance-detergents-trial-pack' ? `you save ${formatPrice(c.mrp - c.price)} on MRP (computed)` : '',
    })).join('')}</ul>
  </div>
</section>`;
}
