// Shopify port: snippets/sticky-atc.liquid inside sections/main-product.liquid (same product form, mirrored state).
// Product §5 row 10, signature §4.7. Phones and tablets (< 1024 px): once the buy panel's buttons have scrolled above the viewport, a bag
// bar slides up with the price (formatPrice via card data), the selected colour and size, and "Add to bag" (UI only).
// No size yet: the button opens the shared size sheet in "choose" mode (lib/sheet.js); the choice syncs back to the
// buy panel. Hidden again over the footer. Motion: slide up --t-fast; reduced motion: no slide.
import { escapeHtml } from '../../lib/data.js';
import { swatchColour } from '../../lib/curation.js';
import { openSizeSheet } from '../../lib/sheet.js';
import { pdp } from '../pdp-main/section.js';

export function render() {
  return `
<aside class="bagbar" aria-label="Add to bag" data-bagbar inert>
  <div class="bagbar__in">
    <div class="bagbar__info">
      <p class="bagbar__name">${escapeHtml(pdp.name)}</p>
      <p class="bagbar__meta"><span class="t-price">${escapeHtml(pdp.price)}</span>
        <span class="bagbar__sel"><span class="bagbar__dot" data-bb-dot style="--sw:${swatchColour(pdp.state.colour)}"></span><span data-bb-colour>${escapeHtml(pdp.state.colour)}</span> · <span data-bb-size>No size yet</span></span></p>
    </div>
    <button class="btn btn--solid bagbar__btn" type="button" data-bb-add>Choose size</button>
  </div>
</aside>`;
}

export function mount(el) {
  const dot = el.querySelector('[data-bb-dot]');
  const colour = el.querySelector('[data-bb-colour]');
  const size = el.querySelector('[data-bb-size]');
  const btn = el.querySelector('[data-bb-add]');
  const sync = (s) => {
    dot.style.setProperty('--sw', swatchColour(s.colour));
    colour.textContent = s.colour;
    size.textContent = s.soldOut ? 'Sold out' : s.size ? `Size ${s.size}` : 'No size yet';
    btn.textContent = s.soldOut ? 'Sold out' : s.size ? 'Add to bag' : 'Choose size';
    btn.disabled = !!s.soldOut;
  };
  pdp.on(sync);
  sync(pdp.state);
  btn.addEventListener('click', () => {
    if (pdp.state.soldOut) return;
    if (!pdp.add()) openSizeSheet(pdp.handle, 'choose', btn);
  });

  // Show only after the buy panel's buttons have scrolled above the viewport (not while they wait below on load); hide over the footer.
  const actions = document.querySelector('[data-actions]');
  const footer = document.getElementById('footer-root');
  if (!actions || !('IntersectionObserver' in window)) return;
  let past = false, atFooter = false;
  const apply = () => {
    const on = past && !atFooter;
    el.classList.toggle('is-on', on);
    el.inert = !on;
  };
  // Use the newest entry: a fast scroll can queue several for the same element in one callback.
  const last = (list) => list[list.length - 1];
  new IntersectionObserver((list) => {
    const e = last(list);
    past = !e.isIntersecting && e.boundingClientRect.top < 0;
    apply();
  }).observe(actions);
  // A jump (back to top, anchor link) can move the buttons from above to below the viewport without crossing it,
  // so no observer entry fires: re-check from the box on scroll (one rect read per frame).
  let raf = 0;
  addEventListener('scroll', () => {
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      const now = actions.getBoundingClientRect().bottom < 0;
      if (now !== past) { past = now; apply(); }
    });
  }, { passive: true });
  if (footer) new IntersectionObserver((list) => { atFooter = last(list).isIntersecting; apply(); }, { rootMargin: '0px 0px -40px 0px' }).observe(footer);
}
