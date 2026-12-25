// Shopify port: sections/product-reviews.liquid (the Judge.me review widget app block, as on the live store).
// Product §5 row 6: the live widget, no AI summary, no "people viewing" counter (P-4). The preview never types a star
// or a quote: the store-wide count is the Judge.me total printed in content/home.md (6422), tagged as such; this
// product's stars and reviews come from the widget in production. "Write a review" shows a toast. Quiet in-view rise.
import './section.css';
import { brand } from '../../lib/brand.js';
import { srcTag } from '../../lib/data.js';
import { toast } from '../../lib/ui.js';

export function render() {
  const n = Number(brand.reviews.count).toLocaleString('en-IN');
  return `<section class="revs section" id="reviews" aria-labelledby="revs-h">
  <div class="container">
    <div class="revs__card" data-reveal>
      <div class="revs__head">
        <h2 class="t-h3" id="revs-h">Reviews</h2>
        <p class="revs__store"><span class="revs__n">${n}</span> reviews across Recode ${srcTag('Judge.me, live widget')}</p>
      </div>
      <p class="revs__p">Ratings and reviews for Velvet Vibes Lip Crayon load here from the Judge.me widget on the live store.</p>
      <button class="btn btn--ghost revs__write" type="button" data-write>Write a review</button>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-write]').addEventListener('click', () => toast('Reviews are written on the live store'));
}
