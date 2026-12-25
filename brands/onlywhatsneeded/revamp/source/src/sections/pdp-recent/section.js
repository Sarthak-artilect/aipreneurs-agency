// Shopify port: sections/recently-viewed.liquid (handles from localStorage, cards via snippets/product-card.liquid
// through the products JSON endpoint). Platform port: custom component.
// Recently viewed (V2-PLAN §3 "Share · recently viewed"; CRO audit). Preview-safe: the handles the visitor opened or
// tapped in this session (lib/ui.js noteViewed, sessionStorage); the cards come from the header's JSON index of the 14
// Shop all cards (the same data lib/search.js renders), drawn with the store card component, lazily. Empty until the
// visitor has looked at something else, then it shows (the section is hidden in the server HTML).
import { product } from '../../lib/pdp.js';
import { pdpHead } from '../../lib/pdp-ui.js';
import { readViewed } from '../../lib/ui.js';

export function render() {
  return `
<section class="psec psec--quiet precent" id="recent" aria-labelledby="recent-h" hidden>
  <div class="container">
    ${pdpHead('recent-h', 'Recently viewed', ['You looked at'])}
    <ul class="cards cards--4 precent__grid" role="list" data-recent></ul>
  </div>
</section>`;
}

export async function mount(el) {
  const me = product().handle;
  const handles = readViewed().filter((h) => h !== me).slice(0, 4);
  if (!handles.length) return;
  let index = [];
  try { index = JSON.parse(document.querySelector('[data-search-index]')?.textContent || '[]'); } catch {}
  const cards = handles.map((h) => index.find((c) => c.handle === h)).filter(Boolean);
  if (!cards.length) return;
  const [{ storeCard }, { pressStamps }] = await Promise.all([import('../../lib/components/store-card.js'), import('../../lib/components/stamp.js')]);
  el.querySelector('[data-recent]').innerHTML = cards.map((c) => storeCard(c, { reveal: false })).join('');
  el.hidden = false;
  pressStamps(el);
}
