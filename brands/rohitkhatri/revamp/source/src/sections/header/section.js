// Port: src/components/Header.astro (+ a <script> importing mount()).
// Header (DESIGN-DIRECTION §5 home row 1). Wordmark `rohitkhatri.ai` set live in DM Sans 700 lowercase (brand-design-guide.md
// §1, never an image). Links: Worlds · Open Workshop · Contact as real <a>. Ink chip "Join AI Foundations · ₹1,999 ↗"
// to the school (✅ FACTS.md row 7 price; no live dot, no date claim: fact-check r0 M1). Phone: wordmark left, RK circle button right that opens
// a sheet with the same links (the chapter rail section takes this slot over on home later).
// Motion: hideOnScroll; sheet opens with a clip-path wipe from the bottom (400 ms expo.out), Esc / scrim / link close it.
import { brand, worlds } from '../../lib/brand.js';
import { route, ROOT, formatPrice } from '../../lib/data.js';
import { hideOnScroll, prefersReduced, gsap } from '../../lib/motion.js';
import './section.css';

export const id = 'header';

const links = (page) => [
  { label: 'Worlds', href: route('/collections/worlds'), current: page === 'collection' },
  { label: 'Open Workshop', href: route('/products/open-workshop'), current: page === 'product' },
  { label: 'Contact', href: `${page === 'home' ? '' : ROOT}#contact` },
];

const school = worlds.find((w) => w.key === 'school');
const chip = (mod = '') => `<a class="hdr__status${mod}" href="${school.url}" target="_blank" rel="noopener">Join AI Foundations · ${formatPrice(school.price)}<span class="visually-hidden"> (opens the school in a new tab)</span> <span aria-hidden="true">↗</span></a>`;

export function render({ page } = {}) {
  const nav = links(page).map((l) => `<li><a class="hdr__link link-underline" href="${l.href}"${l.current ? ' aria-current="page"' : ''}>${l.label}</a></li>`).join('');
  return `<header class="hdr" data-header>
  <div class="hdr__bar">
    <a class="hdr__mark" href="${route('/')}" aria-label="rohitkhatri.ai, home">${brand.wordmark}</a>
    <nav class="hdr__nav" aria-label="Main"><ul role="list">${nav}</ul></nav>
    ${chip()}
    <button class="hdr__rk" type="button" aria-expanded="false" aria-controls="hdr-sheet" aria-label="Open menu">RK</button>
  </div>
  <div class="hdr__sheet" id="hdr-sheet" hidden>
    <div class="hdr__scrim" data-close></div>
    <div class="hdr__panel" role="dialog" aria-modal="true" aria-label="Menu">
      <nav aria-label="Main (menu)"><ul role="list">${nav}</ul></nav>
      ${chip(' hdr__status--sheet')}
      <button class="hdr__close btn btn--ghost" type="button" data-close>Close</button>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  hideOnScroll(el);
  const btn = el.querySelector('.hdr__rk');
  const sheet = el.querySelector('.hdr__sheet');
  const panel = el.querySelector('.hdr__panel');
  let lastFocus = null;
  const focusables = () => [...panel.querySelectorAll('a, button')];
  const open = () => {
    lastFocus = document.activeElement;
    sheet.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-open');
    if (!prefersReduced()) gsap.fromTo(panel, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.4, ease: 'expo.out' });
    focusables()[0]?.focus();
  };
  const close = () => {
    sheet.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    lastFocus?.focus?.();
  };
  btn.addEventListener('click', () => (sheet.hidden ? open() : close()));
  sheet.addEventListener('click', (e) => { if (e.target.closest('[data-close], a')) close(); });
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
