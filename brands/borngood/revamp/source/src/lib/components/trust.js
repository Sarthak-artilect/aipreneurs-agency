// Trust next to every ask (CRO-SPEC S3, H2, C5, P10). Shopify port: snippets/trust-strip.liquid.
// Lines come only from lib/brand.js (verbatim short forms with their sources). Styles: .trust in styles/base.css.
//   trustStrip()            home: 4 items, 2 × 2 on phones, one row from 768 px, each with a small wave mark
//   trustLine()             collection: one line under the chips (3 short items)
//   policyLine()            under every buy button: "Shipped within 1-2 business days · Free above Rs. 299 · Replacement only if damaged or wrong"
import { escapeHtml } from '../data.js';
import { brand } from '../brand.js';

const mark = '<svg class="trust__mark" viewBox="0 0 24 12" aria-hidden="true" focusable="false"><path d="M1 7 C5 2 9 2 12 6 S19 11 23 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

export function trustStrip({ items = brand.trust, cls = '', label = 'Shipping and returns' } = {}) {
  if (!items?.length) return '';
  return `<ul class="trust${cls ? ` ${cls}` : ''}" role="list" aria-label="${escapeHtml(label)}">${items.map((t) =>
    `<li class="trust__i">${mark}<span>${escapeHtml(t.text ?? t)}</span></li>`).join('')}</ul>`;
}

export function trustLine({ items = brand.trustShort, cls = '' } = {}) {
  return `<p class="trust-line${cls ? ` ${cls}` : ''}">${items.map((t) => `<span>${escapeHtml(t)}</span>`).join('<span class="trust-line__dot" aria-hidden="true">·</span>')}</p>`;
}

export const policyLine = (cls = '') => `<p class="policy-line${cls ? ` ${cls}` : ''}">${escapeHtml(brand.policyLine)}</p>`;
