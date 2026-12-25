// Shopify port: sections/faq.liquid (blocks: question + answer rich text).
// Home 10 · FAQ (DESIGN-DIRECTION §5 Home row 10) · CRO H9. Six questions; the answers are verbatim: four from the
// product FAQ (products__mishmash-playsafe-makeup-combo-copy.md; the Ayurvedic answer without the "Beauty-Temp" leak
// another page carries, P-7), delivery and exchange from the shipping policy (policies__shipping-policy.md, the
// questions are ours; the returns answer leads with the product pages' own "Return Policy: Non-returnable unless damaged
// on delivery" and the policy's "does not entertain returns after the order is successfully placed and payment is made by
// the buyer"). The age question stays on the product page (the home page keeps one age range).
// <details> with 48 px rows and 17 px answers; no motion.
import { escapeHtml, keep, liveAttrs, liveMark } from '../../lib/data.js';
import { icon } from '../../lib/icons.js';

const QA = [
  ['What gives the color in your products?', ['We use only natural and food-grade colors! Just like colorful cakes, we use edible tints, food-grade mica, and natural powders. For example, our beetroot shade comes from real dehydrated beetroot powder. Our eyeshadows use the same food-grade mica used for cupcake decorations.']],
  ['My child has sensitive skin. Can they use this?', ['Yes, definitely! Our products are derma-tested and designed to be gentle on even the most sensitive skin. We’ve also added nourishing ingredients like Vitamin E and Vitamin A to keep your child’s skin soft and healthy. Still, a patch test is always a good idea.']],
  ['What if my child accidentally eats the product?', ['No worries! Our products are made using safe, edible-grade ingredients like natural butters, waxes, and oils. They’re completely non-toxic, so even if your child licks or eats a little, it won’t cause any harm.']],
  ['Are Mishmash Naturals products truly Ayurvedic?', ['Yes! Our products are Ayurvedic. The ingredients are naturally sourced, our formulations are AYUSH approved, and the manufacturing facility is certified by the Department of AYUSH.']],
  ['When will my order arrive?', ['We usually dispatch the orders within 1-2 business days.', 'Most orders are delivered within 5-7 working days across most locations in India but it can take up to 10 days for remote locations.', 'Free shipping and Free delivery on all orders within India']],
  ['Can I return or exchange?', ['Return Policy: Non-returnable unless damaged on delivery', 'Mishmash Naturals does not entertain returns after the order is successfully placed and payment is made by the buyer.', 'Exchange requests will been entertained only in case the product(s) received by the buyer are in damaged or expired condition. The buyer has to inform the seller of his / her intention to exchange the broken products within 48 hrs of receipt of the goods at his / her shipping address.']],
];

export function render() {
  return `<section class="faq section" data-section="faq" aria-labelledby="faq-h">
  <div class="container faq__in">
    <h2 class="t-h2 faq__h" id="faq-h">Frequently Asked Questions</h2>
    <div class="faq__list">
      ${QA.map(([q, a]) => `<details class="faq__i">
        <summary class="faq__q"><span>${escapeHtml(q)}</span><span class="faq__chev" aria-hidden="true">${icon.down()}</span></summary>
        <div class="faq__a">${a.map((t) => `<p>${keep(t)}</p>`).join('')}</div>
      </details>`).join('\n      ')}
    </div>
    <p class="faq__more">The full policies: <a class="link link--block" ${liveAttrs('/policies/shipping-policy')}>Shipping${liveMark()}</a> · <a class="link link--block" ${liveAttrs('/policies/refund-policy')}>Refund${liveMark()}</a></p>
  </div>
</section>`;
}
