// Small shared UI helpers: toast, the preview bag's state (session only), lazy loaders for the bag drawer and the
// search, the global "+" / Add to bag delegation, and placeholder-link handling. Platform port: assets/ui.js.
import { IS_BROWSER } from './motion.js';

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
const BAG_KEY = 'own-bag';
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
export const bagCount = () => countOf(readBag());
export const bagTotal = (list = readBag()) => list.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.qty) || 1), 0);

/** Add one of `item` ({handle, title, price, size, img} or just a title) and open the drawer (lazy chunk). */
export function addToBag(item, { open = true } = {}) {
  const it = typeof item === 'string' ? { title: item } : item;
  if (!it?.title) return;
  const list = readBag();
  const same = (x) => (x.handle || x.title) === (it.handle || it.title) && (x.size || '') === (it.size || '');
  const n = Math.max(1, Math.min(5, Number(it.qty) || 1)); // the PDP's quantity stepper (1-5); every other add is 1
  const found = list.find(same);
  if (found) found.qty = Math.min(5, (Number(found.qty) || 1) + n); else list.push({ ...it, qty: n });
  writeBag(list);
  if (open) openBag({ added: it }); else toast(`${it.title} added to bag — preview only`);
}
/** The drawer and the search are lazy chunks: fetched on first use, never in a page's initial JS. */
export const openBag = (o) => import('./bag.js').then((m) => m.open(o));
export const openSearch = () => import('./search.js').then((m) => m.open());

/** Every [data-add] button anywhere (cards, bars, search results, the drawer) adds its JSON payload. */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b || b.disabled) return;
    e.preventDefault();
    let item;
    try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
    addToBag(item);
  });
}

/* ---------- Recently viewed (preview only): product handles the visitor opened or tapped, newest first, in
   sessionStorage. The product page records itself; a tap on any product link that is not in the preview records
   its handle too, so the PDP's "Recently viewed" rail (sections/pdp-recent) has something true to show. ---------- */
const VIEWED_KEY = 'own-viewed';
export function readViewed() {
  if (!IS_BROWSER) return [];
  try { const v = JSON.parse(sessionStorage.getItem(VIEWED_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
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
    noteViewed(a.dataset.unbuilt.match(/^\/product\/([\w-]+)/)?.[1]);
    toast('This page is not part of the concept preview');
  });
}
