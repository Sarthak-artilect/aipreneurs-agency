// Shopify port: sections/product-highlights.liquid (four blocks with an icon + richtext; a "what it cleans" richtext).
// Product §5 row 2 (CRO-SPEC P13; add-on "what it cleans"). Four highlights as the brand prints them on its own gallery
// panel "benefits" (fragrance-detergents-4.webp, read by eye): "Effectively removes stains", "Safe for sensitive skin",
// "Makes clothes last longer", "Good for baby clothes". What it cleans, verbatim from the product FAQ answer
// (content/products__fragrance-detergents.md): the stains list, and the description's machine / hand-wash line and
// "everyday clothes, linen and towels" (products.json description_text). 2 × 2 tiles on the sky ground.
// Motion: plain reveals (600 ms, 16 px rise, 90 ms stagger), the same on every screen size.
import { escapeHtml } from '../../lib/data.js';

const HIGHLIGHTS = ['Effectively removes stains', 'Safe for sensitive skin', 'Makes clothes last longer', 'Good for baby clothes'];
// "Our products are tested and verified for their cleaning efficacy for the most commonly occurring stains (turmeric,
// oil, grease, dirt / mud, tea / coffee, blood, wine, ketchup and ink), with proven efficacy being at par or better than
// the traditional detergents."
const STAINS = ['turmeric', 'oil', 'grease', 'dirt / mud', 'tea / coffee', 'blood', 'wine', 'ketchup', 'ink'];
const ICON = '<svg class="ph__mark" viewBox="0 0 24 12" aria-hidden="true" focusable="false"><path d="M1 7 C5 2 9 2 12 6 S19 11 23 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

export function render() {
  return `<section class="ph section" aria-labelledby="ph-h">
  <div class="container ph__in">
    <header class="ph__head" data-reveal>
      <p class="ph__kicker">benefits</p>
      <h2 class="t-h2 ph__h" id="ph-h">for your everyday clothes, linen and towels</h2>
      <p class="ph__lede">“Use them for your everyday clothes, linen and towels. They are suitable for front load and top load machines and also for hand wash.” <span class="ph__by">— product description</span></p>
    </header>
    <ul class="ph__tiles" role="list" data-reveal-group="90">
      ${HIGHLIGHTS.map((h) => `<li class="ph__tile" data-reveal>${ICON}<span>${escapeHtml(h)}</span></li>`).join('')}
    </ul>
    <div class="ph__stains" data-reveal>
      <h3 class="ph__sub">tested on the stains that happen most</h3>
      <ul class="ph__chips" role="list">${STAINS.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
      <p class="ph__src">“Our products are tested and verified for their cleaning efficacy for the most commonly occurring stains … with proven efficacy being at par or better than the traditional detergents.” <span>— product FAQ</span></p>
    </div>
  </div>
</section>`;
}
