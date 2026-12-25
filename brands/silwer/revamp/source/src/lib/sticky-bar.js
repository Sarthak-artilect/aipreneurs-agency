// Sticky phone bar (CRO checklist 3 and 16). Shopify port: snippets/sticky-bar.liquid.
// Markup (rendered by the page's own section, in the brand's language):
//   <aside class="sbar" data-sbar aria-label="Shop">
//     <div class="sbar__in"> …one ghost link + one solid [data-add] button with the price, each with data-track… </div>
//   </aside>
// Phones only (base.css hides .sbar from 1024 px; html:not(.js) never shows it) and hidden until JS shows it.
// Home and collection: show it once the hero has scrolled out. Product: once the gallery or the main button has.
// One buy pair per screen (CRO ★2): the bar stays hidden while a page-owned CTA pair is on screen. Mark each such pair
// with [data-cta-pair] (the Teardown's static buy card, the closing band, the series tiles); the footer counts too.
// html.sbar-on mirrors the bar's state in the same frame: toasts sit above it, and the page can hand its own pair
// over to the bar (home: the Teardown's docked CTAs hide as the bar shows, in the same slot).
// Motion: one 300 ms slide, the same on every device; reduced motion: instant (CSS). Hand-over (`handoff: true`, home):
// when `after` crossing the top is what turns the bar on or off, it switches in that frame without the slide
// (.is-instant), because the page's own docked pair hides or shows in the same slot in the same frame (a slide made
// the pair dip ~33 px). Every other show and hide (footer, a CTA pair, a dialog) keeps the slide.

const PHONE = '(max-width: 1023px)';

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) or any `pairs`
 *  element is in view, or a dialog (bag, menu) is open. Writes to the DOM only when the state changes: per-scroll
 *  writes stall phones. */
export function mountBar(el, after, { foot = document.getElementById('footer-root'), pairs = document.querySelectorAll('[data-cta-pair]'), handoff = false } = {}) {
  if (!el || !after || !('IntersectionObserver' in window)) return;
  const html = document.documentElement;
  const mq = matchMedia(PHONE);
  let footIn = false, raf = 0, state = null, past = null;
  const seen = new Set();
  const set = () => {
    raf = 0;
    const p = after.getBoundingClientRect().bottom < 0;
    const crossed = past !== null && p !== past;
    past = p;
    const on = mq.matches && p && !footIn && !seen.size && !html.classList.contains('dialog-open');
    if (on === state) return;
    const instant = handoff && crossed && state !== null;
    state = on;
    if (instant) el.classList.add('is-instant');
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
    html.classList.toggle('sbar-on', on);
    if (instant) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-instant')));
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  mq.addEventListener('change', queue);
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); queue(); });
  [...pairs].filter((p) => p !== after && !el.contains(p)).forEach((p) => io.observe(p));
  set();
}
