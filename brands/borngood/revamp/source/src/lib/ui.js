// Small shared UI helpers: toast, the preview bag's state (session only), the lazy loader for the bag drawer, the
// global Add to bag delegation, recently viewed, and placeholder-link handling. Shopify port: assets/ui.js.
// The bag is a mock (CRO checklist ★19): it must work (line items, quantity, subtotal, remove) but orders nothing.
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
  toastTimer = setTimeout(hideToast, 2000);
  // a scroll of more than 24 px dismisses it (small nudges from a tapped pill scrolling into view do not)
  const y0 = scrollY;
  removeEventListener('scroll', onToastScroll);
  onToastScroll = () => { if (Math.abs(scrollY - y0) > 24) hideToast(); };
  addEventListener('scroll', onToastScroll, { passive: true });
}
let onToastScroll = () => {};
function hideToast() {
  clearTimeout(toastTimer);
  toastEl?.classList.remove('is-on');
  removeEventListener('scroll', onToastScroll);
}

/* ---------- Bag state (preview only, never a live cart): [{handle, title, price, size, img, qty}] in sessionStorage ---------- */
const BAG_KEY = 'preview-bag-v2';
export const MAX_QTY = 5;
/** Trial packs: "All trial pack sales are limited to 1 set per order." (content/policies__terms-of-service.md). */
export const isTrial = (handle) => /trial-pack$/.test(String(handle || ''));
export const TRIAL_NOTE = 'Trial packs: 1 set per order';
/** The most of one line the preview bag takes: 1 for a trial pack, else MAX_QTY. */
export const capOf = (handle) => (isTrial(handle) ? 1 : MAX_QTY);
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
  const cap = capOf(it.handle);
  const n = Math.max(1, Math.min(cap, Number(it.qty) || 1)); // the product page's quantity stepper; every other add is 1
  const found = list.find(same);
  const want = (Number(found?.qty) || 0) + n;
  if (found) found.qty = Math.min(cap, want); else list.push({ ...it, qty: n });
  writeBag(list);
  if (open) openBag({ added: it }); else toast(`${it.title} added to bag — preview only`);
  // the line is capped: say so instead of silently dropping the extra (trial packs: the brand's own rule)
  if (want > cap) setTimeout(() => toast(cap === 1 && isTrial(it.handle) ? `${TRIAL_NOTE}, so this line stays at 1` : `This preview's bag holds up to ${MAX_QTY} of one pack`), 60);
}
/** The drawer is a lazy chunk: fetched on the first add or bag tap, never in a page's initial JS. */
export const openBag = (o) => import('./bag.js').then((m) => m.open(o));

/** The catalogue as card data (lib/curation.js searchIndex()), prerendered by the header as JSON. Used by search,
 *  the pack sheet and the bag's pack switch, so no product JSON ships in the page's initial JS. */
let indexCache = null;
export function readIndex() {
  if (indexCache) return indexCache;
  try { indexCache = JSON.parse(document.querySelector('[data-search-index]')?.textContent || '[]'); } catch { indexCache = []; }
  return indexCache;
}
export const indexItem = (handle) => readIndex().find((c) => c.handle === handle) || null;

/** Every [data-add] button anywhere (cards, sticky bars, the product page) adds its JSON payload:
 *  data-add='{"handle":"…","title":"…","price":4350,"size":"…","img":"file.webp"}'. [data-bag-open] opens the drawer.
 *  [data-sheet="handle"] (a card's "+" when the product has more than one in-stock pack) opens the pack sheet.
 *  [data-buy-now] shows a toast: checkout is not part of the preview. */
export function initAddButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) {
      if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      e.preventDefault();
      let item;
      try { item = JSON.parse(b.dataset.add); } catch { item = { title: b.dataset.add }; }
      if (b.dataset.qtyFrom) item.qty = Number(document.querySelector(b.dataset.qtyFrom)?.value || 1);
      return addToBag(item);
    }
    const s = e.target.closest('[data-sheet]');
    if (s) { e.preventDefault(); import('./pack-sheet.js').then((m) => m.open(s.dataset.sheet, { track: s.dataset.sheetTrack, opener: s })); return; }
    if (e.target.closest('[data-buy-now]')) { e.preventDefault(); toast('Buy now goes to checkout, which is not part of this preview'); return; }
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
