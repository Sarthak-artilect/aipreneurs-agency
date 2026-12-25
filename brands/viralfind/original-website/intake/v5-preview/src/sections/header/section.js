// Header, as the owner's V13.5.1: a floating white card inside the page width (blur, hairline, a shadow once scrolled),
// the lockup, five links, the one solid action. Phones: lockup, the action, a boxed menu button; the menu opens inside
// the card. The mount point #header-root is the sticky element. No Log in (no accounts yet).
import './section.css';
import { ROOT } from '../../lib/data.js';
import { CTA } from '../../lib/samples.js';

export const name = 'header';
export const spark = (cls = 'spark') => `<svg class="${cls}" aria-hidden="true" viewBox="0 0 128 128"><path fill="currentColor" fill-rule="evenodd" d="M43 16 H112 Q121 16 118.4 24.5 L94 101 Q90.5 112 77 112 H16 Q7 112 9.6 103.5 L34 27 Q37.5 16 43 16 Z M75 27 C66 51 73 55 98 64 C72 69 63 79 53 101 C61 77 54 70 30 64 C56 58 65 49 75 27 Z"/></svg>`;
export const logo = (dark = false) => `<a class="logo" href="#top" aria-label="Viralfind home"><img src="${ROOT}img/brand/viralfind-horizontal-${dark ? 'dark' : 'light'}.svg" width="476" height="128" alt="Viralfind"></a>`;
const links = [['#how', 'How it works'], ['#features', 'Product'], ['#mcp', 'Integrations'], ['#founder', 'Learn'], ['#pricing', 'Pricing']];

export const render = () => `
<header class="hd" id="top">
  <div class="hd__in">
    <div class="hd__row">
      ${logo()}
      <nav class="hd__nav" aria-label="Main">${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
      <div class="hd__act">
        <button class="btn btn--solid btn--small hd__btn" type="button" data-signup data-track="cta_header">${CTA}</button>
        <button class="hd__menu" type="button" aria-expanded="false" aria-controls="hd-menu" aria-label="Menu"><span></span><span></span></button>
      </div>
    </div>
    <nav class="hd__sheet" id="hd-menu" aria-label="Menu" hidden>${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
  </div>
</header>`;

export function mount(el) {
  const btn = el.querySelector('.hd__menu');
  const sheet = el.querySelector('.hd__sheet');
  const set = (open) => { btn.setAttribute('aria-expanded', open); sheet.hidden = !open; };
  btn.addEventListener('click', () => set(sheet.hidden));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', (e) => { if (!sheet.hidden && !el.contains(e.target)) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { set(false); btn.focus(); } });
  const scrolled = () => el.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', scrolled, { passive: true });
  scrolled();
  // One solid action in the first screen: while the hero's own button is on screen, the header's goes quiet.
  document.addEventListener('page:ready', () => {
    const hero = document.querySelector('main .hero__cta .btn--solid');
    if (!hero) return;
    new IntersectionObserver(([x]) => el.classList.toggle('hd--quiet', x.isIntersecting), { threshold: 0.5 }).observe(hero);
  });
}
