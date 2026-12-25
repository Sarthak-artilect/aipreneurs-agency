// The stall card: ONE component for every grid, rail, search result and recently-viewed row (DESIGN-DIRECTION §5
// "Card"; CRO-SPEC C3, H4, P17; checklist item 13). Shopify port: snippets/product-card.liquid.
//   - Square photo on a jute well; white-ground photos are multiplied so the white box disappears (lifestyle photos on
//     wood are never blended, tinted or darkened). Second photo crossfades in on hover ((hover: hover) only; never
//     fetched on phones). Phone: press scale .97.
//   - Stall tag in kraft + Courier Prime on the photo's foot: karigar ("Azaad Ji · Sheesham"), else art type, else
//     material (lib/catalog.js stallTag). Fills haldi on hover. Phones show its first part only, on one line.
//   - Short name, spec line, price (price_min as "₹999"), the verbatim review count only where the live site shows one,
//     "+ Add" (cyan, 44 px) → [data-add] → the bag drawer. NO MRP, no % off, no badge (owner decision 3a).
//   - The whole card is tappable (stretched name link); "+ Add" sits above it. Unbuilt product pages toast (S10).
// DOM-free and browser-safe: prerendered by sections, and rendered client-side by lib/search.js and recently viewed
// from the search index rows (fromIndex()).
import { escapeHtml, formatPrice, linkAttrs, route, img, srcset, productPath, fmtCount } from '../data.js';

// Exported so a page can preload its LCP card with the same srcset and sizes (src/pages/collection.js head()).
export const SIZES = '(max-width: 767px) 46vw, (max-width: 1279px) 30vw, 22vw';
// 720 sits between 480 and 960, so a 2× laptop (a ≈ 330 px card = 660 device px) gets a sharp file without the 960.
export const CARD_WIDTHS = [360, 480, 720, 960];

/** A search-index row (lib/catalog.js searchIndex) → card data. */
export const fromIndex = (r) => ({
  handle: r.h, name: r.n, title: r.n, spec: r.s || '', tag: r.g || '', price: r.p, reviews: r.r || 0, available: !!r.a,
  img: r.i ? { file: r.i, w: 160, h: 160, white: !!r.w } : null, thumbOnly: true,
});

/** "Spice Box With Spoon In Sheesham Wood, ₹999" for labels. */
export const cardLabel = (c) => [c.name, c.available === false ? 'sold out' : formatPrice(c.price)].filter(Boolean).join(', ');

/** The [data-add] JSON the bag reads: handle, title, price, size, tag, img (a 160 px thumb), white. */
export function addPayload(c, { qty = 1 } = {}) {
  const thumb = c.img ? (c.thumbOnly ? c.img.file : `${c.img.file.replace(/\.webp$/, '')}-160.webp`) : null;
  return escapeHtml(JSON.stringify({ handle: c.handle, title: c.name, price: c.price, size: '', tag: c.tag || '', img: thumb, white: c.img?.white ? 1 : 0, qty }));
}

/** The verbatim review count, or an empty line of the same height (cards in a row keep their prices and + Add level). */
export const reviewLine = (n) => (n ? `<p class="card__rev">${fmtCount(n)} review${Number(n) === 1 ? '' : 's'}</p>` : '<p class="card__rev card__rev--none" aria-hidden="true"></p>');

/** The stall tag in two parts: the first (karigar or art type) always; " · material" only from 768 px (CSS), so on a
 *  phone the tag is one line ≤ 26 px tall and never covers the photo (the material is in the spec line). */
function tagHtml(t) {
  const i = t.indexOf(' · ');
  return i < 0 ? escapeHtml(t) : `<span class="card__tag-a">${escapeHtml(t.slice(0, i))}</span><span class="card__tag-b"> · ${escapeHtml(t.slice(i + 3))}</span>`;
}

function media(c, { eager, priority, low, sizes, row, avif }) {
  if (!c.img) return '<span class="card__media card__media--none" aria-hidden="true"></span>';
  const a = c.img, b = c.img2;
  const white = a.white ? ' card__media--white' : '';
  if (row || c.thumbOnly) {
    return `<span class="card__media${white}"><img class="card__img" src="${img(a.file)}" width="160" height="160" alt="" loading="lazy" decoding="async"></span>`;
  }
  const main = `<img class="card__img" src="${img(a.file, 480)}" srcset="${srcset(a.file, a.w, { widths: CARD_WIDTHS })}" sizes="${sizes}" width="${a.w}" height="${a.h}" alt="${escapeHtml(c.name)}" ${eager ? `${priority ? 'fetchpriority="high" ' : low ? 'fetchpriority="low" ' : ''}loading="eager"` : 'loading="lazy"'} decoding="async">`;
  const alt = b ? `<img class="card__img card__img--alt${b.white ? ' is-white' : ''}" src="${img(b.file, 480)}" srcset="${srcset(b.file, b.w, { widths: CARD_WIDTHS })}" sizes="${sizes}" width="${b.w}" height="${b.h}" alt="" loading="lazy" decoding="async">` : '';
  // avif: the main photo as AVIF with the WebP as fallback (a first-screen grid on 3× phones; collection rows 1–2).
  const first = avif ? `<picture><source type="image/avif" srcset="${srcset(a.file, a.w, { ext: 'avif', widths: CARD_WIDTHS })}" sizes="${sizes}">${main}</picture>` : main;
  return `<span class="card__media${white}"${c.lqip || ''}>${first}${alt}</span>`;
}

/**
 * @param {object} c  cardItem() (lib/catalog.js) or fromIndex(row)
 * @param {object} o  track: data-track for the add ("home_card_add", "collection_card_add", "pdp_pairs_add", "search_card_add")
 *                    eager / priority: first row only (priority = fetchpriority high, the LCP card; low = fetchpriority low,
 *                    an eager card beside the LCP card that must not compete with it) · reveal: in-view entrance
 *                    variant: 'grid' (default) | 'row' (search, compact) · tag: 'li' | 'div' · attrs: extra root attributes
 *                    avif: serve the main photo as AVIF (WebP fallback) for first-screen cards (opt-in)
 *                    mark: put the "↗ live site" mark of an unbuilt product page on the photo's corner instead of after the
 *                    name, where the two-line clamp can hide it (S10: marked before the tap); off by default (home rails)
 */
export function stallCard(c, { track = '', eager = false, priority = false, low = false, reveal = false, variant = 'grid', tag = 'li', attrs = '', cls = '', sizes = SIZES, headingTag = 'h3', mark = false, avif = false } = {}) {
  if (!c) return '';
  const row = variant === 'row';
  const link = linkAttrs(productPath(c.handle));
  const live = mark && route(productPath(c.handle)) === null;
  if (live) cls = `${cls ? `${cls} ` : ''}card--live`;
  const add = c.available === false
    ? '<p class="card__sold">Sold out</p>'
    : `<button class="card__add" type="button" data-add="${addPayload(c)}"${track ? ` data-track="${escapeHtml(track)}"` : ''} aria-label="Add to bag: ${escapeHtml(cardLabel(c))}"><span aria-hidden="true">+</span> Add</button>`;
  return `<${tag} class="card card--${row ? 'row' : 'grid'}${c.available === false ? ' is-sold' : ''}${cls ? ` ${cls}` : ''}" data-handle="${escapeHtml(c.handle)}"${reveal ? ' data-reveal' : ''}${attrs ? ` ${attrs}` : ''}>
  <div class="card__pic">${media(c, { eager, priority, low, sizes, row, avif })}${c.tag && !row ? `<span class="card__tag">${tagHtml(c.tag)}</span>` : ''}${live ? '<span class="card__live" aria-hidden="true">\u2197</span>' : ''}</div>
  <div class="card__body">
    ${row && c.tag ? `<span class="card__tag card__tag--inline">${escapeHtml(c.tag)}</span>` : ''}
    <${headingTag} class="card__name"><a class="card__link" ${link}>${escapeHtml(c.name)}${live ? '<span class="visually-hidden"> (on the live site)</span>' : ''}</a></${headingTag}>
    ${c.spec ? `<p class="card__spec">${escapeHtml(c.spec)}</p>` : ''}
    <div class="card__foot">
      <div class="card__buy">${c.available === false ? '' : `<p class="card__price">${formatPrice(c.price)}</p>`}${reviewLine(c.reviews)}</div>
      ${add}
    </div>
  </div>
</${tag}>`;
}
