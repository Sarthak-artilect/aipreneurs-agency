// Shopify port: n/a (Pique is not a store). Port: static HTML <header> partial / Next.js <Nav/> / Framer nav component.
// V3 header (PAGE-PLAN §2b #0, HERO-SPEC §3 / §6a, New Leaf). Desktop: one slim white bar, 72 px: leaf + "Pique", five
// anchors, "● Coming soon", solid "Join the waitlist" (opens the email sheet); compacts after 8 px; never hides.
// Phone: leaf + "Pique", "● Coming soon", menu (44 px); NO solid CTA in the bar while the hero CTA is on screen; the
// menu sheet holds the anchors + "Join the waitlist"; the bar hides on scroll down.
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { logo, leafGlyph } from '../../lib/logo.js';
import { hideOnScroll } from '../../lib/motion.js';

// Anchors (PAGE-PLAN §2a section ids; "Use cases" = ledger #26).
const LINKS = [
  ['How it works', '#how-it-works'],
  ['Use cases', '#recipes'],
  ['Who it’s for', '#audience'],
  ['Plans', '#plans'],
  ['FAQ', '#faq'],
];

export function render() {
  return `
<header class="nav" data-section="nav">
  <div class="nav__bar">
    <a class="nav__brand" href="#top" aria-label="Pique, back to top">${logo({ size: 26 })}</a>
    <nav class="nav__links" aria-label="Page sections">
      <ul role="list">${LINKS.map(([t, h]) => `<li><a class="nav__link" href="${h}">${t}</a></li>`).join('')}</ul>
    </nav>
    <span class="nav__status"><span class="nav__dot" aria-hidden="true"></span>${escapeHtml(brand.status)}</span>
    <a class="btn nav__cta" href="#waitlist" data-join data-track="cta_waitlist_nav">${escapeHtml(brand.cta)}</a>
    <button class="nav__menu" type="button" aria-expanded="false" aria-controls="nav-sheet" aria-label="Open menu">
      <span aria-hidden="true"></span><span aria-hidden="true"></span>
    </button>
  </div>
  <div class="nav__sheet" id="nav-sheet" hidden>
    <ul role="list">${LINKS.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
    <a class="btn nav__sheet-cta" href="#waitlist" data-join data-track="cta_waitlist_nav">${leafGlyph}${escapeHtml(brand.cta)}</a>
    <p class="nav__sheet-status"><span class="nav__dot" aria-hidden="true"></span>${escapeHtml(brand.status)} · ${escapeHtml(brand.domain)}</p>
  </div>
</header>`;
}

export function mount(el) {
  hideOnScroll(el, { offset: 160, hide: () => matchMedia('(max-width: 767px)').matches });
  const btn = el.querySelector('.nav__menu');
  const sheet = el.querySelector('.nav__sheet');
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sheet.hidden = !open;
    el.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { set(false); btn.focus(); } });
}
