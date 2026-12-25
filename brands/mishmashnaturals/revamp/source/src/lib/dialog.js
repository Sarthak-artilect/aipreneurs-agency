// Shared modal behaviour for the shell's sheets (Our promises, menu, search; later the name sheet): open/close classes,
// focus trap, Esc, scroll lock, focus return, and the `dialog:change` event the sticky bar listens to (it hides while a
// sheet is open). The bag drawer keeps its own copy in lib/bag.js (starter file). Shopify port: assets/dialog.js.
// Markup contract: <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="…" hidden> with a
// [data-dialog-close] scrim and close button inside. Phones: a bottom sheet; desktop: per the sheet's modifier.
// (Ported from the Silwer preview's generic dialog.)
import { stopScroll, startScroll, prefersReduced } from './motion-core.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])';
const open = new Set();

/** root: the [role=dialog] wrapper (hidden by default). Returns { open(opener?), close(), isOpen() }. */
export function makeDialog(root, { initialFocus, closeMs = 380, onOpen, onClose } = {}) {
  if (root._dialog) return root._dialog;
  const html = document.documentElement;
  let opener = null, timer = 0;
  const focusables = () => [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return api.close(); }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (!first) return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  root.addEventListener('click', (e) => { if (e.target.closest('[data-dialog-close]')) api.close(); });
  const api = {
    isOpen: () => !root.hidden && root.classList.contains('is-open'),
    open(from) {
      clearTimeout(timer);
      if (api.isOpen()) return;
      opener = from || document.activeElement;
      root.hidden = false;
      open.add(root);
      html.classList.add('dialog-open');
      dispatchEvent(new CustomEvent('dialog:change'));
      stopScroll();
      onOpen?.();
      requestAnimationFrame(() => {
        root.classList.add('is-open');
        const target = typeof initialFocus === 'function' ? initialFocus() : root.querySelector(initialFocus || '[data-dialog-close]:not(.sheet__scrim)');
        (target || focusables()[0])?.focus({ preventScroll: true });
      });
    },
    close({ returnFocus = true } = {}) {
      if (root.hidden) return;
      root.classList.remove('is-open');
      open.delete(root);
      if (!open.size) { html.classList.remove('dialog-open'); startScroll(); }
      dispatchEvent(new CustomEvent('dialog:change'));
      const done = () => { root.hidden = true; onClose?.(); };
      if (prefersReduced()) done(); else timer = setTimeout(done, closeMs);
      if (returnFocus) opener?.focus?.({ preventScroll: true });
    },
  };
  root._dialog = api;
  return api;
}
/** Close every open sheet (e.g. before the bag opens from inside one). */
export const closeAll = () => [...open].forEach((r) => r._dialog?.close({ returnFocus: false }));
