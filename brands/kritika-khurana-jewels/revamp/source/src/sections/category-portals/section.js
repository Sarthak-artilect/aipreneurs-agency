// Category portals with live counts. Shopify port: sections/category-portals.liquid (collection blocks).
import { navigation, countOf, linkAttrs, img, escapeHtml, lqipStyle, isBuilt, liveMark } from '../../lib/data.js';
import { lightSweep } from '../../lib/motion.js';

// Label verbatim from navigation.json; image = a real product from that category that is not shown anywhere
// else on the home page (files copied to public/img). Eager-loaded with an LQIP so no portal ever renders empty.
// Title and count sit below the photo, so they never cover the jewellery.
const PORTALS = [
  { href: '/collections/earring', handle: 'odix', file: 'odix-1.webp', pos: '50% 40%', alt: 'Odix earrings worn by a model' },
  { href: '/collections/necklace', handle: 'phe', file: 'phe-1.webp', pos: '50% 45%', alt: 'Phe necklace worn by a model' },
  { href: '/collections/rings', handle: 'ondre', file: 'ondre-2.webp', pos: '50% 45%', alt: 'Ondre (Set of 3) rings worn on a model’s hand' },
  { href: '/collections/bangles', handle: 'signature-bangles', file: 'signature-bangles-1.webp', pos: '50% 50%', alt: 'SIGNATURE BANGLES worn on a model’s wrist' },
];
export const HANDLES = PORTALS.map((p) => p.handle);

export function render() {
  const label = (href) => navigation.header.find((l) => l.href === href)?.label || '';
  return `
<section class="portals section" data-sky-follow aria-labelledby="portals-title">
  <div class="container">
    <div class="portals__head">
      <p class="eyebrow">Shop by category</p>
      <h2 class="h2" id="portals-title">Shop by form</h2>
    </div>
    <ul class="portals__grid" role="list" data-reveal-group="110">
      ${PORTALS.map((p, i) => {
        const h = p.href.split('/').pop();
        return `<li data-reveal><a class="portal" ${linkAttrs(p.href)}>
          <span class="portal__media" data-sweep${lqipStyle(p.file)}><img src="${img(p.file)}" width="1333" height="2000" alt="${escapeHtml(p.alt)}" style="object-position:${p.pos}" loading="eager" decoding="async" sizes="(min-width: 900px) 24vw, 46vw"></span>
          <span class="portal__meta">
            <span class="portal__idx mono">0${i + 1}</span>
            <span class="portal__name">${escapeHtml(label(p.href))}</span>
            <span class="portal__count mono">${countOf(h)} pieces ${isBuilt(p.href) ? '<span aria-hidden="true">→</span>' : liveMark()}</span>
          </span>
        </a></li>`;
      }).join('')}
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelectorAll('[data-sweep]').forEach((m) => lightSweep(m));
}
