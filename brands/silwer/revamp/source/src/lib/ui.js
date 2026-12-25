// Small shared UI helpers: toast, the preview bag's state (session only), the lazy loader for the bag drawer, the
// global Add to bag delegation, recently viewed, and placeholder-link handling. Shopify port: assets/ui.js.
// The bag is a mock (CRO checklist ★19): it must work (line items, quantity, subtotal, remove) but orders nothing.
import { getProduct } from './data.js';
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

/** Hide the toast at once (a sheet or the bag drawer opening: a toast must never sit over Checkout). */
export function clearToast() {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.classList.remove('is-on');
}
if (IS_BROWSER) addEventListener('dialog:change', () => { if (document.documentElement.classList.contains('dialog-open')) clearToast(); });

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
export function addToBag(item, { open = true } = {}) {
  const it = typeof item === 'string' ? { title: item } : item;
  if (!it?.title) return;
  const list = readBag();
  const same = (x) => (x.handle || x.title) === (it.handle || it.title) && (x.size || '') === (it.size || '');
  const n = Math.max(1, Math.min(MAX_QTY, Number(it.qty) || 1)); // the product page's quantity stepper; every other add is 1
  const found = list.find(same);
  if (found) found.qty = Math.min(MAX_QTY, (Number(found.qty) || 1) + n); else list.push({ ...it, qty: n });
  writeBag(list);
  window.dispatchEvent(new CustomEvent('bag:add', { detail: { item: it } })); // the product page keeps its size picker in step (a size chosen in the bar's size step)
  if (open) openBag({ added: it }); else toast(`${it.title} added to bag — preview only`);
}
/** The drawer is a lazy chunk: fetched on the first add or bag tap, never in a page's initial JS. */
export const openBag = (o) => import('./bag.js').then((m) => m.open(o));

/** A shoe is never added without a size: true when the product sells in more than one size and none is given. */
const needsSize = (item) => !item.size && (getProduct(item.handle)?.variants?.length || 0) > 1;

/** Every [data-add] button anywhere (cards, sticky bars, the product page) adds its JSON payload:
 *  data-add='{"handle":"…","title":"…","price":4350,"size":"UK 8","img":"file.webp","series":"active","qty":1}'.
 *  Without a size (a card's quick-add "+"), the bag drawer opens on its size step for that pair; the step's Add
 *  button carries the card's data-add-track event. [data-bag-open] opens the drawer. */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) {
      if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      e.preventDefault();
      let item;
      try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
      if (item.handle) noteViewed(item.handle);
      if (needsSize(item)) return openBag({ pick: { handle: item.handle, track: b.dataset.addTrack || '' } });
      return addToBag(item);
    }
    if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); }
  });
  // Quantity steppers outside the bag (lib/shell.js qtyStepper): update the value, the − / + limits, and tell the
  // page through a `qty:change` event on the stepper (the product page writes it into its Add to bag payload).
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-qty-step]');
    if (!s || s.closest('.bag')) return;
    const box = s.closest('[data-qty-stepper]');
    const out = box?.querySelector('[data-qty-value]');
    if (!out) return;
    const max = Number(box.dataset.max) || MAX_QTY;
    const v = Math.max(1, Math.min(max, (Number(out.textContent) || 1) + Number(s.dataset.qtyStep)));
    out.textContent = v;
    box.querySelector('[data-qty-step="-1"]').disabled = v <= 1;
    box.querySelector('[data-qty-step="1"]').disabled = v >= max;
    box.dispatchEvent(new CustomEvent('qty:change', { bubbles: true, detail: { qty: v } }));
  });
}

/** Header bag count: writes only when the number changes (prerendered as 0, corrected on mount from the session). */
export function bindBagCount(el) {
  if (!el) return;
  const set = (n) => {
    if (el.textContent === String(n)) return;
    el.textContent = n;
    el.closest('[data-bag-open]')?.setAttribute('aria-label', `Bag, ${n} ${n === 1 ? 'item' : 'items'}`);
    el.hidden = n === 0;
  };
  set(bagCount());
  addEventListener('bag:change', (e) => set(e.detail.count));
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

/** [data-toast="message"] buttons (account, Buy now, Notify me) show their message: preview-only actions say so. */
export function initToasts() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toast]');
    if (b) { e.preventDefault(); toast(b.dataset.toast); }
  });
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

/** Card → product (DESIGN-DIRECTION §4 "Supporting motion"): the outgoing half of the cross-document View Transition.
 *  The clicked card's photo is named "pdp-shoe" in `pageswap` (only when the navigation goes to that card's page), and
 *  the product page names its gallery tile 1 the same in `pagereveal` (lib/product-page.js), so the shoe flies into the
 *  gallery in 380 ms (base.css). The name is cleared when this page is shown again from the back/forward cache. */
export function initCardTransitions() {
  if (!IS_BROWSER || !('onpageswap' in window)) return;
  let picked = null;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.card__link');
    picked = a ? { href: a.href, img: a.closest('.card')?.querySelector('.card__img:not(.card__img--alt)') } : null;
  }, true);
  addEventListener('pageswap', (e) => {
    const to = e.activation?.entry?.url;
    if (!e.viewTransition || !picked?.img || !to || to.split('#')[0] !== picked.href.split('#')[0]) return;
    picked.img.style.viewTransitionName = 'pdp-shoe';
  });
  addEventListener('pageshow', () => { if (picked?.img) picked.img.style.viewTransitionName = ''; });
}
