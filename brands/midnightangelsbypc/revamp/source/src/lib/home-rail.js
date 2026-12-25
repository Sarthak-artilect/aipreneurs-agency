// Home product rail (CRO H4): store cards in a native scroll-snap rail on phones (one card in the centre opens its print
// window, §4.3 'snap'), arrows from 768 px (lib/rail.js). One card component everywhere (lib/card.js).
// Shopify port: snippets/product-rail.liquid.
import { storeCard } from './card.js';
import { railArrows, mountRailArrows } from './rail.js';
import { escapeHtml } from './data.js';

/** Rail markup. `lead` and `end` are optional extra <li> items (a photo tile, a "See all" tile). */
export function railHtml(id, handles, { label, lead = '', end = '' } = {}) {
  return `<div class="hrail-wrap">
  ${railArrows(escapeHtml(label), id)}
  <ul class="hrail" id="${id}" role="list" data-rail aria-label="${escapeHtml(label)}">
    ${lead}${handles.map((h) => storeCard(h, { track: 'home_card_add', tag: 'li', cls: 'hrail__card' })).join('')}${end}
  </ul>
</div>`;
}

export function mountRail(root) {
  const wrap = root.querySelector('.hrail-wrap');
  if (wrap) mountRailArrows(wrap, () => wrap.querySelector('[data-rail]'));
}
