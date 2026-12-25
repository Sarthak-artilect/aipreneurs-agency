// Shopify port: sections/product-recently-viewed.liquid (+ assets/recently-viewed.js) and a help/share block from
// shop settings.
// Product §5 row 9 (CRO-SPEC P19, and "every page ends with a next step"). Recently viewed: products this visitor opened
// or tapped in this session (lib/ui.js readViewed), this product left out, as the same store cards from the header's
// JSON index; the rail stays hidden when empty. Help line verbatim short form (phone, hours, care@), native share
// (copy link where share is missing), and the next step: back to Clothing Care (10) or "shop all 43 products".
// No motion.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ROOM_MENU, SHOP_ALL, shopAllAttrs } from '../../lib/curation.js';
import { storeCard } from '../../lib/components/store-card.js';
import { readViewed, readIndex, toast } from '../../lib/ui.js';
import { HANDLE } from '../../lib/pdp.js';

export function render() {
  const room = ROOM_MENU.find((r) => r.key === 'laundry');
  return `<section class="prc section" aria-labelledby="prc-h">
  <div class="container prc__in">
    <div class="prc__rv" hidden data-rv>
      <h2 class="t-h3 prc__h" id="prc-h">recently viewed</h2>
      <ul class="prc__rail" role="list" data-rv-list></ul>
    </div>
    <div class="prc__next" data-ground="laundry">
      <p class="prc__k">next</p>
      <p class="prc__line">More for the laundry room</p>
      <div class="prc__ctas">
        <a class="btn btn--tonal" ${linkAttrs(room.live)} data-track="pdp_next_room">back to ${escapeHtml(room.label.toLowerCase())} (${room.count})</a>
        <a class="btn btn--ghost" ${shopAllAttrs()} data-track="pdp_next_shop">shop all ${SHOP_ALL.count} products</a>
      </div>
      <p class="prc__help">Questions? <a class="link-underline" href="tel:${brand.contact.tel}">${escapeHtml(brand.helpLine)}</a> · <a class="link-underline" href="mailto:${brand.contact.email}">${escapeHtml(brand.contact.email)}</a></p>
      <button class="btn btn--tonal prc__share" type="button" data-share data-track="pdp_share">share this product</button>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const wrap = el.querySelector('[data-rv]');
  const draw = () => {
    const idx = readIndex();
    const cards = readViewed().filter((h) => h !== HANDLE).map((h) => idx.find((c) => c.handle === h)).filter(Boolean).slice(0, 8);
    if (!cards.length) return;
    wrap.querySelector('[data-rv-list]').innerHTML = cards.map((c) => storeCard(c, { track: 'pdp_recent_add', reveal: false, bar: true })).join('');
    wrap.hidden = false;
  };
  draw();
  addEventListener('pageshow', draw);
  el.querySelector('[data-share]').addEventListener('click', async () => {
    const data = { title: document.title, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); toast('Link copied'); }
    } catch { /* the visitor closed the share sheet */ }
  });
}
