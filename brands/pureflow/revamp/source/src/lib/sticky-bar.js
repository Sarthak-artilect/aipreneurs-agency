// Sticky phone bar (CRO checklist 3 and 16). Shopify port: snippets/sticky-bar.liquid.
// Markup (rendered by the page's own section, in the brand's language):
//   <aside class="sbar" data-sbar aria-label="Shop">
//     <div class="sbar__in"> …one ghost link + one solid [data-add] button with the price, each with data-track… </div>
//   </aside>
// Phones only (base.css hides .sbar from 768 px) and hidden until JS shows it, so a no-JS page is never covered.
// Home and collection: show it once the hero has scrolled out. Product: once the gallery or the main button has.
// Motion: one 300 ms slide, the same on every device; reduced motion: instant (CSS).

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) is in view, a dialog
 *  (bag, menu) is open, or any `quiet` element (another solid ask: an offer button, the newsletter submit, the closing
 *  CTA) is on screen, so one phone screen never holds two solid buttons. `quiet`: a selector list or elements.
 *  Writes to the DOM only when the state changes: per-scroll writes stall phones. Same 300 ms slide either way (CSS). */
export function mountBar(el, after, { foot = document.getElementById('footer-root'), quiet = '', away = false } = {}) {
  if (!el || !after || !('IntersectionObserver' in window)) return;
  let footIn = false, raf = 0, state = null;
  const loud = new Set(); // quiet elements on screen now
  // away (product page): on whenever `after` (the main buy button) is out of sight, above the screen or below it (or
  // under where the bar sits), so a short phone screen that cannot fit the button gets it in the bar from the start.
  const gone = () => {
    const r = after.getBoundingClientRect();
    return away ? r.bottom < 0 || r.top > innerHeight - 72 : r.bottom < 0;
  };
  const set = () => {
    raf = 0;
    const on = gone() && !footIn && loud.size === 0 && !document.documentElement.classList.contains('dialog-open');
    if (on === state) return;
    state = on;
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  if (away) addEventListener('resize', queue, { passive: true });
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  const quietEls = typeof quiet === 'string' ? (quiet ? [...document.querySelectorAll(quiet)] : []) : [...quiet];
  if (quietEls.length) {
    // The bar's own height at the bottom counts as off screen: a button hidden under where the bar would sit is not "on screen".
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? loud.add(e.target) : loud.delete(e.target)));
      queue();
    }, { rootMargin: '0px 0px -72px 0px' });
    quietEls.forEach((q) => io.observe(q));
  }
  set();
}
