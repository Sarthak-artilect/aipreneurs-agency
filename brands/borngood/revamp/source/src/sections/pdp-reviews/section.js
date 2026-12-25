// Shopify port: sections/product-reviews.liquid (the Judge.me widget; the summary from its metafields).
// Product §5 row 6 (CRO-SPEC P15). Every figure verbatim: "4.8" and "438 reviews" (audit/before/product-mobile.png), the
// histogram 360 / 63 / 5 / 2 / 8 with its percentages, "Questions (15)", and the widget's own line "Some of the reviews
// shown are from related products the merchant grouped with this one." (content/products__fragrance-detergents.md).
// Six review texts verbatim with the names as shown (typos kept), chosen from the ones about this detergent (reviews of
// the fabric conditioner shown in the same widget are left out). No per-review stars: they are not in source/.
// Motion: the histogram bars fill once when in view (CSS via [data-reveal] → .is-in, 600 ms --ease-wave, 90 ms
// stagger), the same on every screen size; reduced motion: full bars from the start. Cards are a swipe rail on phones.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { RATING, HISTOGRAM } from '../../lib/pdp.js';

const REVIEWS = [
  { name: 'K', title: 'Japanese Cypress liquid laundry detergent', text: "It is a wonderful laundry detergent with a pleasent smell. I'm am very pleased as to how well is cleans all sorts of fabrics and how Beautifully soft the clothes are after being dry. I 100% recommend this laundry detergent." },
  { name: 'Sumon Sen', title: "Mom's favourite", text: "Cleans good, feels good (for clothes and our planet). Mom won't go back to her everyday detergents ever again." },
  { name: 'A.M.', title: 'Best Laundry detergents', text: 'I hav been using borngood laundry products from around 9 months.. Absolutely love their nontoxic, ecofriendly yet effective products.. Tried all their fragrances.. Became fan of brazilian rosewood. Now my relatives too started using it..' },
  { name: 'Trisha Biswas', title: 'Love the fragrance', text: "It has a comforting fragrance which lingers for quite a long time. Clothes feel fresh even in monsoon. This doesn't give itching problem from clothes" },
  { name: 'Kavita Goyal', title: 'Overall a good product', text: 'Thank you for making an organic detergent. The washing quality is fine and it seems the whites are becoming whiter than before. I personally like floral and citrus fragrances and I would like to try a fruity fragrance if possible. Overall a good choice.' },
  { name: 'Nikita Nagar', title: 'Good so far', text: 'Been using it from past three months, it feels good' },
];

export function render() {
  return `<section class="prv section" id="reviews" aria-labelledby="prv-h">
  <div class="container prv__in">
    <div class="prv__sum" data-reveal>
      <h2 class="t-h2 prv__h" id="prv-h">the good feedback</h2>
      <p class="prv__score"><span class="prv__star" aria-hidden="true">★</span> <span class="prv__n">${escapeHtml(RATING.star)}</span><span class="visually-hidden"> out of 5,</span> <span class="prv__c">${RATING.count} reviews<a class="prv__fn" href="#pdp-pooled" aria-label="About this review count">*</a></span></p>
      <ul class="prv__hist" role="list" aria-label="Reviews by star rating">
        ${HISTOGRAM.map((h) => `<li class="prv__bar"><span class="prv__bl">${h.stars} star${h.stars === 1 ? '' : 's'}</span><span class="prv__track" aria-hidden="true"><span class="prv__fill" style="--pct:${h.pct / 100}"></span></span><span class="prv__bn">${h.n} (${h.pct}%)</span></li>`).join('')}
      </ul>
      <p class="prv__pooled" id="pdp-pooled"><span aria-hidden="true">*</span> “${escapeHtml(brand.pooledNote)}” <span>— the review widget on the live page</span></p>
      <p class="prv__more"><a class="link-underline" ${linkAttrs('/products/fragrance-detergents#judgeme')}>All ${RATING.count} reviews and ${RATING.questions} questions on the live store</a></p>
      <p class="prv__slot"><span class="needs-input">[review photos and permission to quote — needs client input]</span></p>
    </div>
    <ul class="prv__list" role="list" data-reveal-group="90">
      ${REVIEWS.map((r) => `<li class="prv__card" data-reveal><figure><blockquote><p class="prv__t">${escapeHtml(r.title)}</p><p>${escapeHtml(r.text)}</p></blockquote><figcaption><span class="prv__av" aria-hidden="true">${escapeHtml(r.name[0])}</span>${escapeHtml(r.name)}</figcaption></figure></li>`).join('')}
    </ul>
  </div>
</section>`;
}
