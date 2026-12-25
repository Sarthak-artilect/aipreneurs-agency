// Shopify port: n/a (Pique is not a store). Port: static HTML partial / Next.js <StickyJoin/> / Framer overlay.
// Shell: phone sticky bar (PAGE-PLAN §2b "Shell", CRO 3 + 16; adapted from the Revamp-Engine starter's lib/sticky-bar.js,
// mountBar). Phone only (< 768). One full-width "Join the waitlist" (opens the sheet) in the bottom safe area, >= 48 px.
// Shown once the hero's CTA has left the screen. Hidden: while the hero CTA is on screen, while the #11 form's button
// is on screen (the form is there), while another in-page "Join the waitlist" is on screen (fix round 1: exactly one
// solid CTA per phone screen, so it may show over the footer, which keeps room for it), while the menu or the waitlist
// sheet is open (it never covers the sheet), and while any field has focus. IntersectionObservers only;
// the DOM is written only when the state changes. Hidden = inert (not tabbable). Motion: one 300 ms slide, the same on
// every phone; reduced motion: instant (CSS).
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { leafGlyph } from '../../lib/logo.js';

export function render() {
  return `
<aside class="sbar" data-section="sticky-join" aria-label="${escapeHtml(brand.cta)}" aria-hidden="true" inert>
  <div class="sbar__in"><a class="btn sbar__btn" href="#waitlist" data-join data-track="cta_waitlist_sticky">${leafGlyph}${escapeHtml(brand.cta)}</a></div>
</aside>`;
}

export function mount(el) {
  if (!('IntersectionObserver' in window)) return;
  const html = document.documentElement;
  const phone = matchMedia('(max-width: 767px)');
  const flags = { hero: true, final: false };
  let field = false, state = null, raf = 0;
  const seen = new Set();
  const decide = () => {
    raf = 0;
    const on = phone.matches && !flags.hero && !flags.final && !seen.size && !field
      && !html.classList.contains('menu-open') && !html.classList.contains('sheet-open');
    if (on === state) return;
    state = on;
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-hidden', String(!on));
    el.inert = !on;
  };
  const queue = () => { raf ||= requestAnimationFrame(decide); };
  const watch = (node, fn, opts) => { if (node) new IntersectionObserver(([e]) => { fn(e); queue(); }, opts).observe(node); };
  // Round 2 (L2): desktop, the header's solid "Join the waitlist" turns outline while a section's own solid ask (#8,
  // #11; #9's is an outline button) is >= 50 % in view, so a screen never shows two solid asks. Written on change only.
  const nav = document.querySelector('.nav');
  const half = new Set();
  let quiet = null;
  const quietNav = () => {
    const q = [...half].some((b) => !b.classList.contains('wl__submit--alt'));
    if (q === quiet) return;
    quiet = q;
    nav?.classList.toggle('is-quiet', q);
  };
  ['.wy__cta', '#waitlist .wl__submit'].forEach((s) => watch(document.querySelector(s), (e) => {
    if (e.intersectionRatio >= 0.5) half.add(e.target); else half.delete(e.target);
    quietNav();
  }, { threshold: [0, 0.5, 1] }));
  addEventListener('waitlist:joined', quietNav);
  watch(document.querySelector('.hd__join'), (e) => { flags.hero = e.isIntersecting; });
  watch(document.querySelector('#waitlist .wl__submit'), (e) => { flags.final = e.isIntersecting; });
  document.querySelectorAll('#app .btn[data-join]:not(.hd__join):not(.pl__btn)').forEach((b) => watch(b, (e) => { if (e.isIntersecting) seen.add(b); else seen.delete(b); }));
  const isField = (t) => t && t.matches?.('input, textarea, select, [contenteditable="true"]');
  document.addEventListener('focusin', (e) => { const f = isField(e.target); if (f !== field) { field = f; queue(); } });
  document.addEventListener('focusout', () => { setTimeout(() => { const f = isField(document.activeElement); if (f !== field) { field = f; queue(); } }, 0); });
  new MutationObserver(queue).observe(html, { attributes: true, attributeFilter: ['class'] });
  phone.addEventListener('change', queue);
  queue();
}
