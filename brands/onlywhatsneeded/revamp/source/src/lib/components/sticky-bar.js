// Sticky phone bars (V2-PLAN owner decision 4; CRO audit items 1-3). Shopify port: snippets/sticky-bar.liquid.
// Phones only (CSS hides them from 768 px). Hidden until JS shows them (html.js), so no-JS pages never cover content.
//   shopBar(): home / collection, after the hero: "Shop protein →" + "+ 1 kg whey · ₹3,899" (W2: the old "Order the 1 kg
//   whey · ₹3,899" was cut off at 390 px; "Add" is read by screen readers) (adds that pack to
//   the bag and opens the drawer; name and price from products.json). mountShopBar(el, after) shows it once `after`
//   (the hero) has scrolled out above, hides it while the footer is in view.
//   The PDP split bar and the desktop label strip are rendered by sections/pdp-bar (they follow the picker).
// Motion: one 300 ms slide (transform), the same on every device; reduced motion: instant (CSS).
import { escapeHtml, formatPrice, linkAttrs, getProduct, packCut, sizeOf } from '../data.js';

const ORDER_HANDLE = 'whey-protein-2'; // the 1 kg cocoa whey: the pack the home hero and the closing CTA order

/** `page` names the events (home_bar_add / collection_bar_add); `shopHref` overrides the Shop link (on Shop All it
 *  jumps to the filters instead of reloading the page). */
export function shopBar({ page = 'home', shopHref = '' } = {}) {
  const p = getProduct(ORDER_HANDLE);
  if (!p) return '';
  const add = escapeHtml(JSON.stringify({ handle: p.handle, title: p.title, price: p.price_min, size: sizeOf(p.title), img: packCut('hero')?.file || null }));
  return `<aside class="sbar sbar--shop" data-sbar aria-label="Shop">
  <div class="sbar__in">
    <a class="btn btn--ghost sbar__shop" ${shopHref ? `href="${shopHref}"` : linkAttrs('/shop/all')} data-track="${page}_bar_shop">Shop protein <span aria-hidden="true">→</span></a>
    <button class="btn btn--solid sbar__order" type="button" data-add="${add}" data-track="${page}_bar_add"><span aria-hidden="true">+ </span><span class="visually-hidden">Add </span>1 kg whey · ${formatPrice(p.price_min)}</button>
  </div>
</aside>`;
}

/** Show `el` once `after` has scrolled out above the viewport; hide it while `foot` (the footer) is in view. */
export function mountBar(el, after, { foot = document.getElementById('footer-root') } = {}) {
  if (!el || !after || !('IntersectionObserver' in window)) return;
  let footIn = false, raf = 0, state = null;
  const set = () => {
    raf = 0;
    const on = after.getBoundingClientRect().bottom < 0 && !footIn && !document.documentElement.classList.contains('dialog-open');
    if (on === state) return; // write only on change
    state = on;
    el.classList.toggle('is-on', on); el.setAttribute('aria-hidden', String(!on));
  };
  const queue = () => { raf ||= requestAnimationFrame(set); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('dialog:change', queue);
  if (foot) new IntersectionObserver(([e]) => { footIn = e.isIntersecting; queue(); }).observe(foot);
  set();
}
