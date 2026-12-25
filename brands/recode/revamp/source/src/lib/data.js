// Data loader: every fact comes from clients/<slug>/source via the @source alias (bundled at build time).
// Sections import from here (and brand.js), never from @source directly, so the Liquid port has one mapping point.
// The JSON is slimmed at build time (vite.config.js slimSource): long descriptions come from `virtual:descriptions`
// (built product pages only): import descriptions from 'virtual:descriptions' in the product page's sections.
import products from '@source/products.json';
import collections from '@source/collections.json';
import navigation from '@source/navigation.json';
import manifest from '@source/assets/manifest.json';
import client from '@client';

export { products, collections, navigation, client };

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[${escapeHtml(label)} — needs client input]` : NEEDS_INPUT}</span>`;

/** Small visible source tag for a fact shown as static text in the preview ("[live widget]"). Not a client question. */
export const srcTag = (label) => `<span class="src-tag">[${escapeHtml(label)}]</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
export const ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Public image path. Copy the file into preview/public/img/ with its original name. */
export const img = (file) => `${ROOT}img/${file}`;

/** Live-site paths that exist as pages in this preview (from client.json). Anything else is "not in this preview". */
export const BUILT_ROUTES = Object.fromEntries(Object.values(client.pages)
  .map((p) => [p.live.replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
/** Preview href for a live-site path, or null if that page is not part of the preview. */
export function route(livePath) {
  const clean = livePath.replace(/\/$/, '') || '/';
  return clean in BUILT_ROUTES ? (ROOT + BUILT_ROUTES[clean] || './') : null;
}
/** Attribute string for a link: real href if built, else a marked placeholder link (shows a toast). */
export function linkAttrs(livePath) {
  const href = route(livePath);
  return href !== null ? `href="${href}"` : `href="#" data-unbuilt="${escapeHtml(livePath)}"`;
}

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
if (manifest.compact) {
  // Slimmed by vite.config.js (slimSource): { handle: [[index, width, height, file?], ...] }
  for (const [handle, list] of Object.entries(manifest.products)) {
    imagesByProduct.set(handle, list.map(([index, width, height, file]) => ({ index, file: file || `${handle}-${index}.webp`, width, height })));
  }
} else {
  for (const m of manifest.products || []) {
    if (!m.web) continue;
    const list = imagesByProduct.get(m.product) || [];
    list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
    imagesByProduct.set(m.product, list);
  }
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
// LQIP placeholders live in lib/lqip.js (lqip, lqipStyle), imported only by sections that render media on the client,
// so the shared bundle does not carry the placeholder map (§4.10 JS budget).

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  return `<img src="${image.src}" width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
