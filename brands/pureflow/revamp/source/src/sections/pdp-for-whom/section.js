// Shopify port: sections/product-for-whom.liquid (two richtext columns + a wear-time note). Product 6 (DESIGN-DIRECTION
// §5 Product row 6; CRO-SPEC add-ons "who it is for and not for", "safety notes verbatim"). Every line verbatim:
// "Who is PureFlow for?", "How Long Can I Wear PureFlow?" and "Who should not use Nasal Strip?" (content/pages__faq.md),
// the pack's safety line (products/pureflow-nasal-strips-8.webp); "When to wear?" moved to pdp-wear. The safety lines stay visible (never in a closed
// accordion). No hold-time claim: the wear limit is the FAQ's 8–10 hours. No motion.
// Phones only (fix round 2): one image beat between "How to use?" and this heading, the man in sunglasses wearing the
// black Pro strip (products/pureflow-nasal-strips-3.webp, 4:5 cut clear of its benefit list: scripts/pdp-crops.mjs).
// Hidden from 768 px, where the gallery's 2 × 2 already shows it (a display:none lazy image is never fetched).
import { escapeHtml, img, lqipStyle } from '../../lib/data.js';
import { nowrapRanges } from '../../lib/shell.js';

const FOR = 'Everyone! If you snore, struggle with sleep, wake up with a dry mouth, or want to improve your workouts, give PureFlow Nose Strips a try.';
const NOT = ['Do not use if you are under 5 years of age', 'Do not use if you have severely sunburned nose'];
// Printed on the back of the Pro pouch (products/pureflow-nasal-strips-8.webp, "SAFETY INFORMATION"), verbatim.
const PACK = 'Do not use strip without your doctor\u2019s approval if you have severe heart or breathing problems';
const WEAR = 'We recommend wearing PureFlow Nose Strips for a maximum of 8-10 hours for hygiene purposes. If you’re using them during workouts, remove them before showering post-session.';

export function render() {
  return `
<section class="pfw" data-section="pdp-for-whom" aria-labelledby="pfw-h">
  <div class="container">
    <figure class="pfw__beat"${lqipStyle('pureflow-nasal-strips-3-beat.webp')}><img src="${img('pureflow-nasal-strips-3-beat.webp')}" width="600" height="750" alt="A man in sunglasses wearing a black PureFlow Pro strip outdoors" loading="lazy" decoding="async"></figure>
    <h2 class="t-h2 pfw__h" id="pfw-h">Who is PureFlow for?</h2>
    <div class="pfw__cols">
      <div class="pfw__col pfw__col--for">
        <h3 class="pfw__k">For</h3>
        <p class="pfw__p">${escapeHtml(FOR)}</p>
        <p class="pfw__p"><a class="link-arrow" href="#wear">When to wear?</a></p>
      </div>
      <div class="pfw__col pfw__col--not">
        <h3 class="pfw__k">Who should not use Nasal Strip?</h3>
        <ul class="pfw__not" role="list">${NOT.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}<li><span>${escapeHtml(PACK)} <span class="pfw__src">(printed on the pack)</span></span></li></ul>
        <h3 class="pfw__k pfw__k--wear">How long can I wear PureFlow?</h3>
        <p class="pfw__p">${nowrapRanges(escapeHtml(WEAR)).replace('8-10', '<span class="nw">8-10</span>')}</p>
      </div>
    </div>
  </div>
</section>`;
}
