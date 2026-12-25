// Shopify port: sections/product-details.liquid (collapsible-content blocks: specifications from product metafields,
// description = product.description, care and shipping from shop policies / a page).
// Product #6 (DESIGN-DIRECTION §5; CRO-SPEC P14): accordions, Specifications OPEN by default (the live page keeps them
// collapsed 2.4 screens down). Specifications: the spec block label by label (SKU, art type, material, dimensions in
// inches and cm, spoon, colour, weight, capacity, net quantity, package content, country of origin, "Marketed By …")
// and its NOTE lines (all but the handmade-variation line, which sits once beside the photos and buy block). Description: the description cleaned verbatim from its second sentence (the first names the wood
// "sheesham beach wood" against the spec's "Sheesham Wood": client question 8) and the FEATURES list. Care: the spice-box
// collection's own wood lines (EL-005-058 has none of its own). Shipping & returns: verbatim lines + the one placeholder
// line (delivery time and return window: the live site states two of each). Native <details>: input-driven, 240 ms.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';
import { SPECS, NOTES, DESCRIPTION, FEATURES, FAQ } from '../../lib/pdp.js';

// pages__shipping-returns.md, under its "India" heading, with the money in ₹ (the same line as the FAQ's last answer).
const SHIP_LINE = FAQ[FAQ.length - 1].a[0];

const item = (id, title, body, open = false) => `<details class="acc__item pdt__item" id="${id}"${open ? ' open' : ''}>
      <summary class="acc__q">${escapeHtml(title)}</summary>
      <div class="acc__a">${body}</div>
    </details>`;
const paras = (list) => list.map((t) => `<p>${escapeHtml(t)}</p>`).join('');

export function render() {
  const specs = `<dl class="pdt__specs">${SPECS.map(([k, v]) => `<div class="pdt__row"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}</dl>
        <ul class="pdt__notes" role="list">${NOTES.slice(0, 2).map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>`; // the handmade line (NOTES[2]) is under the buy block / gallery once (fix round 1)
  const desc = `${paras(DESCRIPTION)}<ul class="pdt__feat">${FEATURES.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`;
  const care = `<p class="pdt__from">From the spice-box collection's own questions:</p>${paras(policies.care.wood.map((t, i) => (i === 0 ? `Since these beautiful spice boxes are by exclusive lane and carefully curated with natural wood, ${t}` : `Therefore, the best way to clean a spice box … is by ${t}.`)))}`;
  const ship = `${paras([SHIP_LINE, policies.shipping.lines[2], policies.shipping.lines[3]])}
        <p>You can place a return request if:</p><ul class="pdt__feat">${policies.returns.lines.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
        <p>If you wish to return the product, please inform us and ${escapeHtml(policies.returns.pickup)}.</p>
        <p class="pdt__ask">Delivery time and return window: ${needsInput()}</p>`;
  return `<section class="pdt section" data-section="pdp-details" aria-labelledby="pdt-h">
  <div class="container pdt__in">
    <div class="pdt__head" data-reveal>
      <p class="t-eyebrow">Details</p>
      <h2 id="pdt-h">Specifications and care</h2>
    </div>
    <div class="acc pdt__list">
      ${item('specifications', 'Specifications', specs, true)}
      ${item('description', 'Description', desc)}
      ${item('care', 'Care', care)}
      ${item('shipping', 'Shipping & returns', ship)}
    </div>
  </div>
</section>`;
}
