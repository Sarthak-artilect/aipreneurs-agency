// Orbit rail: New Arrivals. Shopify port: sections/orbit-rail.liquid (collection picker, limit).
// Native scroll-snap rail on every device; on desktop, cards tilt as they pass the centre.
import { getCollection, getProduct, productsIn, linkAttrs } from '../../lib/data.js';
import { productCard, mountCards } from '../../lib/card.js';
import { gsap, prefersReduced, isDesktop } from '../../lib/motion.js';

const LIMIT = 12;

export function render({ exclude = [] } = {}) {
  const col = getCollection('new-arrivals');
  // Available pieces only, so the rail never implies stock it can't back up. Pieces already shown higher up
  // the page are skipped (and one card per product title), so the rail adds pieces instead of repeating them.
  const skip = new Set(exclude);
  const titles = new Set(exclude.map((h) => getProduct(h)?.title).filter(Boolean));
  const items = productsIn('new-arrivals').filter((p) => {
    if (!p.available || skip.has(p.handle) || titles.has(p.title)) return false;
    titles.add(p.title); return true;
  }).slice(0, LIMIT);
  return `
<section class="orbit section" id="new-arrivals" data-sky-follow aria-labelledby="orbit-title">
  <div class="orbit__dawn" aria-hidden="true"><span class="orbit__sun"></span><span class="orbit__moon"></span></div>
  <div class="container orbit__head">
    <div>
      <p class="eyebrow">In orbit now · quick add to bag</p>
      <h2 class="h2" id="orbit-title">${col.title}</h2>
    </div>
    <div class="orbit__ctrl">
      <button class="orbit__btn" type="button" data-dir="-1" aria-label="Previous pieces"><span aria-hidden="true">←</span></button>
      <span class="orbit__pos mono" aria-hidden="true"><span data-pos>01</span> / ${String(items.length).padStart(2, '0')}</span>
      <button class="orbit__btn" type="button" data-dir="1" aria-label="Next pieces"><span aria-hidden="true">→</span></button>
      <a class="btn btn--solid orbit__all" ${linkAttrs('/collections/new-arrivals')}>View all ${col.products_count} <span aria-hidden="true">→</span></a>
    </div>
  </div>
  <div class="orbit__wrap">
    <span class="orbit__path" aria-hidden="true"></span>
    <ul class="orbit__rail" role="list" tabindex="0" aria-label="${col.title}, scroll sideways">
      ${items.map((p, i) => `<li class="orbit__item"><div class="orbit__tilt">${productCard(p, { sizes: '(min-width: 900px) 22vw, 64vw', reveal: false, actions: true, loading: i < 4 ? 'eager' : 'lazy' })}</div></li>`).join('')}
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  mountCards(el);
  // Reverse eclipse at dawn: after the Luna chapter, the moon slides off the sun as Solaris returns.
  // Only rendered when this section is in Solaris (CSS); scrubbed on the outer disc wrappers.
  if (!prefersReduced()) {
    gsap.fromTo(el.querySelector('.orbit__moon'), { xPercent: 0 }, { xPercent: 150, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 25%', scrub: 0.6 } });
    gsap.fromTo(el.querySelector('.orbit__sun'), { '--glow': 0 }, { '--glow': 1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 70%', end: 'top 25%', scrub: 0.6 } });
  }
  const rail = el.querySelector('.orbit__rail');
  const items = [...rail.children];
  const pos = el.querySelector('[data-pos]');
  const tilt = !prefersReduced() && isDesktop();
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = rail.getBoundingClientRect();
    const mid = r.left + r.width / 2;
    items.forEach((li) => {
      const b = li.getBoundingClientRect();
      const d = (b.left + b.width / 2 - mid) / (r.width / 2); // -1 .. 1
      if (tilt) {
        const c = Math.max(-1.2, Math.min(1.2, d));
        li.firstElementChild.style.transform = `perspective(1400px) rotateY(${(-c * 14).toFixed(2)}deg) translateY(${(c * c * 26).toFixed(1)}px) scale(${(1 - Math.abs(c) * 0.06).toFixed(3)})`;
      }
    });
    // Pager counts cards scrolled past the rail's start, so it reads 01 at rest on every viewport.
    const step = items[1] ? items[1].offsetLeft - items[0].offsetLeft : 1;
    const max = rail.scrollWidth - rail.clientWidth;
    const best = rail.scrollLeft >= max - 2 ? items.length - 1 : Math.round(rail.scrollLeft / step);
    pos.textContent = String(Math.min(items.length, best + 1)).padStart(2, '0');
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
  rail.addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
  el.querySelectorAll('.orbit__btn').forEach((b) => b.addEventListener('click', () => {
    const step = items[0].getBoundingClientRect().width + 24;
    rail.scrollBy({ left: Number(b.dataset.dir) * step * (isDesktop() ? 2 : 1), behavior: prefersReduced() ? 'auto' : 'smooth' });
  }));
}
