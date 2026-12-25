// Shopify port: sections/featured-collection.liquid (collection = frontpage, 6 products; arrows from snippets/rail-arrows).
// Home 4 "The range" (CRO-SPEC H4), PM pass 2026-11-26: a grid, not a rail (2 columns on phones, 4 from 768 px), four
// store cards painted at once (no reveal): classic strips, Deep Sleep Pillow, Deep Sleep Mask, Purple Grid Pillow. The
// Pro strips, Mouth Tape and Junior strips already sit in the finder above. "Shop all 9 →" to the collection page.
import { cardsFor } from '../../lib/catalogue.js';
import { storeCard } from '../../lib/card.js';
import { linkAttrs, countOf } from '../../lib/data.js';

const HANDLES = ['pureflow-nasal-strips-classic', 'deep-sleep-pillow-by-pureflow', 'deep-sleep-mask-by-pureflow', 'purple-grid-pillow'];

export function render() {
  return `
<section class="range section" data-section="range-rail" aria-labelledby="range-h">
  <div class="container">
    <div class="range__head">
      <div>
        <p class="t-eyebrow">Nasal strips, mouth tape, sleep and recovery</p>
        <h2 class="t-h2" id="range-h">The range</h2>
      </div>
    </div>
    <ul class="range__list" id="range-list" role="list">
      ${cardsFor(HANDLES).map((c) => storeCard(c, { track: 'home_card_add', cls: 'range__item', reveal: false, eager: true, priority: false })).join('')}
    </ul>
    <p class="range__all"><a class="link-arrow" ${linkAttrs('/collections/frontpage')} data-track="home_range_all">Shop all ${countOf('frontpage')}</a></p>
  </div>
</section>`;
}
