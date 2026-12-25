// Search (V2-PLAN §3 "Header: search"). A simple name match over the 14 Shop All cards, results as store cards.
// The header prerenders the card data as a JSON index (<script type="application/json" data-search-index>): no
// product data is in the initial JS. Lazy chunk (with the card template), fetched on the first tap of the search
// icon. Platform port: assets/search.js (predictive search would replace the index on a real store).
import { escapeHtml } from './data.js';
import { storeCard } from './components/store-card.js';
import { pressStamps } from './components/stamp.js';
import { stopScroll, startScroll, prefersReduced } from './motion.js';

let root, input, results, status, index = null, opener = null;
const html = document.documentElement;

function build() {
  try { index = JSON.parse(document.querySelector('[data-search-index]')?.textContent || '[]'); } catch { index = []; }
  root = document.createElement('div');
  root.className = 'srch';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Search products');
  root.hidden = true;
  root.innerHTML = `
<div class="srch__scrim" data-srch-close></div>
<div class="srch__panel">
  <form class="srch__bar container" role="search" data-srch-form>
    <svg class="srch__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>
    <input class="srch__in t-mono" type="search" name="q" autocomplete="off" spellcheck="false" placeholder="Search the ${index.length} products" aria-label="Search the ${index.length} products">
    <button class="icon-btn" type="button" data-srch-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close search</span></button>
  </form>
  <p class="srch__status t-mono container" data-srch-status aria-live="polite">Type a product, flavour or size: whey, isolate, plant, yeast, unflavoured, shaker, 500g, 2kg.</p>
  <ul class="cards cards--search container" role="list" data-srch-results></ul>
</div>`;
  document.body.append(root);
  input = root.querySelector('.srch__in');
  results = root.querySelector('[data-srch-results]');
  status = root.querySelector('[data-srch-status]');
  root.querySelectorAll('[data-srch-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-srch-form]').addEventListener('submit', (e) => { e.preventDefault(); run(); });
  input.addEventListener('input', run);
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

const norm = (s) => String(s).toLowerCase().replace(/[()|,]/g, ' ').replace(/\s+/g, ' ').trim();
function run() {
  const q = norm(input.value);
  if (!q) { results.innerHTML = ''; status.textContent = `Type a product, flavour or size. ${index.length} products.`; return; }
  const words = q.split(' ');
  const hit = index.filter((c) => { const hay = norm(`${c.title} ${c.name} ${c.variant} ${c.handle.replace(/-/g, ' ')}`); return words.every((w) => hay.includes(w)); });
  results.innerHTML = hit.map((c) => storeCard(c, { reveal: false, eager: true, track: 'search_card_add' })).join('');
  status.textContent = hit.length ? `${hit.length} of ${index.length} products match “${input.value.trim()}”` : `No product matches “${input.value.trim()}”. Try whey, plant, yeast, isolate or shaker.`;
  pressStamps(results);
}

export function open() {
  if (!root) build();
  if (!root.hidden) return;
  opener = document.activeElement;
  root.hidden = false;
  html.classList.add('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  stopScroll();
  requestAnimationFrame(() => { root.classList.add('is-open'); input.focus(); });
}
export function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 280);
  opener?.focus?.();
}
export const escape = escapeHtml;
