// BUILD-TIME catalogue (Node / SSR only). Imports the full source files; the browser build replaces them with empty shells
// (scripts/trim-source-plugin.mjs), and nothing a browser section runs may call this module. Sections call it inside
// render(); the collection and the search fetch homes-index.json (see files() in src/prerender.js).
// Port: lib/catalog.ts (a server-side loader in Next.js).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import products from '@source/products.json';
import collections from '@source/collections.json';
import stayPrices from '@source/stay-prices.json';
import manifest from '@source/assets/manifest.json';
import { areaSlug } from './data.js';
import { startIso } from './dates.js';

export { products, collections };
const CONTENT = fileURLToPath(new URL('../../../source/content/', import.meta.url));
const byHandle = new Map(products.map((p) => [p.handle, p]));
export const getProduct = (handle) => byHandle.get(handle) || null;

/** The page's own price line, word for word (source/stay-prices.json, written by engine/tools/stay-prices.js):
 *  { kind: 'nights' | 'nightly' | 'request', label, amount, from, nights }. Never computed, never "total". */
export const priceOf = (handle) => stayPrices.homes[handle] || { kind: 'request', label: 'Price on request', amount: null, from: null, nights: null };
export const hasPrice = (handle) => priceOf(handle).kind !== 'request';

/** "Guest favourite" is printed on a home's own page (CRO-SPEC §4). Read once from its content file. */
const favCache = new Map();
export function isFavourite(handle) {
  if (!favCache.has(handle)) {
    let t = '';
    try { t = readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8'); } catch {}
    // the home's own header line ("1 bedroom apartment · Guest favourite<Title>") sits just after the first rule; the pages also list
    // other homes' badges further down, and the heading list above the rule names no badge
    const body = t.split('\n---\n')[1] || '';
    favCache.set(handle, /·\s*Guest favourite/.test(body.slice(0, 400)));
  }
  return favCache.get(handle);
}

/** The bedroom text as the home's own page words it when it adds a room ("2 bedrooms + maid's room", "1 bedroom + study"). */
const bedCache = new Map();
export function bedroomText(handle) {
  if (!bedCache.has(handle)) {
    let t = '';
    try { t = readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8'); } catch {}
    const head = (t.split('\n---\n')[1] || '').slice(0, 400);
    const m = head.match(/(\d+ bedrooms? \+ [^·]+?) ·/);
    // 7c2b8: the page's type line says "Studio" while products.json and its facts line say one bedroom; the type line is what the card and summary print
    bedCache.set(handle, m ? m[1].trim() : /HomeStays\S*Studio ·/.test(head) ? 'Studio' : null);
  }
  return bedCache.get(handle);
}

/** Photos of a home: [{ file: '<handle>-1.webp', width, height, alt }], dusk-first order as crawled. */
const photosBy = new Map();
for (const m of manifest.products || []) {
  if (!m.web) continue;
  const list = photosBy.get(m.product) || [];
  list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
  photosBy.set(m.product, list);
}
export function photosOf(handle) {
  const p = byHandle.get(handle);
  return (photosBy.get(handle) || []).sort((a, b) => a.index - b.index).map((m, i) => ({
    ...m, alt: `${p?.title || handle}${i ? `, photo ${i + 1}` : ''}`,
  }));
}

/** The home's own page figure: "4.83 · 30 reviews" in its header line (products.json can sit 0.01 above it: fact check 29 Nov). Falls back to products.json. */
const rateCache = new Map();
export function ownRating(handle) {
  if (!rateCache.has(handle)) {
    const p = byHandle.get(handle);
    let t = '';
    try { t = readFileSync(`${CONTENT}properties__${handle}.md`, 'utf8'); } catch {}
    const m = (t.split('\n---\n')[1] || '').slice(0, 900).match(/(\d(?:\.\d+)?) · (\d+) reviews?/);
    rateCache.set(handle, m ? { r: m[1], n: Number(m[2]) } : { r: p?.rating ?? null, n: p?.review_count ?? 0 });
  }
  return rateCache.get(handle);
}

/** Compact row for cards, rails, the collection and the search. Short keys keep homes-index.json small.
 *  h handle · t title · a area (or "Dubai") · c city · b bedrooms · s sleeps · r rating (the page figure) · n reviews ·
 *  x bedroom words when they add a room · p price line · k price kind · f guest favourite · e pets allowed · i photo base ('<handle>-1') */
export function homeRow(handle) {
  const p = byHandle.get(handle);
  if (!p) return null;
  const st = p.stay || {};
  const pr = priceOf(handle);
  const own = ownRating(handle);
  const row = {
    h: handle, t: p.title, a: st.area || st.city || '', c: st.city || '', b: st.bedrooms ?? null, s: st.sleeps ?? null,
    r: own.r || null, n: own.n || 0, p: pr.kind === 'nightly' ? `from ${pr.label}` : pr.label, k: pr.kind, i: `${handle}-1`,
  };
  if (pr.kind === 'nights') { row.u = pr.amount; row.m = pr.nights; row.d = startIso(pr.from, stayPrices.crawled); } // the page's own figure, nights and start date (sort, "your dates" check; never a total)
  else if (pr.kind === 'nightly') row.u = pr.amount;
  if (isFavourite(handle)) row.f = 1;
  const bt = bedroomText(handle);
  if (bt) row.x = bt; // x: the page's own bedroom words when they add a room
  if (st.pets_allowed) row.e = 1;
  return row;
}

/** Dubai homes in the live collection's order (collections.json "stays-dubai"), falling back to products.json order. */
export function dubaiHandles() {
  const col = collections.find((c) => c.handle === 'stays-dubai');
  const ordered = (col?.product_handles || []).filter((h) => byHandle.get(h)?.stay?.city === 'Dubai');
  const rest = products.filter((p) => p.stay?.city === 'Dubai' && !ordered.includes(p.handle)).map((p) => p.handle);
  return [...ordered, ...rest];
}
export const dubaiRows = () => dubaiHandles().map(homeRow);

/** Areas of Dubai with their home counts, largest first, then A to Z (counts computed, never typed). */
export function dubaiAreas() {
  const n = new Map();
  for (const h of dubaiHandles()) { const a = byHandle.get(h).stay.area; if (a) n.set(a, (n.get(a) || 0) + 1); }
  const pages = new Set(collections.map((c) => c.handle)); // only areas that have their own page on the live site (14); a home in another area shows under All Dubai
  return [...n].map(([name, count]) => ({ name, count, slug: areaSlug(name) })).filter((a) => pages.has(`stays-dubai-${a.slug}`)).sort((x, y) => y.count - x.count || x.name.localeCompare(y.name));
}

/** The compact index the browser fetches on the first search / load-more tap: all 109 homes, rows as homeRow(). */
export const homesIndex = () => products.map((p) => homeRow(p.handle));


/* ---------- Collection (Dubai) ---------- */
/** Filter features the data supports (CRO-SPEC C2: a chip the data cannot compute is left out). amenity = the exact name in products.json stay.amenities. */
export const FEATURES = [
  { id: 'pets', label: 'Pets allowed', test: (p) => !!p.stay.pets_allowed },
  { id: 'balcony', label: 'Balcony', amenity: 'Balcony' },
  { id: 'gym', label: 'Gym access', amenity: 'Gym access' },
  { id: 'workspace', label: 'Dedicated workspace', amenity: 'Dedicated workspace' },
  { id: 'beach', label: 'Beach access', amenity: 'Beach access' },
  { id: 'pool', label: 'Shared pool', amenity: 'Shared pool' },
];
const hasFeature = (p, f) => (f.test ? f.test(p) : (p.stay.amenities || []).includes(f.amenity));
export const BEDROOM_KEYS = [{ key: '0', label: 'Studio' }, { key: '1', label: '1 bedroom' }, { key: '2', label: '2 bedrooms' }, { key: '3', label: '3 bedrooms' }, { key: '4', label: '4 bedrooms' }];
export const SLEEPS_MIN = [2, 4, 6, 8];

/** Row for the collection: homeRow + g (feature bits, FEATURES order). A home with no price keeps the plan's label "Price on request". */
export function collectionRow(handle) {
  const row = homeRow(handle);
  const p = byHandle.get(handle);
  row.g = FEATURES.reduce((n, f, i) => (hasFeature(p, f) ? n | (1 << i) : n), 0);
  if (row.k === 'request') row.p = 'Price on request';
  return row;
}
/** dubai-index.json: all Dubai homes in the live order (fetched on the first filter, sort or "show more"; 73 compact rows). */
export const dubaiIndex = () => ({ crawled: stayPrices.crawled, features: FEATURES.map((f) => ({ id: f.id, label: f.label })), rows: dubaiHandles().map(collectionRow) });

/** Counts for the filter sheet, computed from products.json over all 73 Dubai homes (Studio 8 · 1 bedroom 27 ...). */
export function dubaiFacets() {
  const ps = dubaiHandles().map((h) => byHandle.get(h));
  return {
    bedrooms: BEDROOM_KEYS.map((b) => ({ ...b, count: ps.filter((p) => String(p.stay.bedrooms) === b.key).length })).filter((b) => b.count),
    sleeps: SLEEPS_MIN.map((n) => ({ n, count: ps.filter((p) => (p.stay.sleeps || 0) >= n).length })).filter((s) => s.count),
    features: FEATURES.map((f) => ({ id: f.id, label: f.label, count: ps.filter((p) => hasFeature(p, f)).length })).filter((f) => f.count),
  };
}

/** Riyadh homes with a price (home.md prints them; the page lines come from stay-prices.json). */
export const riyadhHandles = () => products.filter((p) => p.stay?.city === 'Riyadh' && hasPrice(p.handle)).map((p) => p.handle);

/** Photo names the browser builds at runtime (load more, filters, session rails): image-list.txt makes the build generate them. */
export function runtimeImages(handles) {
  return handles.flatMap((h) => [360, 480, 720].map((w) => `${h}-1-${w}.webp`)).join('\n');
}
