// Shopify port: sections/recently-viewed.liquid (+ assets/recently-viewed.js reading localStorage; cards = snippets/card-product).
// CRO C9 "Recently viewed": a rail of the products this visitor opened or tapped in this session (lib/ui.js readViewed).
// Hidden until there is something to show, so a first visit never meets an empty block. Native scroll-snap rail on
// every device (no arrows: lib/rail.js pulls GSAP, which this page does not load). Cards rise in view (initReveals).
import './section.css';
import { getProduct } from '../../lib/data.js';
import { card, mountCards } from '../../lib/card.js';
import { readViewed } from '../../lib/ui.js';
import { initReveals } from '../../lib/motion-lite.js';
import { ITEMS } from '../collection-shelf/markup.js';

// Only products whose photos ship with this preview (the shelf's own products).
const KNOWN = new Set(ITEMS.flatMap((it) => (it.group ? it.group.map((g) => g.handle) : [it.handle])));

export function render() {
  return `<section class="recent section" aria-labelledby="recent-h" hidden>
  <div class="container">
    <h2 class="t-h3" id="recent-h">Recently viewed</h2>
    <div class="recent__rail" data-recent data-reveal-group="90"></div>
  </div>
</section>`;
}

export function mount(el) {
  const list = readViewed().filter((h) => KNOWN.has(h) && getProduct(h)).slice(0, 8);
  if (!list.length) return;
  mountCards();
  el.querySelector('[data-recent]').innerHTML = list.map((h) => card(h, { track: 'collection_recent_add', rating: true, cls: 'recent__card' })).join('');
  el.hidden = false;
  initReveals(el);
}
