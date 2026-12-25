// Small shared UI helpers: toast, the preview bag's state (session only), the lazy loader for the bag drawer, the
// global Add to bag delegation, recently viewed, and placeholder-link handling. Shopify port: assets/ui.js.
// The bag is a mock (CRO checklist ★19): it must work (line items, quantity, subtotal, remove) but orders nothing.
import { foldTo, foldSource } from './fold.js';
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

/* ---------- Bag state (preview only, never a live cart): [{handle, title, price, size, img, qty}] in sessionStorage ---------- */
const BAG_KEY = 'preview-bag-v2';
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
/** Items in the bag. The header's bag icon shows this and listens to the `bag:change` event. */
export const bagCount = () => countOf(readBag());
export const bagTotal = (list = readBag()) => list.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.qty) || 1), 0);

/** Add one of `item` ({handle, title, price, size, img, qty} or just a title) and open the drawer (lazy chunk). */
export function addToBag(item, { open = true, from = null } = {}) {
  const it = typeof item === 'string' ? { title: item } : item;
  if (!it?.title) return;
  const list = readBag();
  const same = (x) => (x.handle || x.title) === (it.handle || it.title) && (x.size || '') === (it.size || '');
  const n = Math.max(1, Math.min(MAX_QTY, Number(it.qty) || 1)); // the product page's quantity stepper; every other add is 1
  const found = list.find(same);
  if (found) found.qty = Math.min(MAX_QTY, (Number(found.qty) || 1) + n); else list.push({ ...it, qty: n });
  writeBag(list);
  // §4.7 Set into the bag: the image folds into the bag icon; the drawer starts opening at 250 ms (overlaps).
  const folded = open && foldTo(from);
  if (open) folded ? setTimeout(() => openBag({ added: it }), 250) : openBag({ added: it });
  else toast(`${it.title} added to bag (preview only)`);
}
/** The drawer is a lazy chunk: fetched on the first add or bag tap, never in a page's initial JS. */
export const openBag = (o) => import('./bag.js').then((m) => m.open(o));

/** Every [data-add] button anywhere (cards, sticky bars, the product page) adds its JSON payload:
 *  data-add='{"handle":"…","title":"…","price":4350,"size":"…","img":"file.webp"}'. [data-bag-open] opens the drawer. */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) {
      if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      e.preventDefault();
      let item;
      try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
      b.classList.add('is-added'); setTimeout(() => b.classList.remove('is-added'), 1200);
      return addToBag(item, { from: foldSource(b) });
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
    noteViewed(a.dataset.unbuilt.match(/\/products?\/([\w-]+)/)?.[1]);
    toast('This page is not part of the concept preview');
  });
}

/** Every [data-bag-count] (header bag, sticky bars) shows the live count; it bumps once on change (CSS .is-bump). */
export function initBagCounts() {
  const paint = (n, bump) => document.querySelectorAll('[data-bag-count]').forEach((el) => {
    if (el.textContent === String(n) && !el.hidden === n > 0) return;
    el.textContent = n; el.hidden = !n;
    if (bump) { el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump'); }
  });
  paint(bagCount(), false);
  window.addEventListener('bag:change', (e) => paint(e.detail.count, true));
}
