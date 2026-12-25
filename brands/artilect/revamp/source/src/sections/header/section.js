// Next port: site/src/components/SiteHeader (home variant) + HomeDock.tsx. Shopify port: n/a (Next.js site).
// §5.1: a cream glass pill with the real logo only (top left), and a floating bottom dock with Menu and Start a Project
// (Kiln) at every width, the CTA always under the thumb. The pill never hides during the press. The dock hides only
// while the footer is in view, so it never covers the footer's links. Side drawer / full-height sheet from SITE.nav.
import './section.css';
import { brand } from '../../lib/brand.js';
import { img, escapeHtml } from '../../lib/data.js';
import { arrow } from '../../lib/ui.js';
import { hideOnScroll } from '../../lib/motion.js';

export function render() {
  const { logoDark: l, nav, cta } = brand;
  return `
<header class="site-header">
  <a class="pill" href="./" aria-label="${escapeHtml(brand.name)} home"><img src="${img(l.src)}" width="${l.width}" height="${l.height}" alt="${escapeHtml(brand.name)}"></a>
  <nav class="dock" aria-label="Main">
    <button class="dock__menu" type="button" aria-expanded="false" aria-controls="site-drawer"><span class="dock__burger" aria-hidden="true"></span>Menu</button>
    <a class="btn btn--solid dock__cta" href="${cta.href}">${escapeHtml(cta.label)}</a>
  </nav>
  <div class="drawer" id="site-drawer" hidden>
    <button class="drawer__scrim" type="button" tabindex="-1" aria-hidden="true"></button>
    <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
      <button class="drawer__close" type="button">Close</button>
      <ul role="list">${nav.map((n) => `<li><a href="${n.href}">${escapeHtml(n.label)}</a></li>`).join('')}</ul>
      <a class="btn btn--solid" href="${cta.href}">${escapeHtml(cta.label)}${arrow()}</a>
    </div>
  </div>
</header>`;
}

export function mount(el) {
  const btn = el.querySelector('.dock__menu');
  const dock = el.querySelector('.dock');
  const drawer = el.querySelector('.drawer');
  const panel = el.querySelector('.drawer__panel');
  const html = document.documentElement;
  const rest = [document.getElementById('app'), document.getElementById('footer-root')];
  const setOpen = (open, restore = true) => {
    btn.setAttribute('aria-expanded', String(open));
    html.classList.toggle('menu-open', open);
    rest.forEach((n) => n && (n.inert = open));
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add('is-open')));
      panel.querySelector('a')?.focus({ preventScroll: true });
    } else {
      drawer.classList.remove('is-open');
      setTimeout(() => { if (!drawer.classList.contains('is-open')) drawer.hidden = true; }, 520);
      if (restore) btn.focus({ preventScroll: true });
    }
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  el.querySelector('.drawer__close').addEventListener('click', () => setOpen(false));
  el.querySelector('.drawer__scrim').addEventListener('click', () => setOpen(false));
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false, false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && html.classList.contains('menu-open')) setOpen(false); });
  if (!document.querySelector('.press')) html.classList.add('logo-gone'); // no hero logo on this page: the pill is the only logo
  hideOnScroll(el.querySelector('.pill')); // fix round 2: the pill leaves on scroll-down, returns on scroll-up
  // The dock steps aside while the footer is in view (it would cover the footer's links)
  const foot = document.querySelector('#footer-root > *');
  if (foot && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => {
    const hide = e.isIntersecting && !dock.matches(':focus-within');
    dock.classList.toggle('is-hidden', hide);
    dock.inert = hide;
  }, { threshold: 0.15 }).observe(foot);
}
