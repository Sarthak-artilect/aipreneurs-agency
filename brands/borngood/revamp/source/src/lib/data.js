// Data loader: every fact comes from clients/<slug>/source via the @source alias (bundled at build time).
// Sections import from here (and brand.js), never from @source directly, so the Liquid port has one mapping point.
// The browser bundle gets slim copies of the source JSON (scripts/trim-source-plugin.mjs); the build-time prerender
// (scripts/prerender-plugin.mjs) gets the full files. render() functions therefore run with full data in Node.
import products from '@source/products.json';
import collections from '@source/collections.json';
import navigation from '@source/navigation.json';
import manifest from '@source/assets/manifest.json';
import client from '@client';
import lqipMap from './lqip.json';
import groundMap from './grounds.json';

export { products, collections, navigation, client };

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[${escapeHtml(label)} — needs client input]` : NEEDS_INPUT}</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
export let ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Build-time prerender only (src/prerender.js): render() runs in Node, so the page depth comes from its <html data-root>. */
export const setRoot = (root) => { ROOT = root || './'; };
/** Absolute URL of a source photo for share cards (og:image must be absolute): the preview's own origin when the build
 *  sets PREVIEW_ORIGIN, else the live store's CDN copy of the same photo (assets/manifest.json `src`). */
// eslint-disable-next-line no-undef
const PREVIEW_ORIGIN = typeof __PREVIEW_ORIGIN__ !== 'undefined' ? __PREVIEW_ORIGIN__ : '';
export function absoluteImage(file) {
  if (PREVIEW_ORIGIN) return `${PREVIEW_ORIGIN.replace(/\/$/, '')}/img/${file}`;
  const m = (manifest.products || []).find((x) => x.web && x.web.endsWith(`/${file}`));
  return m?.src ? m.src.replace(/^\/\//, 'https://') : null;
}
/** Public image path. Copy the file into preview/public/img/ with its original name (scripts/images.mjs). */
export const img = (file) => `${ROOT}img/${file}`;
/** srcset for a public/img photo with its -480 / -960 copies (scripts/images.mjs). `width` = the original's width. */
export function srcset(file, width) {
  const base = file.replace(/\.webp$/, '');
  const parts = [480, 960].filter((w) => !width || w < width).map((w) => `${img(`${base}-${w}.webp`)} ${w}w`);
  if (width) parts.push(`${img(file)} ${width}w`);
  return parts.join(', ');
}

/** Pages that have sections (vite.config.js reads src/pages/*.js at build). A page in client.json with no sections
 *  yet counts as unbuilt, so links to it toast and carry the "live store" mark until its builder fills it in. */
// eslint-disable-next-line no-undef
const BUILT_PAGES = typeof __BUILT_PAGES__ !== 'undefined' ? __BUILT_PAGES__ : Object.keys(client.pages);
/** Live-site paths that exist as pages in this preview (from client.json). Anything else is "not in this preview". */
export const BUILT_ROUTES = Object.fromEntries(Object.entries(client.pages).filter(([key]) => BUILT_PAGES.includes(key))
  .map(([, p]) => [p.live.replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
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
const money2 = new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 4350 -> "₹4,350"; 278.6 -> "₹278.60" (the feed has a few paise prices: never round a listed price). */
export const formatPrice = (n) => (Number.isInteger(Number(n)) ? money : money2).format(Number(n));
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
/** Live product count of a collection (as the feed states it; for in-stock counts use lib/curation.js). */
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

/** [{src, file, width, height, alt, ground}] for a product. Files must be copied to public/img/. */
export function productImages(p) {
  return (imagesByProduct.get(p.handle) || []).map((m, i, all) => ({
    src: img(m.file), file: m.file, width: m.width, height: m.height, alt: altFor(p, i, all.length), ...groundOf(m.file),
  }));
}
/** Alt text from the product name only (the feed states no other visible attribute reliably). */
export function altFor(p, i = 0, total = 1) {
  const parts = [p.title];
  if (total > 1) parts.push(`view ${i + 1} of ${total}`);
  return parts.join(', ');
}
/** The photo's flat ground ({ ground: '#b5ddff', flat, badge }) sampled by scripts/lqip.mjs. */
export const groundOf = (file) => groundMap[file] || { ground: null, flat: false, badge: false };
/** Inline 24 px blurred placeholder for a public/img file (scripts/lqip.mjs), as a CSS background value. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  const set = image.file ? srcset(image.file, image.width) : '';
  return `<img src="${image.src}"${set && sizes ? ` srcset="${set}" sizes="${sizes}"` : ''} width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
