// Shopify port: snippets/sticky-bar.liquid (phones only). Platform port: custom component.
// Slim sticky bar on home and Shop All (V2-PLAN owner decision 4; CRO audit "Sticky CTA on phone"): "Shop protein →"
// + "Order the 1 kg whey ₹3,899" (adds the pack to the bag and opens the drawer; name and price from products.json).
// Appears once the first section (the hero / the collection header) has scrolled out above; hidden while the footer
// is in view. Phones only (components.css hides it from 768 px). Rendered by lib/components/sticky-bar.js.
import { shopBar, mountBar } from '../../lib/components/sticky-bar.js';

export function render({ page } = {}) {
  // Shop All: "Shop protein" jumps to the filter rail (the page itself), never reloads it.
  return shopBar({ page: page === 'collection' ? 'collection' : 'home', shopHref: page === 'collection' ? '#filters' : '' });
}

export function mount(el) {
  const main = document.getElementById('app');
  // The first section that is not the zero-height chapter index (home) is the hero; on Shop All it is the header band.
  // Home (W3 r1): the hero runway overlaps the page after it, so the bar keys off the trust strip that lands the Unfold.
  const after = main?.querySelector('.tstrip--home') || [...(main?.children || [])].find((s) => s !== el && s.offsetHeight > 120) || main?.firstElementChild;
  mountBar(el, after);
}
