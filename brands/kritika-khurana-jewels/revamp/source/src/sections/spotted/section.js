// Shopify port: sections/ugc-rail.liquid (image + product blocks) + sections/reviews.liquid (app block).
// "Spotted" rail: on-body photos from the brand's own shoots, labelled as such. They are NOT customer photos;
// those (and reviews) must come from the client, so both show visible placeholders. No stars, no counts.
import { getProduct, priceLabel, img, escapeHtml, linkAttrs, lqipStyle, brand, needsInput } from '../../lib/data.js';
import { addToBag } from '../../lib/ui.js';

// Candid on-body frames from the product galleries, none used elsewhere on the home page.
const SHOTS = [
  { file: 'eris-1.webp', handle: 'eris', pos: '50% 30%' },
  { file: 'home-image-8.webp', handle: 'aliz', pos: '50% 30%' }, // Aliz worn (aliz-4 shows the pair held in hand)
  { file: 'medusa-5.webp', handle: 'medusa', pos: '50% 40%' },
  { file: 'circle-of-life-1.webp', handle: 'circle-of-life', pos: '50% 50%' },
  { file: 'moon-beam-1.webp', handle: 'moon-beam', pos: '50% 40%' },
  { file: 'zook-2.webp', handle: 'zook', pos: '50% 35%' },
];

export function render() {
  const ig = `https://www.instagram.com/${brand.instagram}/`;
  return `
<section class="spot section" data-sky-follow aria-labelledby="spot-title">
  <div class="container spot__head">
    <div>
      <p class="eyebrow">Spotted · @${escapeHtml(brand.instagram)}</p>
      <h2 class="h2" id="spot-title">Worn <span class="italic metal">your own way</span></h2>
    </div>
    <a class="btn btn--ghost spot__ig" href="${ig}" target="_blank" rel="noopener">Follow on Instagram <span class="mono">${brand.instagramFollowers}</span> <span aria-hidden="true">↗</span></a>
  </div>
  <p class="container spot__label mono">Brand shoot photos, not customer photos. ${needsInput('customer photos, Instagram export')}</p>
  <ul class="spot__rail" role="list" tabindex="0" aria-label="On-body photos, scroll sideways">
    ${SHOTS.map((s) => {
      const p = getProduct(s.handle);
      return `<li class="spot__item">
        <figure class="spot__fig">
          <a class="spot__media" ${linkAttrs(`/products/${p.handle}`)}${lqipStyle(s.file)} aria-label="${escapeHtml(p.title)}, ${priceLabel(p)}">
            <img src="${img(s.file)}" width="1333" height="2000" alt="Model wearing the ${escapeHtml(p.title)} ${escapeHtml((p.category || '').toLowerCase())}" style="object-position:${s.pos}" sizes="(min-width: 900px) 19vw, 58vw" loading="lazy" decoding="async">
          </a>
          <figcaption class="spot__cap">
            <span class="spot__name">${escapeHtml(p.title)}</span>
            <span class="price">${priceLabel(p)}</span>
            ${p.available ? `<button class="spot__add mono" type="button" data-spot-add="${escapeHtml(p.handle)}" aria-label="Add ${escapeHtml(p.title)} to bag, ${priceLabel(p)}"><span aria-hidden="true">+</span> Add to bag</button>` : ''}
          </figcaption>
        </figure>
      </li>`;
    }).join('')}
  </ul>
  <div class="container">
    <div class="spot__reviews" aria-labelledby="reviews-title">
      <h3 class="h4" id="reviews-title">Reviews</h3>
      <p class="small">Verified buyer reviews and photos will sit here, under each piece and on this page.</p>
      <p>${needsInput('customer reviews, export from the client (no ratings shown until then)')}</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelectorAll('[data-spot-add]').forEach((b) => b.addEventListener('click', () => addToBag(b.dataset.spotAdd)));
}
