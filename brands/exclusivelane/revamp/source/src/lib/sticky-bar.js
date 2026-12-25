// Sticky phone bar (CRO checklist 3 and 16; CRO-SPEC S7, P18). Shopify port: assets/sticky-bar.js.
// Markup: lib/components/sticky-bar.js stickyBar(), rendered by the page's own section.
// Phones only (base.css hides .sbar from 768 px) and hidden until JS shows it, so a no-JS page is never covered.
// Home and collection: show it once the hero CTA has scrolled out. Product: once the main button (or the gallery) has,
// and step aside while it is back on screen. Home with the lane: lib/lane.js drives it through `isPast` (the hero CTA
// fades inside a sticky stage, so its box never scrolls out; DESIGN-DIRECTION §4.1 "Header and bar").
// Hidden over the footer and while a dialog (bag, menu, search, filter sheet) is open.
// Motion: one 240 ms slide; reduced motion: instant (CSS).
// GSAP-free, so main.js mounts every bar with a data-sbar-after rule in phase 1 (fix round 3, CRO S7: a fast scroller on
// a slow network has a bar before the motion chunk lands). A later mountBar() on the same bar (the section's mount)
// updates its rule and re-checks: one set of listeners per bar.

/**
 * @param {Element} el     the [data-sbar] element
 * @param {Element} after  the element that must leave the top of the screen first (hero CTA, main buy button)
 * @param {object}  o      foot: hide while it is in view (default #footer-root) · isPast(): override "after has left"
 * @returns {() => void}   update(): re-check now (call it when isPast's answer may have changed). Writes to the DOM
 *                         only when the state changes: per-scroll writes stall phones.
 */
export function mountBar(el, after, { foot = document.getElementById('footer-root'), isPast } = {}) {
  if (!el || (!after && !isPast) || !('IntersectionObserver' in window)) return () => {};
  // data-sbar-out (stickyBar({ out: true })): also on while `after` is below the fold (less than half of it on screen).
  const out = () => { const r = after.getBoundingClientRect(); return r.bottom < 0 || r.top > innerHeight - Math.min(r.height, 48) / 2; };
  const rule = () => isPast || (el.hasAttribute('data-sbar-out') ? out : () => after.getBoundingClientRect().bottom < 0);
  if (el._sbar) { el._sbar.past = rule(); el._sbar.queue(); return el._sbar.queue; } // already mounted: new rule only
  let footIn = false, raf = 0, state = null;
  const bar = (el._sbar = { past: rule(), queue: null });
  const set = () => {
    raf = 0;
    const on = bar.past() && !footIn && !document.documentElement.classList.contains('dialog-open');
    if (on === state) return;
    state = on;
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-hidden', String(!on));
    if (on) el.removeAttribute('inert'); else el.setAttribute('inert', '');
  };
  const queue = (bar.queue = () => { raf ||= requestAnimationFrame(set); });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  addEventListener('dialog:change', queue);
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  set();
  return queue;
}
