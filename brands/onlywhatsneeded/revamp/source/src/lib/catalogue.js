// Shop all (DESIGN-DIRECTION §5 collection): the 14 handles of collections.json → shop-all, in the collection's order.
// Two kinds of row:
//   full  — the handle has a product row in source/products.json (title, price, rating, review count, highlights).
//   card  — only the live /shop/all card data exists (collections.json → shop-all.cards, from the live page data):
//           title, price, edition ("for") and the star value exactly as the card has it. Cards carry no review count.
// Tabs (All Products · Whey Protein · Yeast Protein · Plant Protein · Bundles · Merch, shop__all.md) are read from the
// card name (every card's category is "nutrition", so the name is the only signal): "+ … Shaker" → Bundles,
// "Metal Shaker" → Merch, else the protein type in the name. Build-time only: the browser bundle drops `cards`
// (scripts/trim-source-plugin.mjs). DOM-free. Platform port: the shop-all-screen product list (custom component).
import { getProduct, getCollection, perKg as perKgOf } from './data.js';

const cardOf = (handle) => (getCollection('shop-all')?.cards || []).find((c) => c.handle === handle) || null;
export function groupsOf(title = '') {
  // W3 r2: the isolate + shaker combo also counts under Isolate, so that filter shows both forms (pack and bundle).
  if (/\+.*Shaker/i.test(title)) return /Isolate/i.test(title) ? ['bundles', 'isolate'] : ['bundles'];
  if (/^Metal Shaker/i.test(title)) return ['merch'];
  if (/Whey Protein Isolate/i.test(title)) return ['whey', 'isolate'];
  // Concentrate = the cocoa packs only (the group is labelled "· Cocoa"): its lines (24g per scoop, natural taste of
  // cocoa, ₹/kg) must hold for every pack it counts; the 26g unflavoured pack stays under Whey (fact check W3 r3).
  if (/Whey Protein Concentrate/i.test(title)) return /unflavoured/i.test(title) ? ['whey'] : ['whey', 'concentrate'];
  if (/Yeast Protein/i.test(title)) return ['yeast'];
  if (/Plant Protein/i.test(title)) return ['plant'];
  return [];
}

/** Per-handle presentation: filter groups, pouch world, pack shots (keys of lib/data CUTOUTS / extra crops), and the
 *  protein-per-scoop and scoop-size facts with the highlight each is read from (products.json, verbatim). */
const META = {
  'whey-protein-2': { pack: 'whey', media: ['whey'], protein: '24g', proteinNote: 'per scoop', scoop: null, sharedReviews: true },
  'yeast-cocoa-1kg': { pack: 'yeast', media: ['yeast'], protein: '24g', proteinNote: 'per scoop', scoop: '38g' },
  'plant-cocoa-1kg': { pack: 'plant', media: ['plant'], protein: '24g', proteinNote: 'per scoop', scoop: '36g' },
  'whey-isolate-500g': { pack: 'isolate', media: ['isolate'], protein: '24g', proteinNote: 'per scoop', scoop: '31g' },
  // No photo of this pack in source/: the live card reuses brand/home-image-13, whose pouch reads "Contains up to 0.7%
  // soy lecithin" (the with-lecithin pack), so the preview shows a neutral outline tile instead (lib/components/pouch-soon).
  'whey-unflavoured-1kg': { pack: 'unflavoured', media: [], protein: '26g', proteinNote: 'in the name', scoop: null, photoNote: true },
  // Home grid only (collections.json home-grid): the 1 kg unflavoured WITH lecithin, ₹3,499 on its own page. Its photo
  // is brand/home-image-13 (the pouch reads "Contains up to 0.7% soy lecithin"), so this one has its pouch.
  'whey-unflavoured-1kg-mix': { pack: 'unflavoured', media: ['unflavoured'], protein: '26g', proteinNote: 'in the name', scoop: null },
  'metal-shaker': { pack: null, media: ['shaker'], capacity: '750ml' },
  'whey-cocoa-shaker-combo': { pack: 'whey', media: ['whey', 'shaker'], protein: '24g', proteinNote: 'in the name', bundle: true },
  'whey-cocoa-500g-shaker-combo': { pack: 'whey', media: ['whey500', 'shaker'], protein: '24g', proteinNote: 'in the name', bundle: true },
  'isolate-cocoa-shaker-combo': { pack: 'isolate', media: ['isolate', 'shaker'], protein: '24g', proteinNote: 'in the name', bundle: true },
  'whey-protein': { pack: 'whey', media: ['whey500'], protein: '24g', proteinNote: 'per scoop', scoop: null, sharedReviews: true },
  // 2 kg packs (1 kg x 2): the live cards use the 1 kg pouch image (same URLs as brand/home-image-11, -10, -9).
  'whey-protein-3': { pack: 'whey', media: ['whey'], protein: '24g', proteinNote: 'in the name', scoop: null, multi: 2 },
  'yeast-cocoa-2kg': { pack: 'yeast', media: ['yeast'], protein: '24g', proteinNote: 'in the name', scoop: null, multi: 2 },
  'plant-cocoa-2kg': { pack: 'plant', media: ['plant'], protein: '24g', proteinNote: 'in the name', scoop: null, multi: 2 },
  'plant-cocoa-1kg-shaker-combo': { pack: 'plant', media: ['plant', 'shaker'], protein: '24g', proteinNote: 'in the name', bundle: true },
};

const editionOf = (t) => (/unflavoured/i.test(t) ? 'Unflavoured Edition' : /cocoa/i.test(t) ? 'Cocoa Edition' : '');

/** Pack size = the last weight in a "|"-split name ("24g … | 1Kg Pack | Cocoa"); the leading "24g" is protein. */
export function packSize(title) {
  if (!/\|/.test(title) || /\+/.test(title)) return null;
  const multi = title.match(/\((\d+)\s*kg\s*x\s*(\d+)\)/i); // "2Kg Pack (1Kg x 2)", "(1kg x2)"
  if (multi) return { kg: +multi[1] * +multi[2], label: `${multi[2]} × ${multi[1]} kg` };
  const m = [...title.matchAll(/(\d+(?:\.\d+)?)\s*(kg|g)\b/gi)].filter((x) => title.indexOf(x[0]) > 0).pop();
  if (!m) return null;
  const kg = m[2].toLowerCase() === 'kg' ? +m[1] : +m[1] / 1000;
  return { kg, label: kg >= 1 ? `${kg} kg` : `${Math.round(kg * 1000)} g` };
}
/** ₹/kg computed from the listed price and the pack size in the name (protein packs only, never bundles): the shared
 *  lib/data.js formatter, so cards, chips and the search index print the same number. */
export const perKg = (price, size) => (price && size ? perKgOf(price, size.kg) : null);

/** One catalogue item: products.json row (or the shop-all card) + the presentation META. Exported for the home grid. */
export function itemOf(handle, i = 0) {
  const p = getProduct(handle);
  const card = cardOf(handle);
  const m = META[handle] || { media: [] };
  const kind = p ? 'full' : card ? 'card' : 'none';
  const title = p?.title.trim() ?? card?.title.trim() ?? null;
  const price = p?.price_min ?? card?.price ?? null;
  const size = title ? packSize(title) : null;
  return {
    i, handle, kind, title, price, size, kg: m.bundle ? null : perKg(price, size), groups: groupsOf(title || ''),
    edition: (card?.for ?? '').trim() || (title ? editionOf(title) : ''),
    // Ratings verbatim: products.json rating + review_count, or the card's star value alone (cards carry no count).
    rating: p ? (p.rating ? { star: String(p.rating), count: p.review_count } : null) : card?.rating ? { star: String(card.rating), count: null } : null,
    units: p?.units_sold_label || null,
    highlights: p?.highlights || [],
    ...m,
  };
}

/** The 14 shop-all items, in collection order. */
export function shopAll() {
  return (getCollection('shop-all')?.product_handles || []).map((handle, i) => itemOf(handle, i));
}

/** Chip filters, in the live tab order (content/shop__all.md). `fills` = the pouches that dock into the swatch. */
export const FILTERS = [
  { key: 'all', label: 'All Products', fills: [] },
  { key: 'whey', label: 'Whey Protein', fills: ['whey', 'isolate', 'unflavoured'] },
  { key: 'yeast', label: 'Yeast Protein', fills: ['yeast'] },
  { key: 'plant', label: 'Plant Protein', fills: ['plant'] },
  { key: 'bundles', label: 'Bundles', fills: [] },
  { key: 'merch', label: 'Merch', fills: ['shaker'] },
];
/** Chooser sub-filters (not tabs on the live site): they press their parent chip. */
export const SUBFILTERS = { concentrate: { parent: 'whey', label: 'Whey Protein Concentrate · Cocoa' }, isolate: { parent: 'whey', label: 'Whey Protein Isolate' } };

/** The Colour Code row (§4.6): six pouches, left to right, and the chip each docks into. */
export const ROW = [
  { key: 'whey', chip: 'whey', name: 'Whey Protein Concentrate, cocoa' },
  { key: 'isolate', chip: 'whey', name: 'Whey Protein Isolate, cocoa' },
  { key: 'unflavoured', chip: 'whey', name: 'Whey Protein Concentrate, unflavoured' },
  { key: 'yeast', chip: 'yeast', name: 'Yeast Protein, cocoa' },
  { key: 'plant', chip: 'plant', name: 'Plant Protein, cocoa' },
  { key: 'shaker', chip: 'merch', name: 'Metal Shaker (White)' },
];

/* ---------- V2 (W2) facets and sort. Flavour and pack size are read from the name (and the live card's "Cocoa Edition"
   for the combos, whose names omit it); bundles count under the size of the pouch they hold; the shaker has neither. */
export const FACETS = {
  flavour: [{ key: 'cocoa', label: 'Cocoa' }, { key: 'unflavoured', label: 'Unflavoured' }],
  size: [{ key: '500g', label: '500 g' }, { key: '1kg', label: '1 kg' }, { key: '2kg', label: '2 kg' }],
};
/** Sort options. "As listed" = the live /shop/all order (collections.json), not a ranking. */
export const SORTS = [
  { key: 'listed', label: 'As listed' }, { key: 'price-asc', label: 'Price: low to high' }, { key: 'price-desc', label: 'Price: high to low' },
  { key: 'kg-asc', label: '₹/kg: low to high' }, { key: 'rating-desc', label: 'Rating: high to low' },
];
export function flavourOf(it) {
  if (it.capacity) return '';
  if (/unflavoured/i.test(it.title || '')) return 'unflavoured';
  return /cocoa/i.test(`${it.title} ${it.edition}`) ? 'cocoa' : '';
}
export function sizeKeyOf(it) {
  if (it.capacity) return '';
  const kg = it.size?.kg ?? (() => { const m = (it.title || '').split(' + ')[0].match(/(\d+(?:\.\d+)?)\s*(kg|g)\s*$/i); return m ? (m[2].toLowerCase() === 'kg' ? +m[1] : +m[1] / 1000) : null; })();
  return kg === 0.5 ? '500g' : kg === 1 ? '1kg' : kg === 2 ? '2kg' : '';
}
/** Listed parts of each bundle / 2 kg pack (handles), for savings arithmetic on listed prices only. */
export const PARTS = {
  'whey-cocoa-shaker-combo': ['whey-protein-2', 'metal-shaker'],
  'whey-cocoa-500g-shaker-combo': ['whey-protein', 'metal-shaker'],
  'isolate-cocoa-shaker-combo': ['whey-isolate-500g', 'metal-shaker'],
  'plant-cocoa-1kg-shaker-combo': ['plant-cocoa-1kg', 'metal-shaker'],
  'whey-protein-3': ['whey-protein-2', 'whey-protein-2'],
  'yeast-cocoa-2kg': ['yeast-cocoa-1kg', 'yeast-cocoa-1kg'],
  'plant-cocoa-2kg': ['plant-cocoa-1kg', 'plant-cocoa-1kg'],
};
/** {parts:[item], sum, price, less} for a handle in PARTS, from the listed prices (build time). `less` < 0 = dearer. */
export function savingsOf(handle, items = shopAll()) {
  const it = items.find((x) => x.handle === handle);
  const parts = (PARTS[handle] || []).map((h) => items.find((x) => x.handle === h));
  if (!it?.price || !parts.length || parts.some((x) => !x?.price)) return null;
  const sum = parts.reduce((t, x) => t + x.price, 0);
  return { it, parts, sum, price: it.price, less: sum - it.price };
}

/* ---------- Filter state (browser only): chips, shelf pouches, facets, sort and the compare table call these; the
   grid and the rail listen for `shop:filter` ({ key: type, flavour, size, sort, scroll, source }). `scroll`: bring
   the grid into view when it is below the fold. ---------- */
const state = { key: 'all', flavour: '', size: '', sort: 'listed' };
export const getFilter = () => state.key;
export const getState = () => ({ ...state });
const emit = (scroll, source) => window.dispatchEvent(new CustomEvent('shop:filter', { detail: { ...state, scroll, source } }));
export function setFilter(key, { scroll = true, source = '' } = {}) {
  state.key = key;
  if (key === 'all' && source === 'reset') { state.flavour = ''; state.size = ''; state.sort = 'listed'; }
  emit(scroll, source);
}
/** Toggle a facet value (tapping the pressed one clears it). */
export function setFacet(name, value, { scroll = true, source = 'facets' } = {}) {
  state[name] = state[name] === value ? '' : value;
  emit(scroll, source);
}
export function setSort(key, { scroll = true } = {}) {
  state.sort = key;
  emit(scroll, 'sort');
}
/** Parent chip of a filter key ("isolate" presses "Whey Protein"). */
export const chipOf = (key) => SUBFILTERS[key]?.parent || key;
export const filterLabel = (key) => SUBFILTERS[key]?.label || FILTERS.find((f) => f.key === key)?.label || '';
