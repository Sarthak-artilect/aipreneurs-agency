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
export let ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Build-time prerender only (src/prerender.js): render() runs in Node, so the page depth comes from its <html data-root>. */
export const setRoot = (root) => { ROOT = root || './'; };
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
  return href !== null ? `href="${href}"` : `href="#" data-unbuilt="${escapeHtml(livePath)}" title="Preview only: this page is not part of the preview"`;
}

/* ---------- Formatting ---------- */
const money = new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', maximumFractionDigits: 0 });
/** 4350 -> "₹4,350" */
export const formatPrice = (n) => money.format(n);
/** ₹ per kg from a listed price and a pack weight, rounded to the rupee ("₹3,850/kg"): the ONE formatter the buy-box
 *  chips, the store cards, the Pairs cards and the search index share, so a pack never shows two numbers. */
export const perKg = (price, kg) => (price && kg ? `${formatPrice(Math.round(price / kg))}/kg` : null);
/** The size string a pack sends to the bag and to tracking: the name's own segments after the first, as the PDP
 *  subline shows them ("24g Whey Protein Concentrate | 1Kg Pack | Cocoa" -> "1Kg Pack · Cocoa"). Names without
 *  "|" (bundles, the shaker) return null; the store card then uses the name's own words (lib/components/store-card). */
export const sizeOf = (title = '') => {
  const s = String(title).split(' | ').map((x) => x.trim()).filter(Boolean);
  return s.length > 1 ? s.slice(1).join(' · ') : null;
};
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
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt, srcset = image.srcset } = {}) {
  return `<img src="${image.src}"${srcset ? ` srcset="${srcset}"` : ''} width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Cut-outs (scripts/cutouts.mjs → public/img + lib/cutouts.json) ---------- */
import cutoutMeta from './cutouts.json';
/** The pouch cut-outs by pack, with the source image each was cut from (for alt text and the fact trail). */
export const CUTOUTS = {
  hero:        { base: 'whey-protein-2-1', widths: [480, 828, 1200, 1600], from: 'products/whey-protein-2-1.webp', handle: 'whey-protein-2' }, // V2: 1600 w for the 820 px hero at 2x
  whey:        { base: 'home-image-11', widths: [160, 320], from: 'brand/home-image-11.webp', handle: 'whey-protein-2' },
  isolate:     { base: 'home-image-12', widths: [160, 320], from: 'brand/home-image-12.webp', handle: 'whey-isolate-500g' },
  yeast:       { base: 'home-image-10', widths: [160, 320], from: 'brand/home-image-10.webp', handle: 'yeast-cocoa-1kg' },
  plant:       { base: 'home-image-9', widths: [160, 320], from: 'brand/home-image-9.webp', handle: 'plant-cocoa-1kg' },
  unflavoured: { base: 'home-image-13', widths: [160, 320], from: 'brand/home-image-13.webp', handle: 'whey-unflavoured-1kg-mix' },
  // Not a true cut-out: white bottle on light grey defeats the flood fill. Tight crop, white-balanced to a white backdrop
  // (scripts/shaker-paper.mjs); use mix-blend-mode: multiply on paper.
  shaker:      { base: 'home-image-14', widths: [160, 320, 640], from: 'brand/home-image-14.webp', handle: 'metal-shaker', crop: true },
  // 500 g cocoa whey (collection grid only; pouch crop from scripts/collection-cutouts.mjs, no full cut-out files).
  whey500:     { base: 'whey-protein-1', widths: [240, 480], from: 'products/whey-protein-1.webp', handle: 'whey-protein', pouchOnly: true },
};
/** {src, srcset, width, height} for a cut-out key; width/height are the largest file's, for the aspect ratio. */
export function cutout(key) {
  const c = CUTOUTS[key];
  const file = (w) => `${c.base}-${c.crop ? 'crop' : 'cut'}-${w}.webp`;
  const big = c.widths[c.widths.length - 1];
  const meta = cutoutMeta.files[file(big)] || {};
  return {
    src: img(file(c.widths[Math.min(1, c.widths.length - 1)])),
    srcset: c.widths.map((w) => `${img(file(w))} ${w}w`).join(', '),
    width: meta.width, height: meta.height, crop: !!c.crop, handle: c.handle,
  };
}
/** Product-grid crop of a pack cut-out (scripts/pouch-crops.mjs): pouch whole, scoop bleeding off the right edge. */
export function pouchCrop(key) {
  const c = CUTOUTS[key];
  const f = (w) => `${c.base}-pouch-${w}.webp`;
  if (c.crop || !cutoutMeta.files[f(480)]) return cutout(key);
  const meta = cutoutMeta.files[f(480)];
  return { src: img(f(240)), srcset: [240, 480].map((w) => `${img(f(w))} ${w}w`).join(', '), width: meta.width, height: meta.height, crop: false, pouch: true, handle: c.handle };
}
/** Front-label rectangle of the hero pouch, in % of the hero cut-out (for the Unfold's HTML label overlay). */
export const HERO_LABEL_RECT = cutoutMeta.label;
/** HD front-label crop of the hero pouch (fetched on idle by the Unfold, never preloaded). */
export const HERO_LABEL_HD = (() => {
  const f = Object.keys(cutoutMeta.files).find((k) => k.startsWith('whey-protein-2-1-label-'));
  return f ? { file: f, ...cutoutMeta.files[f], src: () => img(f) } : null;
})();

/* ---------- V2 (scripts/cutouts-v2.mjs): pouch-only card cut-outs and the texture / portrait crops ---------- */
/** Pouch-only cut-out per pack world for the store card (`${base}-pack-480/640`, one baseline for all 14 tiles). */
const PACK_FILES = { whey: 'home-image-11', isolate: 'home-image-12', yeast: 'home-image-10', plant: 'home-image-9',
  unflavoured: 'home-image-13', whey500: 'whey-protein-1', hero: 'whey-protein-2-1' };
export function packCut(key) {
  const base = PACK_FILES[key];
  if (!base) return null;
  const f = (w) => `${base}-pack-${w}.webp`;
  const meta = cutoutMeta.files[f(640)] || cutoutMeta.files[f(480)] || {};
  return { file: f(480), src: img(f(480)), srcset: `${img(f(480))} 480w, ${img(f(640))} 640w`, width: meta.width, height: meta.height, handle: CUTOUTS[key]?.handle, from: CUTOUTS[key]?.from };
}
/** Small pouch-only file of a pack world (scripts/shelf-pouches.mjs: 120 / 240 w) for the Shop All shelf and chips. */
export function shelfPack(key) {
  const base = PACK_FILES[key];
  const f = (w) => `${base}-pack-${w}.webp`;
  const meta = base && cutoutMeta.files[f(240)];
  if (!meta) return null;
  return { file: f(240), src: img(f(240)), srcset: `${img(f(120))} 120w, ${img(f(240))} 240w`, width: meta.width, height: meta.height };
}
/** A V2 crop set (`${name}-${w}.webp`): {src, srcset, width, height, file}; width/height from the manifest. */
export function crop(name, widths) {
  const f = (w) => `${name}-${w}.webp`;
  const meta = cutoutMeta.files[f(widths[widths.length - 1])] || {};
  return { file: f(widths[0]), src: img(f(widths[Math.min(1, widths.length - 1)])), srcset: widths.map((w) => `${img(f(w))} ${w}w`).join(', '), width: meta.width, height: meta.height };
}
