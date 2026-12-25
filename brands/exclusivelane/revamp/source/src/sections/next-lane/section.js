// Shopify port: sections/next-lane.liquid (collection blocks: collection, tint, image; count = in-stock products).
// Collection #9 (DESIGN-DIRECTION §5, §4.3; CRO-SPEC C8): the page never ends in a dead end. The shelves beside the
// spice boxes in the Dining menu (navigation.json "Kitchen Storage"): Jars & Containers 39 · Oil Bottles 4 · Kitchen
// Storage 96 (in-stock counts, computed), each a stall: a bright photo of one of its own pieces over a tinted signboard
// lettered with the store's own collection title. Those pages are on the live site only, so each carries "↗" before
// the tap (S10) and toasts. "Back to all lanes" returns to the home page's lanes.
// Motion §4.3: each board's word widens to mid-screen and narrows as it leaves (axisScrub, peak, 10 steps). Phone: the
// same helper on full-width stalls. Reduced motion / Save-Data: rest width.
import { escapeHtml, linkAttrs, route, collectionPath, collectionTitle, inStockCount, fmtCount, img, srcset } from '../../lib/data.js';
import { NEXT_LANES } from '../../lib/curation.js';
import { moreLink } from '../../lib/components/more-link.js';
import { axisScrub } from '../../lib/motion.js';

// Painted like stacked shop signs: the last word on its own line ("Jars &" / "Containers"). One size for all three boards,
// set by the longest line, "CONTAINERS", so it fills ≤ 92 % of its board at its widest (wdth 125): 7.469 px per px of
// font, measured on the built page (Anek Kinetic 750) → --fit .1232 of the board's content width.
const FIT = 0.1232;
const lines = (title) => { const w = title.split(' '); return w.length > 1 ? [w.slice(0, -1).join(' '), w[w.length - 1]] : w; };

export function render() {
  const tiles = NEXT_LANES.filter((l) => inStockCount(l.handle) > 0).map((l) => {
    const n = inStockCount(l.handle);
    const file = `${l.photo}.webp`;
    const title = collectionTitle(l.handle);
    const live = route(collectionPath(l.handle)) === null;
    return `<li><a class="nl__tile" ${linkAttrs(collectionPath(l.handle))} data-track="collection_next_lane" data-track-value="${escapeHtml(l.handle)}" aria-label="${escapeHtml(`${title}, ${fmtCount(n)} in stock${live ? ' (on the live site)' : ''}`)}">
      <span class="nl__photo"><img src="${img(file, 480)}" srcset="${srcset(file, 1200, { widths: [360, 480, 720] })}" sizes="(min-width: 768px) 30vw, 86vw" width="1200" height="1200" alt="" loading="lazy" decoding="async"></span>
      <span class="board board--${l.tint} nl__board" data-board style="--fit:${FIT}">
        <span class="board__word t-board"><span class="board__text">${lines(title).map(escapeHtml).join('<br>')}</span></span>
        <span class="nl__n">${fmtCount(n)} in stock<span class="live-mark" aria-hidden="true"></span></span>
      </span>
    </a></li>`;
  }).join('');
  return `<section class="nl section" data-section="next-lane" aria-labelledby="nl-h">
  <div class="container">
    <div class="shead" data-reveal>
      <p class="t-eyebrow">Next lane</p>
      <div class="shead__row">
        <h2 id="nl-h">More for the kitchen shelf</h2>
        ${moreLink({ live: '/', label: 'Back to all lanes', track: 'collection_back_lanes' })}
      </div>
    </div>
    <ul class="nl__list" role="list">${tiles}</ul>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelectorAll('.nl__board .board__word').forEach((w) => axisScrub(w, { axes: { wdth: [75, 125] }, peak: true }));
}
