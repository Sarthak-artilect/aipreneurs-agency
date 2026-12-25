// Shopify port: sections/collection-next-step.liquid. Plan row `next-step` (sells, 0.5 screen): the page never ends on the footer.
// "Also in Riyadh": its 2 priced homes (each card prints the home's own page price line; the pages are outside the preview, so the cards are marked),
// then "Homes you opened" (this visit only, hidden when empty; rows come from homes-index.json, fetched only when there is something to show).
import { ROOT } from '../../lib/data.js';
import { homeCard, homeRail } from '../../lib/card.js';
import { readViewed } from '../../lib/ui.js';

export function render({ col }) {
  return `<section class="coll-next" data-section="coll-next" aria-labelledby="next-h">
  <h2 class="coll-next__h" id="next-h">Also in Riyadh</h2>
  <ul class="cards" role="list">${col.riyadh.map((r) => `<li class="cards__i">${homeCard(r, { track: 'collection_card_open', marker: true, freeCancel: true, keepSpec: true })}</li>`).join('')}</ul>
  <div class="coll-next__viewed" data-viewed hidden><h2 class="coll-next__h" id="viewed-h">Homes you opened</h2><div data-viewed-rail></div></div>
</section>`;
}

export function mount(el) {
  const list = readViewed().slice(0, 6);
  if (!list.length) return;
  fetch(`${ROOT}homes-index.json`).then((r) => r.json()).then((rows) => {
    const by = new Map(rows.map((r) => [r.h, r]));
    const picked = list.map((h) => by.get(h)).filter(Boolean);
    if (!picked.length) return;
    const box = el.querySelector('[data-viewed]');
    box.querySelector('[data-viewed-rail]').innerHTML = homeRail(picked, { track: 'collection_card_open', sizes: '(min-width:1024px) 22vw, 70vw', marker: true });
    box.hidden = false;
  }).catch(() => {});
}
