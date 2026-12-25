// Sleep / Slay mode (DESIGN-DIRECTION §1, §3 "Bright both ways", §7 "Concept engine"). Brand-only engine.
// Sets <html data-mode="sleep|slay">; tokens.css swaps --bg (sheet cream ↔ blush) and the stitch colour, and base.css
// fades the background over --t-base (600 ms). Both modes are bright: nothing darkens, no photo is tinted.
// Writes to the DOM only when the mode really changes, and tells listeners (header pill) via `mode:change`.
// Reduced motion: the flip still happens, instantly (base.css drops the transition).
// Shopify port: assets/mode.js (same attribute; the page's default comes from the template, e.g. product = slay).
const html = typeof document !== 'undefined' ? document.documentElement : null;
const holds = new Map(); // element → mode it asks for while in view (chapter overrides)
let base = 'sleep';

export const getMode = () => html?.dataset.mode || base;

/** Set the mode. `instant` skips the colour fade (first paint, reduced motion). */
export function setMode(mode, { instant = false } = {}) {
  if (!html || (mode !== 'sleep' && mode !== 'slay')) return;
  if (html.dataset.mode === mode) return;
  if (instant) html.classList.add('mode-instant');
  html.dataset.mode = mode;
  if (instant) requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('mode-instant')));
  dispatchEvent(new CustomEvent('mode:change', { detail: { mode } }));
}

/** The page's resting mode (body[data-mode] or 'sleep'), applied at once on boot. Chapters override it while in view. */
export function initMode() {
  if (!html) return;
  base = document.body.dataset.mode === 'slay' ? 'slay' : 'sleep';
  setMode(base, { instant: true });
}
/** Change the page's resting mode (e.g. The Get-Up flips it at 55 % and holds it after the hero). */
export function setBaseMode(mode, opts) { base = mode; if (!holds.size) setMode(mode, opts); }

/** While `el` is at least `threshold` in view, the page is in `mode`; when it leaves, the page goes back. */
export function modeWhileInView(el, mode, { threshold = 0.5 } = {}) {
  if (!el || !('IntersectionObserver' in window)) return () => {};
  const io = new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= threshold || (e.isIntersecting && e.intersectionRect.height >= innerHeight * threshold)) holds.set(el, mode);
    else holds.delete(el);
    const last = [...holds.values()].pop();
    setMode(last || base);
  }, { threshold: [...new Set([0, 0.1, 0.25, threshold, 0.75, 1])] });
  io.observe(el);
  return () => { io.disconnect(); holds.delete(el); setMode([...holds.values()].pop() || base); };
}
