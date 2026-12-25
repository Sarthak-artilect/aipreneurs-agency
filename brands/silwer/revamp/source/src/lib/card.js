// The one product card (DESIGN-DIRECTION §5 "Card component"): home rail, collection grid, cross-sell, search,
// recently viewed. DOM-free (string template), so it prerenders at build and also renders in the browser (search).
// Image 1 on its series ground (the pair), image 4 (side profile) on hover. One info order everywhere (fix round 2,
// the collection's): name "Active — Ink Blue"; price (MRP and % off for Active only); the verbatim rating; the type
// line + one differentiator; (collection) the sizes in stock. A 48 px quick-add "+" in the image
// corner. The whole card is one link (stretched); the "+" sits above it. No badges (no source for "bestseller").
// Quick add: the "+" is a [data-add] without a size, so the bag drawer opens on its size step (lib/bag.js): sizes
// 6–11 with sold-out sizes greyed before the tap, quantity, "Add to bag · ₹5,499". Events (design/MEASUREMENT.md):
// the "+" sends <page>_card_sizes; the add from the size step sends <page>_card_add (handle, price, qty, size).
// Phones: no hover, so the second image is not shown; the card's in-view reveal (data-reveal) is its motion twin.
// Shopify port: snippets/card-product.liquid + snippets/quick-add.liquid.
import { img, srcset, escapeHtml, lqipStyle } from './data.js';
import { info, priceHtml, ratingHtml, addPayload, productLink } from './catalogue.js';
import { icon } from './icons.js';

/**
 * @param {string|object} handleOrInfo  product handle or info() object
 * @param {object} o
 * @param {string} o.track    event prefix: "home" → home_card_sizes / home_card_add (or "pdp_pairs" for cross-sell)
 * @param {string} o.sizes    <img sizes>
 * @param {boolean} o.eager   first-screen cards (collection LCP): fetchpriority high, no lazy
 * @param {string} o.h        heading level for the name (h2/h3)
 * @param {boolean} o.reveal  add data-reveal (in-view rise)
 * @param {boolean} o.stock   opt-in (collection grid): a pair that is not stocked in every size says which sizes are,
 *                            from products.json `available` ("Sizes 7–9 in stock"). Never a count, never urgency.
 */
export function card(handleOrInfo, { track = 'card', sizes = '(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw', eager = false, h = 'h3', reveal = true, cls = '', stock = false } = {}) {
  const x = typeof handleOrInfo === 'string' ? info(handleOrInfo) : handleOrInfo;
  if (!x) return '';
  const stockLine = stock && x.inStock.length && x.inStock.length < x.sizes.length ? `<p class="card__stock">${stockText(x.inStock)}</p>` : '';
  const load = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  const sizesTrack = track.endsWith('_add') ? track.replace(/_add$/, '_sizes') : `${track}_card_sizes`;
  const addTrack = track.endsWith('_add') ? track : `${track}_card_add`;
  return `<article class="card${cls ? ` ${cls}` : ''}" data-series="${x.series.key}" data-handle="${x.handle}"${reveal ? ' data-reveal' : ''}>
  <div class="card__media"${lqipStyle(`${x.img}-480.webp`)}>
    <img class="card__img" src="${img(`${x.img}-480.webp`)}" srcset="${srcset(x.img, [480, 720])}" sizes="${sizes}" width="480" height="600" alt="${escapeHtml(x.alt)}" ${load}>
    <img class="card__img card__img--alt" src="${img(`${x.imgAlt}-480.webp`)}" srcset="${srcset(x.imgAlt, [480, 720])}" sizes="${sizes}" width="480" height="600" alt="" aria-hidden="true" loading="lazy" decoding="async">
  </div>
  <div class="card__body">
    <${h} class="card__name"><a class="card__link" ${productLink(x)}><span class="card__series">${x.series.name}</span> — ${escapeHtml(x.colour)}</a></${h}>
    <p class="card__price">${priceHtml(x)}</p>
    ${x.rating ? `<p class="card__rating">${ratingHtml(x.rating)}</p>` : ''}
    <p class="card__type">${escapeHtml(x.series.typeShort)} · ${escapeHtml(x.series.differentiator)}</p>
    ${stockLine}
  </div>
  <button class="card__add" type="button" data-add="${addPayload(x)}" data-track="${sizesTrack}" data-add-track="${addTrack}" aria-label="Quick add to bag: ${escapeHtml(x.name)}, choose your size">${icon.plus()}</button>
</article>`;
}

/** "Sizes 7–9 in stock" (a run) or "Sizes 6, 8, 10 in stock" (gaps), UK / India sizes from products.json. */
function stockText(list) {
  const n = list.map(Number);
  const run = n.every((v, i) => i === 0 || v === n[i - 1] + 1);
  return `Sizes <span class="num">${run && n.length > 1 ? `${n[0]}–${n[n.length - 1]}` : n.join(', ')}</span> in stock`;
}

/** A row of cards (rail on phones, grid from 768 px): `handles` in order. */
export const cards = (handles, o = {}) => handles.map((h, i) => card(h, { ...o, eager: o.eagerFirst ? i < o.eagerFirst : false })).join('\n');
