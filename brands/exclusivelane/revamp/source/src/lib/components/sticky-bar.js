// Sticky phone bar markup (CRO-SPEC S7, P18). Behaviour: lib/sticky-bar.js mountBar(). Phones only (hidden ≥ 768 px).
// A dashed cyan lane edge on top; one solid action in the middle; WhatsApp and the bag as 48 px side buttons.
// Nothing floats over it: there is no chat bubble anywhere in the preview (OWNER-BRIEF §5).
//   Home:       stickyBar({ before: barWhatsApp({ track: 'home_bar_whatsapp' }), main: barShop({ label: 'Shop spice boxes · from ₹999', live: '/collections/spice-boxes', track: 'home_bar_shop' }), after: barBag() })
//   Collection: stickyBar({ main: '<button class="btn btn--solid btn--block" data-filter-open …>Filter & sort (20)</button>', after: barBag() })
//   Product:    stickyBar({ main: barAdd({ payload, label: 'Add to bag · ₹999', track: 'pdp_bar_add_to_bag' }), after: barBuy({ track: 'pdp_buy_now' }) })
// Render it inside the page's own section (DOM-free), then mountBar(el.querySelector('[data-sbar]'), heroEl).
// `out` (product page, 2026-11-24): the bar is on whenever that element is OFF the screen, below the fold as well as
// above it (a short phone whose main button sits under the fold has the bar from scroll 0; it steps aside while the
// button is on screen). Without it: on once the element has left the top of the screen.
// `after`: a selector for that element. main.js then mounts the bar in phase 1, before the page's sections land
// (fix round 3, CRO S7); the section's own mountBar() later refines the rule.
// Shopify port: snippets/sticky-bar.liquid.
import { escapeHtml, linkAttrs } from '../data.js';
import { waLink } from '../brand.js';
import { icon } from './icons.js';

export function stickyBar({ main = '', before = '', after = '', label = 'Shop', showAfter = '', out = false } = {}) {
  return `<aside class="sbar" data-sbar${showAfter ? ` data-sbar-after="${escapeHtml(showAfter)}"` : ''}${out ? ' data-sbar-out' : ''} data-section="sticky-bar" aria-label="${escapeHtml(label)}" aria-hidden="true">
  <div class="sbar__in">${before}<div class="sbar__main">${main}</div>${after}</div>
</aside>`;
}

export const barShop = ({ label, live, attrs, track }) =>
  `<a class="btn btn--solid btn--block" ${attrs || linkAttrs(live)} data-track="${escapeHtml(track)}">${escapeHtml(label)}</a>`;

export const barAdd = ({ payload, label, track, aria = '' }) =>
  `<button class="btn btn--solid btn--block" type="button" data-add="${payload}" data-track="${escapeHtml(track)}"${aria ? ` aria-label="${escapeHtml(aria)}"` : ''}>${escapeHtml(label)}</button>`;

export const barBuy = ({ track, label = 'Buy now' }) =>
  `<button class="btn btn--ghost sbar__side" type="button" data-buy-now data-track="${escapeHtml(track)}">${escapeHtml(label)}</button>`;

export const barWhatsApp = ({ track, msg }) =>
  `<a class="icon-btn sbar__side" href="${escapeHtml(waLink(msg))}" target="_blank" rel="noopener" data-track="${escapeHtml(track)}">${icon.whatsapp()}<span class="visually-hidden">WhatsApp us (opens WhatsApp)</span></a>`;

export const barBag = () =>
  `<button class="icon-btn sbar__side" type="button" data-bag-open aria-label="Open bag">${icon.bag()}<span class="hdr__count" data-bag-count hidden></span></button>`;
