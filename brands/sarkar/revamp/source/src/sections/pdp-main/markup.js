// Shopify port: sections/main-product.liquid (media gallery in live order + buy form; blocks: title, rating, price,
// piece switch [product list: the other three parfums], quantity + buy buttons, service line, gift note).
// DESIGN-DIRECTION §5 Product #1–2 "pdp-main". This file is the server-rendered state, prerendered into
// products/orion/index.html (vite.config.js <!--ssr:--> marker), so the LCP (title + orion-1.webp) and the
// view-transition partner of The Piece Travels (§4.6: first image, view-transition-name: carry) are in the HTML.
// No browser-only imports. section.js wires the gallery counter, the quantity stepper and the bag.
// Facts (content/products__orion.md, verbatim; lead slide = cutouts/orion.webp, the alpha cut-out of orion-1): title "Orion (100ml)", label "UNISEX FRESH PARFUM", occasion line,
// "It smells like citrus , lavender and early wins." (spacing as source, flagged §6); price ₹1,199 with ₹1,499 struck from products.json
// (crawl 26 Nov); "4.0 · 1,186 reviews" (4.0 from the 26 Oct live screenshot, missing.md; count = sum of the star counts).
// Service line condensed from pages__shipping-policy.md + pages__refund-policy.md (§5 product #2 wording).
// "The other three": the live "Choose variants" row links to the Noble, Regal and Throne product pages (audit P-5).
import { escapeHtml, gapChip, img, imgTag, linkAttrs, lqipStyle, priceBlock } from '../../lib/data.js';
import { PIECES, cutoutAttrs, reviewLine } from '../../lib/pieces.js';
import { PIECE, PRODUCT, gallery } from '../../lib/pdp.js';
import { serviceLines } from '../../lib/brand.js';

export const ssrId = 'pdp-main';
const OTHERS = ['noble', 'regal', 'throne']; // live order of the "Choose variants" row
const pad = (n) => String(n).padStart(2, '0');

export const SERVICE = [
  'Usually dispatched within 24–36 working hours of order confirmation',
  'Delivered in 5–7 working days, depending on the city',
  'Damaged or wrong item? Report within 48 hours of delivery for a replacement or gift code',
];

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

/** Lead slide: the alpha cut-out of orion-1 standing on the --orion-deep board square (8-file hairlines, the glow
 *  from Rank by Rank, a–h edge labels, floor shadow). The piece lands here from The Piece Travels (home cards carry
 *  the same cut-out), so the PDP opens on the board, the system Rank by Rank continues. */
function lead(name) {
  const p = PIECE;
  return `<li class="pdp__slide pdp__slide--lead" id="pdp-shot-1" data-square="deep" data-piece="orion">
        <figure class="pdp__shot pdp__board">
          <span class="pdp__piece">
            <img data-carry-target class="pdp__img pdp__img--carry pdp__cut" ${cutoutAttrs('orion', '(min-width: 1024px) 15vw, 38vw').attrs} alt="${escapeHtml(PRODUCT?.title || p.title)} bottle, shaped like a chess king" fetchpriority="high" decoding="async">
            <span class="pdp__floor" aria-hidden="true"></span>
          </span>
          <span class="pdp__mark board-label" aria-hidden="true">${escapeHtml(name.toLowerCase())}</span>
          <span class="pdp__files" aria-hidden="true">${FILES.map((f) => `<span>${f}</span>`).join('')}</span>
        </figure>
      </li>`;
}

// Phones get an 800 px copy of each gallery photo (public/img/<name>-800.webp, made with sharp from the same file,
// Run C5 performance); the original stays the largest candidate.
const gallerySrcset = (g) => `${img(g.file.replace(/\.webp$/, '-800.webp'))} 800w, ${img(g.file)} ${g.width}w`;

function slides(name) {
  return lead(name) + gallery.map((g, i) => `<li class="pdp__slide" id="pdp-shot-${i + 2}">
        <figure class="pdp__shot media"${lqipStyle(g.file)}>
          ${imgTag({ ...g, src: img(g.file) }, { cls: 'pdp__img', srcset: gallerySrcset(g), sizes: '(min-width: 1280px) 19vw, (min-width: 1024px) 28vw, 100vw' })}
        </figure>
      </li>`).join('');
}
const SHOTS = gallery.length + 1;

function others() {
  return OTHERS.map((k) => {
    const p = PIECES[k];
    return `<li><a class="pdp__other" data-piece="${k}" ${linkAttrs(`/products/${p.handle}`)}>
        <span class="pdp__other-sq"><img src="${img(p.cutout.file)}" width="288" height="736" alt="" loading="lazy" decoding="async"></span>
        <span class="pdp__other-nm">${escapeHtml(p.name)}</span>
        <span class="pdp__other-lb">${escapeHtml(p.chip)}</span>
      </a></li>`;
  }).join('');
}

export function render() {
  const p = PIECE;
  const title = PRODUCT?.title || p.title;
  const name = title.replace(/\s*\(.*\)$/, '');
  const size = (title.match(/\(([^)]+)\)/) || [])[1] || '';
  return `<section class="pdp" id="pdp" data-ssr="${ssrId}" data-square="light" data-piece="orion" aria-labelledby="pdp-title">
  <nav class="pdp__crumb container" aria-label="Breadcrumb">
    <ol role="list">
      <li><a ${linkAttrs('/collections/shop-all')}>Shop all</a></li>
      <li aria-current="page">${escapeHtml(name)}</li>
    </ol>
  </nav>
  <div class="pdp__grid container">
    <div class="pdp__gallery">
      <ul class="pdp__rail" id="pdp-rail" role="list" aria-label="${escapeHtml(name)} photos, ${SHOTS} images" tabindex="0">
        ${slides(name)}
      </ul>
      <div class="pdp__meter" aria-hidden="true">
        <span class="pdp__count"><span data-count>01</span> / ${pad(SHOTS)}</span>
        <span class="pdp__track"><i data-track style="--n:${SHOTS}"></i></span>
      </div>
    </div>
    <div class="pdp__panel">
      <div class="pdp__buy" id="pdp-buy">
        <p class="pdp__label t-eyebrow"><span class="pdot" aria-hidden="true"></span>${escapeHtml(p.label)}</p>
        <h1 class="pdp__title" id="pdp-title"><span class="pdp__nm">${escapeHtml(name)}</span> <span class="pdp__ml">${escapeHtml(size)}</span></h1>
        <a class="pdp__rating review-line" href="#reviews"><span class="pdp__stars" aria-hidden="true">★</span>${reviewLine(p)}<span class="visually-hidden">: see the star counts</span></a>
        <p class="pdp__occ">${escapeHtml(p.occasion)}</p>
        <p class="pdp__smell">${escapeHtml(p.smellsLike)}</p>
        <div class="pdp__price">${priceBlock(PRODUCT, { size: 'lg' })}</div>

        <!-- Form before the piece switch, so keyboard order matches the phone layout (Run D5); desktop shows the same order. -->
        <form class="pdp__form" data-pdp-form action="#" onsubmit="return false">
          <div class="pdp__qty" role="group" aria-label="Quantity">
            <button class="pdp__q" type="button" data-q="-1" aria-label="Decrease quantity for ${escapeHtml(title)}">−</button>
            <input class="pdp__qn" type="number" name="quantity" value="1" min="1" max="10" inputmode="numeric" aria-label="Quantity">
            <button class="pdp__q" type="button" data-q="1" aria-label="Increase quantity for ${escapeHtml(title)}">+</button>
          </div>
          <button class="btn btn--piece pdp__atc" type="submit" data-pdp-atc data-title="${escapeHtml(title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(title)}</span></button>
        </form>

        <div class="pdp__switch">
          <p class="pdp__switch-t t-label" id="pdp-others">The other three</p>
          <ul class="pdp__others" role="list" aria-labelledby="pdp-others">${others()}</ul>
        </div>

        <ul class="pdp__service" role="list" aria-label="Shipping and claims">
          ${SERVICE.map((s, i) => `<li>${i === 0
    ? `<a class="pdp__svc-a" href="${serviceLines[0].href}" title="${escapeHtml(serviceLines[0].title)}" rel="noopener" target="_blank">${escapeHtml(s)}<span class="visually-hidden"> (Orders &amp; Shipping, opens in a new tab)</span></a>`
    : escapeHtml(s)}</li>`).join('')}
        </ul>
        <p class="pdp__gift">${gapChip('Gift offer', '· awaiting your terms', 'gift')}</p>
      </div>
    </div>
  </div>
</section>`;
}
