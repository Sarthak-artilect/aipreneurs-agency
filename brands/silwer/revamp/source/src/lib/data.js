// Data loader: every fact comes from clients/<slug>/source via the @source alias (bundled at build time).
// Sections import from here (and brand.js, catalogue.js), never from @source directly, so the Liquid port has one
// mapping point. DOM-free: render() runs in Node at build (src/prerender.js), so nothing here may touch `document`
// at import time except through the guarded ROOT default.
import products from '@source/products.json';
import collections from '@source/collections.json';
import navigation from '@source/navigation.json';
import manifest from '@source/assets/manifest.json';
import client from '@client';
import lqipMap from './lqip.json';

export { products, collections, navigation, client };

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[${escapeHtml(label)}: needs client input]` : NEEDS_INPUT}</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
// A live binding: the browser reads <html data-root>; the build-time prerender calls setRoot() per page.
export let ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
export const setRoot = (r) => { ROOT = r || './'; };
/** Public image path. Files live in preview/public/img/ with their source names (+ a width suffix). */
export const img = (file) => `${ROOT}img/${file}`;
/** srcset for files exported as <base>-<w>.webp (scripts/images.mjs, scripts/parts.mjs). */
export const srcset = (base, widths) => widths.map((w) => `${img(`${base}-${w}.webp`)} ${w}w`).join(', ');

/** Live-site paths that exist as pages in this preview (from client.json). Anything else is "not in this preview". */
const builtRoutes = () => Object.fromEntries(Object.values(client.pages)
  .map((p) => [p.live.replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
/** Preview href for a live-site path, or null if that page is not part of the preview. */
export function route(livePath) {
  const clean = livePath.replace(/[?#].*$/, '').replace(/\/$/, '') || '/';
  const hash = livePath.match(/[?#].*$/)?.[0] || '';
  const map = builtRoutes();
  return clean in map ? `${ROOT}${map[clean]}${hash}` || './' : null;
}
/** Attribute string for a preview link: real href if built, else a marked placeholder link (shows a toast). */
export function linkAttrs(livePath) {
  const href = route(livePath);
  return href !== null ? `href="${href}"` : `href="#" data-unbuilt="${escapeHtml(livePath)}"`;
}
/** Attribute string for a page that stays on silwer.in (Body Science, Our Story, Journal, policies): opens the live
 *  site in a new tab and is marked before the tap (S10). Pair it with liveMark() inside the link text. */
export const liveAttrs = (livePath) => `href="${LIVE_ORIGIN}${livePath}" target="_blank" rel="noopener" data-live`;
export const liveMark = () => '<span class="ext" aria-hidden="true">↗</span><span class="visually-hidden"> (opens silwer.in in a new tab)</span>';

/* ---------- Formatting ---------- */
const money = new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', maximumFractionDigits: 0 });
/** 4350 -> "₹4,350" */
export const formatPrice = (n) => money.format(n);
export function priceLabel(p) {
  return p.price_min === p.price_max ? formatPrice(p.price_min) : `${formatPrice(p.price_min)} – ${formatPrice(p.price_max)}`;
}
export function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Lookups ---------- */
const byHandle = new Map(products.map((p) => [p.handle, p]));
const colByHandle = new Map(collections.map((c) => [c.handle, c]));
export const getProduct = (handle) => byHandle.get(handle) || null;
export const getCollection = (handle) => colByHandle.get(handle) || null;
/** Products of a collection, in the collection's own order. */
export function productsIn(handle) {
  const c = getCollection(handle);
  return c ? c.product_handles.map(getProduct).filter(Boolean) : [];
}
/** Live product count of a collection. */
export const countOf = (handle) => getCollection(handle)?.products_count ?? 0;
/** Sizes of a product in its own order, with live availability from products.json: [{ size, available, price }]. */
export function sizesOf(p) {
  const prod = typeof p === 'string' ? getProduct(p) : p;
  return (prod?.variants || []).map((v) => ({ size: String(v.title), available: !!v.available, price: Number(v.price) }));
}

/* ---------- Images (local web copies, from the asset manifest) ---------- */
const imagesByProduct = new Map();
for (const m of manifest.products || []) {
  if (!m.web) continue;
  const list = imagesByProduct.get(m.product) || [];
  list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
  imagesByProduct.set(m.product, list);
}
for (const list of imagesByProduct.values()) list.sort((a, b) => a.index - b.index);

/** [{index, base, width, height}] for a product's gallery (source order). Exported files: <base>-780 / -1200.webp. */
export function productImages(p) {
  return (imagesByProduct.get(p.handle) || []).map((m) => ({
    index: m.index, base: m.file.replace(/\.webp$/, ''), width: m.width, height: m.height,
  }));
}
/** Inline 24 px blurred placeholder for a public/img file (scripts/lqip.mjs), as a CSS background value. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  return `<img src="${image.src}"${image.srcset ? ` srcset="${image.srcset}"` : ''} width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
