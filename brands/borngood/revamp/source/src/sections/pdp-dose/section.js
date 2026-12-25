// Shopify port: sections/product-how-to-use.liquid (two richtext blocks + a caution richtext, from product metafields).
// Product §5 row 4 (add-ons: how to use and dose, safety line). Heading from the brand's own gallery panel "how to bathe
// your clothes" (fragrance-detergents-7.webp). Dose lines verbatim from the product page ("How to use BornGood's
// Fragrance Detergent", content/products__fragrance-detergents.md); the FAQ's other wording (6-7 kg, ~15 litres) is an
// open client question, so the product-page wording is used. Caution line verbatim (products.json description).
// Motion: the capful icons fill once when the section is in view (CSS, driven by [data-reveal] → .is-in, 600 ms
// --ease-wave, 120 ms stagger), the same on every screen size. Reduced motion: full capfuls from the start.
import { escapeHtml } from '../../lib/data.js';
import { DOSE, CAUTION } from '../../lib/pdp.js';

/** A capful drawn as a small cap with a liquid fill (share 0–1). */
const cap = (share, i) => `<span class="dose__cap" style="--share:${share};--i:${i}" aria-hidden="true"><span class="dose__liq"></span></span>`;

export function render() {
  return `<section class="dose section" id="how-to-use" aria-labelledby="dose-h">
  <div class="container">
    <h2 class="t-h2 dose__h" id="dose-h" data-reveal>how to bathe your clothes</h2>
    <div class="dose__grid" data-reveal-group="120">
      <article class="dose__card" data-reveal>
        <p class="dose__kicker">machine wash · front load, top load</p>
        <div class="dose__caps"><span class="dose__set">${cap(1, 0)}<span class="dose__ml">40 ml<br><small>normal load</small></span></span><span class="dose__set">${cap(1, 1)}${cap(0.5, 2)}<span class="dose__ml">60 ml<br><small>heavily soiled</small></span></span></div>
        <p class="dose__t">${escapeHtml(DOSE.machine)}</p>
      </article>
      <article class="dose__card" data-reveal>
        <p class="dose__kicker">hand wash · soak and scrub</p>
        <div class="dose__caps"><span class="dose__set">${cap(1, 0)}<span class="dose__ml">40 ml<br><small>in 4 litres of water</small></span></span></div>
        <p class="dose__t">${escapeHtml(DOSE.hand)}</p>
      </article>
    </div>
    <p class="dose__caution" data-reveal><b>Caution.</b> ${escapeHtml(CAUTION)}</p>
  </div>
</section>`;
}
