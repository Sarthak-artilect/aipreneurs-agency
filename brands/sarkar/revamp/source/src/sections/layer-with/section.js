// Shopify port: sections/product-pairings.liquid (product_list settings: moves = products whose custom.pair contains
// this product; pieces = the other three parfums). Pattern: KK `wear-it-with`, re-cut as moves on a board.
// DESIGN-DIRECTION §5 Product #6 "Layer Orion with" (audit P-12): The Absolute Shift (Throne & Orion) and
// The Clean Slate (Orion & Noble), the two named duos holding Orion (products.json titles and live prices, compare-at
// struck as live), then Noble, Regal, Throne. Duo images are composed from the two brand cut-outs (lib/shelf duoHTML).
// Motion: quiet reveal; each move's arrow draws on enter (initReveals .is-in, CSS stroke-dashoffset). Reduced motion:
// arrows drawn. Phones: snap rail; desktop: one row of five.
import '../../styles/shelf.css';
import './section.css';
import { escapeHtml, img, linkAttrs, priceBlock } from '../../lib/data.js';
import { PIECES, movesOf } from '../../lib/pieces.js';
import { duoHTML } from '../../lib/shelf.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

const OTHERS = ['noble', 'regal', 'throne'];

const arrow = `<svg class="lw__arrow" viewBox="0 0 40 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 H31" pathLength="1"/><path class="lw__head" d="M30 0 L40 5 L30 10 Z"/></svg>`;

function moveCard(m, self) {
  // Orion first: "Layer Orion with" reads Orion → its partner.
  const [a, b] = m.pair[0] === self ? m.pair : [m.pair[1], m.pair[0]];
  return `<li class="lw__card lw__card--move" data-piece="${b}" data-reveal>
    <a class="lw__media media" ${linkAttrs(`/products/${m.handle}`)} data-carry tabindex="-1" aria-hidden="true">${duoHTML(m, { carry: true })}</a>
    <div class="lw__body">
      <p class="lw__move" aria-hidden="true">
        <span class="lw__pc" data-piece="${a}"><span class="pdot"></span>${escapeHtml(PIECES[a].name)}</span>${arrow}<span class="lw__pc" data-piece="${b}"><span class="pdot"></span>${escapeHtml(PIECES[b].name)}</span>
      </p>
      <h3 class="lw__name"><a ${linkAttrs(`/products/${m.handle}`)}>${escapeHtml(m.name)}</a></h3>
      <p class="lw__sub">${escapeHtml(m.pairLabel)} <span>2 × 100ml</span></p>
      ${priceBlock(m.product)}
      <button class="btn btn--solid lw__atc" type="button" data-atc="${escapeHtml(m.product?.title || m.name)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(m.name)}</span></button>
    </div>
  </li>`;
}

function pieceCard(key) {
  const p = PIECES[key];
  return `<li class="lw__card lw__card--piece" data-piece="${key}" data-reveal>
    <a class="lw__media lw__media--piece" ${linkAttrs(`/products/${p.handle}`)} data-carry tabindex="-1" aria-hidden="true">
      <span class="piece lw__piece"><img data-carry-img src="${img(p.cutout.file)}" width="288" height="736" alt="" loading="lazy" decoding="async"></span>
    </a>
    <div class="lw__body">
      <p class="lw__label">${escapeHtml(p.label)}</p>
      <h3 class="lw__name"><a ${linkAttrs(`/products/${p.handle}`)}>${escapeHtml(p.name)}<span class="visually-hidden">, ${escapeHtml(p.title)}: a chess-king-style bottle</span></a></h3>
      <p class="lw__sub">${escapeHtml(p.occasion)}</p>
      ${priceBlock(p.product)}
      <button class="btn btn--ghost lw__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
    </div>
  </li>`;
}

export function render({ piece = 'orion' } = {}) {
  const self = PIECES[piece];
  const moves = movesOf(piece);
  return `<section class="lw" id="layer-with" data-square="stone" aria-labelledby="lw-title">
  <div class="container">
    <header class="shelf-head">
      <p class="t-label"><span class="board-label">e</span> Moves with ${escapeHtml(self.name)}</p>
      <h2 class="t-h2 shelf-head__title" id="lw-title">Layer ${escapeHtml(self.name)} with</h2>
      <div class="shelf-head__tools">
        <p class="shelf-head__meta">${moves.length} named duos · ${OTHERS.length} pieces</p>
        ${railArrows(`pairings for ${self.name}`, 'lw-rail')}
      </div>
    </header>
  </div>
  <ul class="lw__rail" id="lw-rail" role="list" data-reveal-group="80">
    ${moves.map((m) => moveCard(m, piece)).join('')}
    ${OTHERS.filter((k) => k !== piece).map(pieceCard).join('')}
  </ul>
</section>`;
}

export function mount(el) { mountRailArrows(el, () => el.querySelector('.lw__rail')); }
