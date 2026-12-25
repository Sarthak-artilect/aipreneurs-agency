// The collection's own data (DESIGN-DIRECTION §5 "Collection", rows 2–3; curation rule): the Featured order and, per
// product, the facts the chips, the Filters sheet and the sorts read. Everything is derived from lib/data.js (prices,
// ratings, categories) and lib/curation.js (contents): nothing is typed here. DOM-free (prerendered and in the browser).
// Shopify port: the collection's sort_by + Search & Discovery filters (product type, a "pieces" metafield, price).
import { curated, getProduct, CATEGORIES, RATINGS, POUCH_SET, NR } from './data.js';
import { CONTENTS } from './curation.js';

/** Cards shown before "Show N more" (three rows of four on desktop, six rows of two on phones). */
export const FIRST = 12;

/** Pieces in the box, as the card's "what's inside" line counts them: the makeup or body-care items, the name pouch not
 *  counted ("5 pieces + name pouch" is a 5), and the pouch alone is 1 (CONTENTS, quoted from each Net Quantity line). */
export const piecesOf = (h) => (CONTENTS[h]?.pieces || []).filter((p) => p !== 'pouch').length || 1;

/** Price bands from the real prices (₹299 … ₹2,999): every band holds products (9 · 11 · 9 · 2 at the time of writing). */
const n = (v) => v.toLocaleString('en-IN');
export const PRICE_BANDS = [
  { key: 'u500', label: `Under ₹${n(500)}`, min: 0, max: 499 },
  { key: '500', label: `₹${n(500)}–${n(999)}`, min: 500, max: 999 },
  { key: '1000', label: `₹${n(1000)}–${n(1999)}`, min: 1000, max: 1999 },
  { key: '2000', label: `₹${n(2000)}+`, min: 2000, max: Infinity },
];
export const bandOf = (price) => PRICE_BANDS.find((b) => price >= b.min && price <= b.max)?.key || '';

export const SORTS = [
  ['featured', 'Featured'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
  ['reviews', 'Most reviewed'],
  ['rating', 'Rating'],
];

const KITS = new Set(CATEGORIES.find((c) => c.key === 'kits').handles);
/** kits | singles | body: the page leads with the kits, then single pieces, then body care (§5 Collection 3). */
export const groupOf = (h) => (KITS.has(h) ? 'kits' : CONTENTS[h]?.line === 'body' ? 'body' : 'singles');

/** Featured: the hero's two kits first, in the home order (owner decision 3: the pouch set, then Natural Radiance), then
 *  the other kits by pieces (most first), then single pieces, then body care; the store's own shop-all order within
 *  each step. Offer SKUs and sold-out items are never here (curated()). */
export const FEATURED = (() => {
  const list = curated();
  const rank = new Map(list.map((h, i) => [h, i]));
  const lead = [POUCH_SET, NR];
  const kits = list.filter((h) => groupOf(h) === 'kits' && !lead.includes(h))
    .sort((a, b) => piecesOf(b) - piecesOf(a) || rank.get(a) - rank.get(b));
  return [...lead, ...kits, ...list.filter((h) => groupOf(h) === 'singles'), ...list.filter((h) => groupOf(h) === 'body')];
})();

/** The facts one grid item carries as data attributes (filter, sort). */
export function factsOf(h) {
  const p = getProduct(h);
  const r = RATINGS[h];
  return {
    cats: CATEGORIES.filter((c) => c.handles.includes(h)).map((c) => c.key),
    pieces: piecesOf(h),
    price: Number(p.price_min),
    band: bandOf(Number(p.price_min)),
    rating: r ? Number(r[0]) : 0,
    count: r ? r[1] : 0,
  };
}
