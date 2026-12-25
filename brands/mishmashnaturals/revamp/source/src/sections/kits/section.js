// Shopify port: sections/product-rail.liquid (settings: heading, collection or product list, "Shop all" link).
// Home 4 · Kits rail (DESIGN-DIRECTION §5 Home row 4) · CRO H4. Eight kits as the one card component (lib/card.js), the
// hero's two kits first in the same order (the pouch set, then Natural Radiance), then Sunshine Glow, Shimmery Glam,
// Kids Magical, Natural Beauty Trio, Sweet Coral Duo, Complete Beauty Kit. Ratings verbatim per product, price,
// compare-at and computed % off, quick add (home_card_add). No offer SKUs, no duplicates.
// Phones: a snap rail (1.2 cards in view) with the cards revealed as one group; desktop: two rows of four.
import { linkAttrs, CURATED_COUNT, POUCH_SET, NR } from '../../lib/data.js';
import { cards } from '../../lib/card.js';

const KITS = [POUCH_SET, NR, 'sunshine-glow-makeup-combo', 'shin-sparkle-makeup-combo', 'mishmash-naturals-kids-magical-makeup-combo',
  'natural-beauty-trio', 'sweet-coral-duo', 'complete-beauty-kit'];

export function render() {
  return `<section class="kits" data-section="kits" aria-labelledby="kits-h">
  <div class="container kits__head">
    <h2 class="t-h3 kits__h" id="kits-h">Makeup kits</h2>
    <a class="link link--block kits__all" ${linkAttrs('/collections/shop-all')} data-track="home_kits_all">Shop all <span class="num">${CURATED_COUNT}</span><span aria-hidden="true"> →</span></a>
  </div>
  <div class="kits__rail" data-reveal-rail>
    ${cards(KITS, { track: 'home', sizes: '(min-width: 1024px) 300px, 78vw' })}
  </div>
</section>`;
}
