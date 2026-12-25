// Port: components/product/StayRail.tsx (config "more-palm"). Plan row `more-palm` (0.7 screen, starts by screen 3): "Other homes on the Palm",
// 6 priced homes of the same area, this home left out, each with the page's own price line, "See all 12" (every home of the area).
import { escapeHtml, linkAttrs, ext } from '../../lib/data.js';
import { homeRail } from '../../lib/card.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

export function render({ pdp: p }) {
  if (!p.palm.length) return ''; // a home with no area has no area rail
  const live = p.palmSlug ? `/stays/dubai/${p.palmSlug}` : '/stays/dubai';
  const head = p.area === 'Palm Jumeirah' ? 'Other homes on the Palm' : `Other homes in ${p.area}`;
  return `<section class="pdp-rail" data-section="more-palm" aria-labelledby="palm-h">
  <div class="pdp-rail__top"><h2 class="pdp-h2" id="palm-h">${escapeHtml(head)}</h2>
    <a class="pdp-link" ${linkAttrs(live)} data-track="pdp_rail_see_all" data-track-value="palm">See all ${p.palmCount}${ext(live)}</a>${railArrows(head.toLowerCase().replace('other ', ''), 'palm-rail')}</div>
  <div id="palm-rail" data-rail>${homeRail(p.palm, { track: 'pdp_card_open', sizes: '(min-width:1024px) 22vw, 70vw', headingLevel: 3, marker: true })}</div>
</section>`;
}

export function mount(el) { mountRailArrows(el, () => el.querySelector('.rail')); }
