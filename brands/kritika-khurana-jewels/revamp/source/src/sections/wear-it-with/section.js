// "Wear it with": pairings from the same sky (DESIGN-DIRECTION §4.7, §5 Product).
// Shopify port: sections/product-pairings.liquid (product_list setting, or product.metafields.custom.pairings).
// The founder's line is quoted verbatim from the Founder's Note; the picks are the preview's art direction.
import { getProduct, skyOf, skyName, productsIn, escapeHtml, kern, linkAttrs, brand } from '../../lib/data.js';
import { productCard, mountCards } from '../../lib/card.js';

// Art-directed: a choker, a statement necklace, a bangle and a stud, all Solaris, all available.
const PICKS = { medusa: ['eos-choker', 'theia', 'sol', 'halo'] };

export function render({ handle = 'medusa' } = {}) {
  const p = getProduct(handle);
  const sky = skyOf(p) || 'sol';
  const col = sky === 'luna' ? 'luna' : 'solaris';
  let items = (PICKS[handle] || []).map(getProduct).filter((x) => x && x.available && skyOf(x) === sky);
  if (items.length < 4) {
    const more = productsIn(col).filter((x) => x.available && x.handle !== handle && !items.includes(x));
    items = items.concat(more).slice(0, 4);
  }
  return `
<section class="pair section" data-sky="${sky}" aria-labelledby="pair-title">
  <div class="pair__glow" aria-hidden="true"></div>
  <div class="container pair__head" data-reveal>
    <div>
      <p class="eyebrow"><span class="card__dot card__dot--${sky}" aria-hidden="true"></span> From the ${skyName(sky)} sky</p>
      <h2 class="h2" id="pair-title">${kern('Wear it with')}</h2>
    </div>
    <figure class="pair__quote">
      <blockquote><p>“…made to be mixed, layered and worn your own way.”</p></blockquote>
      <figcaption class="eyebrow">${escapeHtml(brand.founder.name)}, ${escapeHtml(brand.founder.role)}</figcaption>
    </figure>
  </div>
  <div class="container pair__wrap"><ul class="pair__rail" role="list" data-reveal-group="110" aria-label="Pieces to wear with ${escapeHtml(p.title)}">
    ${items.map((x) => `<li class="pair__item">${productCard(x, { sizes: '(min-width: 900px) 22vw, 80vw', actions: true })}</li>`).join('')}
  </ul></div>
  <div class="container pair__foot" data-reveal>
    <a class="btn btn--ghost" ${linkAttrs(`/collections/${col}`)}>All of ${skyName(sky)} <span aria-hidden="true">→</span></a>
  </div>
</section>`;
}

export function mount(el) {
  mountCards(el);
}
