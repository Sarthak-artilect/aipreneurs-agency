// Shopify port: sections/compression-legend.liquid (blocks: level, description, best-for; counts from tagged products).
// Collection §5 row 7. Level lines and "Best for:" lines verbatim from the PDP compression modal
// (source/content/products__strapless-butt-lifting-bodysuit.md), via lib/compression.js LEVELS.
// Counts are the products in this collection tagged "Light compression" / "Medium compression" (products.json).
// "High" is never filled: no product is tagged high. Untagged pieces get a visible needs-input tag (client question 11).
// Motion: the meters fill with the shared coral sweep when they enter (lib/motion.js meterFill, §4.6).
import { LEVELS, compressionMeter } from '../../lib/compression.js';
import { productsIn, needsInput, escapeHtml } from '../../lib/data.js';
import { DUPLICATES, compressionOf } from '../../lib/curation.js';

const ITEMS = productsIn('shapewear').filter((p) => !DUPLICATES.includes(p.handle) && p.price_min > 0);
const count = (lvl) => ITEMS.filter((p) => compressionOf(p) === lvl).length;
const untagged = ITEMS.filter((p) => !compressionOf(p)).length;
const TAG = { low: 'Light compression', mid: 'Medium compression' };

function row(l) {
  const n = l.key === 'high' ? 0 : count(l.key);
  const meter = l.key === 'high'
    ? `<div class="cmeter cmeter--lg" role="img" aria-label="Compression scale: High (no piece in this collection)"><span class="cmeter__track" aria-hidden="true"><span class="cmeter__seg"></span><span class="cmeter__seg"></span><span class="cmeter__seg"></span></span></div>`
    : compressionMeter(l.key, { size: 'lg', labels: false });
  return `
  <li class="clegend__row" data-reveal>
    <p class="clegend__level">${l.label}</p>
    ${meter}
    <p class="clegend__line">${escapeHtml(l.line)}</p>
    <p class="clegend__best t-small">Best for: ${escapeHtml(l.best.replace(/^Best for:\s*/, ''))}</p>
    ${n
      ? `<button class="link-underline clegend__go" type="button" data-compression-go="${l.key}">Show the ${n} piece${n === 1 ? '' : 's'} tagged ${TAG[l.key]}</button>`
      : '<p class="clegend__none t-count">No piece in this collection is tagged High.</p>'}
  </li>`;
}

export function render() {
  return `
<section class="clegend section" aria-labelledby="clegend-h">
  <div class="container">
    <header class="section-head">
      <p class="t-eyebrow">Compression scale</p>
      <h2 class="t-h2" id="clegend-h">How firm is it?</h2>
    </header>
    <ol class="clegend__list" role="list" data-reveal-group="120">${LEVELS.map(row).join('')}</ol>
    <p class="clegend__gap t-small">${needsInput(`Compression level for ${untagged} untagged pieces`)}</p>
  </div>
</section>`;
}

export function mount(el) {
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-compression-go]');
    if (!b) return;
    window.dispatchEvent(new CustomEvent('collection:filter', { detail: { name: 'compression', value: b.dataset.compressionGo } }));
  });
}
