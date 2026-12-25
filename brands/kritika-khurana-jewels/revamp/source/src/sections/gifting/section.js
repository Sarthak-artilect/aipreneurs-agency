// Shopify port: sections/gift-edit.liquid (price-cap setting, collection = all, sort = price ascending).
// "Gift a piece": the signature-box fact (products__medusa.md, Packaging Information) plus a live filter of
// real prices from products.json. Chips switch the cap; counts are computed, never typed in.
// Gift note / gift wrap options do not exist in source: a visible placeholder.
import { products, brand, formatPrice, needsInput, applySrcset } from '../../lib/data.js';
import { productCard, mountCards } from '../../lib/card.js';

const CAPS = [3000, 2000];
const DEFAULT = 3000;
// One card per title (Lumi is listed twice, in each sky).
const pool = () => {
  const seen = new Set();
  return products.filter((p) => p.available && !seen.has(p.title) && seen.add(p.title)).sort((a, b) => a.price_min - b.price_min);
};
const under = (cap) => pool().filter((p) => p.price_min < cap);

export function render() {
  return `
<section class="gift section" data-sky-follow aria-labelledby="gift-title">
  <div class="container gift__head">
    <div class="gift__intro">
      <p class="eyebrow">Gifting</p>
      <h2 class="h2" id="gift-title">Gift a <span class="italic metal">piece</span></h2>
      <p class="gift__box"><span class="gift__glyph" aria-hidden="true"></span>${brand.giftBox}</p>
      <p class="gift__note mono">Gift note and wrap options ${needsInput('gift note / wrap')}</p>
    </div>
    <div class="gift__chips" role="group" aria-label="Price">
      ${CAPS.map((c) => `<button class="chip gift__chip" type="button" data-cap="${c}" aria-pressed="${c === DEFAULT}">Under ${formatPrice(c)} <span class="mono">${under(c).length}</span></button>`).join('')}
      <span class="gift__arrows"><button class="gift__btn" type="button" data-dir="-1" aria-label="Previous gift pieces"><span aria-hidden="true">←</span></button><button class="gift__btn" type="button" data-dir="1" aria-label="Next gift pieces"><span aria-hidden="true">→</span></button></span>
    </div>
  </div>
  <p class="container gift__count mono" aria-live="polite" data-gift-count></p>
  <ul class="gift__rail" role="list" tabindex="0" aria-label="Gift pieces, scroll sideways" data-gift-rail></ul>
</section>`;
}

export function mount(el) {
  const rail = el.querySelector('[data-gift-rail]');
  const count = el.querySelector('[data-gift-count]');
  const show = (cap) => {
    const items = under(cap);
    // Built in an inert template so srcset is set before any image request.
    const tpl = document.createElement('template');
    tpl.innerHTML = items.map((p) => `<li class="gift__item">${productCard(p, { sizes: '(min-width: 900px) 18vw, 46vw', reveal: false, actions: true })}</li>`).join('');
    applySrcset(tpl.content);
    rail.replaceChildren(tpl.content);
    mountCards(rail);
    count.textContent = `${items.length} pieces under ${formatPrice(cap)}, lowest price first`;
    el.querySelectorAll('.gift__btn').forEach((b) => b.addEventListener('click', () => {
    rail.scrollBy({ left: Number(b.dataset.dir) * rail.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  el.querySelectorAll('[data-cap]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.cap) === cap)));
    rail.scrollLeft = 0;
  };
  el.querySelectorAll('[data-cap]').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.cap))));
  show(DEFAULT);
}
