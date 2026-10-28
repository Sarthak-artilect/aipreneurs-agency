// Port: static HTML header partial (default target: static HTML on Vercel, BRIEF A8 still open); on Shopify,
// sections/header.liquid (menu = main-menu, logo = settings.logo, CTA url = settings.booking_url or WhatsApp).
// Header nav pill (DD §5 row 1, COPY.md Home row 1). Logo logo-11.svg (horizontal white, real file) + anchors
// Audit · Services · Team · FAQ + the primary CTA "Book a free call" (cta_primary_click, section "header", prefill A).
// Phones: logo + CTA + 44 px menu button; hides on scroll down, returns on scroll up. Desktop (≥ 768): full pill,
// never hides, so its CTA is always on screen. The CTA steps down to an outline while another primary CTA or the
// sticky ask is on screen (lib/cta-handover.js), so each screen has one solid primary.
import { brand, primaryCta } from '../../lib/brand.js';
import { ctaAttrs } from '../../lib/track.js';
import { hideOnScroll } from '../../lib/motion.js';

const LINKS = [
  { label: 'Audit', href: '#audit' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
];

export function render() {
  const { dark } = brand.logo;
  const links = LINKS.map((l) => `<li><a class="nav__link" href="${l.href}">${l.label}</a></li>`).join('');
  return `<header class="nav" data-nav>
  <div class="nav__pill">
    <a class="nav__logo" href="#top"><img src="${dark.src}" width="${dark.width}" height="${dark.height}" alt="${dark.alt}" fetchpriority="high" decoding="async"></a>
    <nav class="nav__links" aria-label="Main"><ul role="list">${links}</ul></nav>
    <a class="btn btn--cta btn--sm nav__cta" ${ctaAttrs('header')}>${primaryCta.label}</a>
    <button class="nav__menu" type="button" aria-expanded="false" aria-controls="nav-sheet" aria-label="Open menu">
      <span class="nav__menu-label">Menu</span>
    </button>
  </div>
  <div class="nav__sheet" id="nav-sheet" hidden>
    <nav aria-label="Main, phone"><ul role="list">${links}</ul></nav>
  </div>
</header>`;
}

export function mount(el) {
  const button = el.querySelector('.nav__menu');
  const sheet = el.querySelector('.nav__sheet');
  const label = el.querySelector('.nav__menu-label');
  const html = document.documentElement;
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    label.textContent = open ? 'Close' : 'Menu';
    sheet.hidden = !open;
    html.classList.toggle('menu-open', open);
    el.classList.toggle('is-open', open);
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) { setOpen(false); button.focus(); }
  });
  matchMedia('(min-width: 768px)').addEventListener('change', (e) => e.matches && setOpen(false));

  // Phones only: hide on scroll down, show on scroll up (DD §3.5). Desktop pill never hides.
  const phone = matchMedia('(max-width: 767px)');
  let stop = null;
  const sync = () => {
    stop?.(); stop = null;
    el.classList.remove('is-hidden');
    if (phone.matches) stop = hideOnScroll(el);
    else addEventListener('scroll', () => el.classList.toggle('is-scrolled', scrollY > 8), { passive: true });
  };
  phone.addEventListener('change', sync);
  sync();
}
