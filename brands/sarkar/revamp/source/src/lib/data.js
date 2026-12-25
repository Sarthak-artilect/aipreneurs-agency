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
  `<span class="needs-input">${label ? `${escapeHtml(label)}: needs client input` : 'needs client input'}</span>`;

/* ---------- Pitch notes: client-input gaps kept out of the reading flow ----------
   A gap still renders visibly, but as a small numbered marker (①) in the text; the note itself is listed in the
   "Pitch notes" drawer (lib/ui.js initPitchNotes: fixed bottom-left chip, or ?notes=1). Numbers are fixed here so
   prerendered markup and the drawer agree. `marker: false` notes have no visible spot (e.g. alt text). */
export const PITCH_NOTES = [
  { id: 'h1', title: 'H1 wording: needs client input', text: '"Shop all" (the live menu label) is the proposed H1, set on one line over the board; the audit\'s longer proposal was "Shop all SARKAR parfums" (C-5). Needs client input: final wording.' },
  { id: 'reviews', title: 'Review totals: client to confirm', text: 'Throne 877, Regal 703, Noble 821 and Orion 1,186 are the sums of each product page\'s own star distribution (crawl 26 Nov); the live widget prints no total. Orion\'s 4.0 is the average the live widget showed on 26 Oct; the 26 Nov crawl prints none (the counts give 4.01). Client to confirm the Judge.me totals and the average.' },
  { id: 'phone', title: 'Support number: client to confirm', text: 'The footer shows +91 92177 55755, the Customer Care number in every product page\'s legal block. The refund page lists a different WhatsApp number, +91-92171 75575. Client to confirm which one to publish.' },
  { id: 'gift', title: '7 ml gift offer: needs client input', text: 'On 26 Nov the live Orion page reads "GIFT · INCLUDED. A mini surprise for you. Get a 7ml Parfum with your order. APPLIED AT CHECKOUT", with no order value stated (the 26 Oct note of orders above ₹1,999 is gone from the page). The four 7 ml testers are still listed at ₹0. Needs client input: whether to show the offer and its terms.' },
  { id: 'tiers', title: 'Note tier names: client to confirm', text: 'The notes image (orion-5.webp) titles the three ranks THE ENTRY / THE CORE / THE FOUNDATION; the page text says TOP NOTES / HEART NOTES / BASE NOTES. The preview uses the page text until the client approves the tier names.' },
  { id: 'colours', title: 'Bottle colour names: client to confirm', text: 'The photos show black (Throne), amber (Regal), burgundy (Noble) and blue (Orion) bottles, but no page states the colour names, so alt text uses none. Client to confirm the colour names.', marker: false },
];
const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
export const noteNumber = (id) => PITCH_NOTES.findIndex((n) => n.id === id) + 1;
export const circled = (n) => CIRCLED[n - 1] || `(${n})`;
/** Numbered marker for a client-input gap (the visible placeholder, out of the reading flow). */
/** A client-input gap inside a live layout (buy boxes): dashed chip with plain wording + the pitch-note marker. */
export const gapChip = (lead, rest, id) =>
  `<span class="gap-chip"><b>${escapeHtml(lead)}</b><span>${escapeHtml(rest)}</span>${pitchNote(id)}</span>`;

export function pitchNote(id) {
  const n = noteNumber(id);
  const note = PITCH_NOTES[n - 1];
  if (!note) return needsInput(id);
  return `<sup class="pnote"><a class="pnote__a" href="?notes=1#pn-${note.id}" data-pnote="${note.id}" title="${escapeHtml(note.title)}" aria-label="Pitch note ${n}: ${escapeHtml(note.title)}">${circled(n)}</a></sup>`;
}

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
// In the browser: <html data-root>. At prerender time (vite.config.js) there is no document, so the plugin sets
// globalThis.__SSR_ROOT__ from the page's data-root before each render (pages share one SSR module cache).
export const rootPath = () => (typeof document !== 'undefined'
  ? document.documentElement.dataset.root : globalThis.__SSR_ROOT__) || './';
export const ROOT = rootPath();
/** Public image path. Copy the file into preview/public/img/ with its original name. */
export const img = (file) => `${rootPath()}img/${file}`;

/** Live-site paths that exist as pages in this preview (from client.json). Anything else is "not in this preview". */
export const BUILT_ROUTES = Object.fromEntries(Object.values(client.pages)
  .map((p) => [p.live.replace(/\/$/, '') || '/', p.html.replace(/index\.html$/, '')]));
/** Preview href for a live-site path, or null if that page is not part of the preview. */
export function route(livePath) {
  const clean = livePath.replace(/\/$/, '') || '/';
  return clean in BUILT_ROUTES ? (rootPath() + BUILT_ROUTES[clean] || './') : null;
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

/** <img> markup with width/height, lazy unless eager. `srcset` (optional) pairs with `sizes`. */
export function imgTag(image, { eager = false, cls = '', sizes = '', srcset = '', alt } = {}) {
  return `<img src="${image.src}"${srcset ? ` srcset="${srcset}"` : ''} width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Price block (DESIGN-DIRECTION §2: live mirror) ---------- */
/** { price, compareAt } from the first variant; compareAt is null unless it is greater than the price. */
export function priceOf(p) {
  const v = p?.variants?.[0] || {};
  const price = Number(v.price ?? p?.price_min);
  const cmp = Number(v.compare_at_price ?? p?.compare_at_max ?? 0);
  return { price, compareAt: cmp > price ? cmp : null };
}
/**
 * Sale price in mono ink, then the compare-at struck through (<s> + visually hidden "Regular price"),
 * then "Incl. of all taxes" (live wording). No "% off", no "Save ₹". `size: 'lg'` for buy boxes.
 */
export function priceBlock(p, { size = '', tax = true } = {}) {
  const { price, compareAt } = priceOf(p);
  if (!Number.isFinite(price)) return needsInput('Price');
  return `<div class="price${size ? ` price--${size}` : ''}">
  <p class="price__row"><span class="visually-hidden">Sale price</span><span class="price__now">${formatPrice(price)}</span>${
    compareAt ? `<s class="price__was"><span class="visually-hidden">Regular price</span>${formatPrice(compareAt)}</s>` : ''}</p>${
    tax ? '\n  <p class="price__tax">Incl. of all taxes</p>' : ''}
</div>`;
}
