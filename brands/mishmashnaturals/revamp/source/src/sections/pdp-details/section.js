// Shopify port: sections/product-details.liquid (blocks: collapsible rows bound to the product description's sections
// and metafields).
// Product 6 · Details (DESIGN-DIRECTION §5 Product row 6; CRO P14 + beauty add-ons: how to use, safety). Accordions with
// 48 px rows and 17 px text, verbatim from the product's own page (lib/pdp.js):
//   How to use (open by default; per piece + the page's tip) · About (the intro, the "why" and benefit lines that are not
//   a piece's own, the ✅ lines; claims the site never makes are left out whole, lib/product-content.js) · Product info
//   (net quantity, expiry, origin, storage, marketer, manufacturer, as the page labels them) · Safety (the page's Caution
//   line) · Returns (the page's "Return Policy" line + the shipping policy's exchange rule, verbatim).
// Desktop (fix round 1, C8 / D7): the empty left column carries a compact buy card ("Add to bag · ₹1,998" + the policy
// line), so the product can be added again after the sticky buy column ends; phones have the sticky bar instead.
// No motion (native <details>).
import { escapeHtml, keep, liveAttrs, liveMark, img, formatPrice, addPayload } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';
import { policyLine } from '../../lib/shell.js';
import { ratingHtml } from '../../lib/card.js';
import { icon } from '../../lib/icons.js';
import { pdp } from '../../lib/pdp.js';

const line = (it) => `<p>${it.label ? `<strong>${escapeHtml(it.label)}${it.text ? ':' : ''}</strong> ` : ''}${keep(it.text)}</p>`;
const acc = (title, body, open = false) => `<details class="pdt__i"${open ? ' open' : ''}>
      <summary class="pdt__q"><span>${escapeHtml(title)}</span><span class="pdt__chev" aria-hidden="true">${icon.down()}</span></summary>
      <div class="pdt__a">${body}</div>
    </details>`;

export function render({ handle }) {
  const m = pdp(handle);
  const rows = [];
  if (m.how.length) rows.push(acc('How to use', m.how.map(line).join(''), true));
  const about = m.about.filter((it) => it.text || it.label);
  if (about.length) rows.push(acc(m.isPouch ? 'About the pouch' : 'About this product', about.map(line).join('')));
  const facts = [...m.facts, ...m.pouchFacts];
  if (facts.length) rows.push(acc('Product info', `<dl class="pdt__dl">${facts.map((it) => `<div><dt>${escapeHtml(it.label || 'Note')}</dt><dd>${keep(it.text)}</dd></div>`).join('')}</dl>`));
  if (m.caution) rows.push(acc('Safety', `${line(m.caution)}${m.tiles.length ? '<p>We still recommend a patch test for first-time use.</p>' : ''}`));
  rows.push(acc('Returns and exchange', `${m.returns ? line(m.returns) : `<p>${keep(policies.returns.summary)}</p>`}<p>${keep(policies.returns.lines[1])}</p><p>${keep(policies.returns.lines[2])}</p><p><a class="link link--block" ${liveAttrs('/policies/refund-policy')}>Refund policy${liveMark()}</a></p>`));
  return `<section class="pdt section" data-section="details" aria-labelledby="pdt-h">
  <div class="container pdt__in">
    <div class="pdt__left">
      <h2 class="t-h2 pdt__h" id="pdt-h">Details</h2>
      <div class="pdt__buy" data-fly-root>
        <img class="pdt__thumb" data-fly-src src="${img(`${m.x.img}-400.webp`)}" width="400" height="400" alt="" loading="lazy" decoding="async">
        <div class="pdt__bt">
          <p class="pdt__bn t-name">${escapeHtml(m.x.name)}</p>
          <p class="pdt__bm">${m.rating ? `<span class="t-rating">${ratingHtml(m.rating)}</span> · ` : ''}<span class="t-price">${formatPrice(m.x.price)}</span></p>
        </div>
        <button class="btn btn--solid pdt__add" type="button" data-add="${addPayload(m.x, { qty: 1 })}" data-qty-from="#pb-qty" data-track="pdp_details_add">Add to bag · <span class="num">${formatPrice(m.x.price)}</span></button>
        ${policyLine('pdt__policy')}
      </div>
    </div>
    <div class="pdt__list">
    ${rows.join('\n    ')}
    </div>
  </div>
</section>`;
}
