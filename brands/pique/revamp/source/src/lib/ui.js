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

/** Links to pages outside the preview ([data-unbuilt], marked on screen before the tap) show a toast instead of a dead
 *  jump. In-page anchors scroll smoothly (reduced motion: jump) to their section, which then takes focus, so the
 *  keyboard continues from there. [data-join] buttons open the waitlist sheet instead (join-sheet). */
export function initUnbuiltLinks() {
  const rm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('rm');
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[data-unbuilt], a[href^="#"]:not([href="#"]):not([data-join])');
    if (!a) return;
    if (a.hasAttribute('data-unbuilt')) { e.preventDefault(); toast(a.dataset.unbuilt || 'This page is not part of the concept preview'); return; }
    const id = decodeURIComponent(a.hash.slice(1));
    const target = id === 'top' ? document.body : document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (id === 'top') window.scrollTo({ top: 0, behavior: rm() ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: rm() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    const focusEl = id === 'top' ? document.getElementById('app') : target;
    if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
    focusEl.focus({ preventScroll: true });
  });
}
