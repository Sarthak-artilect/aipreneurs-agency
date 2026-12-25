// Shopify port: sections/recently-viewed.liquid (+ assets/recently-viewed.js reading localStorage; cards rendered from
// the Storefront API / product JSON).
// Collection §5 row 8 (CRO-SPEC C9): products this visitor opened or tapped in this session (lib/ui.js readViewed),
// newest first, as the same store cards from the header's JSON index. Hidden when empty: the prerendered section is an
// empty, hidden shell, so it never shows a blank block. Native scroll-snap rail on phones, a row on desktop.
import { storeCard } from '../../lib/components/store-card.js';
import { readViewed, readIndex } from '../../lib/ui.js';

export function render() {
  return `<section class="rv section" aria-labelledby="rv-h" hidden data-rv>
  <div class="container">
    <h2 class="t-h3 rv__h" id="rv-h">recently viewed</h2>
    <ul class="rv__rail" role="list" data-rv-list></ul>
  </div>
</section>`;
}

export function mount(el) {
  const draw = () => {
    const idx = readIndex();
    const cards = readViewed().map((h) => idx.find((c) => c.handle === h)).filter(Boolean).slice(0, 8);
    if (!cards.length) return;
    el.querySelector('[data-rv-list]').innerHTML = cards.map((c) => storeCard(c, { track: 'collection_recent_add', reveal: false, bar: true })).join('');
    el.hidden = false;
  };
  draw();
  // A tap on a product link outside the preview notes it as viewed: refresh the rail when the visitor comes back.
  addEventListener('pageshow', draw);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) draw(); });
  document.addEventListener('click', (e) => { if (e.target.closest('a[data-unbuilt*="/products/"]')) setTimeout(draw, 0); });
}
