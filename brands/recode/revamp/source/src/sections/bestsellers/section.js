// Shopify port: sections/product-rail.liquid (collection picker = new-best-seller, limit 6; card = snippets/card-product).
// The footer link names the live collection it opens ("New Best Seller", collections.json); not all six cards are in it.
// Home §5 row 6 (pattern: KK "Orbit rail", no tilt on phones). Real in-stock products the live home lists under
// "Best Sellers", with the review counts printed beside them in content/home.md (Judge.me; stars from the live widget).
// Fix round 3: the rail opens on colour (Clay Matte x10 first); cards are name-led (R6): the title leads, a 40 px swipe
// in the colour sampled from the product's own photo sits under it, then the size. Names are verbatim title fragments.
// Set & Forget links to the only listing (…-12-g-copy, the live home's link); open question in brand.openQuestions.
// PM pass 2026-11-26: second section on the page; phones get a 2-column grid of all 8 cards (no swipe rail), desktop keeps the rail.
// Motion (§4.8): cards rise in view, staggered 90 ms (initReveals); each swipe draws when ≥ 50 % in view (drawStroke),
// phone and desktop alike; native scroll-snap rail on every device; arrows ≥ 768 px. Reduced motion: drawn, no rise.
import './section.css';
import { card, mountCards } from '../../lib/card.js';
import { linkAttrs } from '../../lib/data.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { chapter } from '../../lib/chapter.js';

// stroke: sampled from each product's first photo (swatches, bottle or liner line), never a week token.
const ITEMS = [
  ['recode-silky-matte-12-50-ml-1-25ml-x-10', { name: '10 Silky Matte Mini Liquid Lipsticks', line: '1.25 ML x 10', reviews: 657, stroke: '#aa4852' }],
  ['recode-mini-clay-matte-liquid-lipsticks-2-ml-x-10', { name: 'Clay Matte Liquid Lipsticks', line: '2 ML x 10', reviews: 368, stroke: '#9e5e5b' }],
  ['recode-lip-liner-smacker', { name: 'Made in Germany Matte Lip Liner Smacker', line: '1.20 G', reviews: 21, images: [10, 3], stroke: '#c05d70' }],
  ['recode-grip-primer-12-ml', { name: 'Perfect Grip Primer', line: '12 ML', reviews: 176, images: [1, 2], stroke: '#b9c3cf', media: 'card__media--tight' }],
  ['recode-perfect-grip-spray-100ml', { name: 'Perfect Grip Spray - Makeup Fixer', line: '100 ML', reviews: 216, images: [3, 1], stroke: '#8fd98f' }],
  ['recode-01-translucent-setting-powder-01-12-g-copy', { name: 'Set & Forget Translucent Setting Powder 01', line: '12 G', reviews: 95, stroke: '#dcc39b' }],
  ['recode-matte-black-eyeliner-3-5-ml', { name: 'Rizz Matte Black Eyeliner', line: '3.5 ML', reviews: 101, stroke: '#141414' }],
  ['recode-concealer-refill', { name: 'Concealer Refill', sub: '3.50 G', line: '3.50 G', reviews: 138, images: [1, 0], stroke: '#d1765c' }],
];

export function render() {
  return `<section class="best section" aria-labelledby="best-h">
  ${chapter('02', 'Bestsellers')}
  <div class="container">
    <div class="best__head">
      <div>
        <h2 class="t-h2" id="best-h">Bestsellers</h2>
      </div>
      ${railArrows('Bestsellers', 'best-rail')}
    </div>
    <div class="rail" id="best-rail">
      ${ITEMS.map(([h, o], i) => card(h, { ...o, cls: 'rail__card', eager: false, reveal: false })).join('')}
    </div>
    <p class="best__more"><a class="link" ${linkAttrs('/collections/new-best-seller')} data-track="home_best_more">Shop the New Best Seller collection</a></p>
  </div>
</section>`;
}

export function mount(el) {
  mountCards();
  mountRailArrows(el, () => el.querySelector('#best-rail'));
}
