// Data loader: every fact comes from clients/<slug>/source via the @source alias (bundled at build time).
// Sections import from here (and brand.js), never from @source directly, so the Liquid port has one mapping point.
import navigation from '@source/navigation.json';
import homeCatalogue from 'virtual:catalogue/home';
import client from '@client';
import lqipMap from './lqip.json';
import curation from './curation.json';
// Review counts exactly as the live collection page shows them (CRO-SPEC §1: "Sardines 7", "Pretty Gangsta 1 review"…).
// Never the pooled "214 reviews" from the home page (content/home.md is NOT read for counts).
// The Tshirt PJs by PC collection page is read too: some cards (Lucky, Pasta Club) are not in the women's crawl.
import collectionPage from '@source/content/collections__all-sleepwear-women.md?raw';
import tshirtPage from '@source/content/collections__tshirt-pjs-by-pc.md?raw';

export { navigation, client, curation };

/* ---------- Catalogue (split per page: the home ships only what it renders; vite.config.js catalogueModules) ---------- */
export let products = [];
export let collections = [];
const byHandle = new Map();
const colByHandle = new Map();
const imagesByProduct = new Map();
let scope = null;
function setCatalogue(cat, name) {
  products = cat.products; collections = cat.collections; scope = name;
  byHandle.clear(); colByHandle.clear(); imagesByProduct.clear();
  for (const p of products) byHandle.set(p.handle, p);
  for (const c of collections) colByHandle.set(c.handle, c);
  for (const m of cat.manifest.products || []) {
    if (!m.web) continue;
    const list = imagesByProduct.get(m.product) || [];
    list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
    imagesByProduct.set(m.product, list);
  }
  for (const list of imagesByProduct.values()) list.sort((a, b) => a.index - b.index);
}
// The home catalogue (~9 kB gzip) is bundled statically, so the home pays no extra round trip before its first render;
// other pages swap in the full catalogue before they render.
const page = typeof document !== 'undefined' ? document.body?.dataset.page : '';
setCatalogue(homeCatalogue, 'home');
// The collection page ships its own slice (src/lib/collection-scope.json: the 77 sets, their kids twins, the T-shirt PJs
// line and the next-step tiles; JS budget §4). The product page renders only the Pretty Gangsta set, its kids twin and the
// T-shirt PJs line, all already in the home slice (home-scope.json), so it pays no extra catalogue round trip either;
// its recently viewed rail and search load the full catalogue on demand.
if (page === 'collection') setCatalogue((await import('virtual:catalogue/collection')).default, 'collection');
else if (page !== 'home' && page !== 'product') setCatalogue((await import('virtual:catalogue/full')).default, 'full');
/** Every product (search). The home loads it on demand; other pages already have it. */
export async function loadFullCatalogue() {
  if (scope !== 'full') setCatalogue((await import('virtual:catalogue/full')).default, 'full');
}

/** Live review count per product title, as the collection pages show it ("7 reviews Sardines - Tshirt PJs by PC Regular
 *  price"). Anchored to the exact product title (fact fix round 2: a lazy .+? match lost "2 reviews" for Lucky). */
const countPages = [collectionPage, tshirtPage];
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const reviewCounts = (() => {
  const memo = new Map();
  return {
    get(title) {
      const t = (title || '').trim();
      if (!memo.has(t)) {
        const re = new RegExp(`(?:^|\\s)(\\d+) reviews? ${reEsc(t)} Regular price`);
        let n = 0;
        for (const page of countPages) { const m = page.match(re); if (m) { n = Number(m[1]); break; } }
        memo.set(t, n);
      }
      return memo.get(t) || undefined;
    },
  };
})();

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible marker for a fact the source pages disagree on (an open question; the wording stays as it is). */
export const confirmTag = '<span class="confirm-tag" title="Source pages disagree: open question in the footer">[confirm]</span>';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[${escapeHtml(label)} — needs client input]` : NEEDS_INPUT}</span>`;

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

/** [{src, file, width, height, alt}] for a product. Files must be copied to public/img/. */
export function productImages(p) {
  return (imagesByProduct.get(p.handle) || []).map((m, i, all) => ({
    index: m.index, src: img(m.file), file: m.file, width: m.width, height: m.height, alt: altFor(p, i, all.length),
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
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  return `<img src="${image.src}" width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
