// Shopify port: snippets/predictive-search.liquid (/search/suggest.json?q=&resources[type]=product).
// Search overlay over all 36 products in products.json: matches name, category, sky (Solaris / Luna) and
// the material line. Built pages open in the preview; everything else opens on the live store (new tab, marked).
import {
  products, formatPrice, priceLabel, escapeHtml, productImages, productHref, skyOf, skyName, materialLine, headerLinks, linkAttrs,
} from '../../lib/data.js';
import { stopScroll, startScroll } from '../../lib/motion.js';

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9₹ ]+/g, ' ');
// Search index: title, category (singular + plural), sky, materials.
const INDEX = products.map((p) => {
  const s = skyOf(p);
  const cat = (p.category || '').toLowerCase();
  return { p, words: norm([p.title, cat, `${cat}s`, cat.replace(/s$/, ''), skyName(s), materialLine(p)].join(' ')).split(' ').filter(Boolean) };
});

export function render() {
  const links = headerLinks();
  return `
<dialog class="srch" aria-labelledby="srch-title" data-search>
  <div class="srch__panel container">
    <div class="srch__bar">
      <h2 class="visually-hidden" id="srch-title">Search the collection</h2>
      <label class="visually-hidden" for="srch-q">Search ${products.length} pieces by name, type or metal</label>
      <svg class="srch__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      <input class="srch__input" id="srch-q" type="search" placeholder="Search ${products.length} pieces: Medusa, rings, silver…" autocomplete="off" spellcheck="false" enterkeyhint="search" data-q>
      <button class="srch__close" type="button" data-srch-close aria-label="Close search"><span aria-hidden="true">×</span></button>
    </div>
    <nav class="srch__chips" aria-label="Browse by collection">
      ${links.map((l) => `<a class="chip srch__chip" ${linkAttrs(l.href)}>${escapeHtml(l.label)} <span class="mono">${l.count}</span></a>`).join('')}
    </nav>
    <p class="srch__count mono" role="status" aria-live="polite" data-count></p>
    <ul class="srch__list" role="list" data-results></ul>
  </div>
</dialog>`;
}

function item(p) {
  const im = productImages(p)[0];
  const { href, built } = productHref(p);
  const s = skyOf(p);
  return `<li><a class="srch__item" href="${href}"${built ? '' : ' target="_blank" rel="noopener"'}>
    <span class="srch__thumb">${im ? `<img src="${im.src}" width="${im.width}" height="${im.height}" alt="" sizes="56px" loading="lazy" decoding="async">` : ''}</span>
    <span class="srch__meta">
      <span class="srch__name">${escapeHtml(p.title)}</span>
      <span class="srch__sub mono">${s ? `${skyName(s)} · ` : ''}${escapeHtml(p.category || '')}${materialLine(p) ? ` · ${escapeHtml(materialLine(p))}` : ''}</span>
    </span>
    <span class="srch__price price">${p.available ? priceLabel(p) : `${formatPrice(p.price_min)} · sold out`}</span>
    <span class="srch__go mono" aria-hidden="true">${built ? '→' : '↗'}</span>${built ? '' : '<span class="visually-hidden"> (opens the live store)</span>'}
  </a></li>`;
}

export function mount(el) {
  const input = el.querySelector('[data-q]');
  const list = el.querySelector('[data-results]');
  const count = el.querySelector('[data-count]');
  let opener = null;

  const run = () => {
    const terms = norm(input.value).split(' ').filter(Boolean);
    // Every term must start a word ("ring" finds rings, not earrings).
    const hits = terms.length ? INDEX.filter((x) => terms.every((t) => x.words.some((w) => w.startsWith(t)))).map((x) => x.p) : products;
    list.innerHTML = hits.map(item).join('');
    count.textContent = terms.length
      ? (hits.length ? `${hits.length} ${hits.length === 1 ? 'piece' : 'pieces'} for “${input.value.trim()}”` : `Nothing for “${input.value.trim()}”. Try earrings, rings, gold or silver.`)
      : `All ${products.length} pieces`;
  };
  let t = 0;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 80); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); list.querySelector('a')?.focus(); }
  });
  list.addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const items = [...list.querySelectorAll('a')];
    const i = items.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    (e.key === 'ArrowDown' ? items[i + 1] : items[i - 1] || input)?.focus();
  });

  const open = () => {
    if (el.open) return;
    opener = document.activeElement;
    run();
    el.showModal();
    stopScroll();
    input.focus();
  };
  const close = () => el.open && el.close();
  el.addEventListener('close', () => { startScroll(); if (opener && document.contains(opener)) opener.focus(); });
  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.closest('[data-srch-close]')) return close();
    const a = e.target.closest('a');
    if (a && !a.hasAttribute('data-unbuilt') && a.target !== '_blank') close();
  });
  window.addEventListener('search:open', open);
}
