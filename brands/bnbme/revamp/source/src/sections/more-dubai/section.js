// Port: components/product/StayRail.tsx (config "more-dubai"). Plan row `more-dubai` (0.7 screen): "Other homes in Dubai", 6 priced homes of
// 1 bedroom or more from other areas (none repeating more-palm), "See all 56 priced homes", then "Homes you opened" (this visit only,
// hidden when empty: lib/ui.js readViewed, rows from the homes-index.json the build emits). Every page ends with a next step.
import { escapeHtml, linkAttrs, ext, ROOT } from '../../lib/data.js';
import { homeRail } from '../../lib/card.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { readViewed } from '../../lib/ui.js';

export function render({ pdp: p }) {
  return `<section class="pdp-rail" data-section="more-dubai" aria-labelledby="dubai-h" data-handle="${escapeHtml(p.handle)}">
  <div class="pdp-rail__top"><h2 class="pdp-h2" id="dubai-h">Other homes in Dubai</h2>${railArrows('homes in Dubai', 'dubai-rail')}</div>
  <div id="dubai-rail" data-rail>${homeRail(p.dubai, { track: 'pdp_card_open', sizes: '(min-width:1024px) 22vw, 70vw', headingLevel: 3, marker: true })}</div>
  <p class="pdp-rail__more"><a class="pdp-link" ${linkAttrs('/stays/dubai')} data-track="pdp_rail_see_all" data-track-value="dubai">See all ${p.pricedCount} homes with a price${ext('/stays/dubai')}</a></p>
  <div class="pdp-rail__viewed" data-viewed hidden><div class="pdp-rail__top"><h2 class="pdp-h2" id="viewed-h">Homes you opened</h2></div><div data-viewed-rail></div></div>
</section>`;
}

export function mount(el) {
  mountRailArrows(el, () => el.querySelector('#dubai-rail .rail'));
  // "Homes you opened": only homes opened in this visit (session), never this one
  const mine = el.dataset.handle;
  const list = readViewed().filter((h) => h !== mine).slice(0, 6);
  if (!list.length) return;
  fetch(`${ROOT}homes-index.json`).then((r) => r.json()).then((rows) => {
    const by = new Map(rows.map((r) => [r.h, r]));
    const picked = list.map((h) => by.get(h)).filter(Boolean);
    if (!picked.length) return;
    const box = el.querySelector('[data-viewed]');
    box.querySelector('[data-viewed-rail]').innerHTML = homeRail(picked, { track: 'pdp_card_open', sizes: '(min-width:1024px) 22vw, 70vw' });
    box.hidden = false;
  }).catch(() => {});
}
