// Shopify port: sections/faq.liquid (blocks: question + answer; outputs FAQPage JSON-LD).
// Home §5 row 10 (CRO-SPEC H9). Five questions and answers verbatim from content/pages__faqs.md, plus "When is my
// order shipped?" answered with the shipping policy's dispatch line (policies__shipping-policy.md); the arrival time
// stays out until the client settles 3-5 against 5-7 working days (open question 3). Native <details>: works without JS, keyboard and screen-reader friendly.
import { escapeHtml, linkAttrs } from '../../lib/data.js';

const QA = [
  ['How much does shipping cost?', 'Shipping is Rs. 49 for orders values less than Rs. 299 and is free for orders above Rs. 299. COD charges are extra.'],
  ['When is my order shipped?', 'Products are shipped within 1-2 business days from receipt of the order.'],
  ['How can I return the items I have ordered?', 'We do make mistakes from time to time! If you have received your Born Good product in a damaged condition, please do email us at support@borngood.in as soon as possible and we will send you a replacement. If possible, please send us photos of the product in a damaged condition so we can work to improve ourselves. If we have accidentally sent you the wrong product, do let us know so we can make amends and send you the correct one. Again, we\'re at support@borngood.in. Owing to the consumable nature of detergents, unless you received the product in a damaged condition or we sent you the wrong product, we will not be able to process a return and refund.'],
  ['How to use the detergent?', 'Born Good detergent is suitable for top-load & front-load machines and also for hand wash. For machine wash (typically 6-7 kgs per load), pour 1 capful (40ml) of detergent into the detergent compartment for normal loads and 1.5 capfuls for heavily soiled loads. For hand wash, pour 1 capful into a bucket of water (approximately 15 litres of water), let the detergent dissolve for a couple of minutes and then throw in your clothes.'],
  ['Is the product safe for sensitive skin or allergy-prone skin?', 'Our product contains a high percentage of plant and mineral-based ingredients, hence, it is gentle for people with sensitive or allergy-prone skin.'],
  ['There are multiple detergents offered by Born Good. What is the difference?', 'All our products are detergents formulated to clean clothes and remove stains. However, they are not additives and are meant to be used independently. Fragrance detergents (Brazilian Rosewood & Japanese Cypress) are formulated for everyday clothes, inner wear, bedroom linen and towels. Colour Protect detergent is specialized for dark and solid colours as its unique formula protects dark colored garments from fading. Anti Microbial detergent is primarily meant for activewear (e.g., jerseys, yoga pants, sports bras, running shorts etc.) as they are more prone to perspiration and odour-causing bacteria. Its unique formula kills odour causing bacteria to keep clothes fresh, sanitized and fragrant. This also kills 99.9% germs in a single wash, and is perfect for sanitizing garments and linen.'],
];

export function render() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: QA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return `<section class="hfaq section" aria-labelledby="hfaq-h">
  <div class="container hfaq__in">
    <div class="hfaq__head" data-reveal>
      <h2 class="t-h2" id="hfaq-h">questions, answered</h2>
      <a class="btn btn--ghost" ${linkAttrs('/pages/faqs')} data-track="home_faq_all">all FAQs</a>
    </div>
    <div class="hfaq__list">${QA.map(([q, a]) => `<details class="hfaq__item">
      <summary class="hfaq__q"><span>${escapeHtml(q)}</span><span class="hfaq__icon" aria-hidden="true"></span></summary>
      <div class="hfaq__a"><p>${escapeHtml(a)}</p></div>
    </details>`).join('')}</div>
  </div>
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</section>`;
}
