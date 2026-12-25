// Shopify port: sections/duo-moves.liquid (blocks: product = each named duo; pair = product.metafields.custom.pair).
// DESIGN-DIRECTION §5 home #6: the five named moves (duos) with their pairs and live prices (products.json titles and
// variants; compare-at struck as on the live site, incl. The Upper Hand's ₹3,889, flagged §6). Each card is a mini
// board with the two pieces and a chess-analysis arrow from the first to the second; arrows draw on enter
// (initReveals → .is-in, CSS stroke-dashoffset with pathLength=1). "Make your own move →" goes to the collection's
// Make a Move builder (§4.3). Snap rail on phones and tablets, 5-up on desktop.
import './section.css';
import { escapeHtml, linkAttrs, priceBlock, route } from '../../lib/data.js';
import { MOVES, PIECES } from '../../lib/pieces.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

function card(m, i) {
  const [a, b] = m.pair.map((k) => PIECES[k]);
  return `<li class="move" data-piece="${a.key}" data-reveal>
    <div class="move__board" aria-hidden="true">
      <span class="move__sq" data-tone="light"><img src="${a.cutout.src}" width="288" height="736" alt="" loading="lazy" decoding="async"></span>
      <span class="move__sq" data-tone="dark" data-piece="${b.key}"><img src="${b.cutout.src}" width="288" height="736" alt="" loading="lazy" decoding="async"></span>
      <svg class="move__arrow" viewBox="0 0 200 100" preserveAspectRatio="none">
        <path d="M58 46 L134 46" pathLength="1"/>
        <path class="move__head" d="M130 36 L146 46 L130 56 Z"/>
      </svg>
    </div>
    <div class="move__body">
      <p class="move__n t-label">Move ${i + 1} of ${MOVES.length}</p>
      <h3 class="move__name"><a ${linkAttrs(`/products/${m.handle}`)}>${escapeHtml(m.name)}</a></h3>
      <p class="move__pair">${escapeHtml(m.pairLabel)} <span class="move__ml">2 × 100ml</span></p>
      ${priceBlock(m.product)}
      <button class="btn btn--solid move__atc" type="button" data-atc="${escapeHtml(m.product?.title || m.name)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(m.name)}</span></button>
    </div>
  </li>`;
}

export function render() {
  const builder = route('/collections/shop-all');
  const own = builder !== null ? `href="${builder}#make-a-move"` : linkAttrs('/collections/shop-all');
  return `<section class="moves" id="moves" data-square="light" aria-labelledby="moves-title">
  <div class="container moves__head">
    <div>
      <p class="t-label">Duos</p>
      <h2 class="t-h2 moves__title" id="moves-title">The five moves</h2>
    </div>
    <div class="moves__tools">
      ${railArrows('the moves', 'moves-rail')}
      <a class="moves__own link-underline" ${own}>Make your own move <span aria-hidden="true">→</span></a>
    </div>
  </div>
  <ul class="moves__rail" id="moves-rail" role="list" data-reveal-group="90">${MOVES.map(card).join('')}</ul>
</section>`;
}

export function mount(el) {
  mountRailArrows(el, () => el.querySelector('.moves__rail'));
}
