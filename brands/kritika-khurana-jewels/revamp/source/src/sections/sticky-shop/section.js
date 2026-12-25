// Shopify port: sections/sticky-shop-bar.liquid (phones only; link + text settings).
// Home, below 900 px: once the hero has scrolled away, a slim bar keeps one action in the thumb zone.
// It steps aside while the New Arrivals rail (its target) or the footer is on screen, and while a dialog is open.
import { smoothScrollTo } from '../../lib/motion.js';

export function render() {
  return `
<aside class="sshop" aria-label="Shop" data-sshop inert>
  <div class="sshop__inner">
    <p class="sshop__meta mono"><span>Free standard shipping</span><span>within India</span></p>
    <a class="btn btn--solid sshop__cta" href="#new-arrivals" data-sshop-go>Shop new arrivals <span aria-hidden="true">→</span></a>
  </div>
</aside>`;
}

export function mount(el) {
  const mq = matchMedia('(max-width: 899px)');
  el.querySelector('[data-sshop-go]').addEventListener('click', (e) => {
    const t = document.getElementById('new-arrivals');
    if (!t) return;
    e.preventDefault();
    smoothScrollTo(t);
    setTimeout(() => t.querySelector('.orbit__rail')?.focus({ preventScroll: true }), 700);
  });
  let raf = 0, on = null;
  const sync = () => {
    raf = 0;
    const hero = document.querySelector('[data-hero]');
    const rail = document.getElementById('new-arrivals');
    const foot = document.getElementById('footer-root');
    const vis = (n, pad = 0) => { if (!n) return false; const r = n.getBoundingClientRect(); return r.bottom > pad && r.top < innerHeight - pad; };
    const heroGone = hero ? hero.getBoundingClientRect().bottom < innerHeight * 0.35 : scrollY > innerHeight;
    const next = mq.matches && heroGone && !vis(rail, 120) && !vis(foot, 40) && !document.querySelector('dialog[open]') && !document.querySelector('.fn__film.is-playing');
    if (next === on) return;
    on = next;
    el.classList.toggle('is-on', on);
    el.inert = !on;
    document.documentElement.classList.toggle('has-sshop', on);
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(sync); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  mq.addEventListener('change', queue);
  ['bag:open', 'search:open'].forEach((ev) => addEventListener(ev, () => setTimeout(queue, 50)));
  document.addEventListener('close', queue, true);
  queue();
}
