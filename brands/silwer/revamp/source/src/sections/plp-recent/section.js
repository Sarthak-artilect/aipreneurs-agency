// Shopify port: sections/recently-viewed.liquid (product handles from localStorage, rendered with
// snippets/card-product.liquid through the Section Rendering API).
// Collection 8 · Recently viewed (CRO C9): the pairs this visitor opened or quick-added this session (lib/ui.js
// readViewed, newest first), as the one card component in a snap rail (phones) / a row (desktop). Hidden when empty, so
// a first visit never sees an empty block. Cards: collection_recent_card_sizes / _card_add (design/MEASUREMENT.md).
// Motion: the rail rises once in view (data-reveal); none when hidden.
import { all, info } from '../../lib/catalogue.js';
import { card } from '../../lib/card.js';
import { readViewed } from '../../lib/ui.js';

export function render() {
  return `<section class="plr" id="recently-viewed" aria-labelledby="plr-h" data-plr hidden>
  <div class="container"><h2 class="t-h4 plr__h" id="plr-h">Recently viewed</h2></div>
  <div class="plr__rail" data-plr-rail data-reveal></div>
</section>`;
}

export function mount(el) {
  const known = new Set(all().map((x) => x.handle));
  const list = readViewed().filter((h) => known.has(h)).slice(0, 5);
  if (!list.length) return;
  el.querySelector('[data-plr-rail]').innerHTML = list.map((h) => card(info(h), { track: 'collection_recent', h: 'h3', reveal: false, sizes: '(min-width: 1024px) 18vw, 42vw' })).join('');
  el.hidden = false;
}
