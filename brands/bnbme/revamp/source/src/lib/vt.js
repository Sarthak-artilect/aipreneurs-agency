// Card ↔ page morph for cross-document View Transitions (DESIGN-DIRECTION §4.4 A).
// Arriving (`pagereveal`) and Back (`pageswap` on a home page) are named by the classic inline script in every page's <head> (it must be
// registered before the first render: a deferred module is too late for `pagereveal`). This module handles the other half: leaving a card page.
// On a tap it remembers the card (and its handle in sessionStorage, for the Back morph) and prefetches the destination's tile-1 file;
// on `pageswap` (a forward navigation only) it names the tapped card's photo `photo`. The name is cleared when the transition finishes.
// No-op without the API (Firefox: a plain navigation) and under reduced motion (base.css turns navigation transitions off).
// Port: a `next/link` with the same CSS (view-transition-name set in a click handler).
import { prefersReduced } from './motion-core.js';
import { img } from './data.js';

export function morphOnNavigate({ from = '[data-vt-photo]', name = 'photo' } = {}) {
  if (typeof window === 'undefined' || prefersReduced()) return;
  let tapped = null;
  const note = (e) => {
    tapped = null;
    const a = e.target.closest?.('a[href]:not([data-unbuilt])');
    const photo = a?.querySelector(from);
    if (!photo) return;
    tapped = photo;
    const h = a.closest('[data-card]')?.dataset.handle;
    if (!h) return;
    try { sessionStorage.setItem('bnbme:vt', h); } catch {}
    if (e.type === 'pointerdown') { const i = new Image(); i.src = img(`${h}-1.webp`, 960, 'avif'); } // the product page's tile 1 (its LCP) is cached when it paints
  };
  document.addEventListener('pointerdown', note, { passive: true });
  document.addEventListener('click', note, { capture: true, passive: true });
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !tapped?.isConnected || e.activation?.navigationType === 'traverse') return;
    const el = tapped;
    el.style.viewTransitionName = name;
    e.viewTransition.finished.finally(() => { el.style.viewTransitionName = ''; });
  });
}
