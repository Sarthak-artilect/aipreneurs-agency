// Shopify port: sections/shop-by-who.liquid (blocks: collection + image). Home §3 "Which one is mine?" (CRO H3).
// Six pillow tiles with live counts (collection.products_count, here collections.json) and one daylight photo each from
// the collection's own products. Hover (fine pointers): the pillow fluffs (scale 1.03, 240 ms); phones: press .97.
import { escapeHtml, img, linkAttrs, countOf, getCollection, lqipStyle } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';

const TILES = [
  { label: 'For Her', handle: 'all-sleepwear-women', product: 'stripes-bow-nightwear', photo: 'stripes-bow-nightwear-2.webp' },
  { label: 'T-shirt PJs by PC', handle: 'tshirt-pjs-by-pc', product: 'amalfi-tshirt-pjs-by-pc', photo: 'amalfi-tshirt-pjs-by-pc-3.webp' } /* fix round 3: -1 is the SLAY look (no photo twice) */,
  { label: 'Family Matching', handle: 'family-matching-pyjama-sets', product: 'red-gingham-couple-nightwear', photo: 'red-gingham-couple-nightwear-1.webp' },
  { label: 'Couple', handle: 'all-couple-nightwears', product: 'blue-gingham-couple-nightwear', photo: 'blue-gingham-couple-nightwear-1.webp' },
  { label: 'Kids', handle: 'kids', product: 'hearts-on-display-kids-nightwear', photo: 'hearts-on-display-kids-nightwear-1.webp' },
  { label: 'For Him', handle: 'men-plain-nightwears', product: 'soft-blue-cotton-nightwear-men', photo: 'soft-blue-cotton-nightwear-men-1.webp' },
].filter((t) => getCollection(t.handle)).map((t) => ({ ...t, alt: cardData(t.product)?.img?.alt || '' })); // alt = the real product title

export function render() {
  return `
<section class="portals section" data-section="portals" aria-labelledby="portals-h">
  <div class="container">
    <h2 class="t-h2 portals__h" id="portals-h">Which one is mine?</h2>
    <ul class="portals__grid" role="list" data-reveal-group="70">
      ${TILES.map((t) => `
      <li class="portal" data-reveal>
        <a class="portal__a" ${linkAttrs(`/collections/${t.handle}`)} data-track="home_portal" data-track-value="${t.handle}">
          <span class="portal__media"${lqipStyle(`c/${t.photo}`)}><img src="${img(`c/${t.photo}`)}" width="480" height="640" sizes="(max-width: 767px) 45vw, 15vw" alt="${escapeHtml(t.alt)}" loading="lazy" decoding="async"></span>
          <span class="portal__label">${escapeHtml(t.label)} <span class="portal__n t-num">${countOf(t.handle)}</span></span>
        </a>
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}
