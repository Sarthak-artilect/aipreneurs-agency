// Shared modal behaviour for the shell's sheets (quick add, search, menu): open/close classes, focus trap, Esc,
// scroll lock, return focus, and the `dialog:change` event the sticky bar listens to (it hides while a sheet is open).
// The bag drawer keeps its own copy in lib/bag.js (starter file). Pattern from Pureflow (lib/dialog.js). Shopify port: assets/dialog.js.
import { stopScroll, startScroll, prefersReduced } from './motion.js';

const html = document.documentElement;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])';

/** root: the [role=dialog] wrapper (hidden by default). Returns { open(opener?), close(), isOpen() }. */
export function makeDialog(root, { initialFocus, closeMs = 320, onClose } = {}) {
  let opener = null;
  const focusables = () => [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return api.close(); }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (!first) return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  root.querySelectorAll('[data-dialog-close]').forEach((b) => b.addEventListener('click', () => api.close()));
  let timer = 0;
  const api = {
    isOpen: () => !root.hidden && root.classList.contains('is-open'),
    open(from) {
      clearTimeout(timer);
      if (api.isOpen()) return;
      opener = from || document.activeElement;
      root.hidden = false;
      html.classList.add('dialog-open');
      dispatchEvent(new CustomEvent('dialog:change'));
      stopScroll();
      requestAnimationFrame(() => {
        root.classList.add('is-open');
        const target = typeof initialFocus === 'function' ? initialFocus() : root.querySelector(initialFocus || '[data-dialog-close]');
        (target || focusables()[0])?.focus({ preventScroll: true });
      });
    },
    close() {
      if (root.hidden) return;
      root.classList.remove('is-open');
      html.classList.remove('dialog-open');
      dispatchEvent(new CustomEvent('dialog:change'));
      startScroll();
      const done = () => { root.hidden = true; onClose?.(); };
      if (prefersReduced()) done(); else timer = setTimeout(done, closeMs);
      opener?.focus?.({ preventScroll: true });
    },
  };
  return api;
}

export const closeIcon = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
