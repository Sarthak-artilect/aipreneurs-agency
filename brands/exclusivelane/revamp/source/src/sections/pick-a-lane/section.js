// Shopify port: sections/pick-a-lane.liquid (a link list of the four departments + Best-Sellers, with in-stock counts).
// Home #4, second half (DESIGN-DIRECTION §5; CRO-SPEC H3): the wider lanes under the "Pick a lane" grid. The grid itself
// is the hero lane's end frame (sections/hero-lane); this row follows it in normal flow:
// Dining 401 · Lighting 143 · Decor 191 · Garden 70 · Best-Sellers 95 (in-stock counts, computed).
// Motion: a quiet fade up (§4.9). Links outside the preview carry the "↗" mark and toast (S10).
import { escapeHtml, linkAttrs, collectionPath, inStockCount, fmtCount } from '../../lib/data.js';
import { WIDE_LANES } from '../../lib/curation.js';

export function render() {
  const links = WIDE_LANES.map(([handle, label]) =>
    `<li><a class="chip pal__chip" ${linkAttrs(collectionPath(handle))} data-track="home_lane_pick" data-track-value="${escapeHtml(handle)}">${escapeHtml(label)} <span class="chip__n">${fmtCount(inStockCount(handle))}</span></a></li>`).join('');
  return `<section class="pal" data-section="pick-a-lane" aria-label="More lanes">
  <div class="container pal__in" data-reveal>
    <p class="t-eyebrow pal__label">Or take a wider lane</p>
    <ul class="pal__row" role="list">${links}</ul>
  </div>
</section>`;
}
