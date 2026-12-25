// Markup of the filter bar (prerendered into the collection HTML; no browser-only imports). Logic: ./section.js
import { escapeHtml } from '../../lib/data.js';
import { BANDS, FAMILIES, SHELF_COUNT } from '../../lib/shelf.js';

const chip = (group, key, label, extra = '') =>
  `<button class="fchip" type="button" data-group="${group}" data-key="${key}" aria-pressed="false"${extra}>${label}</button>`;

export const ssrId = 'filter-bar';

export function render() {
  return `<div class="fbar" id="filters" data-ssr="${ssrId}" data-square="light" role="region" aria-label="Filter the collection">
  <div class="fbar__inner container">
    <div class="fbar__rail" id="fbar-rail" role="toolbar" aria-label="Filters">
      <div class="fbar__group" role="group" aria-labelledby="fbar-fam">
        <span class="fbar__lab t-label" id="fbar-fam">Family</span>
        ${FAMILIES.map((f) => chip('fam', f.key, `<span class="pdot" data-piece="${f.key}" aria-hidden="true"></span>${escapeHtml(f.label)}`)).join('')}
      </div>
      <span class="fbar__sep" aria-hidden="true"></span>
      <div class="fbar__group" role="group" aria-labelledby="fbar-price">
        <span class="fbar__lab t-label" id="fbar-price">Price</span>
        ${BANDS.map((b) => chip('band', b.key, escapeHtml(b.label), ` aria-label="${escapeHtml(b.aria)}"`)).join('')}
      </div>
    </div>
    <div class="fbar__end">
      <button class="fbar__more" type="button" data-more aria-controls="fbar-rail" hidden>Price <span aria-hidden="true">→</span><span class="visually-hidden">: more filters</span></button>
      <p class="fbar__count" aria-live="polite"><span data-shown>${SHELF_COUNT}</span><span class="fbar__of"> of ${SHELF_COUNT}</span></p>
      <button class="fbar__clear" type="button" data-clear hidden>Clear</button>
    </div>
  </div>
</div>`;
}

