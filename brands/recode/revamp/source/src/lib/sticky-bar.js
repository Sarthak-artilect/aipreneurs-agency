// Sticky phone bar (CRO checklist 3 and 16). Shopify port: snippets/sticky-bar.liquid.
// Markup (rendered by the page's own section, in the brand's language):
//   <aside class="sbar" data-sbar aria-label="Shop">
//     <div class="sbar__in"> …one ghost link + one solid [data-add] button with the price, each with data-track… </div>
//   </aside>
// Phones only (base.css hides .sbar from 768 px) and hidden until JS shows it, so a no-JS page is never covered.
// Home and collection: show it once the hero has scrolled out. Product: once the gallery or the main button has.
// Motion: one 300 ms slide, the same on every device; reduced motion: instant (CSS).
// Recode: mirrors `sbar-on` on <html> so the phone tab bar steps aside (header.css), one bottom bar at a time.

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) is in view or a
 *  dialog (bag, menu) is open. Writes to the DOM only when the state changes: per-scroll writes stall phones. */
export function mountBar(el, after, { foot = document.getElementById('footer-root') } = {}) {
  if (!el || !after || !('IntersectionObserver' in window)) return;
  let footIn = false, raf = 0, state = null;
  const set = () => {
    raf = 0;
    const on = after.getBoundingClientRect().bottom < 0 && !footIn && !document.documentElement.classList.contains('dialog-open');
    if (on === state) return;
    state = on;
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
    document.documentElement.classList.toggle('sbar-on', on);
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  set();
}
