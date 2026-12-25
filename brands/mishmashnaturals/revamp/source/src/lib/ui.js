// Small shared UI helpers: toast, the preview bag's state (session only), the lazy loader for the bag drawer, the
// global Add to bag delegation, quantity steppers, the header's bag count, recently viewed, preview-only actions and
// placeholder-link handling, and the card → product View Transition. Shopify port: assets/ui.js.
// The bag is a mock (CRO checklist ★19): it works (line items, quantity, subtotal, remove) but orders nothing.
// Pouch items (the set, the pouch, the Sunshine Glow pouch kit) carry the child's name as a line property (lib/name.js):
// added with the name typed so far, and kept in step when the visitor types it later (one name per session).
import { NAMED } from './data.js';
import { getName, subscribe as onName } from './name.js';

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
/** Hide the toast at once (a sheet or the bag opening: a toast never sits over Checkout). */
export function clearToast() {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.classList.remove('is-on');
}
if (IS_BROWSER) addEventListener('dialog:change', () => { if (document.documentElement.classList.contains('dialog-open')) clearToast(); });

/* ---------- Bag state (preview only, never a live cart): [{handle, title, price, size, img, qty, name?}] ---------- */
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

/** Add `item` ({handle, title, price, size, img, qty}) and open the drawer (lazy chunk). `from` is the image that flies
 *  into the new line (§4.8). Pouch items take the session's name. */
export function addToBag(item, { open = true, from = null } = {}) {
  const it = typeof item === 'string' ? { title: item } : { ...item };
  if (!it?.title) return;
  if (NAMED.has(it.handle)) it.name = getName();
  const list = readBag();
  const same = (x) => (x.handle || x.title) === (it.handle || it.title) && (x.size || '') === (it.size || '');
  const n = Math.max(1, Math.min(MAX_QTY, Number(it.qty) || 1)); // the product page's stepper; every other add is 1
  const found = list.find(same);
  // the quantity actually added: a line stops at MAX_QTY (product fix round 1, C5), and the visitor is told so
  const had = found ? Number(found.qty) || 1 : 0;
  const added = Math.min(MAX_QTY, had + n) - had;
  if (found) { found.qty = had + added; if ('name' in it) found.name = it.name; }
  else list.push({ ...it, qty: n });
  writeBag(list);
  window.dispatchEvent(new CustomEvent('bag:add', { detail: { item: it } }));
  const capped = added < n;
  if (open) openBag({ added: it, from }).then(() => { if (capped) toast(`Up to ${MAX_QTY} per item in this preview`); });
  else toast(capped ? `Up to ${MAX_QTY} per item in this preview` : `${it.title} added to bag (preview only)`);
  return added;
}
/** The drawer is a lazy chunk: fetched on the first add or bag tap, never in a page's initial JS. */
export const openBag = (o) => import('./bag.js').then((m) => m.open(o));

/** Every [data-add] button anywhere (cards, sticky bars, the product page, the name sheet) adds its JSON payload:
 *  data-add='{"handle":"…","title":"…","price":1998,"size":"5 pieces","img":"cards/….webp"}' (data.js addPayload).
 *  The product page's stepper writes "qty" into it. [data-bag-open] opens the drawer. */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) {
      if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      e.preventDefault();
      // The product page's buttons read their stepper at tap time (data-qty-from="#pb-qty"), before hydration too; the
      // payload is rewritten first, so lib/track.js (registered after this listener) sends the same qty.
      if (b.dataset.qtyFrom) {
        const q = Number(document.querySelector(b.dataset.qtyFrom)?.querySelector('[data-qty-value]')?.textContent) || 1;
        try { const o = JSON.parse(b.dataset.add); if (o.qty !== q) { o.qty = q; b.dataset.add = JSON.stringify(o); } } catch {}
      }
      let item;
      try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
      if (item.handle) noteViewed(item.handle);
      const from = b.closest('[data-fly-root], .card')?.querySelector('[data-fly-src], .card__img:not(.card__img--alt)') || null;
      b.dataset.addedQty = addToBag(item, { from }) ?? ''; // lib/track.js sends the quantity actually added
      return;
    }
    if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); }
  });
  // Quantity steppers outside the bag (lib/shell.js qtyStepper): value, − / + limits, and a `qty:change` event.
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
  // The name typed later reaches the pouch lines already in the bag (written only when a line changes).
  onName((name) => {
    const list = readBag();
    let changed = false;
    for (const x of list) if (NAMED.has(x.handle) && x.name !== name) { x.name = name; changed = true; }
    if (changed) writeBag(list);
  }, { now: false });
}

/** Header bag count: writes only when the number changes (prerendered as 0, corrected on mount from the session). */
export function bindBagCount(el) {
  if (!el) return;
  const set = (n) => {
    if (el.textContent === String(n) && el.hidden === (n === 0)) return;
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
/** The product page calls this with its own handle on load; taps on unbuilt product links and adds are noted too. */
export function noteViewed(handle) {
  if (!handle) return;
  const list = [handle, ...readViewed().filter((h) => h !== handle)].slice(0, 8);
  try { sessionStorage.setItem(VIEWED_KEY, JSON.stringify(list)); } catch {}
}

/** [data-toast="message"] buttons (account, Buy now, Write a review) show their message: preview-only actions say so. */
export function initToasts() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toast]');
    if (b) { e.preventDefault(); toast(b.dataset.toast); }
  });
}

/** Links to pages outside the preview show a toast instead of a dead jump. Product links are noted as viewed: every
 *  card's link (built or not, fix round 1, recently viewed C9) and any unbuilt product link. */
export function initUnbuiltLinks() {
  document.addEventListener('click', (e) => {
    const c = e.target.closest('a.card__link');
    if (c) noteViewed(c.closest('.card')?.dataset.handle);
    const a = e.target.closest('a[data-unbuilt]');
    if (!a) return;
    e.preventDefault();
    noteViewed(a.dataset.unbuilt.match(/\/products?\/([\w-]+)/)?.[1]);
    toast('This page is not part of the concept preview yet');
  });
}

/** Card → product (§4 "Quiet beats"): the outgoing half of the cross-document View Transition. The clicked card's image
 *  is named "pdp-hero" in `pageswap` (only when the navigation goes to that card's page); the product page names its
 *  gallery tile 1 the same, so the image morphs in 380 ms (base.css). Cleared when this page is shown again. */
export function initCardTransitions() {
  if (!IS_BROWSER || !('onpageswap' in window)) return;
  let picked = null;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.card__link');
    picked = a && !a.dataset.unbuilt ? { href: a.href, img: a.closest('.card')?.querySelector('.card__img:not(.card__img--alt)') } : null;
  }, true);
  addEventListener('pageswap', (e) => {
    const to = e.activation?.entry?.url;
    if (!e.viewTransition || !picked?.img || !to || to.split('#')[0] !== picked.href.split('#')[0]) return;
    picked.img.style.viewTransitionName = 'pdp-hero';
  });
  addEventListener('pageshow', () => { if (picked?.img) picked.img.style.viewTransitionName = ''; });
}
