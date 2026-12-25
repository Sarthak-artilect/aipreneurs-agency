// Shopify port: sections/main-collection-banner.liquid (collection.title → H1 setting, collection.products_count;
// 4 jump-chip blocks = anchor + label).
// DESIGN-DIRECTION §5 Collection #2 "board-header", sell-plan pass: a compact ebony strip (≤ 0.25 screen): eyebrow,
// count 12 with its breakdown, the H1 and the jump chips in one row. The kings' band and the opening-move card are gone
// (the opening move now plays inside Make a Move). Prerendered into collections/shop-all/index.html (vite.config.js
// <!--ssr:--> marker), so the H1 is in the HTML. No browser-only imports.
// Facts: H1 "Shop all" = the live menu label (navigation: "Shop All"); final wording still needs the client, so it
// keeps pitch note ① (lib/data.js PITCH_NOTES). "Sarkar by Bhuvan Bam" verbatim (content/collections__shop-all.md);
// count 12 = the 12 handles this shelf shows (live shop-all counts 15 since 26 Nov), broken down (4 parfums, 5 duos, the Legacy Set,
// 2 gift sets).
import { brand } from '../../lib/brand.js';
import { escapeHtml, pitchNote } from '../../lib/data.js';
import { MOVES } from '../../lib/pieces.js';
import { GROUPS, SHELF_COUNT, PARFUMS, GIFTS } from '../../lib/shelf.js';

export const ssrId = 'board-header';
const pad = (x) => String(x).padStart(2, '0');

/** Chips in the page's order: The Four · The Moves · The Full Board & Gifts · Make a Move. */
const ORDER = ['the-four', 'the-moves', 'the-full-board', 'make-a-move'];
function chips() {
  return ORDER.map((id) => GROUPS.find((g) => g.id === id)).map((g) => `<li><a class="bb__chip" href="#${g.id}" data-jump>
      <span class="bb__n" aria-hidden="true">${g.count == null ? '→' : pad(g.count)}</span>
      <span class="bb__name">${escapeHtml(g.label)}${g.count == null ? '' : `<span class="visually-hidden">, ${g.count} products</span>`}</span>
    </a></li>`).join('');
}

export function render() {
  const breakdown = [
    [`${PARFUMS.length} parfums`, `${MOVES.length} duos`], ['Legacy Set', `${GIFTS.length} gift sets`],
  ];
  return `<section class="bhead" id="shop-all" data-ssr="${ssrId}" data-square="dark" aria-labelledby="bhead-title">
  <div class="container bhead__in">
    <p class="bhead__eyebrow t-eyebrow"><span>SARKAR parfums</span><span aria-hidden="true">·</span><span class="t-soft">${escapeHtml(brand.byline)}</span></p>
    <div class="bhead__row">
      <h1 class="bhead__title" id="bhead-title">Shop all${pitchNote('h1')}</h1>
      <p class="bhead__count"><span class="bhead__n">${SHELF_COUNT}</span><span class="bhead__of">${breakdown.map((l) => `<span class="bhead__ln">${l.map(escapeHtml).join(' · ')}</span>`).join('')}</span></p>
    </div>
    <nav class="bhead__jump" aria-label="Jump to a part of the board"><ul class="bb__chips" role="list">${chips()}</ul></nav>
  </div>
</section>`;
}
