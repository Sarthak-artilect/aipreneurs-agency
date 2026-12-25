// Shopify port: sections/main-collection-product-grid.liquid (first block group: the four 100ml parfums) +
// snippets/card-piece.liquid (metafields custom.triplet, custom.wear; review line from Judge.me).
// DESIGN-DIRECTION §5 Collection #4: four parfum cards, each a piece on an ivory/stone square, with name, family label,
// triplet, wear time, review line, live price + struck compare-at, Add to Cart. Phone 2 cols, desktop 4.
// Facts (lib/pieces.js, verbatim): label "UNISEX LEATHER PARFUM" etc. (content/products__*.md), triplets
// (content/home.md), wear "up to 10 hours" / "up to 8 hours" (from the products__*.md wear sentence), review line
// one format on all four cards ("N reviews", computed totals carry pitch note ②); wear time carries the source's
// condition as a footnote ("depending on your skin, the weather and how much you apply"); prices products.json via priceBlock(). Motion: quiet reveal + The Piece Travels (data-carry, §4.6).
import '../../styles/shelf.css';
import './section.css';
import { render, ssrId } from './markup.js';

export { render, ssrId };
