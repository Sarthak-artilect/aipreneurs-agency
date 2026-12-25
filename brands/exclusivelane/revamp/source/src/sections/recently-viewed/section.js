// Shopify port: sections/recently-viewed.liquid (localStorage handles → /products/<handle>.js, or the Search & Discovery
// recommendations API).
// Collection #10 / Product #10 (DESIGN-DIRECTION §5; CRO-SPEC C9, P19): the products this visitor opened in this session
// (lib/ui.js readViewed: the product page notes itself; taps on cards whose page is on the live site are noted too),
// newest first, as compact stall cards with quick add. Hidden while the list is empty; filled after load from the search
// index (fetched only when there is something to show), and refreshed when a card is tapped on this page.
// Data options: { track } (collection_card_add here; pdp_pairs_add on the product page) and { exclude } (a handle left
// out: the product page's own, so the rail never shows the page you are on).
import { escapeHtml } from '../../lib/data.js';
import { readViewed, readIndex } from '../../lib/ui.js';
import { stallCard, fromIndex } from '../../lib/components/stall-card.js';
import { whenIdle } from '../../lib/motion.js';

export function render({ track = 'collection_card_add', exclude = '' } = {}) {
  return `<div class="rv" data-section="recently-viewed" data-rv-track="${escapeHtml(track)}"${exclude ? ` data-rv-exclude="${escapeHtml(exclude)}"` : ''}>
  <section class="rv__in section" aria-labelledby="rv-h" hidden data-rv>
    <div class="container"><div class="shead"><p class="t-eyebrow">This visit</p><h2 id="rv-h">Recently viewed</h2></div></div>
    <ul class="rail rail--page rv__rail" role="list" data-rv-list></ul>
  </section>
</div>`;
}

export function mount(el) {
  const box = el.querySelector('[data-rv]');
  const list = el.querySelector('[data-rv-list]');
  const track = el.dataset.rvTrack || '';
  let shown = '';
  const draw = async () => {
    const handles = readViewed().filter((h) => h !== el.dataset.rvExclude);
    if (!handles.length) return;
    const key = handles.join(',');
    if (key === shown) return;
    const rows = await readIndex();
    const byHandle = new Map(rows.map((r) => [r.h, r]));
    const items = handles.map((h) => byHandle.get(h)).filter(Boolean).slice(0, 8);
    if (!items.length) return;
    shown = key;
    list.innerHTML = items.map((r) => stallCard(fromIndex(r), { variant: 'row', track })).join('');
    box.hidden = false;
  };
  whenIdle(draw, 2500);
  // A tap on a card whose page is on the live site is noted as viewed (lib/ui.js): show it here straight away.
  document.addEventListener('click', (e) => { if (e.target.closest('a[data-unbuilt*="/products/"]')) setTimeout(draw, 0); });
}
