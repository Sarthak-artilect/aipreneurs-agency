// Port: components/product/ReserveBar.tsx. DESIGN-DIRECTION §4.6: navy bar, 2 px gold rod on its top edge, "AED 1,688 · 3 nights from 29 Nov" and a gold
// Reserve. Shown once the in-flow Reserve has left the top of the screen (lib/sticky-bar.js mountBar: writes only when the state changes),
// from stay-terms to more-dubai; it sits on the consent bar while that shows, and hides over the footer and while a sheet is open.
// It follows the picked dates: after a change it names them and never shows a price for other nights.
import { escapeHtml } from '../../lib/data.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { addPayload } from '../buy-block/section.js';

export function render({ pdp: p }) {
  const amount = p.price.label.split(' · ')[0];
  return `<aside class="sbar reserve-bar" data-section="reserve-bar" data-sbar aria-label="Reserve this home" aria-hidden="true" data-price="${escapeHtml(p.price.label)}">
  <div class="sbar__in">
    <p class="sbar__price" data-bar-price>${escapeHtml(p.price.label)}</p>
    <button class="btn" type="button" data-add="${escapeHtml(JSON.stringify(addPayload(p)))}" data-track="pdp_bar_reserve" tabindex="-1" data-bar-btn>Reserve</button>
  </div>
</aside>`;
}

export function mount(el) {
  const main = document.querySelector('[data-reserve-main]');
  const btn = el.querySelector('[data-bar-btn]'), price = el.querySelector('[data-bar-price]');
  mountBar(el, main);
  // focusable only while it shows
  new MutationObserver(() => { btn.tabIndex = el.classList.contains('is-on') ? 0 : -1; }).observe(el, { attributes: true, attributeFilter: ['class'] });
  // when the dates change the price text crossfades to the picked dates (160 ms)
  addEventListener('stay:change', (e) => {
    const t = e.detail.changed ? `${e.detail.line} · price on the next step` : el.dataset.price;
    if (price.textContent === t) return;
    price.classList.add('is-swap');
    setTimeout(() => { price.textContent = t; price.classList.remove('is-swap'); }, 160);
  });
}
