// Shopify port: sections/main-collection-product-grid.liquid (second block group: the five duos) +
// snippets/card-move.liquid (product.metafields.custom.pair → the two piece dots and the arrow).
// DESIGN-DIRECTION §5 Collection #6: the five duo cards with their pair, live price + struck compare-at (The Upper
// Hand's ₹3,889 kept as live, flagged §6) and the duo composed from the two cut-outs on --stone (lib/shelf.js duoHTML). Snap rail on phones, 5-up on desktop.
// Each card is the static fallback of Make a Move (anchor id move-<a>-<b>) and can replay itself on the board above
// ("Play it on the board", a move:play event). Motion: quiet reveal; the pair arrow draws on enter (initReveals).
import '../../styles/shelf.css';
import './section.css';
import { escapeHtml, linkAttrs, priceBlock } from '../../lib/data.js';
import { MOVES, PIECES } from '../../lib/pieces.js';
import { duoHTML, filterAttrs } from '../../lib/shelf.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

function card(m, i) {
  const [a, b] = m.pair;
  return `<li class="mcard" id="move-${a}-${b}" data-piece="${a}"${filterAttrs(m.product, m.pair)} data-reveal>
    <a class="mcard__media media" ${linkAttrs(`/products/${m.handle}`)} data-carry tabindex="-1">${duoHTML(m, { carry: true })}</a>
    <div class="mcard__body">
      <p class="mcard__move" aria-hidden="true">
        <span class="mcard__pc" data-piece="${a}"><span class="pdot"></span>${escapeHtml(PIECES[a].name)}</span>
        <svg class="mcard__arrow" viewBox="0 0 40 10" preserveAspectRatio="none"><path d="M0 5 H31" pathLength="1"/><path class="mcard__head" d="M30 0 L40 5 L30 10 Z"/></svg>
        <span class="mcard__pc" data-piece="${b}"><span class="pdot"></span>${escapeHtml(PIECES[b].name)}</span>
      </p>
      <h3 class="mcard__name"><a ${linkAttrs(`/products/${m.handle}`)}>${escapeHtml(m.name)}</a></h3>
      <p class="mcard__pair">${escapeHtml(m.pairLabel)} <span>2 × 100ml</span></p>
      ${priceBlock(m.product)}
      <div class="mcard__actions">
        <button class="btn btn--solid mcard__atc" type="button" data-atc="${escapeHtml(m.product?.title || m.name)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(m.name)}</span></button>
      </div>
    </div>
  </li>`;
}

export function render() {
  return `<section class="mgrid" id="the-moves" data-square="light" data-filter-group aria-labelledby="mgrid-title">
  <div class="container">
    <header class="shelf-head">
      <p class="t-label"><span class="board-label">b</span> The duos</p>
      <h2 class="t-h2 shelf-head__title" id="mgrid-title">The Moves</h2>
      <div class="shelf-head__tools">
        <p class="shelf-head__meta">${MOVES.length} duos · 2 × 100ml each</p>
        ${railArrows('the moves', 'mgrid-rail')}
      </div>
    </header>
  </div>
  <ul class="mgrid__rail" id="mgrid-rail" role="list" data-reveal-group="80">${MOVES.map(card).join('')}</ul>
</section>`;
}

export function mount(el) {
  const rebind = mountRailArrows(el, () => el.querySelector('.mgrid__rail'));
  addEventListener('shelf:filter', () => requestAnimationFrame(() => rebind?.()));
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-play]');
    if (!b) return;
    window.dispatchEvent(new CustomEvent('move:play', { detail: { pair: b.dataset.play.split('-') } }));
  });
}
