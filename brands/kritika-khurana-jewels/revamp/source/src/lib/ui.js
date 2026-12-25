// Small shared UI helpers: toast, add-to-bag (opens the mock bag drawer, or the option picker first),
// link handling (unbuilt links open the live store; product links count as "recently viewed").
import { addItem, bagCount } from './bag.js';
import { getProduct, variantsOf } from './data.js';
import { recordView, handleFromHref } from './recent.js';

export { bagCount };

let toastEl, toastTimer;
export function toast(msg) {
  if (!toastEl) {
    toastEl = Object.assign(document.createElement('div'), { className: 'toast' });
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
  }
  // An open modal dialog (bag, search) sits in the top layer: the toast must live inside it to be seen.
  const host = document.querySelector('dialog[open]') || document.body;
  if (toastEl.parentNode !== host) host.append(toastEl);
  toastEl.textContent = msg;
  requestAnimationFrame(() => toastEl.classList.add('is-on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2800);
}

/** True when a quick add must ask which option first (more than one variant, e.g. Cleo's letters, Phe's tones). */
export const needsPick = (handle) => { const p = getProduct(handle); return !!p && variantsOf(p).length > 1; };

/**
 * Add a product to the mock bag and open the drawer. `handle` is a products.json handle.
 * opts: { variantId, qty, open = true }. A product with several options and no variantId opens the
 * option picker (sections/option-picker) instead; it calls back here with the chosen variant.
 */
export function addToBag(handle, { variantId, qty = 1, open = true } = {}) {
  if (!variantId && needsPick(handle)) {
    window.dispatchEvent(new CustomEvent('picker:open', { detail: { handle, qty } }));
    return null;
  }
  const id = addItem(handle, { variantId, qty });
  if (id && open) window.dispatchEvent(new CustomEvent('bag:open', { detail: { focusLine: id } }));
  return id;
}
export const openBag = () => window.dispatchEvent(new CustomEvent('bag:open'));
export const openSearch = () => window.dispatchEvent(new CustomEvent('search:open'));

/**
 * Site-wide link handling (one delegated listener):
 * - links to pages outside the preview carry data-unbuilt and open the live store in a new tab (no dead jump);
 * - any product link (built PDP or live store) records the piece as recently viewed.
 */
export function initUnbuiltLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const h = handleFromHref(a.dataset.unbuilt || a.getAttribute('href'));
    if (h) recordView(h);
  });
}
