// Shopify port: sections/product-details.liquid (product.description split by metafield blocks; ingredients as a
// metaobject list; certificate file fields once supplied).
// Product §5 row 5 (CRO-SPEC P14; add-ons: ingredients, test and certification evidence beside the claim).
// Verbatim, typos kept: description, USDA and Cleaning Efficacy lines, fragrance notes (products.json description_text);
// the 13-row ingredient table, "Inspired by Nature. Made good with Science." and the MRP / maker block
// (content/products__fragrance-detergents.md). The two claims sit side by side with ONE certificate slot (the listing
// and the report are client questions). Accordions are native <details>; the ingredient table opens by default from
// 1024 px (set at mount, below the fold, so no visible shift). No motion.
import { escapeHtml } from '../../lib/data.js';
import { facts } from '../../lib/pdp.js';

const INGREDIENTS = [ // "Ingredients Derived From Purpose" table, verbatim
  ['Salt', 'Sea salt or rock salt', 'Helps maintain the right thickness of the detergent'],
  ['Coco Amido Propyl Betaine', 'Coconut oil', 'Creates rich foam and makes cleaning gentle and effective'],
  ['Alkyl Polyglycosides', 'Coconut/Palm oil and Corn sugar', 'Plant-based cleaner that removes grease and dirt'],
  ['CAPAO', 'Coconut oil', 'Boosts cleaning power and foam'],
  ['Fatty Alcohol Ethoxylate', 'Coconut/Palm oil', 'Helps remove oily stains and improves cleaning'],
  ['Methyl Ester Sulphonate', 'Palm or Coconut oil', 'Plant-based cleaning ingredient that removes dirt and grease'],
  ['Viscosity builder', 'Palm oil', 'Makes the detergent thicker and more stable'],
  ['Chelating agent', 'Synthetic phosphonate chemistry', 'Helps the detergent work better in hard water'],
  ['Fragrance', 'Essential oils', 'Leaves clothes smelling fresh'],
  ['Preservative', 'Biotech & antimicrobial compounds', 'Keeps the product fresh and protects it from bacteria, yeast, and mold'],
  ['Colour', 'Food-grade color', 'Gives the detergent its blue color'],
  ['Citric Acid', 'Citrus fruits', 'Softens water and helps improve cleaning'],
  ['Protease enzyme', 'Natural enzymes made by fermentation', 'Removes tough protein stains like milk, food, blood, and sweat'],
];
const MRP = ['1 L bottle - Rs. 319', '1 L refill - Rs. 309', '5 L can - Rs. 1499', '200ml bottle - Rs. 169']; // "MRP (inclusive of all taxes):"
const MAKER = 'Manufactured & Marketed by: Be Better Personal Care Private Limted, #336 & #337 Jonabonda Village, Onnalavadi Post, Krishnagiri District, Hosur 635110';

export function render() {
  const f = facts();
  const [rosewood, cypress] = f.notes.split(/(?<=\.)\s+/);
  return `<section class="pdt section" aria-labelledby="pdt-h">
  <div class="container pdt__in">
    <header class="pdt__head" data-reveal>
      <p class="pdt__kicker">Inspired by Nature. Made good with Science.</p>
      <h2 class="t-h2" id="pdt-h">what's inside, and the proof</h2>
      <p class="pdt__why">${escapeHtml(f.why)}</p>
    </header>
    <div class="pdt__proof" data-reveal-group="90">
      <article class="pdt__claim" data-reveal><p class="pdt__ck">USDA Certified</p><p class="pdt__big">72%</p><p>${escapeHtml(f.usda)}</p></article>
      <article class="pdt__claim" data-reveal><p class="pdt__ck">Cleaning Efficacy</p><p class="pdt__big">Bureau Veritas</p><p>${escapeHtml(f.efficacy)}</p></article>
      <p class="pdt__cert"><span class="needs-input">[USDA listing and Bureau Veritas report — needs client input]</span></p>
    </div>
    <div class="pdt__acc">
      <details class="pdt__d" data-ingredients>
        <summary class="pdt__s">ingredients <span class="pdt__n">13</span></summary>
        <div class="pdt__tw"><table class="pdt__t">
          <caption class="visually-hidden">Ingredients of the Fragrance Liquid Laundry Detergent, what each is derived from, and its purpose</caption>
          <thead><tr><th scope="col">Ingredients</th><th scope="col">Derived From</th><th scope="col">Purpose</th></tr></thead>
          <tbody>${INGREDIENTS.map(([a, b, c]) => `<tr><th scope="row">${escapeHtml(a)}</th><td>${escapeHtml(b)}</td><td>${escapeHtml(c)}</td></tr>`).join('')}</tbody>
        </table></div>
      </details>
      <details class="pdt__d">
        <summary class="pdt__s">fragrance notes</summary>
        <div class="pdt__b"><p>${escapeHtml(rosewood)}</p><p>${escapeHtml(cypress || '')}</p></div>
      </details>
      <details class="pdt__d">
        <summary class="pdt__s">MRP and maker</summary>
        <div class="pdt__b"><p>MRP (inclusive of all taxes):</p><ul>${MRP.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul><p>${escapeHtml(MAKER)}</p></div>
      </details>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  if (matchMedia('(min-width: 1024px)').matches) el.querySelector('[data-ingredients]').open = true;
}
