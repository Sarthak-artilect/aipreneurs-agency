// Shopify port: sections/product-specs.liquid (blocks: label + value, values from product metafields).
// DESIGN-DIRECTION §5 Product #4: board cells "100 ml" · "Made in India" · "Best before 3 years from the manufacturing
// date" (content/products__orion.md: title / Net Content, Legal Information). Concentration and wear are left out here:
// Rank by Rank closes on the full FAQ 1 sentence just above, so repeating them read as padding (critic round 2).
// Labels are interface copy. Not shown (§6): cruelty-free, IFRA, "formulated in", "Eau de Parfum".
// Phones: one column of label / value rows; 3-up from 600. Static.
import './section.css';
import { escapeHtml } from '../../lib/data.js';
import { specs as ALL } from '../../lib/pdp.js';

const SAID_ABOVE = ['Concentration', 'Wear']; // in the Rank by Rank wear sentence
const specs = ALL.filter((s) => !SAID_ABOVE.includes(s.label));

const FILES = ['a', 'b', 'c'];

export function render() {
  return `<section class="spec" data-square="light" data-piece="orion" aria-labelledby="spec-title">
  <div class="container">
    <h2 class="visually-hidden" id="spec-title">Orion at a glance</h2>
    <dl class="spec__grid">
      ${specs.map((s, i) => `<div class="spec__cell${i === specs.length - 1 ? ' spec__cell--wide' : ''}">
        <dt class="spec__lab"><span class="board-label">${FILES[i]}1</span>${escapeHtml(s.label)}</dt>
        <dd class="spec__val">${escapeHtml(s.value)}${s.note ? `<span class="spec__note">${escapeHtml(s.note)}</span>` : ''}</dd>
      </div>`).join('')}
    </dl>
  </div>
</section>`;
}
