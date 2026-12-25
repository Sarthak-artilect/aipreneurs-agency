// Shopify port: sections/product-details.liquid (collapsible blocks: Design, Material, Size & fit, Care, What's in the
// box, Other information; text from product metafields).
// Product 6 · DETAILS (CRO P14; footwear size guide, fit, width, care, what's in the box). Native accordions, 48 px+
// rows, 17 px text, verbatim from the product's own page (Design, Material and Other Information; every health-outcome
// clause cut and marked "…", lib/product-content.js). Size & fit shares its content with the
// buy block's size-guide sheet (lib/pdp.js sizeFitHtml): one placeholder line for the cm chart and toe-box width.
// Size & fit is open by default on desktop only (phones: closed; the buy block carries the fit line and the sheet).
// What's in the box is not stated anywhere: a placeholder. #size-guide (the search sheet's "Size guide" quick link)
// opens Size & fit. Motion: none.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { info } from '../../lib/catalogue.js';
import { content, OTHER, CARE } from '../../lib/product-content.js';
import { sizeFitHtml } from '../../lib/pdp.js';

const item = (id, title, body, open = false) => `<details class="dt__i" id="${id}"${open ? ' open' : ''}><summary class="dt__q">${escapeHtml(title)}</summary><div class="dt__a">${body}</div></details>`;

export function render({ handle }) {
  const x = info(handle);
  const c = content(handle);
  return `<section class="dt section" id="details" aria-labelledby="dt-h">
  <div class="container dt__in">
    <div class="dt__head">
      <p class="t-eyebrow">Details</p>
      <h2 class="t-h3 dt__h" id="dt-h">Everything about the ${escapeHtml(x.name)}</h2>
    </div>
    <div class="dt__list">
      ${item('design', 'Design', `<p>${escapeHtml(c.design)}</p>`)}
      ${item('material', 'Material', `<p>${escapeHtml(c.material)}</p>`)}
      ${item('size-guide', 'Size & fit', `<div class="plp-size__in dt__size">${sizeFitHtml(x, c)}</div>`)}
      ${item('care', 'Care', `<p>${escapeHtml(CARE)}</p>`)}
      ${item('in-the-box', "What's in the box", `<p>${needsInput("What's in the box")}</p>`)}
      ${item('other', 'Other information', `<dl class="dt__dl">${OTHER.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}</dl>`)}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // Size & fit: open on desktop (DESIGN-DIRECTION §5 Product 6); closed on phones, where the fit line and the size-guide
  // sheet are already in the buy block (page length, fix round 1). Prerendered closed, so phones never shift.
  if (matchMedia('(min-width: 1024px)').matches) el.querySelector('#size-guide').open = true;
  // #size-guide in the address (search's quick link): open it and bring it into view.
  const open = () => { const d = location.hash && el.querySelector(location.hash); if (d?.tagName === 'DETAILS') { d.open = true; d.scrollIntoView({ block: 'start' }); } };
  open();
  addEventListener('hashchange', open);
}
