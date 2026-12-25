// Sticky bars (CRO checklist 3 and 16). Port: components/StickyBar.tsx.
// Two uses, one helper (DESIGN-DIRECTION §4.3, §4.6):
//   Reserve bar (product): <aside class="sbar reserve-bar" data-sbar> navy, gold rod on its top edge, "AED 1,688 · 3 nights from 29 Nov"
//     and a gold Reserve [data-add] button; shown once the in-flow Reserve button has left the top of the screen.
//   Dates pill (home, after the hero's Search; collection, sticks in flow): <div class="dates-pill" data-sbar> docked under the header.
// Both are hidden until JS shows them, so a no-JS page is never covered; the Reserve bar shows at every width (the starter hid
// it from 768 px). Motion: translate 220 ms (--t-fast); reduced motion: instant. A bar stacks above the consent bar.

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) is in view or a
 *  dialog (bag, menu) is open. Writes to the DOM only when the state changes: per-scroll writes stall phones. */
export function mountBar(el, after, { foot } = {}) {
  if (!el || !after || !('IntersectionObserver' in window)) return;
  let footIn = false, raf = 0, state = null;
  const set = () => {
    raf = 0;
    const on = after.getBoundingClientRect().bottom < 0 && !footIn && !document.documentElement.classList.contains('dialog-open');
    if (on === state) return;
    state = on;
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  // the footer mounts after the page sections: watch its real <footer> (the wrapper is display: contents and has no box)
  const io = new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); });
  let watching = false;
  const watch = () => { if (watching) return; const f = foot || document.getElementById('site-footer'); if (f) { io.observe(f); watching = true; } };
  watch();
  if (!watching) { const t = setInterval(() => { watch(); if (watching) clearInterval(t); }, 200); setTimeout(() => clearInterval(t), 8000); }
  set();
}
