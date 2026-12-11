// Port: static (no Shopify theme; platform is open, missing.md M7). Would map to sections/header.liquid.
// Site header (DESIGN-DIRECTION §5 home row 1, contact row 1): floating, real »» AiPreneurs wordmark left,
// menu Services · Process · Work · Team · FAQ · Contact, "Book a free audit" right (§0: WhatsApp prefill until the
// calendar link exists). Logo is white on night and kit green on paper (lib/scheme.js sets data-scheme).
// Motion: none. The header stays on screen on every page and at every scroll (owner, 2026-11-21); once the page has
// scrolled it gets a glass backing so its links read over any section. Phone (< 768 px): logo + Menu (the CTA lives in the hero, the sticky bar and the sheet); the menu opens a
// full-screen sheet with the same links, Esc and the Close button shut it, focus moves in and back.
// Anchor ids every page builder must use: #services #process #work #team #faq.
import { wordmarkSvg } from '../../lib/logo.js';
import { brand, cta, bookAttrs } from '../../lib/brand.js';
import { route, homeAnchor, PAGE } from '../../lib/data.js';

const LINKS = [
  ['Services', 'services'], ['Process', 'process'], ['Work', 'work'], ['Team', 'team'], ['FAQ', 'faq'],
];

const chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

function links(cls) {
  const items = LINKS.map(([label, id]) => `<li><a class="${cls}" href="${homeAnchor(id)}">${label}</a></li>`);
  items.push(`<li><a class="${cls}" href="${route('/contact/')}"${PAGE === 'contact' ? ' aria-current="page"' : ''}>Contact</a></li>`);
  return items.join('');
}

export function render() {
  return `
<header class="site-header" data-scheme="night">
  <div class="site-header__bar">
    <a class="site-header__logo" href="${route('/')}"${PAGE === 'home' ? ' aria-current="page"' : ''}>${wordmarkSvg({ cls: 'site-header__mark', title: brand.logo.alt })}</a>
    <nav class="site-header__nav" aria-label="Main">
      <ul role="list">${links('site-header__link')}</ul>
    </nav>
    <a class="btn btn--ember site-header__cta" ${bookAttrs('header')}>${cta.label}${chev}</a>
    <button class="site-header__menu" type="button" aria-expanded="false" aria-controls="site-menu"><span>Menu</span></button>
  </div>
  <div class="site-menu" id="site-menu" data-scheme="night" hidden>
    <nav aria-label="Menu">
      <ul role="list">${links('site-menu__link')}</ul>
    </nav>
    <div class="site-menu__foot">
      <a class="btn btn--ember" ${bookAttrs('menu')}>${cta.label}${chev}</a>
      <p class="t-label">${brand.contact.city}</p>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const btn = el.querySelector('.site-header__menu');
  const sheet = el.querySelector('.site-menu');
  const label = btn.querySelector('span');
  const app = document.getElementById('app');
  const footer = document.getElementById('footer-root');
  const html = document.documentElement;

  const setOpen = (open, { restore = true } = {}) => {
    btn.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close' : 'Menu';
    html.classList.toggle('menu-open', open);
    [app, footer].forEach((n) => n && (n.inert = open));
    if (open) {
      sheet.hidden = false;
      requestAnimationFrame(() => sheet.classList.add('is-open'));
      sheet.querySelector('a')?.focus({ preventScroll: true });
    } else {
      sheet.classList.remove('is-open');
      const done = () => { if (!sheet.classList.contains('is-open')) sheet.hidden = true; };
      sheet.addEventListener('transitionend', done, { once: true });
      setTimeout(done, 500);
      if (restore) btn.focus({ preventScroll: true });
    }
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false, { restore: false }); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && html.classList.contains('menu-open')) setOpen(false); });
  // Wider than the phone layout: make sure a sheet left open never traps the page.
  matchMedia('(min-width: 1024px)').addEventListener('change', (m) => m.matches && html.classList.contains('menu-open') && setOpen(false, { restore: false }));

  const onScroll = () => el.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
