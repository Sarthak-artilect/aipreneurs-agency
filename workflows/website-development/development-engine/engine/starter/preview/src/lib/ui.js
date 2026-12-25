// Small shared UI helpers: toast, bag (UI only), placeholder-link handling.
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

/* Bag: preview-only counter kept for the session. */
const BAG_KEY = 'preview-bag';
export const bagCount = () => { try { return Number(sessionStorage.getItem(BAG_KEY)) || 0; } catch { return 0; } };
export function addToBag(title) {
  const n = bagCount() + 1;
  try { sessionStorage.setItem(BAG_KEY, String(n)); } catch {}
  window.dispatchEvent(new CustomEvent('bag:change', { detail: { count: n } }));
  toast(title ? `${title} added to bag — preview only` : 'Added to bag — preview only');
  return n;
}

/** Links to pages outside the preview show a toast instead of a dead jump. */
export function initUnbuiltLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-unbuilt]');
    if (!a) return;
    e.preventDefault();
    toast('This page is not part of the concept preview');
  });
}
