// Sticky phone bar (CRO checklist 3 and 16). Shopify port: snippets/sticky-bar.liquid.
// Markup (rendered by the page's own section, in the brand's language):
//   <aside class="sbar" data-sbar aria-label="Shop">
//     <div class="sbar__in"> …one ghost link + one solid [data-add] button with the price, each with data-track… </div>
//   </aside>
// Phones only (base.css hides .sbar from 768 px) and hidden until JS shows it, so a no-JS page is never covered.
// Home and collection: show it once the hero has scrolled out. Product: once the gallery or the main button has.
// Motion: one 300 ms slide, the same on every device; reduced motion: instant (CSS).

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) or any element in
 *  `hide` (e.g. a closing CTA that already offers the same action) is in view, or a dialog (bag, menu) is open.
 *  Writes to the DOM only when the state changes: per-scroll writes stall phones. */
export function mountBar(el, after, { foot = document.getElementById('footer-root'), hide = [] } = {}) {
  if (!el || !after || !('IntersectionObserver' in window)) return;
  const inView = new Set();
  let raf = 0, state = null;
  const set = () => {
    raf = 0;
    const on = after.getBoundingClientRect().bottom < 0 && !inView.size && !document.documentElement.classList.contains('dialog-open');
    if (on === state) return;
    state = on;
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target))); queue(); });
  [foot, ...hide].filter(Boolean).forEach((t) => io.observe(t));
  set();
}
