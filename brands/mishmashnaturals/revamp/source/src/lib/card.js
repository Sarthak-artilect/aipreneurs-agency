// The one product card (DESIGN-DIRECTION §5 "Card component"): home rail, collection grid, cross-sell, search, recently
// viewed, Block by Block rungs' links. DOM-free (string template): it prerenders at build and also renders in the
// browser (search, recently viewed).
//   - A canvas card with a stitched inner edge (--stitch). The image (1:1, fix round 1) sits on its own pastel pedestal
//     ground: the staged shot, whole, on a square frame (curation.js CARD_FRAMES, scripts/cards.mjs); hover shows the second
//     frame where the product has a clean one (no printed ingredient call-outs; none on some kits, round 2);
//     frame (desktop, (hover: hover) only). Never a frame with baked offer art.
//   - Name in Caprasimo 19–20 px, the full short name (no "(will call…)" notes, C-5).
//   - The "what's inside" line from the Net Quantity ("5 pieces", "5 pieces + name pouch", "Lip gloss · 12 ml").
//   - The rating verbatim, per product ("★ 4.9 (310)"); none where the store prints none. Never a store-wide figure.
//   - Price "₹1,998" + "₹3,701" struck + "46% off" (computed from products.json).
//   - A 48 px quick-add capsule "+" at the image corner: [data-add] + data-track "<track>_card_add" → adds and opens the
//     bag, the photo flies in (§4.8).
//   - The whole card is one link (stretched); the "+" sits above it. Product pages not built yet are marked links
//     (data-unbuilt → toast) until the generic product pages exist (§7 "No dead ends").
//   - No age on cards (§5 Age rule). No "Bestseller" badge (A10: no source; `badge` stays off until the client confirms).
// Phones: no hover frame; the card's in-view reveal (data-reveal) is its motion.
// Shopify port: snippets/card-product.liquid + snippets/quick-add.liquid.
import { img, srcset, escapeHtml, keep, lqipStyle, info, addPayload, productLink, formatPrice } from './data.js';
import { icon } from './icons.js';

/** "★ 4.9 (310)" with a spoken form. */
export function ratingHtml(r) {
  if (!r) return '';
  return `<span class="star" aria-hidden="true">★</span><span aria-hidden="true"> ${r.value} <span class="rating__n">(${r.count})</span></span><span class="visually-hidden">Rated ${r.value} out of 5, ${r.count} reviews</span>`;
}
/** "₹1,998 ₹3,701 46% off" with a spoken form for the struck price. */
export function priceHtml(x, { cls = '' } = {}) {
  return `<span class="t-price${cls ? ` ${cls}` : ''}">${formatPrice(x.price)}</span>${x.compare ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(x.compare)}</s>${x.off ? ` <span class="t-off">${x.off}% off</span>` : ''}` : ''}`;
}

/**
 * @param {string|object} handleOrInfo  product handle or info() object
 * @param {object} o
 * @param {string}  o.track   event prefix: "home" → home_card_add; "pdp_pairs" → pdp_pairs_add (a value ending in _add is used as is)
 * @param {string}  o.sizes   <img sizes>
 * @param {boolean} o.eager   first-screen cards (collection LCP): fetchpriority high, no lazy
 * @param {string}  o.h       heading level for the name (h2/h3)
 * @param {boolean} o.reveal  add data-reveal (in-view rise)
 * @param {string}  o.cls     extra classes
 */
export function card(handleOrInfo, { track = 'card', sizes = '(min-width: 1024px) 300px, (min-width: 768px) 30vw, 46vw', eager = false, h = 'h3', reveal = true, cls = '' } = {}) {
  const x = typeof handleOrInfo === 'string' ? info(handleOrInfo) : handleOrInfo;
  if (!x || !x.available) return ''; // a sold-out product never gets a card with an active add (A11)
  const load = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  const addTrack = track.endsWith('_add') ? track : `${track}_card_add`;
  const ground = x.pieces.includes('pouch') ? 'canvas' : x.line === 'body' ? 'peach' : 'pink';
  return `<article class="card${cls ? ` ${cls}` : ''}" data-handle="${x.handle}" data-ground="${ground}"${reveal ? ' data-reveal' : ''}>
  <div class="card__media"${lqipStyle(`${x.img}-400.webp`)}>
    <img class="card__img" src="${img(`${x.img}-400.webp`)}" srcset="${srcset(x.img, [400, 720])}" sizes="${sizes}" width="400" height="400" alt="${escapeHtml(x.alt)}" ${load}>
    ${x.imgAlt ? `<img class="card__img card__img--alt" src="${img(`${x.imgAlt}-400.webp`)}" srcset="${srcset(x.imgAlt, [400, 720])}" sizes="${sizes}" width="400" height="400" alt="" aria-hidden="true" loading="lazy" decoding="async">` : ''}
    <button class="card__add" type="button" data-add="${addPayload(x)}" data-track="${addTrack}" aria-label="Add ${escapeHtml(x.name)} to bag, ${formatPrice(x.price)}">${icon.plus()}</button>
  </div>
  <div class="card__body">
    <${h} class="card__name t-name"><a class="card__link" ${productLink(x)}>${escapeHtml(x.name)}</a></${h}>
    <p class="card__inside">${keep(x.inside)}</p>
    ${x.rating ? `<p class="card__rating t-rating">${ratingHtml(x.rating)}</p>` : ''}
    <p class="card__price">${priceHtml(x)}</p>
  </div>
</article>`;
}

/** Cards in order: `handles` → markup. `eagerFirst` makes the first n cards eager (first-screen rows). */
export const cards = (handles, o = {}) => handles.map((h, i) => card(h, { ...o, eager: o.eagerFirst ? i < o.eagerFirst : false })).join('\n');
