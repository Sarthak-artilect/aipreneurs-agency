// Markup (prerendered into collections/shop-all/index.html via the <!--ssr:--> marker; no browser-only imports).
// Shopify port: sections/main-collection-product-grid.liquid (first block group: the four 100ml parfums) +
// snippets/card-piece.liquid (metafields custom.triplet, custom.wear; review line from Judge.me).
// DESIGN-DIRECTION §5 Collection #4: four parfum cards, each a piece on an ivory/stone square, with name, family label,
// triplet, wear time, review line, live price + struck compare-at, Add to Cart. Phone 2 cols, desktop 4.
// Facts (lib/pieces.js, verbatim): label "UNISEX LEATHER PARFUM" etc. (content/products__*.md), triplets
// (content/home.md), wear "up to 10 hours" / "up to 8 hours" (from the products__*.md wear sentence), review line
// one format on all four cards ("N reviews", computed totals carry pitch note ②); wear time carries the source's
// condition as a footnote ("depending on your skin, the weather and how much you apply"); prices products.json via priceBlock(). Motion: quiet reveal + The Piece Travels (data-carry, §4.6).
import { escapeHtml, linkAttrs, priceBlock } from '../../lib/data.js';
import { PIECE_ORDER, PIECES, reviewLine } from '../../lib/pieces.js';
import { filterAttrs } from '../../lib/shelf.js';

const SQ = ['a', 'b', 'c', 'd'];

function card(key, i) {
  const p = PIECES[key];
  const alt = `${p.title} bottle, shaped like a chess piece`;
  return `<li class="pcard" data-piece="${key}" data-tone="${i % 3 === 0 ? 'light' : 'stone'}"${filterAttrs(p.product, [key])}${i > 1 ? ' data-reveal' : ''}>
    <a class="pcard__link" ${linkAttrs(`/products/${p.handle}`)} data-carry>
      <span class="pcard__sq">
        <span class="board-label pcard__lab">${SQ[i]}3</span>
        <span class="piece pcard__piece"><img data-carry-img src="${p.cutout.src}" width="288" height="736" alt="${escapeHtml(alt)}"${i > 1 ? ' decoding="async" loading="lazy"' : ' fetchpriority="high"'}></span>
      </span>
      <span class="pcard__name"><span class="pcard__nm">${escapeHtml(p.name)}</span> <span class="pcard__ml">100ml</span></span>
    </a>
    <p class="pcard__label">${escapeHtml(p.label)}</p>
    <p class="pcard__trip">${p.triplet.map((w) => `<span>${escapeHtml(w)}</span>`).join(' ')}</p>
    <dl class="pcard__facts">
      <div><dt>Wear</dt><dd>${escapeHtml(p.wearHours)}<span class="pcard__ast" aria-hidden="true">*</span><span class="visually-hidden">, depending on your skin, the weather and how much you apply</span></dd></div>
      <div><dt>Reviews</dt><dd class="review-line">${reviewLine(p, { notes: true })}</dd></div>
    </dl>
    <div class="pcard__buy">
      ${priceBlock(p.product)}
      <button class="btn btn--piece pcard__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
    </div>
  </li>`;
}

export const ssrId = 'the-four';

export function render() {
  return `<section class="four" id="the-four" data-ssr="${ssrId}" data-square="light" data-filter-group aria-labelledby="four-title">
  <div class="container">
    <header class="shelf-head">
      <p class="t-label"><span class="board-label">a</span> The parfums</p>
      <h2 class="t-h2 shelf-head__title" id="four-title">The Four</h2>
      <p class="shelf-head__meta">4 parfums · 100ml each · unisex</p>
    </header>
    <ul class="four__grid" role="list" data-reveal-group="90">${PIECE_ORDER.map(card).join('')}</ul>
    <p class="four__foot"><span aria-hidden="true">*</span> Wear time depends on skin, weather and how much you apply.</p>
  </div>
</section>`;
}
