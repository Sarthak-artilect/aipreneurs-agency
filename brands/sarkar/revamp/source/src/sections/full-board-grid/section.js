// Shopify port: sections/main-collection-product-grid.liquid (third block group: sets) + snippets/card-set.liquid.
// DESIGN-DIRECTION §5 Collection #7: The Legacy Set first and larger, then Pataka Red and Golden Glow, each
// ₹1,599 with ₹1,999 struck (products.json). Legacy copy verbatim from products.json description_text
// ("Four signatures. One legacy. The whole of Sarkar, in one box."); label "Orion, Noble, Throne and Regal (20ml each)"
// verbatim from the product page's "What's inside" (phones); desktop "4 × 20ml · Leather-textured case" verbatim
// from content/pages__festival-gifts.md (one line); box line REGAL · NOBLE · ORION · THRONE as printed on the tray
// (checked on the full-resolution the-legacy-set-4-20ml-1.webp).
// "UNISEX PARFUM GIFT SET" is the live shop-all card label (content/collections__shop-all.md). The gift sets'
// descriptions copy the Legacy Set text, so no description or contents are shown for them. Motion: quiet reveal.
import '../../styles/shelf.css';
import './section.css';
import { escapeHtml, img, linkAttrs, lqipStyle, priceBlock } from '../../lib/data.js';
import { LEGACY, GIFTS, filterAttrs } from '../../lib/shelf.js';
import { PIECE_ORDER } from '../../lib/pieces.js';

const BOX_ORDER = ['regal', 'noble', 'orion', 'throne'];
const FILES = {
  'the-legacy-set-4-20ml': { file: 'the-legacy-set-4-20ml-1.webp', w: 1200, alt: 'The Legacy Set (4 × 20ml): case marked SARKAR with four 20ml chess-piece bottles, Regal, Noble, Orion and Throne' },
  'pataka-red-gift-set': { file: 'pataka-red-gift-set-1.webp', w: 800, alt: 'Pataka Red Gift Set: boxes marked SARKAR with chess-piece bottles' },
  'golden-glow-gift-set': { file: 'golden-glow-gift-set-1.webp', w: 800, alt: 'Golden Glow Gift Set: box marked SARKAR with chess-piece bottles' },
};

function legacy(p) {
  const f = FILES[p.handle];
  return `<li class="scard scard--legacy"${filterAttrs(p, PIECE_ORDER)} data-reveal>
    <a class="scard__media media" ${linkAttrs(`/products/${p.handle}`)} data-carry${lqipStyle(f.file)} tabindex="-1">
      <img data-carry-img src="${img(f.file)}" width="${f.w}" height="${f.w}" alt="${escapeHtml(f.alt)}" loading="lazy" decoding="async" sizes="(min-width: 1024px) 50vw, 100vw">
    </a>
    <div class="scard__body">
      <p class="t-label scard__eyebrow"><span class="scard__ey-m">Orion, Noble, Throne and Regal (20ml each)</span><span class="scard__ey-d">4 × 20ml · Leather-textured case</span></p>
      <h3 class="scard__name scard__name--lg"><a ${linkAttrs(`/products/${p.handle}`)}>${escapeHtml(p.title)}</a></h3>
      <p class="scard__lead">Four signatures. One legacy. The whole of Sarkar, in one box.</p>
      <ul class="scard__box" role="list" aria-label="On the box">
        ${BOX_ORDER.map((k) => `<li data-piece="${k}"><span class="pdot" aria-hidden="true"></span>${k.toUpperCase()}</li>`).join('')}
      </ul>
      <div class="scard__buy">
        ${priceBlock(p, { size: 'lg' })}
        <button class="btn btn--solid scard__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
      </div>
    </div>
  </li>`;
}

function gift(p) {
  const f = FILES[p.handle];
  return `<li class="scard scard--gift"${filterAttrs(p, [])} data-reveal>
    <a class="scard__media media" ${linkAttrs(`/products/${p.handle}`)} data-carry${lqipStyle(f.file)} tabindex="-1">
      <img data-carry-img src="${img(f.file)}" width="${f.w}" height="${f.w}" alt="${escapeHtml(f.alt)}" loading="lazy" decoding="async" sizes="(min-width: 1024px) 25vw, 50vw">
    </a>
    <div class="scard__body">
      <p class="scard__label">UNISEX PARFUM GIFT SET</p>
      <h3 class="scard__name"><a ${linkAttrs(`/products/${p.handle}`)}>${escapeHtml(p.title)}</a></h3>
      ${priceBlock(p)}
      <button class="btn btn--ghost scard__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
    </div>
  </li>`;
}

export function render() {
  return `<section class="sets" id="the-full-board" data-square="stone" data-filter-group aria-labelledby="sets-title">
  <div class="container">
    <header class="shelf-head">
      <p class="t-label"><span class="board-label">c</span> Sets</p>
      <h2 class="t-h2 shelf-head__title" id="sets-title">The Full Board &amp; Gifts</h2>
      <p class="shelf-head__meta">${(LEGACY ? 1 : 0) + GIFTS.length} sets</p>
    </header>
    <ul class="sets__grid" role="list" data-reveal-group="100">
      ${LEGACY ? legacy(LEGACY) : ''}
      ${GIFTS.map(gift).join('')}
    </ul>
  </div>
</section>`;
}
