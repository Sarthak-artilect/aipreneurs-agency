// Data layer, part 1: BROWSER-SAFE helpers (paths, links, images, money, escaping). No catalogue in here, so any
// browser module (bag, search, sticky bar, lane) can import it without pulling source/ into the page's JS.
// Part 2 is lib/catalog.js: products, collections, cards, counts, menu. It is RENDER-TIME ONLY (section render(),
// which runs at build in Node); it is re-exported below so sections import everything from here.
// The build checks this split: scripts/data-budget-plugin.mjs fails if a page's first-load data passes 15 KB gz.
// Shopify port: the Liquid filters money, img_url / image_url, and routes.
import client from '@client';

export { client };
export * from './catalog.js';

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied (one short line per component; the full list of open
 *  questions lives in the footer block, lib/brand.js questions). */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `${escapeHtml(label)}: ${NEEDS_INPUT}` : NEEDS_INPUT}</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
export let ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Build-time prerender only (src/prerender.js): render() runs in Node, so the page depth comes from its <html data-root>. */
export const setRoot = (root) => { ROOT = root || './'; };

/* ---------- Images ----------
   Sections name a SOURCE file (source/assets/web/products|brand/<file>.webp) and pick sizes; the build makes the files
   (scripts/images-plugin.mjs): <base>-160|360|480|720|960.webp and .avif, and <base>.avif (the source width). Never copy
   photos by hand. */
export const WIDTHS = [360, 480, 960];
const baseOf = (file) => String(file).replace(/\.(webp|avif)$/, '').replace(/-(160|360|480|720|960)$/, '');
/** Public path of a photo file (or of one of its sizes: img(file, 480) → img/<base>-480.webp). */
export const img = (file, w = 0, ext = 'webp') => `${ROOT}img/${w ? `${baseOf(file)}-${w}.${ext}` : file}`;
/** srcset over the standard sizes, never past the source width. `full`: also list the source itself at its own width
 *  (≈ 1100–1500 px; heroes and the product gallery only: cards never need more than 960): the web copy as WebP, or
 *  `<base>.avif` (made by the build at the source width) for AVIF. */
export function srcset(file, srcWidth = 1200, { ext = 'webp', widths = WIDTHS, full = false } = {}) {
  const parts = widths.filter((w) => w < srcWidth).map((w) => `${img(file, w, ext)} ${w}w`);
  if (full && srcWidth) parts.push(`${ext === 'avif' ? img(file).replace(/\.webp$/, '.avif') : img(file)} ${srcWidth}w`);
  return parts.join(', ');
}
/**
 * A responsive photo. image = { file, width, height, alt }. AVIF + WebP sources for heroes (o.avif), WebP otherwise.
 * o.eager: LCP / first row (fetchpriority high on the first one only: pass o.priority). o.cls on the <img>.
 */
export function picture(image, { sizes = '100vw', eager = false, priority = false, avif = false, full = false, cls = '', alt, widths = WIDTHS, attrs = '' } = {}) {
  if (!image?.file) return '';
  const w = image.width || 1200, h = image.height || w;
  const fallback = img(image.file, widths.find((x) => x >= 480 && x < w) || widths[widths.length - 1]);
  const tag = `<img src="${fallback}" srcset="${srcset(image.file, w, { widths, full })}" sizes="${sizes}" width="${w}" height="${h}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''} ${eager ? `${priority ? 'fetchpriority="high" ' : ''}loading="eager"` : 'loading="lazy"'} decoding="async"${attrs ? ` ${attrs}` : ''}>`;
  if (!avif) return tag;
  return `<picture><source type="image/avif" srcset="${srcset(image.file, w, { ext: 'avif', widths, full })}" sizes="${sizes}">${tag}</picture>`;
}
/** <link rel=preload> for the LCP photo, matching picture() with the same options: put it in the page module's head(). */
export function preloadImage(image, { sizes = '100vw', avif = false, widths = WIDTHS, full = false } = {}) {
  const w = image.width || 1200;
  const set = srcset(image.file, w, { ext: avif ? 'avif' : 'webp', widths, full });
  return `<link rel="preload" as="image" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high"${avif ? ' type="image/avif"' : ''}>`;
}

/* ---------- Routes ---------- */
/** Pages that have sections (vite.config.js reads src/pages/*.js at build). A page in client.json with no sections
 *  yet counts as unbuilt, so links to it toast and carry the "live site" mark until its builder fills it in. */
// eslint-disable-next-line no-undef
const BUILT_PAGES = typeof __BUILT_PAGES__ !== 'undefined' ? __BUILT_PAGES__ : Object.keys(client.pages);
/** Live-site paths that exist as pages in this preview (from client.json). Anything else is "not in this preview". */
export const BUILT_ROUTES = Object.fromEntries(Object.entries(client.pages).filter(([key]) => BUILT_PAGES.includes(key))
  .map(([, p]) => [p.live.replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
/** Preview href for a live-site path, or null if that page is not part of the preview. */
export function route(livePath) {
  const clean = String(livePath).replace(/^https?:\/\/[^/]+/, '').replace(/[?#].*$/, '').replace(/\/$/, '') || '/';
  return clean in BUILT_ROUTES ? (ROOT + BUILT_ROUTES[clean] || './') : null;
}
/** Attribute string for a link: real href if built, else a marked placeholder link (a toast; CSS adds the "↗" mark). */
export function linkAttrs(livePath) {
  const href = route(livePath);
  return href !== null ? `href="${href}"` : `href="#" data-unbuilt="${escapeHtml(livePath)}"`;
}
export const productPath = (handle) => `/products/${handle}`;
export const collectionPath = (handle) => `/collections/${handle}`;

/* ---------- Formatting ---------- */
const money = new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', maximumFractionDigits: 0 });
const money2 = new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 4350 -> "₹4,350"; never rounds a listed paise price. */
export const formatPrice = (n) => (Number.isInteger(Number(n)) ? money : money2).format(Number(n));
export function priceLabel(p) {
  return p.price_min === p.price_max ? formatPrice(p.price_min) : `${formatPrice(p.price_min)} – ${formatPrice(p.price_max)}`;
}
/** 1342 -> "1,342" (Indian grouping). */
export const fmtCount = (n) => Number(n).toLocaleString('en-IN');
export function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
