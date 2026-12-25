// Shopify port: sections/compare-table.liquid (blocks: feature + four select settings Yes / No / Partial; column
// labels as settings; a CTA). Home 8 · Compare (CRO H5; PATTERNS §2 rule 7): the home page's own table, verbatim from
// content/home.md (8 rows, "Partial" kept). Phone: Feature + Silwer + one chosen column, picked with a segmented
// control "Compare with: Orthopedic · Branded · Sports" (tap; 48 px; aria-pressed); desktop: the full table. Ends on
// the link "Shop all 5 · from ₹4,299 →" (the lower series price, products.json): a link, not a filled button, so the
// sticky bar stays the only filled pair on screen (CRO ★2). Motion: rows rise in view once.
import { escapeHtml, formatPrice, linkAttrs } from '../../lib/data.js';
import { SERIES } from '../../lib/catalogue.js';
import { COMPARE } from '../../lib/curation.js';

export const mark = (v) => {
  const k = v.toLowerCase();
  const ic = k === 'yes' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    : k === 'no' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  return `<span class="cp__m cp__m--${k}">${ic}<span>${escapeHtml(v)}</span></span>`;
};

export function render() {
  const from = Math.min(SERIES.active.price, SERIES.ease.price);
  return `<section class="cp section" id="compare" aria-labelledby="cp-h">
  <div class="container">
    <p class="t-eyebrow"><span class="num">05</span> · Compare</p>
    <h2 class="t-h2 cp__h" id="cp-h">${escapeHtml(COMPARE.h2)}</h2>
    <div class="cp__seg" role="group" aria-label="Compare Silwer with">
      <span class="cp__seglabel">Compare with:</span>
      ${COMPARE.cols.map((c, i) => `<button class="cp__segb" type="button" aria-pressed="${i === 0}" data-cp-col="${c.key}" aria-controls="cp-table">${escapeHtml(c.label)}</button>`).join('')}
    </div>
    <div class="cp__wrap">
      <table class="cp__t" id="cp-table" data-show="${COMPARE.cols[0].key}">
        <caption class="visually-hidden">Silwer compared with orthopedic, branded and sports shoes, as the brand states it</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col" class="cp__si">Silwer</th>${COMPARE.cols.map((c) => `<th scope="col" data-col="${c.key}">${escapeHtml(c.label)}</th>`).join('')}</tr></thead>
        <tbody>
          ${COMPARE.rows.map((r) => `<tr data-reveal><th scope="row">${escapeHtml(r[0])}</th><td class="cp__si">${mark(r[1])}</td>${COMPARE.cols.map((c, i) => `<td data-col="${c.key}">${mark(r[i + 2])}</td>`).join('')}</tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
    <a class="link link--block cp__cta" ${linkAttrs('/collections/all')} data-track="home_compare_shop"><span class="link__t">Shop all <span class="num">5</span> · from <span class="num">${formatPrice(from)}</span></span> <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</section>`;
}

export function mount(el) {
  const table = el.querySelector('#cp-table');
  el.querySelectorAll('[data-cp-col]').forEach((b) => b.addEventListener('click', () => {
    el.querySelectorAll('[data-cp-col]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    table.dataset.show = b.dataset.cpCol;
  }));
}
