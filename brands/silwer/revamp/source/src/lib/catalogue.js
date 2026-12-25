// Catalogue view of products.json for cards, search, the bag and the size step. Per-product facts the storefront JSON
// lacks (series, colour, type line, ratings) are read from the product pages and quoted verbatim, with their file.
// Shopify port: product.metafields (series, type line), the reviews app's product rating, snippets/card-product.liquid.
import { products, getProduct, formatPrice, sizesOf, linkAttrs, escapeHtml } from './data.js';

/** The two series (content/home.md tiles; product "Specifications"; collections.json counts). */
export const SERIES = {
  active: {
    key: 'active', name: 'Active', count: 3, price: 5499, compareAt: 5999,
    line: 'Built for movement. Made for more.', // content/home.md
    type: 'Men\'s Walking & Jogging Shoes', typeShort: 'Walking & jogging', // product pages
    closure: 'Elastic lacing for easy entry', // products__silwer-active-*.md "Closure"
    differentiator: 'Elastic laces, set once', // short form of "Elastic lacing for easy entry" + "Set once, step in" (product pages)
  },
  ease: {
    key: 'ease', name: 'Ease', count: 2, price: 4299, compareAt: null, // live shows "MRP ₹0": no MRP (client question)
    line: 'Opens wide on top. Adapts to you.', // content/home.md
    type: 'Men\'s Walking', typeShort: 'Walking', // product pages
    closure: 'Hook-and-loop strap', // products__silwer-ease-*.md "Closure type: Hook-and-loop strap, one hand easy sticky strap"
    differentiator: 'Open-top strap', // short form of "Open top, Adjustable volume" + the strap (Ease product pages)
  },
};

/** Ratings exactly as the live store shows them (content/products__*.md, collections__all.md, seen 2026-11-20/21). */
export const RATINGS = {
  'silwer-active-ink-blue': { score: '5.0', count: 6 },
  'silwer-active-ice-blue': { score: '5.0', count: 6 },
  'silwer-active-lime-white': { score: '5.0', count: 5 },
  'silwer-ease-castle-grey': { score: '4.7', count: 11 },
  'silwer-ease-kohl-black': { score: '5.0', count: 1 },
};

/** Catalogue order of /collections/all (source/missing.md hand notes): Ice Blue, Ink Blue, Lime White, Castle Grey, Kohl Black. */
export const ORDER = ['silwer-active-ice-blue', 'silwer-active-ink-blue', 'silwer-active-lime-white', 'silwer-ease-castle-grey', 'silwer-ease-kohl-black'];

const titleCase = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

/** Everything a card, a search result or the bag needs about one product. */
export function info(pOrHandle) {
  const p = typeof pOrHandle === 'string' ? getProduct(pOrHandle) : pOrHandle;
  if (!p) return null;
  const s = (p.collections || []).includes('ease') || /EASE/.test(p.title) ? SERIES.ease : SERIES.active;
  const colour = titleCase(p.title.split('—')[1]?.trim() || p.title);
  const price = Number(p.price_min);
  const compareAt = p.compare_at_max && Number(p.compare_at_max) > price ? Number(p.compare_at_max) : null;
  const sizes = sizesOf(p);
  return {
    p, handle: p.handle, series: s, colour,
    name: `${s.name} — ${colour}`, // "Active — Ink Blue"
    title: `Silwer ${s.name} — ${colour}`, // "Silwer Active — Ink Blue"
    price, compareAt, off: compareAt ? Math.round(((compareAt - price) / compareAt) * 100) : 0,
    rating: RATINGS[p.handle] || null,
    sizes, inStock: sizes.filter((x) => x.available).map((x) => x.size),
    img: `${p.handle}-1`, imgAlt: `${p.handle}-4`, // exported as -480 / -720 (scripts/images.mjs)
    alt: `Silwer ${s.name} ${colour}, a pair of men's walking shoes`, // from the name + the category the page states
    altSide: `Silwer ${s.name} ${colour}, side view`,
    path: `/products/${p.handle}`,
  };
}
export const all = () => ORDER.map(info).filter(Boolean);
export const inSeries = (key) => all().filter((x) => x.series.key === key);

/** Price markup: ₹5,499 · MRP ₹5,999 struck · 8% off (Active); ₹4,299 alone (Ease, never "MRP ₹0"). */
export function priceHtml(x, { lg = false } = {}) {
  return `<span class="t-price${lg ? ' t-price--lg' : ''}" data-price>${formatPrice(x.price)}</span>${x.compareAt
    ? ` <s class="t-strike"><span class="visually-hidden">was </span>MRP ${formatPrice(x.compareAt)}</s> <span class="t-off">${x.off}% off</span>` : ''}`;
}

/** The SVG star (no font has ★) and the verbatim score + count. */
export const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z"/></svg>';
export function ratingHtml(r, { long = false } = {}) {
  if (!r) return '';
  const word = r.count === 1 ? 'review' : 'reviews';
  return `<span class="rating">${STAR}<span class="num">${r.score}</span> <span class="rating__n">${long ? `· ${r.count} ${word}` : `(${r.count})`}</span><span class="visually-hidden"> out of 5, ${r.count} ${word}</span></span>`;
}

/** The [data-add] payload for a product. Without a size, the bag opens on its size step (lib/bag.js). */
export function addPayload(x, size = null, qty = 1) {
  const o = { handle: x.handle, title: x.name, price: x.price, img: `${x.img}-480.webp`, series: x.series.key, qty };
  if (size) o.size = `UK ${size}`;
  return escapeHtml(JSON.stringify(o));
}
export const productLink = (x) => linkAttrs(x.path);
export { products };
