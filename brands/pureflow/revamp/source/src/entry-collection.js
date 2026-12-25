// Deferred-boot entry for the collection (collections/frontpage/index.html) and the product page
// (products/pureflow-nasal-strips/index.html: the LCP is gallery tile 1; held taps include the quantity, zoom and Buy now).
// Collection: The first screen (header, head, chips, trust line, first cards) is
// prerendered and its CSS inlined (vite.config.js), so the page paints complete without JS. This tiny entry starts the
// app (main.js: GSAP, the bag, filters, motion) right after the LCP image (the first card's packshot) has painted (its
// largest-contentful-paint entry), so the
// app's 90 KB never sits in front of the largest paint (Lighthouse: LCP render delay ~2 s). A tap, key or scroll before
// then starts it at once; it never waits more than 1.5 s. A tap on a control before the app is ready is held and replayed
// once it is (below), so it is never lost.
// The styles are imported here too, so the build links (and inlines) them in the HTML instead of loading them with main.js.
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/type.css';
import './styles/components.css';
import.meta.glob('./sections/{header,footer}/section.css', { eager: true });

let started = false;
const start = () => {
  if (started) return;
  started = true;
  import('./main.js');
};

// No dead first tap (CRO ★19). The hold itself is an inline classic script in the page's <head> (window.__hold), so it
// works from the first byte, long before this module has downloaded: a tap on a control that needs the app ("+" quick
// add, Add to bag, a pack sheet, qty, filter chips, Clear, zoom, Buy now, share) is held there (aria-busy) and the app is
// asked to start. Here: start at once if a tap is waiting, and replay the last held tap (and a held sort change) once
// main.js has mounted every listener (app:ready). Plain links are never caught.
const H = window.__hold;
if (H) { H.start = start; if (H.want) start(); }
const ready = () => {
  if (!H) return;
  H.off();
  if (H.s) { const s = H.s; H.s = null; s.dispatchEvent(new Event('change', { bubbles: true })); }
  // Product page: a held pincode "Check" (quantity steps were already written on screen by the head script).
  if (H.f) { const f = H.f; H.f = null; f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
  if (H.t) { const t = H.t; H.t = null; t.removeAttribute('aria-busy'); t.click(); }
};
if (window.__appReady) ready();
else addEventListener('app:ready', ready, { once: true });
const lcp = document.querySelector('.cgrid__list .card__img, .gal__tile img');
// No modulepreload for main.js: any earlier fetch of it (a <link> in the HTML, or one added when the LCP image has loaded)
// shares the slow-4G pipe with the LCP image and cost 0.8 s of Lighthouse LCP (2.0 → 2.8 s). A tap before the app runs is
// held and replayed instead (below), so it waits on the fetch but is never lost.
if (!lcp || !('PerformanceObserver' in window) || !PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint')) start();
else {
  // Start once the browser reports the paint of the first card's image as a largest-contentful-paint entry (it has
  // painted), or once a later LCP entry arrives after that image has loaded.
  const po = new PerformanceObserver((list) => {
    if (list.getEntries().some((e) => e.element === lcp || (lcp.complete && e.startTime > 0 && e.element?.closest?.('.cgrid__list, .gal')))) { po.disconnect(); setTimeout(start, 0); }
  });
  po.observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(start, 1500);
  for (const ev of ['pointerdown', 'keydown', 'scroll', 'touchstart']) addEventListener(ev, start, { once: true, passive: true });
}
