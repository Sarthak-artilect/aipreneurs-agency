// The Wardrobe Switch state (DESIGN-DIRECTION §4.5, §5 Collection 1–3; CRO C1, C2, C6). Brand-only engine shared by
// the collection sections: the line chips (col-shop), the H1 word, count and fabric note (col-head), the grid and the
// phone bar. Facts only from products.json via data.js / catalogue.js:
//   - Lines are computed at build from each product's own "Material:" line, so no card is ever filed under a fabric it
//     does not state (DESIGN-DIRECTION §6 "must not name a fabric that is not in the product's own Material: line"):
//     T-shirt PJs = the sets of this collection that are also in "Tshirt PJs by PC"; Satin / Velvet = "Material: Satin" /
//     "Material: Velvet"; Printed sets = every other set (Soft Cotton Blend, Cotton Rayon, Pure Cotton).
//   - Counts, price ranges and size ranges are computed from the same data, never typed in.
// Shopify port: the line chips become collection filters on a "fabric" metafield (or product type cleaned up to the
// same four values); state lives in the URL (?line=velvet&size=3XL&sort=price-ascending).
import { productsIn, getCollection, formatPrice } from './data.js';
import { cardData, materialOf } from './catalogue.js';

export const HANDLE = 'all-sleepwear-women';
const TSHIRT = new Set(getCollection('tshirt-pjs-by-pc')?.product_handles || []);

export { materialOf }; // lives in catalogue.js (card lines use it too)

/** Size order as the store lists it (S … 6XL). */
export const SIZE_ORDER = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];

/** The collection, in its own order, with the fields the page filters on. */
export const items = productsIn(HANDLE).map((p, i) => {
  const c = cardData(p);
  if (!c) return null;
  const mat = materialOf(p);
  const line = TSHIRT.has(p.handle) ? 'tshirt' : /^velvet$/i.test(mat) ? 'velvet' : /^satin$/i.test(mat) ? 'satin' : 'printed';
  const sizes = c.variants.filter((v) => v.available).map((v) => v.size);
  return { handle: p.handle, c, mat, line, sizes, price: c.price, order: i, published: p.published_at || '' };
}).filter(Boolean);

const sizeSpan = (list) => {
  const idx = (s) => SIZE_ORDER.indexOf(s);
  const maxOf = (x) => x.sizes.reduce((m, s) => Math.max(m, idx(s)), -1);
  const minAll = Math.min(...list.map((x) => Math.min(...x.sizes.map(idx).filter((n) => n >= 0))));
  const maxAll = Math.max(...list.map(maxOf));
  const maxCommon = Math.min(...list.map(maxOf)); // the largest size every set in the line comes in
  return { from: SIZE_ORDER[minAll], common: SIZE_ORDER[maxCommon], to: SIZE_ORDER[maxAll] };
};
/** "Sizes S–3XL" or "Sizes S–3XL on every set; 4XL–6XL on selected sets" (computed from the in-stock variants; never
 *  "plus-size"). One line at 390 px; the Size filter shows the exact count per size (collection fix round 3). */
export function sizeLine(list) {
  if (!list.length) return '';
  const s = sizeSpan(list);
  if (s.common === s.to) return `Sizes ${s.from}–${s.to}`;
  const core = SIZE_ORDER.slice(SIZE_ORDER.indexOf(s.from), SIZE_ORDER.indexOf(s.common) + 1);
  // "on every set" only when every set really has every core size in stock; otherwise the plain range.
  if (!list.every((x) => core.every((z) => x.sizes.includes(z)))) return `Sizes ${s.from}–${s.to}`;
  const next = SIZE_ORDER[SIZE_ORDER.indexOf(s.common) + 1];
  return `Sizes ${s.from}–${s.common} on every set; ${next === s.to ? s.to : `${next}–${s.to}`} on selected sets`;
}
/** "₹1,450–₹3,500" (or one price). */
export function priceRange(list) {
  const ps = list.map((x) => x.price);
  const lo = Math.min(...ps), hi = Math.max(...ps);
  return lo === hi ? formatPrice(lo) : `${formatPrice(lo)}–${formatPrice(hi)}`;
}

/**
 * The lines, each with its word (H1), its type personality (axes per §4.5) and its note.
 * Notes quote the products' own "Material:" values; a line whose fabric varies names its fabrics and says so.
 */
const uniq = (a) => [...new Set(a)];
const of = (key) => (key === 'all' ? items : items.filter((x) => x.line === key));
const matsOf = (key) => uniq(of(key).map((x) => x.mat).filter(Boolean));
// thumb = the chip's 40 px round photo (public/img/t/, 160 w): one daylight shot of the line.
// T-shirt PJs here are the sets of this collection that are also in the store's "T-shirt PJs by PC" collection; that
// collection holds more sets (16) than this page shows (9), so the note links to the whole line (`more`) with its count.
const TSHIRT_ALL = getCollection('tshirt-pjs-by-pc')?.product_handles?.length || 0;
// Satin / Velvet are counted by each product's own "Material:" line (Satin 6, Velvet 14), not the store's category field
// (Satin Nightwear 7, Velvet Nightwear 10): "Butterfly Cotton Nightwear" is filed as Satin but says Cotton Rayon, and four
// velvet sets are filed as Printed / Pyjama Nightwear (see lib/collection-scope.json "_counts" and brand.js open questions).
// The counting method is not shown to shoppers (collection fix round 3); it is an open question in the footer.
export const LINES = [
  { key: 'all', chip: 'All', word: 'All Sleepwear', axes: { wdth: 92, wght: 760 }, thumb: 'sardines-tshirt-pjs-by-pc-1.webp',
    note: () => 'T-shirt PJs, printed shirt sets, satin and velvet.' },
  { key: 'tshirt', chip: 'T-shirt PJs', word: 'T-shirt PJs', axes: { wdth: 150, wght: 900 }, slay: true, thumb: 'pretty-gangsta-tshirt-pjs-by-pc-9.webp',
    note: () => `Material: ${matsOf('tshirt').join(' / ')}.`,
    more: TSHIRT_ALL ? { label: `All ${TSHIRT_ALL} T-shirt PJs by PC`, live: '/collections/tshirt-pjs-by-pc' } : null },
  { key: 'printed', chip: 'Printed sets', word: 'Printed sets', axes: { wdth: 100, wght: 700 }, thumb: 'stripes-heart-nightwear-1.webp',
    note: () => `Material: ${matsOf('printed').join(', ').replace(/, ([^,]*)$/, ' or $1')}, named on each product page.` },
  { key: 'satin', chip: 'Satin', word: 'Satin', axes: { wdth: 70, wght: 400 }, thumb: 'sky-blue-satin-co-rd-set-women-1.webp',
    note: () => `Material: ${matsOf('satin').join(', ')}.` },
  { key: 'velvet', chip: 'Velvet', word: 'Velvet', axes: { wdth: 120, wght: 600 }, thumb: 'heart-velvet-nightwear-mehroon-1.webp',
    note: () => `Material: ${matsOf('velvet').join(', ')}.` },
].map((l) => ({ ...l, list: of(l.key) })).filter((l) => l.list.length);
export const lineOf = (key) => LINES.find((l) => l.key === key) || LINES[0];

/** Price bands from the real prices of the collection (₹1,450–₹3,500). */
export const BANDS = [
  { key: 'lt1600', label: `Under ${formatPrice(1600)}`, test: (p) => p < 1600 },
  { key: '1600', label: `${formatPrice(1600)}–${formatPrice(1999)}`, test: (p) => p >= 1600 && p < 2000 },
  { key: '2000', label: `${formatPrice(2000)}–${formatPrice(2499)}`, test: (p) => p >= 2000 && p < 2500 },
  { key: '2500', label: `${formatPrice(2500)} and up`, test: (p) => p >= 2500 },
].filter((b) => items.some((x) => b.test(x.price)));

export const SORTS = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'newest', label: 'Newest' },
];

/** The meta / og description line, computed from the same data so it cannot drift (collection page <head>). */
export const metaLine = () => `${items.length} women's sleepwear sets from ${priceRange(items).replace('–', ' to ')}: T-shirt PJs, printed shirt sets, satin and velvet, in ${sizeLine(items).replace(/^Sizes/, 'sizes')}.`;

/* ---------- State: one object, listeners told on change ---------- */
export const state = { line: 'all', sizes: new Set(), bands: new Set(), sort: 'featured' };
const subs = new Set();
export const onChange = (fn) => { subs.add(fn); return () => subs.delete(fn); };
/** Change the state; `why` tells listeners what changed ('line' runs the Wardrobe Switch; filters only reflow). */
export function update(patch, why = 'filter') {
  const prev = { ...state, sizes: new Set(state.sizes), bands: new Set(state.bands) };
  Object.assign(state, patch);
  subs.forEach((fn) => fn({ why, prev }));
}

const passSize = (x, sizes) => !sizes.size || x.sizes.some((s) => sizes.has(s));
const passBand = (x, bands) => !bands.size || BANDS.some((b) => bands.has(b.key) && b.test(x.price));
const passLine = (x, line) => line === 'all' || x.line === line;

/** A look-only preview of a line (the first-visit demo): col-head and the chips show `key`, the grid and state stay. */
export function preview(key) { subs.forEach((fn) => fn({ why: 'preview', key })); }

/** The visible list for a state, sorted. */
export function results(s = state) {
  const list = items.filter((x) => passLine(x, s.line) && passSize(x, s.sizes) && passBand(x, s.bands));
  if (s.sort === 'price-asc') list.sort((a, b) => a.price - b.price || a.order - b.order);
  else if (s.sort === 'price-desc') list.sort((a, b) => b.price - a.price || a.order - b.order);
  else if (s.sort === 'newest') list.sort((a, b) => (b.published > a.published ? 1 : b.published < a.published ? -1 : a.order - b.order));
  return list;
}
/** How many sets a size would show with every other filter kept (greys impossible sizes before the tap). */
export const sizeCount = (size, s = state) =>
  items.filter((x) => passLine(x, s.line) && passBand(x, s.bands) && x.sizes.includes(size)).length;
export const bandCount = (band, s = state) =>
  items.filter((x) => passLine(x, s.line) && passSize(x, s.sizes) && band.test(x.price)).length;
/** Sizes present in the collection, in store order. */
export const SIZES = SIZE_ORDER.filter((s) => items.some((x) => x.sizes.includes(s)));
export const activeFilters = (s = state) => s.sizes.size + s.bands.size;
