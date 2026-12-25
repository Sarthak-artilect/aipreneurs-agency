// Small shared UI helpers: toast, the preview's stay state (session only), the lazy loader for the booking drawer, the
// global [data-add] delegation, recently viewed, and placeholder-link handling. Port: lib/ui.ts.
// The drawer is a mock (CRO checklist ★19): it must work (the home, dates, guests, the rate, Reserve) but books nothing.
import { MAX_GUESTS_ANY } from './limits.js';
import { nextRate, firstRate } from './dates.js';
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
  requestAnimationFrame(() => toastEl.classList.add('is-on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
}

/* ---------- Stay state (preview only, never a live booking): the booking drawer's one stay, in sessionStorage ----------
   Shape: [{ handle, title, price (number, for tracking), priceLine ("AED 1,688 · 3 nights from 29 Nov", the page's own
   words from source/stay-prices.json), size (the dates line), img, sleeps, area, dates {in,out}|null, guests, rate, qty: 1 }].
   The starter's bag becomes "Your stay": one home at a time, no quantity, no stock. */
const BAG_KEY = 'preview-stay-v1';
export const MAX_QTY = MAX_GUESTS_ANY; // the guests stepper ceiling when a home gives no "sleeps" figure
export function readBag() {
  if (!IS_BROWSER) return [];
  try { const v = JSON.parse(sessionStorage.getItem(BAG_KEY) || '[]'); return Array.isArray(v) ? v.slice(0, 1) : []; } catch { return []; }
}
export function writeBag(list) {
  const one = list.slice(0, 1);
  try { sessionStorage.setItem(BAG_KEY, JSON.stringify(one)); } catch {}
  window.dispatchEvent(new CustomEvent('bag:change', { detail: { count: one.length, list: one } }));
  return one;
}
/** 1 when a stay is picked, else 0. The header's "Your stay" button shows this and listens to `bag:change`. */
export const bagCount = () => readBag().length;
export const bagTotal = () => 0; // a stay price is never computed here (never multiply a nightly rate)

/** Pick `item` (the [data-add] JSON) as the stay and open the drawer (lazy chunk). The same home keeps its dates and rate. */
export function addToBag(item, { open = true } = {}) {
  const it = typeof item === 'string' ? { title: item } : item;
  if (!it?.title) return;
  const prev = readBag()[0];
  const keep = prev && (prev.handle || prev.title) === (it.handle || it.title) ? { dates: prev.dates, guests: prev.guests, rate: prev.rate } : {};
  const merged = { guests: 2, dates: null, ...it, ...keep, qty: 1 };
  merged.rate = prev && keep.dates !== undefined && (prev.handle || prev.title) === (it.handle || it.title) ? nextRate(keep.rate ?? '', prev.dates?.in, merged.dates?.in) : firstRate(merged.dates?.in); // the rate follows check-in (PM sign-off §3)
  writeBag([merged]);
  if (open) openBag({ added: it }); else toast(`${it.title} picked, preview only`);
}
/** Change one field of the picked stay (dates, guests, rate) without reopening the drawer. */
export function updateStay(patch) {
  const cur = readBag()[0];
  if (cur) writeBag([{ ...cur, ...patch }]);
}
/** The drawer is a lazy chunk: fetched on the first add or bag tap, never in a page's initial JS. */
export const openBag = (o) => import('./bag.js').then((m) => m.open(o));

/** Every [data-add] button anywhere (Reserve in the buy block, the Reserve bar, the layout dialog) picks its JSON payload:
 *  data-add='{"handle":"…","title":"…","price":1688,"priceLine":"AED 1,688 · 3 nights from 29 Nov","size":"…","img":"<handle>-1-480.webp","sleeps":3}'.
 *  [data-bag-open] opens the drawer (the header's "Your stay"). */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) {
      if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      e.preventDefault();
      let item;
      try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
      return addToBag(item);
    }
    if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); }
  });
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
    noteViewed(a.dataset.unbuilt.match(/\/properties\/([\w-]+)/)?.[1]);
    toast('This page is not part of the concept preview');
  });
}

/** [data-search-open] (the header icon, the dates pill, the hero's Search field) opens the "Find a home" sheet (lib/search.js, lazy). */
export const openSearch = () => import('./search.js').then((m) => m.open());
export function initSearchButtons() {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-search-open]')) return;
    e.preventDefault();
    openSearch();
  });
}
