// Data helpers shared by every section (browser AND build-time render). Port: lib/data.ts (Next.js).
// The catalogue is NOT bundled here (DESIGN-DIRECTION §4.12): products.json (481 KB), stay-prices.json and the manifest
// are imported only by lib/catalog.js, which runs at build (prerender) and is empty in the browser bundle (scripts/
// trim-source-plugin.mjs). A section calls catalog.js inside render(); the browser gets the markup, and anything that
// needs rows later (load more, search) fetches homes-index.json.
import navigation from '@source/navigation.json';
import client from '@client';
import lqipMap from './lqip.json';
import builtHomes from './built-homes.json';

export { navigation, client };

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[${escapeHtml(label)}: needs client input]` : NEEDS_INPUT}</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
export let ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** The prerender sets the page's depth before it renders (src/prerender.js). */
export const setRoot = (root) => { ROOT = root || './'; };

/* Images. Files are made at build from source/assets/web by scripts/images-plugin.mjs: `<base>.webp` is the source copy,
   `<base>-<w>.webp|avif` a resized one (widths in scripts/img-lib.mjs). Sections only name the file. */
export const WIDTHS = [360, 480, 720, 960];
const baseOf = (file) => file.replace(/\.(webp|avif)$/, '');
/** Public image path. img('x.webp') is the source copy; img('x.webp', 480) the 480 w file; ext 'avif' for the AVIF twin. */
export const img = (file, w = 0, ext = 'webp') => `${ROOT}img/${w ? `${baseOf(file)}-${w}.${ext}` : file}`;
export function srcset(file, srcWidth = 1280, { ext = 'webp', widths = WIDTHS, full = false } = {}) {
  const parts = widths.filter((w) => w < srcWidth).map((w) => `${img(file, w, ext)} ${w}w`);
  if (full && srcWidth) parts.push(`${ext === 'avif' ? img(file).replace(/\.webp$/, '.avif') : img(file)} ${srcWidth}w`);
  return parts.join(', ');
}
/** A responsive photo. image = { file, width, height, alt }. o.eager for the first row / LCP (o.priority: fetchpriority high on one only). */
export function picture(image, { sizes = '100vw', eager = false, priority = false, avif = false, full = false, cls = '', alt, widths = WIDTHS, attrs = '' } = {}) {
  if (!image?.file) return '';
  const w = image.width || 1280, h = image.height || Math.round(w * 0.75);
  const fallback = img(image.file, widths.find((x) => x >= 480 && x < w) || widths[widths.length - 1]);
  const style = lqipStyle(image.file);
  const tag = `<img src="${fallback}" srcset="${srcset(image.file, w, { widths, full })}" sizes="${sizes}" width="${w}" height="${h}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''} ${eager ? `${priority ? 'fetchpriority="high" ' : ''}loading="eager"` : 'loading="lazy"'} decoding="async"${attrs ? ` ${attrs}` : ''}>`;
  const pic = avif ? `<picture><source type="image/avif" srcset="${srcset(image.file, w, { ext: 'avif', widths, full })}" sizes="${sizes}">${tag}</picture>` : tag;
  return style ? `<span class="ph"${style}>${pic}</span>` : pic;
}
/** <link rel=preload> for the LCP photo, matching picture() with the same options (put it in a page module's head()). */
export function preloadImage(image, { sizes = '100vw', avif = false, widths = WIDTHS, full = false } = {}) {
  const w = image.width || 1280;
  const set = srcset(image.file, w, { ext: avif ? 'avif' : 'webp', widths, full });
  return `<link rel="preload" as="image" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high"${avif ? ' type="image/avif"' : ''}>`;
}
/** The placeholder's CSS value (url(data:...)) for a file, or '' (build time only: the browser bundle has no lqip.json). */
export const lqipOf = (file) => lqipMap[baseOf(file).replace(/-(160|360|480|720|960|1280)$/, '')] ? `url(${lqipMap[baseOf(file).replace(/-(160|360|480|720|960|1280)$/, '')]})` : '';
/** 24 px blurred placeholder (scripts/img-lib.mjs, inlined at render) as an inline style: the photo paints over it. */
export const lqipStyle = (file) => {
  const d = lqipMap[baseOf(file).replace(/-(160|360|480|720|960|1280)$/, '')];
  return d ? ` style="--lqip:url(${d})"` : '';
};

/* ---------- Routes ---------- */
// eslint-disable-next-line no-undef
const BUILT_PAGES = typeof __BUILT_PAGES__ !== 'undefined' ? __BUILT_PAGES__ : Object.keys(client.pages);
/** Live-site paths that exist as pages in this preview (client.json), for pages that already have sections. */
export const BUILT_ROUTES = Object.fromEntries(Object.entries(client.pages).filter(([key]) => BUILT_PAGES.includes(key))
  .map(([, p]) => [p.live.replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
// The extra home pages (lib/built-homes.json: the 24 homes the collection shows at load, plus the main home): same template, own data. Their
// <body data-handle> is read by the prerender; vite.config.js writes their HTML files. Only a built product page counts.
if (BUILT_PAGES.includes('product')) for (const h of builtHomes) BUILT_ROUTES[`/properties/${h}`] = `properties/${h}/`;
/** Preview href for a live-site path (query kept off), or null if that page is not part of the preview. */
export function route(livePath) {
  const clean = String(livePath).replace(/^https?:\/\/[^/]+/, '').replace(/[?#].*$/, '').replace(/\/$/, '') || '/';
  return clean in BUILT_ROUTES ? (ROOT + BUILT_ROUTES[clean] || './') : null;
}
/** Attribute string for a link: a real href if the page is built (the query/hash is kept), else a marked placeholder
 *  link ("↗ on bnbmehomes.com", toast on tap: S10). `mark` adds the visible ↗ label with markExternal(). */
export function linkAttrs(livePath) {
  if (/^https?:\/\//.test(String(livePath)) && !String(livePath).startsWith(LIVE_ORIGIN)) return `href="${escapeHtml(livePath)}" data-unbuilt="${escapeHtml(livePath)}" rel="noopener"`;
  const href = route(livePath);
  const tail = String(livePath).match(/[?#].*$/)?.[0] || '';
  return href !== null ? `href="${href}${tail}"` : `href="${LIVE_ORIGIN}${String(livePath).startsWith('/') ? livePath : '/' + livePath}" data-unbuilt="${escapeHtml(livePath)}" rel="noopener"`;
}
export const isBuilt = (livePath) => !(/^https?:\/\//.test(String(livePath)) && !String(livePath).startsWith(LIVE_ORIGIN)) && route(livePath) !== null;
/** " ↗" text mark for a link that leaves the preview: `${label}${ext('/help')}`. */
export const ext = (livePath) => (isBuilt(livePath) ? '' : '<span class="ext" aria-label="on bnbmehomes.com">↗</span>');
/** The live path of a home. Only built pages open in the preview. */
export const homePath = (handle) => `/properties/${handle}`;
export const areaSlug = (area) => String(area || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- Formatting ---------- */
const money = new Intl.NumberFormat(client.locale || 'en-AE', { style: 'currency', currency: client.currency || 'AED', maximumFractionDigits: 0 });
/** 1688 -> "AED 1,688". For display of a figure the source gives; page price lines come from stay-prices.json whole (lib/catalog.js). */
export const formatPrice = (n) => money.format(Number(n)).replace(/ /g, ' ');
export function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** A stay-prices.json label as HTML, split before ' from ' so a phone breaks the line only there; the text is the file's, unchanged
 *  ("AED 1,758 · 3 nights from 14 Dec" -> <span>AED 1,758 · 3 nights</span> <span class="card__from">from 14 Dec</span>). */
export function priceHtml(label = '') {
  const s = String(label), i = s.indexOf(' from ');
  return i < 0 ? escapeHtml(s) : `<span>${escapeHtml(s.slice(0, i))}</span> <span class="card__from">${escapeHtml(s.slice(i + 1))}</span>`;
}
