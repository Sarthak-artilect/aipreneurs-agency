// Shopify port: sections/product-recommendations.liquid (complementary products, rendered with
// snippets/card-product.liquid).
// Product 10 · CROSS-SELL (CRO P17; "never a dead end"). The live page's own heading, "Explore more from the
// collection", over the other four pairs as the one card component (lib/card.js: image + side view on hover, name,
// price, verbatim rating, quick add → the bag's size step), the same series first; then "View all 5". No bundles exist
// (collections.json, products.json). Events: product_card_sizes / product_card_add. Motion: card reveals (phones: the
// rail rises once).
import { linkAttrs } from '../../lib/data.js';
import { info, ORDER } from '../../lib/catalogue.js';
import { card } from '../../lib/card.js';

export function render({ handle }) {
  const x = info(handle);
  const others = ORDER.filter((h) => h !== handle).map(info).sort((a, b) => (b.series.key === x.series.key) - (a.series.key === x.series.key));
  return `<section class="pp section" id="more-pairs" aria-labelledby="pp-h">
  <div class="container pp__head">
    <h2 class="t-h3 pp__h" id="pp-h">Explore more from the collection</h2>
    <a class="link link--block pp__all" ${linkAttrs('/collections/all')} data-track="product_view_all"><span class="link__t">View all <span class="num">5</span></span> <span class="arrow" aria-hidden="true">→</span></a>
  </div>
  <div class="pp__rail" data-reveal-rail data-reveal-group="90">
    ${others.map((y) => card(y, { track: 'product', h: 'h3', sizes: '(min-width: 1024px) 22vw, 60vw' })).join('\n    ')}
  </div>
</section>`;
}
