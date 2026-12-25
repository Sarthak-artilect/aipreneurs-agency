// Sticky phone bar (CRO checklist 3 and 16; DESIGN-DIRECTION §5 Shell "Sticky phone bar"). Shopify port: snippets/sticky-bar.liquid.
// Markup: lib/shell.js shopBar() / buyBar() (a cream capsule with the rainbow hairline on top, in the brand's language).
// Phones only (components.css hides .sbar from 1024 px; html:not(.js) never shows it) and hidden until JS shows it.
// Home: after the whole hero section has gone (mountBar(bar, heroSection)). Collection: after the first card row.
// Product: once the main Add to bag has scrolled above the viewport, never at load (P-1, P-12).
// Hidden over the footer, over any page-owned CTA pair on screen ([data-cta-pair]: one buy pair per screen, CRO ★2) and
// while a dialog (bag, menu, search, a sheet) is open. html.sbar-on mirrors its state, so toasts sit above it.
// Motion: one 300 ms slide; reduced motion: instant (CSS). Writes to the DOM only when the state changes.
// (Ported from the Silwer preview's generic version.)

const PHONE = '(max-width: 1023px)';

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) or any `pairs` element
 *  is in view, or a dialog is open. `handoff` (a page whose own docked pair sits in the same slot): switch without the
 *  slide when `after` crossing the top is what changed the state. */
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
    const on = mq.matches && p && !footIn && !seen.size && !html.classList.contains('dialog-open') && !html.classList.contains('sbar-hold');
    if (on === state) return;
    const instant = handoff && crossed && state !== null;
    state = on;
    if (instant) el.classList.add('is-instant');
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
    if (on) el.removeAttribute('inert'); else el.setAttribute('inert', '');
    html.classList.toggle('sbar-on', on);
    if (instant) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-instant')));
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  addEventListener('sbar:change', queue); // html.sbar-hold: a page holds the bar back (the product page's name field has focus)
  mq.addEventListener('change', queue);
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); queue(); });
  [...pairs].filter((p) => p !== after && !el.contains(p)).forEach((p) => io.observe(p));
  set();
}
