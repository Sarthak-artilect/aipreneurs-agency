// Shopify port: sections/main-collection-banner.liquid (breadcrumb snippet; heading = collection.title override
// "Every mile deserves better feet."; a richtext line; the count from collection.products_count) +
// snippets/sticky-shop.liquid for the phone bar.
// Collection 1 · Header (CRO C1; first phone screen CRO-SPEC §5): one line "Home / Shop all · 5 styles · men's walking
// shoes", the H1 verbatim from content/collections__all.md, and the series line built from products.json ("Men's
// walking shoes for 40+ in two series: Active ₹5,499 and Ease ₹4,299."), so the first screen says what is sold, for
// whom, and from what price, in live text. Compact: the cards must enter the first phone screen (C4).
// Motion: the H1's words rise once at load (§5 "H1 words rise once"), as a CSS animation on prerendered word spans:
// it plays from the first paint on every device without waiting for JS or GSAP (calm until touched: an opening on a
// timer, then nothing moves). Reduced motion: no animation. The word spans sit directly in the H1 (one copy of the
// text, read once by screen readers and crawlers; the spaces between the spans keep the words apart).
// The sticky phone shop bar (S7, lib/shell.js shopBar) is rendered here; pages/collection.js shows it after the grid.
import { escapeHtml, formatPrice, route } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { SERIES, all } from '../../lib/catalogue.js';
import { shopBar } from '../../lib/shell.js';

/** The H1 as masked words, prerendered, straight inside the H1 (one copy of the text). */
const risingWords = (text) => text.split(' ').map((w, i) => `<span class="word"><span style="--i:${i}">${escapeHtml(w)}</span></span>`).join(' ');

export function render() {
  const n = all().length;
  const a = SERIES.active, e = SERIES.ease;
  return `<section class="plp-head" id="plp-head" aria-labelledby="plp-h" data-plp-head>
  <div class="container">
    <div class="plp-head__meta">
      <nav class="plp-crumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${route('/') || './'}">Home</a></li><li aria-current="page">Shop all</li></ol></nav>
      <p class="plp-head__count"><span class="num">${n}</span> styles · men's walking shoes</p>
    </div>
    <h1 class="t-h1 plp-head__h1" id="plp-h">${risingWords(brand.lines.mile)}</h1>
    <p class="plp-head__line">Men's walking shoes for 40+ in two series: <span class="nw">${a.name} <span class="num">${formatPrice(a.price)}</span></span> and <span class="nw">${e.name} <span class="num">${formatPrice(e.price)}</span>.</span></p>
  </div>
  ${shopBar('collection')}
</section>`;
}
