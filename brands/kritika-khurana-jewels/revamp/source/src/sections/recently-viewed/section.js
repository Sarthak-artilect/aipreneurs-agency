// Shopify port: sections/recently-viewed.liquid (localStorage handles -> Section Rendering API cards).
// Rail of pieces viewed this session (lib/recent.js). Renders nothing visible until there is at least one
// piece (no empty state). render({ exclude }) leaves out e.g. the current product on a PDP.
import { escapeHtml, applySrcset } from '../../lib/data.js';
import { recentProducts } from '../../lib/recent.js';
import { productCard, mountCards } from '../../lib/card.js';

export function render({ exclude = [], title = 'Recently viewed' } = {}) {
  return `
<section class="recent" data-sky-follow aria-labelledby="recent-title" data-exclude="${escapeHtml(exclude.join(','))}" hidden>
  <div class="container recent__head">
    <h2 class="recent__title" id="recent-title">${escapeHtml(title)}</h2>
    <p class="recent__note mono">This session</p>
  </div>
  <ul class="recent__rail" role="list" tabindex="0" aria-label="${escapeHtml(title)}, scroll sideways" data-recent-rail></ul>
</section>`;
}

export function mount(el) {
  const rail = el.querySelector('[data-recent-rail]');
  const exclude = (el.dataset.exclude || '').split(',').filter(Boolean);
  const paint = () => {
    const items = recentProducts({ exclude });
    el.hidden = !items.length;
    if (!items.length) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = items.map((p) => `<li class="recent__item">${productCard(p, { sizes: '(min-width: 900px) 18vw, 42vw', reveal: false, actions: true })}</li>`).join('');
    applySrcset(tpl.content);
    rail.replaceChildren(tpl.content);
    mountCards(rail);
  };
  paint();
  // Coming back with the browser's back button restores the page from bfcache: refresh the list.
  addEventListener('pageshow', (e) => e.persisted && paint());
}
