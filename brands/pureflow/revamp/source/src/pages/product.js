// Product page: PUREFLOW PRO NASAL STRIPS (DESIGN-DIRECTION §5 Product rows 1–14; the footer is the shell's). Mirrors a
// Shopify templates/product.json. pdp-main (breadcrumb, gallery, buy block) is prerendered into
// products/pureflow-nasal-strips/index.html at build time (vite.config.js); main.js mounts behaviour on it.
// mount() adds the page-level pieces: the step-aware sticky phone bar (P18, S7) that follows the picker, the
// recently-viewed note. The View Transition target (gallery tile 1) is named by an inline pagereveal script in the HTML,
// which runs before this module exists.
import * as main from '../sections/pdp-main/section.js';
import * as highlights from '../sections/pdp-highlights/section.js';
import * as wear from '../sections/pdp-wear/section.js';
import * as narrowest from '../sections/narrowest-point/section.js';
import * as layers from '../sections/pdp-layers/section.js';
import * as forWhom from '../sections/pdp-for-whom/section.js';
import * as details from '../sections/pdp-details/section.js';
import * as reviews from '../sections/pdp-reviews/section.js';
import * as faq from '../sections/pdp-faq/section.js';
import * as pair from '../sections/pdp-pair/section.js';
import * as recent from '../sections/recently-viewed/section.js';
import '../sections/pdp-main/section.css';
import '../sections/pdp-highlights/section.css';
import '../sections/pdp-wear/section.css';
import '../sections/narrowest-point/section.css';
import '../sections/pdp-layers/section.css';
import '../sections/pdp-for-whom/section.css';
import '../sections/pdp-details/section.css';
import '../sections/faq/section.css';
import '../sections/proof/section.css';
import '../sections/pdp-reviews/section.css';
import '../sections/pdp-pair/section.css';
import '../sections/range-rail/section.css'; // .rail-nav buttons (recently viewed, zoom)
import '../sections/recently-viewed/section.css';
import './product.css';
import { escapeHtml, formatPrice } from '../lib/data.js';
import { mountBar } from '../lib/sticky-bar.js';
import { noteViewed } from '../lib/ui.js';

export const sections = [
  main, highlights, wear, narrowest, layers, forWhom, details, reviews, faq, pair,
  { section: recent, data: { page: 'pdp', exclude: main.HANDLE } },
];

/** P18: "Add to bag · ₹[selected]" with the selected colour, pack and plan. Every option has a default, so the label is
 *  never a missing step; it follows the picker on every change (pdp:change, written on change only). */
function bar(q) {
  return `<aside class="sbar sbar--pdp" data-sbar aria-label="Add to bag" aria-hidden="true">
  <span class="seam" aria-hidden="true"></span>
  <div class="sbar__in">
    <p class="sbar__meta"><span data-bar-var>${escapeHtml(q.color)}</span><span data-bar-pack>${escapeHtml(main.shortPack(q.size))}</span></p>
    <button class="btn btn--solid sbar__main" type="button" data-add="${escapeHtml(JSON.stringify(q.payload))}" data-track="pdp_bar_add_to_bag">Add to bag · <span class="t-mono" data-bar-price>${formatPrice(q.total)}</span></button>
  </div>
</aside>`;
}

export function mount(app) {
  noteViewed(main.HANDLE);
  const tpl = document.createElement('template');
  // Drawn from the buy block's CURRENT choice, not the default: pdp-main paints (and fires its first pdp:change) while it
  // mounts, before this listener exists, so a pack or colour tapped before the app started must be read here (★19).
  tpl.innerHTML = bar(main.current()).trim();
  const el = tpl.content.firstElementChild;
  document.body.append(el);
  const add = el.querySelector('[data-add]');
  const v = el.querySelector('[data-bar-var]'), pack = el.querySelector('[data-bar-pack]'), price = el.querySelector('[data-bar-price]');
  const set = (n, t) => { if (n.textContent !== t) n.textContent = t; };
  const fill = (q) => {
    set(v, q.color);
    set(pack, `${main.shortPack(q.size)}${q.qty > 1 ? ` × ${q.qty}` : ''}${q.sub ? ' · subscribe' : ''}`);
    set(price, formatPrice(q.total));
    const k = JSON.stringify(q.payload);
    if (add.dataset.add !== k) add.dataset.add = k;
  };
  fill(main.current());
  app.addEventListener('pdp:change', (e) => fill(e.detail));
  // On whenever the buy block's own button is out of sight (above, or below on a short screen); off over the footer and
  // while a sheet is open, so a phone screen never holds two solid Add to bag buttons.
  mountBar(el, app.querySelector('.pdp__add'), { away: true });

}
