// Shopify port: sections/compare-table.liquid (the same section as home's, with the product template's own blocks).
// Product 7 · COMPARE (CRO P14 support). The product pages' own 7-row table, verbatim (its "Easy on/off" row differs
// from home's: each page quotes its own), with home's segmented control on phones ("Compare with: Orthopedic ·
// Branded · Sports"; one column at a time beside Silwer) and the full table on desktop. Ends on the page's own link
// "Shop the collection" (a link, not a filled button: the sticky bar stays the only filled ask on screen).
// Markup, classes and behaviour are home's compare (sections/compare): its mark() and mount() are reused. Phones show
// the first 4 rows and "See all 7" (page length, fix round 1); desktop and no-JS show all seven.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { COMPARE } from '../../lib/curation.js';
import { PDP_COMPARE } from '../../lib/product-content.js';
import { mark, mount as mountCompare } from '../compare/section.js';

const SHOW = 4; // rows shown on phones before "See all 7" (page length, fix round 1)

export function render() {
  return `<section class="cp cp--pdp section" id="compare" aria-labelledby="cp-h">
  <div class="container">
    <p class="t-eyebrow">Compare</p>
    <h2 class="t-h2 cp__h" id="cp-h">${escapeHtml(PDP_COMPARE.h2)}</h2>
    <div class="cp__seg" role="group" aria-label="Compare Silwer with">
      <span class="cp__seglabel">Compare with:</span>
      ${COMPARE.cols.map((c, i) => `<button class="cp__segb" type="button" aria-pressed="${i === 0}" data-cp-col="${c.key}" aria-controls="cp-table" data-track="product_compare_col" data-track-value="${c.key}">${escapeHtml(c.label)}</button>`).join('')}
    </div>
    <div class="cp__wrap">
      <table class="cp__t" id="cp-table" data-show="${COMPARE.cols[0].key}">
        <caption class="visually-hidden">Silwer compared with orthopedic, branded and sports shoes, as the brand states it</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col" class="cp__si">Silwer</th>${COMPARE.cols.map((c) => `<th scope="col" data-col="${c.key}">${escapeHtml(c.label)}</th>`).join('')}</tr></thead>
        <tbody>
          ${PDP_COMPARE.rows.map((r, i) => `<tr data-reveal${i >= SHOW ? ' data-cp-more' : ''}><th scope="row">${escapeHtml(r[0])}</th><td class="cp__si">${mark(r[1])}</td>${COMPARE.cols.map((c, i) => `<td data-col="${c.key}">${mark(r[i + 2])}</td>`).join('')}</tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
    <button class="btn btn--ghost cp__all" type="button" aria-expanded="false" aria-controls="cp-table" data-cp-all data-track="product_compare_all">See all ${PDP_COMPARE.rows.length}</button>
    <a class="link link--block cp__cta" ${linkAttrs('/collections/all')} data-track="product_compare_shop"><span class="link__t">${escapeHtml(PDP_COMPARE.cta)}</span> <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</section>`;
}

// Phones: the first SHOW rows, then "See all 7" (every row verbatim once expanded); desktop and no-JS: all rows.
export function mount(el) {
  mountCompare(el);
  const all = el.querySelector('[data-cp-all]');
  all.addEventListener('click', () => { el.classList.add('is-all'); all.setAttribute('aria-expanded', 'true'); all.hidden = true; el.querySelector('[data-cp-more] th')?.setAttribute('tabindex', '-1'); el.querySelector('[data-cp-more] th')?.focus(); });
}
