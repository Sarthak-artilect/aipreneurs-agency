// Shopify port: sections/product-faq.liquid (question/answer blocks from a product metafield list).
// Product §5 row 7 (CRO-SPEC P16). The seven product questions and answers verbatim (content/products__fragrance-
// detergents.md "frequently asked questions"; capitalisation and wording kept). Native <details> in the home FAQ's look
// (shared .hfaq classes). No motion beyond the 240 ms +/− turn.
import { escapeHtml, linkAttrs } from '../../lib/data.js';

const QA = [
  ['Is the product safe for baby clothes', 'In short - Yes. Our fragrance detergent range (Brazilian Rosewood and Japanese Cypress) are both USDA Certified BioBased Products with a score of 72%. They contain a higher percentage of naturally occurring ingredients and exclude Sulphates & phosphates and are very safe to wash your baby’s clothes. Refer to our ingredients page for full disclosure.'],
  ['Do you use any sulphates / phosphates or parabens', 'Our products are free from all of the above. Our active ingredients like surfactants are sourced from naturally occurring sources. Refer to our ingredients page for full disclosure.'],
  ['Are your plant-based products as or more effective compared to traditional detergents', 'Our products are tested and verified for their cleaning efficacy for the most commonly occurring stains (turmeric, oil, grease, dirt / mud, tea / coffee, blood, wine, ketchup and ink), with proven efficacy being at par or better than the traditional detergents.'],
  ['Is the product safe for sensitive skin or allergy-prone skin', 'Our product contains a high percentage of plant and mineral-based ingredients, hence, it is gentle for people with sensitive or allergy-prone skin.'],
  ['Can I reuse my detergent bottle', 'Yes. Our aim is to encourage you to buy the bottle from us only once. Subsequent purchases should be of our refill pack. We also recommend reusing the bottle at home.'],
  ['What is the benefit of purchasing refills', 'Our ECO-Friendly refill packs are manufactured out of aluminium, nylon and plastic. The overall plastic content is 70% lower than that of traditional plastic bottles making them much better for our planet. They are the perfect option to refill your existing PET bottle.'],
  ['What is the difference between Born Good Concentrated Detergent and Fragrance Detergent?', 'The main difference between Born Good\'s Concentrated Detergent and Fragrance Detergents is that you require less detergent per load when you use our concentrated detergents. Born Good\'s Concentrated Detergent consumes 10ml per load of 6-8kg\'s whereas the Fragrance Detergent consumes 40ml per load of 6-8kg\'s'],
];

export function render() {
  return `<section class="pfq section" aria-labelledby="pfq-h">
  <div class="container hfaq__in">
    <div class="hfaq__head">
      <h2 class="t-h2" id="pfq-h">frequently asked questions</h2>
      <a class="link-underline" ${linkAttrs('/pages/faqs')}>all FAQs</a>
    </div>
    <div class="hfaq__list">
      ${QA.map(([q, a]) => `<details class="hfaq__item"><summary class="hfaq__q">${escapeHtml(q)}<span class="hfaq__icon" aria-hidden="true"></span></summary><p class="hfaq__a">${escapeHtml(a)}</p></details>`).join('')}
    </div>
  </div>
</section>`;
}
