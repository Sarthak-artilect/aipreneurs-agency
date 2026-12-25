// Footer CTA: "Cross into Solaris →" (on Luna) / "Cross into Luna →" (on Solaris).
// Shopify port: sections/collection-crossover.liquid (target collection setting).
// The disc sits in totality (moon over sun); hovering lets a rim of sunlight escape; clicking plays
// The Eclipse into the other collection's page, in its sky.
import { getCollection, route, escapeHtml } from '../../lib/data.js';
import { eclipseNavigate } from '../../lib/sky.js';
import { gsap, prefersReduced } from '../../lib/motion.js';

const TARGET = (to) => route(`/collections/${to}`) || `${route('/')}#chapter-${to}`;

export function render({ to = 'solaris', sky = 'luna' } = {}) {
  const col = getCollection(to);
  return `
<section class="cross" data-sky="${sky}" data-to="${to === 'luna' ? 'luna' : 'sol'}" aria-labelledby="cross-title">
  <div class="cross__inner container">
    <div class="cross__disc" aria-hidden="true"><div class="cross__sun"></div><div class="cross__moon"></div></div>
    <p class="eyebrow">${escapeHtml(col.title)} · ${col.products_count} pieces</p>
    <h2 class="cross__title" id="cross-title">
      <a class="cross__link" href="${TARGET(to)}" data-cross>Cross into ${escapeHtml(col.title)} <span class="cross__arrow" aria-hidden="true">→</span></a>
    </h2>
  </div>
</section>`;
}

export function mount(el) {
  const link = el.querySelector('[data-cross]');
  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    eclipseNavigate(link.href, el.dataset.to);
  });
  if (prefersReduced()) return;
  // The moon drifts into totality as the section arrives.
  gsap.fromTo(el.querySelector('.cross__moon'), { xPercent: -40 }, { xPercent: 0, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: 0.8 } });
}
