// Data loader: every fact comes from clients/<slug>/source via the @source alias (bundled at build time).
// Sections import from here (and brand.js), never from @source directly, so the Liquid port has one mapping point.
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
  `<span class="needs-input">${label ? `[${escapeHtml(label)} — needs client input]` : NEEDS_INPUT}</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
// At build time the prerender (vite.config.js) sets globalThis.__PRERENDER__ = { page, root } before loading modules.
const PRE = globalThis.__PRERENDER__ || null;
export const ROOT = PRE?.root || (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Public image path. Copy the file into preview/public/img/ with its original name. */
export const img = (file) => `${ROOT}img/${file}`;

/** Site paths that exist as pages in this preview (from client.json "route"; live URLs are null for this client). */
export const BUILT_ROUTES = Object.fromEntries(Object.values(client.pages)
  .map((p) => [(p.route || p.live || '/').replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
/** Preview href for a site path ("/", "/contact/"), or null if that page is not part of the preview. */
export function route(path) {
  const clean = path.replace(/\/$/, '') || '/';
  return clean in BUILT_ROUTES ? (ROOT + BUILT_ROUTES[clean] || './') : null;
}
/** Attribute string for a link: real href if built, else a marked placeholder link (shows a toast). */
export function linkAttrs(path) {
  const href = route(path);
  return href !== null ? `href="${href}"` : `href="#" data-unbuilt="${escapeHtml(path)}"`;
}
/** Current page key (<body data-page>). */
export const PAGE = PRE?.page || (typeof document !== 'undefined' && document.body?.dataset.page) || 'home';
/** Link to an anchor on the home page that works from any page ("#faq" on home, "../#faq" on contact). */
export const homeAnchor = (id) => (PAGE === 'home' ? `#${id}` : `${route('/')}#${id}`);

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

/* ---------- Images (local web copies, from the asset manifest) ---------- */
const imagesByProduct = new Map();
for (const m of manifest.products || []) {
  if (!m.web) continue;
  const list = imagesByProduct.get(m.product) || [];
  list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
  imagesByProduct.set(m.product, list);
}
for (const list of imagesByProduct.values()) list.sort((a, b) => a.index - b.index);

/** [{src, file, width, height, alt}] for a product. Files must be copied to public/img/. */
export function productImages(p) {
  return (imagesByProduct.get(p.handle) || []).map((m, i, all) => ({
    src: img(m.file), file: m.file, width: m.width, height: m.height, alt: altFor(p, i, all.length),
  }));
}
/** Alt text from the product name and category only. Add visible attributes only when the description states them. */
export function altFor(p, i = 0, total = 1) {
  const cat = (p.category || '').toLowerCase();
  const parts = [cat && !p.title.toLowerCase().includes(cat.replace(/s$/, '')) ? `${p.title} ${cat}` : p.title];
  if (total > 1) parts.push(`view ${i + 1} of ${total}`);
  return parts.join(', ');
}
/** Inline 24 px blurred placeholder for a public/img file (scripts/lqip.mjs), as a CSS background value. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
/** Public media path (preview/public/media/, shipped by the media run; DESIGN-DIRECTION §0). */
export const media = (file) => `${ROOT}media/${file}`;
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  return `<img src="${image.src}" width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
