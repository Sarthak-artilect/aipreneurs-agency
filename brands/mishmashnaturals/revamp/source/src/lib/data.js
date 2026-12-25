// Data loader: every fact comes from clients/mishmashnaturals/source via the @source alias (bundled at build time).
// Sections import from here (and brand.js, curation.js), never from @source directly, so the Liquid port has one
// mapping point. DOM-free: render() runs in Node at build (src/prerender.js), so nothing here touches `document` at
// import time except through the guarded ROOT default.
//
// Curation rule (DESIGN-DIRECTION §5, missing.md note 1, CRO-SPEC C-3/A6/A11): every list, search and count shows only
// real, available products. shop-all has 42 handles; drop the 6 offer SKUs (OFFER_SKUS) and the 5 sold-out items
// (products.json available: false) → 31. Verified at build: curated().length === 31 (an assertion below throws if the
// source changes). Offers live in their own block, never as cards.
import products from '@source/products.json';
import collections from '@source/collections.json';
import navigation from '@source/navigation.json';
import manifest from '@source/assets/manifest.json';
import client from '@client';
import lqipMap from './lqip.json';
import { CONTENTS } from './curation.js';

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
/** srcset for files exported as <base>-<w>.webp (scripts/cards.mjs). */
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
/** A page that stays on mishmashnaturals.com (About, Blog, Events, policies): opens the live site in a new tab and is
 *  marked ↗ before the tap (S10). Pair it with liveMark() inside the link text. */
export const liveAttrs = (livePath) => `href="${LIVE_ORIGIN}${livePath}" target="_blank" rel="noopener" data-live`;
export const liveMark = () => '<span class="ext" aria-hidden="true">↗</span><span class="visually-hidden"> (opens mishmashnaturals.com in a new tab)</span>';

/* ---------- Formatting ---------- */
const money = new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', maximumFractionDigits: 0 });
/** 1998 -> "₹1,998" */
export const formatPrice = (n) => money.format(n);
export function priceLabel(p) {
  return p.price_min === p.price_max ? formatPrice(p.price_min) : `${formatPrice(p.price_min)} – ${formatPrice(p.price_max)}`;
}
/** Display text: escaped, and a number range never breaks after its dash ("1–2 business days", "100–150 ml"): a word
 *  joiner (U+2060) follows the dash (en dash or the policy pages' hyphen, "1-2 business days"). For visible text only, never for attribute payloads or tracked values. */
export const keep = (s = '') => escapeHtml(s).replace(/(\d)([–-])(\d)/g, '$1$2\u2060$3');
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
/** Live product count of a collection (uncurated: use curatedIn() for anything a visitor sees). */
export const countOf = (handle) => getCollection(handle)?.products_count ?? 0;

/* ---------- Key products (handles as on the live store) ---------- */
/** Kids Makeup Set with Personalised Pouch: its live handle carries "-copy" (C-10). The hero's primary ask. */
export const POUCH_SET = 'mishmash-playsafe-makeup-combo-copy';
/** Natural Radiance Makeup Combo: the product page; never implied to include a pouch. */
export const NR = 'natural-radiance-ritual-complete-kids-face-care-combo';
/** Personalized Pouch, ₹549. */
export const POUCH = 'personalized-pouch';
/** Items that carry a child's name (a pouch is in the box): the bag line shows "Name: …" + the call-back note. */
export const NAMED = new Set([POUCH_SET, POUCH, 'sunshine-glow-makeup-with-pouch']);

/* ---------- Curation (§5) ---------- */
export const SHOP_ALL = 'shop-all';
/** The 6 offer SKUs inside shop-all, never shown as products (missing.md note 1; A6 for the two priced ₹550). */
export const OFFER_SKUS = {
  'buy-2-body-lotion-at-750': 'offer copy of the body lotion',
  'buy-2-scalp-protection-mild-shampoo-750': 'offer copy, priced ₹550 against its "₹750" title (A6)',
  'buy-2-body-wash-750': 'offer copy, priced ₹550 against its "₹750" title (A6)',
  'special-offer-applied-daily-care-essentials': 'offer copy "@999"',
  'mishmash-naturals-kids-face-wash-copy': 'B2G2 copy of the face wash',
  'mishmash-naturals-kids-kwath-based-hair-oil-b1g3': 'B2G2 copy of the hair oil',
};
const isCurated = (p) => !!p && p.available && !(p.handle in OFFER_SKUS);
/** shop-all's handles, curated, in the collection's own order. */
export const curated = () => getCollection(SHOP_ALL).product_handles.filter((h) => isCurated(getProduct(h)));
/** The 5 sold-out items in shop-all (for reporting only; never rendered with an active add). */
export const soldOut = () => getCollection(SHOP_ALL).product_handles.filter((h) => !getProduct(h)?.available);
export const CURATED_COUNT = curated().length;
if (CURATED_COUNT !== 31) throw new Error(`[data] curated shop-all is ${CURATED_COUNT}, expected 31 (42 − 6 offer SKUs − 5 sold out): check source/products.json`);

/* ---------- Ratings: verbatim per product, as the live cards print them ("4.9 (310)"). Never a store-wide figure. ----
   Source: the product cards in source/content (collections__shop-all.md for page 1; collections__beauty.md,
   collections__festive-gift-combos-for-kids.md, collections__personal-care.md, collections__best-selling-kids-makeup.md
   for the rest). Each value was checked to be identical in every file that prints it (2026-11-22). The product pages
   also show a second badge count (NR "193 reviews", the pouch set "58 reviews"): client to confirm (missing.md note 3).
   The Travel Kit (personalized-pouch-copy) prints no rating: none is shown. */
export const RATINGS = {
  'mishmash-playsafe-makeup-combo-copy': ['4.7', 137],                // collections__shop-all.md
  'natural-radiance-ritual-complete-kids-face-care-combo': ['4.9', 310], // collections__shop-all.md
  'mishmash-naturals-kids-magical-makeup-combo': ['4.8', 23],          // collections__shop-all.md
  '3-in-1-cuddle-care-combo': ['4.9', 66],                             // collections__shop-all.md
  'sunshine-glow-makeup-combo': ['4.9', 104],                          // collections__shop-all.md
  'shin-sparkle-makeup-combo': ['4.8', 46],                            // collections__shop-all.md
  'golden-glow-natural-eye-shadow': ['4.9', 55],                       // collections__shop-all.md
  'mishmash-2-in-1-body-lotion-for-kids': ['4.8', 25],                 // collections__shop-all.md
  'personalized-pouch': ['4.9', 44],                                   // collections__shop-all.md
  'natural-blush-highlighter-kids': ['4.72', 18],                      // collections__shop-all.md
  'mishmash-naturals-kids-face-wash': ['4.5', 31],                     // collections__shop-all.md
  'strawberry-lip-gloss': ['4.79', 87],                                // collections__shop-all.md
  'coral-red-natural-lip-balm': ['4.7', 53],                           // collections__shop-all.md
  'mishmash-kids-shampoo-for-scalp-protection': ['4.9', 28],           // collections__shop-all.md
  'mishmash-body-wash-oil-based-shower-gel': ['4.9', 27],              // collections__shop-all.md
  'mishmash-naturals-kids-hair-oil': ['4.5', 35],                      // collections__shop-all.md
  'mishmash-after-shower-body-oil': ['4.9', 56],                       // collections__shop-all.md
  'blush-lipgloss-duo': ['4.8', 41],                                   // collections__beauty.md
  'everyday-shine-duo': ['4.9', 22],                                   // collections__beauty.md
  'sweet-coral-duo': ['4.68', 19],                                     // collections__beauty.md
  'soft-glow-duo': ['4.8', 40],                                        // collections__beauty.md
  'sparkle-shine-duo': ['4.8', 17],                                    // collections__beauty.md
  'natural-beauty-trio': ['4.9', 22],                                  // collections__beauty.md
  'sunshine-glow-makeup-with-pouch': ['4.9', 39],                      // collections__best-selling-kids-makeup.md
  'sparkle-beauty-trio': ['4.5', 4],                                   // collections__beauty.md
  'rosy-glow-trio': ['4.8', 37],                                       // collections__beauty.md
  'complete-beauty-kit': ['4.7', 49],                                  // collections__beauty.md
  'mishmash-naturals-daily-use-rose-lip-balm': ['4.9', 50],            // collections__personal-care.md
  'mishmash-naturals-daily-use-blueberry-lip-balm': ['4.9', 51],       // collections__personal-care.md
  'mishmash-naturals-daily-use-sunscreen-spf-30': ['4.5', 33],         // collections__best-selling-kids-makeup.md
};
/** { value: "4.9", count: 310 } or null. */
export const ratingOf = (handle) => (RATINGS[handle] ? { value: RATINGS[handle][0], count: RATINGS[handle][1] } : null);

/** Card names: the product's own title, shortened only where the live title carries a note or a contents tail (C-5). */
const SHORT = {
  'personalized-pouch': 'Personalized Pouch', // live: "Personalized Pouch (will call to add name if not given)"
  'personalized-pouch-copy': 'Travel Kit - Everyday Essential Combo', // live tail: " - Body Lotion, Body wash & Shampoo."
  'mishmash-body-wash-oil-based-shower-gel': 'Mishmash Body Wash (Oil-Based Shower Gel)', // live: "( Oil-Based Shower Gel )"
};
export const nameOf = (handle) => SHORT[handle] || getProduct(handle)?.title || '';

/** Computed % off from products.json (price vs compare-at), rounded DOWN as the store does (Kids Magical 45 %, Natural
 *  Beauty Trio 43 %); 0 when there is no compare-at. NR: 46 %, pouch: 21 %. */
export function pctOff(p) {
  const prod = typeof p === 'string' ? getProduct(p) : p;
  const was = Number(prod?.compare_at_max) || 0, now = Number(prod?.price_min) || 0;
  return was > now && now > 0 ? Math.floor((1 - now / was) * 100) : 0;
}

/* ---------- Categories (chips, header Shop menu, search, home 01 tiles): curated counts ----------
   Made from each product's own contents (curation.js CONTENTS, quoted from its Net Quantity / "Combo Includes" line),
   not from the store's collections, which disagree with the contents (the live "Eyes" list leaves out Shimmery Glam,
   which holds a Golden Eyeshadow; "Bestseller Combo's" leaves out the Soft Glow Duo). Lips / Eyes / Cheeks are the
   makeup line only (the daily-use lip balms are body care, as in the store's Body Care collection). */
export const CATEGORIES = [
  { key: 'kits', label: 'Makeup kits', test: (c) => c.line === 'makeup' && c.pieces.filter((x) => x !== 'pouch').length >= 2 },
  { key: 'lips', label: 'Lips', test: (c) => c.line === 'makeup' && c.pieces.some((x) => x === 'gloss' || x === 'balm') },
  { key: 'eyes', label: 'Eyes', test: (c) => c.line === 'makeup' && c.pieces.includes('eyeshadow') },
  { key: 'cheeks', label: 'Cheeks', test: (c) => c.line === 'makeup' && c.pieces.includes('blush') },
  { key: 'body', label: 'Body care', test: (c) => c.line === 'body' },
  { key: 'pouch', label: 'Name pouch', test: (c) => c.pieces.includes('pouch') },
].map((cat) => {
  const handles = curated().filter((h) => CONTENTS[h] && cat.test(CONTENTS[h]));
  return { key: cat.key, label: cat.label, handles, count: handles.length };
});
export const categoryOf = (key) => CATEGORIES.find((c) => c.key === key) || null;
/** Collection deep link for a chip ("/collections/shop-all?type=lips"). */
export const categoryPath = (key) => `/collections/shop-all${key ? `?type=${key}` : ''}`;
if (curated().some((h) => !CONTENTS[h])) throw new Error('[data] a curated product has no CONTENTS entry in curation.js');

/* ---------- Images ---------- */
const imagesByProduct = new Map();
for (const m of manifest.products || []) {
  if (!m.web) continue;
  const list = imagesByProduct.get(m.product) || [];
  list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
  imagesByProduct.set(m.product, list);
}
for (const list of imagesByProduct.values()) list.sort((a, b) => a.index - b.index);
/** [{index, base, width, height}] for a product's gallery (source order). */
export function productImages(p) {
  return (imagesByProduct.get(typeof p === 'string' ? p : p.handle) || []).map((m) => ({
    index: m.index, base: m.file.replace(/\.webp$/, ''), width: m.width, height: m.height,
  }));
}
/** Card frames (scripts/cards.mjs exports them to public/img/cards/<handle>-<n>-{400,720}.webp at 4:3): [main, hover].
 *  Main: the staged pastel-pedestal shot (image 1) cropped clear of the Shark Tank badge and the bottom text strip,
 *  as nr-staged-4x3 (§1.6), so the card → product morph is clean. Hover: a product-only frame. Never a frame with a
 *  child applying makeup (§6), never offer art. */
export { CARD_FRAMES } from './curation.js';
import { CARD_FRAMES } from './curation.js';
export const cardBase = (handle, i = 0) => `cards/${handle}-${CARD_FRAMES[handle]?.[i]?.n ?? 1}`;

/** Inline 24 px blurred placeholder for a public/img file (scripts/lqip.mjs), as a CSS background value. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/** <img> markup with width/height, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  return `<img src="${image.src}"${image.srcset ? ` srcset="${image.srcset}"` : ''} width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Card info: one object per product for every card, rail, search result and bag line ---------- */
const PRODUCT_PATH = (h) => `/products/${h}`;
export function info(handle) {
  const p = getProduct(handle);
  if (!p) return null;
  const c = CONTENTS[handle];
  const name = nameOf(handle);
  return {
    handle, name, title: name,
    price: Number(p.price_min), compare: Number(p.compare_at_max) > Number(p.price_min) ? Number(p.compare_at_max) : 0,
    off: pctOff(p), rating: ratingOf(handle),
    inside: c?.inside || '', pieces: c?.pieces || [], line: c?.line || '',
    named: NAMED.has(handle), available: !!p.available,
    img: cardBase(handle, 0), imgAlt: CARD_FRAMES[handle]?.[1] ? cardBase(handle, 1) : null,
    alt: CARD_FRAMES[handle]?.[0]?.alt || name,
    path: PRODUCT_PATH(handle),
  };
}
/** The [data-add] payload (JSON, attribute-escaped): handle, title, price, size (the "what's inside" line), img. */
export function addPayload(x, extra = {}) {
  // qty 1 by default, so every add (quick adds too) tracks a quantity (product fix round 1, C5)
  return escapeHtml(JSON.stringify({ handle: x.handle, title: x.name, price: x.price, size: x.inside, img: `${x.img}-400.webp`, qty: 1, ...extra }));
}
/** Link attributes for a product: the built product page, or a marked placeholder (S10) until it is built. */
export const productLink = (x) => linkAttrs(x.path);
