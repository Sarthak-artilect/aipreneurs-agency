// Small shared UI helpers: toast, the preview bag's state (session only), the lazy loaders for the bag drawer and the
// search overlay, the global delegation for [data-add] / [data-bag-open] / [data-buy-now] / [data-account] /
// [data-search-open], the live bag count, recently viewed, the search index, and placeholder-link handling.
// Browser-safe: no catalogue import (the search index is fetched as JSON on first use). Shopify port: assets/ui.js.
// The bag is a mock (CRO checklist ★19): it must work (line items, quantity, subtotal, remove) but orders nothing.
import { ROOT } from './data.js';
import { trackAdd } from './track.js';

const IS_BROWSER = typeof window !== 'undefined';

let toastEl, toastTimer;
export function toast(msg) {
  if (!toastEl) {
    toastEl = Object.assign(document.createElement('div'), { className: 'toast' });
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.append(toastEl);
  }
  toastEl.textContent = msg;
  // While the bag is open, sit above its foot (subtotal, Checkout), never over it (CSS places it otherwise).
  const foot = document.querySelector('.bag.is-open .bag__foot');
  const lift = foot ? `${Math.round(innerHeight - foot.getBoundingClientRect().top + 12)}px` : '';
  if (toastEl.style.bottom !== lift) toastEl.style.bottom = lift;
  requestAnimationFrame(() => toastEl.classList.add('is-on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2800);
}

/* ---------- Bag state (preview only, never a live cart): [{handle, title, price, size, tag, img, white, qty}] ---------- */
const BAG_KEY = 'preview-bag-v2';
const GIFT_KEY = 'preview-bag-gift';
export const MAX_QTY = 5;
const countOf = (list) => list.reduce((n, x) => n + (Number(x.qty) || 1), 0);
export function readBag() {
  if (!IS_BROWSER) return [];
  try { const v = JSON.parse(sessionStorage.getItem(BAG_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function writeBag(list) {
  try { sessionStorage.setItem(BAG_KEY, JSON.stringify(list)); } catch {}
  window.dispatchEvent(new CustomEvent('bag:change', { detail: { count: countOf(list), list } }));
  return list;
}
/** Gift wrapping (₹30, the live cart drawer's checkbox): one flag for the whole bag. */
export const readGift = () => { try { return sessionStorage.getItem(GIFT_KEY) === '1'; } catch { return false; } };
export const writeGift = (on) => { try { sessionStorage.setItem(GIFT_KEY, on ? '1' : '0'); } catch {} };
/** Items in the bag. The header's bag icon shows this and listens to the `bag:change` event. */
export const bagCount = () => countOf(readBag());
export const bagTotal = (list = readBag()) => list.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.qty) || 1), 0);

/** The bag holds at most MAX_QTY of one piece; an add past it says so (product fix round 1, CRO item 19). */
export const CAP_NOTE = `Up to ${MAX_QTY} of one piece in this preview`;
/** Add `item` ({handle, title, price, size, tag, img, qty}) and open the drawer (lazy chunk). Returns
 *  { requested, added }: `added` is what the bag really took (less than requested when the cap applies, then the
 *  toast says so, once the drawer has slid in, so it sits above the drawer's foot and never over Checkout). */
export function addToBag(item, { open = true } = {}) {
  const it = typeof item === 'string' ? { title: item } : item;
  if (!it?.title) return { requested: 0, added: 0 };
  const list = readBag();
  const same = (x) => (x.handle || x.title) === (it.handle || it.title) && (x.size || '') === (it.size || '');
  const n = Math.max(1, Math.min(MAX_QTY, Number(it.qty) || 1)); // the product page's quantity stepper; every other add is 1
  const found = list.find(same);
  const before = found ? Number(found.qty) || 1 : 0;
  const after = Math.min(MAX_QTY, before + n);
  if (found) found.qty = after; else list.push({ ...it, qty: after });
  writeBag(list);
  const capped = after - before < n;
  if (open) openBag({ added: it }).then(() => { if (capped) setTimeout(() => toast(CAP_NOTE), 340); });
  else toast(capped ? CAP_NOTE : `${it.title} added to bag (preview only)`);
  return { requested: n, added: after - before };
}
/** The drawer is a lazy chunk, never in a page's initial JS: warmed on idle and on the first touch or hover of a
 *  [data-add] / [data-bag-open] (initAddButtons), so the first tap opens it at once. A failed fetch never adds silently:
 *  the toast says what happened and the import is tried once more (the drawer then opens with the line). */
let bagChunk = null;
const loadBag = () => (bagChunk ??= import('./bag.js').catch((err) => { bagChunk = null; throw err; }));
export const warmBag = () => { loadBag().catch(() => {}); };
export const openBag = (o) => loadBag().then((m) => m.open(o)).catch(() => {
  if (o?.added?.title) toast(`${o.added.title} added to bag`);
  return new Promise((r) => setTimeout(r, 400)).then(loadBag).then((m) => m.open(o)).catch(() => {});
});
/** The search overlay is a lazy chunk too (lib/search.js), with its index fetched on first use. */
export const openSearch = (o) => import('./search.js').then((m) => m.open(o));

/** Every [data-bag-count] (header, sticky bars) shows the live count; hidden at 0. Rolls in on change (CSS). */
function syncBagCount() {
  const n = bagCount();
  document.querySelectorAll('[data-bag-count]').forEach((el) => {
    if (el.textContent === String(n) && el.hidden === !n) return;
    el.textContent = n; el.hidden = !n;
    el.classList.remove('is-roll'); void el.offsetWidth; el.classList.add('is-roll');
  });
  document.querySelectorAll('[data-bag-open][data-bag-label]').forEach((b) => b.setAttribute('aria-label', n ? `Open bag, ${n} item${n === 1 ? '' : 's'}` : 'Open bag, empty'));
}

/** Global delegation (main.js calls it once):
 *  [data-add]='{"handle","title","price","size","tag","img"}' adds and opens the drawer; [data-bag-open] opens it;
 *  [data-buy-now] and [data-account] toast (not in the preview); [data-search-open] opens search. */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) {
      if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      e.preventDefault();
      let item;
      try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
      const q = b.dataset.qtyFrom && document.querySelector(b.dataset.qtyFrom); // a product page stepper: data-qty-from="#pdp-qty"
      if (q) item.qty = Number(q.value || q.textContent) || 1;
      const r = addToBag(item);
      // The add's event carries the quantity the bag really took (lib/track.js skips [data-add] clicks for this).
      const t = b.closest('[data-track]');
      if (t) trackAdd(t.dataset.track, item, r);
      return;
    }
    if (e.target.closest('[data-bag-open]')) { e.preventDefault(); return openBag(); }
    if (e.target.closest('[data-buy-now]')) { e.preventDefault(); return toast('Buy now goes to checkout, which is not part of this preview'); }
    if (e.target.closest('[data-account]')) { e.preventDefault(); return toast('Accounts are not part of this preview'); }
    const s = e.target.closest('[data-search-open]');
    if (s) { e.preventDefault(); return openSearch({ q: s.dataset.searchOpen || '' }); }
  });
  // Warm the search chunk and its index on intent, so the overlay opens with results ready; the bag chunk the same way
  // (and on idle, below), so the first + Add never waits on a fetch.
  const warm = (e) => {
    if (e.target.closest?.('[data-search-open]')) { import('./search.js'); readIndex(); }
    if (!bagChunk && e.target.closest?.('[data-add], [data-bag-open]')) warmBag();
  };
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('focusin', warm);
  document.addEventListener('touchstart', warm, { passive: true });
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  const warmIdle = () => idle(() => warmBag(), { timeout: 4000 });
  if (document.readyState === 'complete') warmIdle(); else addEventListener('load', warmIdle, { once: true });
  addEventListener('bag:change', syncBagCount);
  addEventListener('pageshow', syncBagCount);
  syncBagCount();
}

/* ---------- Search index (search-index.json + search-sold.json, emitted at build by src/prerender.js files()) ----------
   Decoded to rows { h handle, n name, s spec, g tag, p price, r reviews, i thumb file, w white ground, k words, a in stock }
   (lib/components/stall-card.js fromIndex() turns a row into card data). */
let indexPromise = null, soldPromise = null;
const getJson = (f) => fetch(`${ROOT}${f}`).then((r) => (r.ok ? r.json() : [])).catch(() => []);
export function readIndex() {
  indexPromise ??= getJson('search-index.json').then((rows) => rows.map(([h, n, s, g, p, r, i, w, k]) => ({
    h, n, s, g, p, r, w, k, a: 1, i: i ? `${i[0] === '=' ? i.slice(1) : h + i}-160.webp` : '',
  })));
  return indexPromise;
}
/** Sold-out products, name only (shown after every in-stock match, "Sold out", no add). */
export function readSold() {
  soldPromise ??= getJson('search-sold.json').then((rows) => rows.map(([h, n]) => ({ h, n, a: 0 })));
  return soldPromise;
}

/* ---------- Recently viewed (preview only): product handles the visitor opened or tapped, newest first ---------- */
const VIEWED_KEY = 'preview-viewed';
export function readViewed() {
  if (!IS_BROWSER) return [];
  try { const v = JSON.parse(sessionStorage.getItem(VIEWED_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
/** The product page calls this with its own handle on load; taps on unbuilt product links are noted too. */
export function noteViewed(handle) {
  if (!handle) return;
  const list = [handle, ...readViewed().filter((h) => h !== handle)].slice(0, 8);
  try { sessionStorage.setItem(VIEWED_KEY, JSON.stringify(list)); } catch {}
}

/** Links to pages outside the preview show a toast instead of a dead jump. Product links are noted as viewed. */
export function initUnbuiltLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-unbuilt]');
    if (!a) return;
    e.preventDefault();
    noteViewed(a.dataset.unbuilt.match(/\/products?\/([\w-]+)/)?.[1]);
    toast('That page is on the live site, not in this concept preview');
  });
}
