// Shopify port: sections/shop-next.liquid (blocks: collection + image). Collection §7 Next step (CRO C8; "never a dead
// end"): the grid ends on three real matching collections with their live counts (collections.json) and one daylight
// photo each from the collection's own products, plus "Back to top". From 1024 px the three tiles span the full
// content width (3 equal columns, 4:5). Hover (fine pointers): the pillow fluffs
// (scale 1.03, 240 ms); phones: press .97. Quiet reveal below the fold.
import { escapeHtml, img, linkAttrs, countOf, getCollection, lqipStyle } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { smoothScrollTo } from '../../lib/motion.js';

const TILES = [
  { label: 'Family Matching Pyjama Sets', handle: 'family-matching-pyjama-sets', product: 'red-gingham-couple-nightwear', photo: 'red-gingham-couple-nightwear-1.webp' },
  { label: 'Couple', handle: 'all-couple-nightwears', product: 'blue-gingham-couple-nightwear', photo: 'blue-gingham-couple-nightwear-1.webp' },
  { label: 'Kids', handle: 'kids', product: 'hearts-on-display-kids-nightwear', photo: 'hearts-on-display-kids-nightwear-1.webp' },
].filter((t) => getCollection(t.handle)).map((t) => ({ ...t, alt: cardData(t.product)?.img?.alt || '' }));

export function render() {
  return `
<section class="colnext section" data-section="col-next" aria-labelledby="colnext-h">
  <div class="container">
    <p class="t-eyebrow colnext__eye">That's all ${countOf('all-sleepwear-women')} sets for her</p>
    <h2 class="t-h2 colnext__h" id="colnext-h">Now match the whole gang</h2>
    <ul class="colnext__grid" role="list" data-reveal-group="80">
      ${TILES.map((t) => `
      <li data-reveal>
        <a class="colnext__a" ${linkAttrs(`/collections/${t.handle}`)} data-track="collection_next" data-track-value="${t.handle}">
          <span class="colnext__media"${lqipStyle(`c/${t.photo}`)}><img src="${img(`c/${t.photo}`)}" srcset="${img(`c/${t.photo}`)} 480w, ${img(`w720/${t.photo}`)} 720w" width="480" height="640" sizes="(max-width: 767px) 30vw, 30vw" alt="${escapeHtml(t.alt)}" loading="lazy" decoding="async"></span>
          <span class="colnext__label">${escapeHtml(t.label)} <span class="t-num colnext__n">${countOf(t.handle)}</span></span>
        </a>
      </li>`).join('')}
    </ul>
    <p class="colnext__top"><button class="btn btn--outline" type="button" data-top data-track="collection_back_top">Back to top <span aria-hidden="true">↑</span></button></p>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-top]').addEventListener('click', () => {
    smoothScrollTo(0);
    document.getElementById('col-h1')?.setAttribute('tabindex', '-1');
    setTimeout(() => document.getElementById('col-h1')?.focus({ preventScroll: true }), 450);
  });
}
