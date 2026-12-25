// Shopify port: sections/product-fit.liquid (compression level from product.tags via snippets/compression-meter.liquid;
// size chart from the product metafield size_chart via snippets/size-chart.liquid).
// Product §5 rows 4–5, signature §4.6 "Compression scale". Every line verbatim from
// source/content/products__strapless-butt-lifting-bodysuit.md: "Compression level: Mid", "Great for: …", the three
// level lines of the compression modal (lib/compression.js LEVELS), the size chart (lib/sizing.js, 2XL shown as XXL,
// audit P-C7, with a note that it is 2XL on the brand's chart), the "Sizing Tips" line, the FAQ "choose the bigger size" note and the personal-assistance line.
// The full size sheet (lib/sheet.js) opens from the buy panel; this band shows the same chart in the page.
// Motion: the large meter fills Low → Mid with a short coral sweep when it enters (lib/motion.js meterFill);
// the level rows rise in. "High" is never filled. Reduced motion: filled from the start.
import { escapeHtml, linkAttrs, needsInput } from '../../lib/data.js';
import { compressionOf } from '../../lib/curation.js';
import { compressionMeter, LEVELS } from '../../lib/compression.js';
import { sizeChart, SIZE_TIP } from '../../lib/sizing.js';
import { brand } from '../../lib/brand.js';
import { getProduct } from '../../lib/data.js';
import { HANDLE } from '../pdp-main/section.js';

const GREAT_FOR = 'Daily use and special events with flexible shaping.';
const SIZING_TIP = 'Please select your size according to your waist/bust measurement.';
const ASSIST = 'For personal assistance, feel free to share your details with us. Our Underneat crew is excited to help.';

const table = (chart, unit) => `
        <table class="sheet__table pfit__table" data-unit="${unit}"${unit === 'cm' ? ' hidden' : ''}>
          <caption class="visually-hidden">Size chart in ${unit === 'in' ? 'inches' : 'centimetres'}</caption>
          <thead><tr><th scope="col">Size</th>${chart.cols.map((x) => `<th scope="col">${escapeHtml(x)}</th>`).join('')}</tr></thead>
          <tbody>${chart[unit === 'in' ? 'inches' : 'cm'].map(([s, ...v]) =>
            `<tr><th scope="row">${escapeHtml(s)}</th>${v.map((x) => `<td>${escapeHtml(x)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;

export function render() {
  const p = getProduct(HANDLE);
  const level = compressionOf(p);
  const name = level ? LEVELS.find((l) => l.key === level).label : null;
  const chart = sizeChart(HANDLE);
  return `
<section class="pfit section" id="fit" aria-labelledby="pfit-h">
  <div class="container pfit__inner">
    <div class="pfit__comp">
      <p class="t-eyebrow">Compression</p>
      <h2 class="t-h2 pfit__h" id="pfit-h">${name ? `Compression level: ${escapeHtml(name)}` : 'Compression level'}</h2>
      ${level ? `
      <div class="pfit__meter">${compressionMeter(level, { size: 'lg' })}</div>
      <p class="pfit__great"><strong>Great for:</strong> ${escapeHtml(GREAT_FOR)}</p>` : `<p>${needsInput('Compression level')}</p>`}
      <ol class="pfit__levels" role="list" data-reveal-group="110">
        ${LEVELS.map((l) => `
        <li class="pfit__level${l.key === level ? ' is-current' : ''}" data-reveal>
          <p class="pfit__lname"><span class="t-count">${l.label.toUpperCase()}</span>${l.key === level ? '<span class="pfit__this">This bodysuit</span>' : ''}</p>
          <p>${escapeHtml(l.line)}</p>
          <p class="pfit__best">Best for: ${escapeHtml(l.best)}</p>
        </li>`).join('')}
      </ol>
    </div>

    <div class="pfit__size" data-reveal>
      <div class="pfit__sizehead">
        <div>
          <p class="t-eyebrow">Size</p>
          <h2 class="t-h3 pfit__h3" id="pfit-size-h">Size chart</h2>
        </div>
        ${chart ? `<div class="sheet__units" role="group" aria-label="Units">
          <button class="chip" type="button" aria-pressed="true" data-unit="in">Inches (in)</button>
          <button class="chip" type="button" aria-pressed="false" data-unit="cm">Centimetres (cm)</button>
        </div>` : ''}
      </div>
      ${chart ? `<div class="pfit__tablewrap" role="region" aria-labelledby="pfit-size-h" tabindex="0">${table(chart, 'in')}${table(chart, 'cm')}</div>`
        : `<p>${needsInput('Size chart')}</p>`}
      ${chart ? '<p class="pfit__xxl t-cite">XXL here is 2XL on the brand’s size chart.</p>' : ''}
      <p class="pfit__tip">${escapeHtml(SIZING_TIP)}</p>
      <p class="sheet__tip"><span class="t-count">Note</span> ${escapeHtml(SIZE_TIP)}</p>
      <p class="pfit__assist">${escapeHtml(ASSIST)} <a class="link-underline" href="mailto:${brand.contact.email}">${escapeHtml(brand.contact.email)}</a></p>
      <p class="pfit__links">
        <a class="btn btn--ghost btn--sm" ${linkAttrs('/pages/find-your-fit')}>Find your fit</a>
        <button class="btn btn--ghost btn--sm" type="button" data-size-sheet="${HANDLE}" data-mode="choose" aria-haspopup="dialog">Choose your size</button>
      </p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const btns = [...el.querySelectorAll('[data-unit]')];
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    el.querySelectorAll('.pfit__table').forEach((t) => { t.hidden = t.dataset.unit !== b.dataset.unit; });
  }));
}
