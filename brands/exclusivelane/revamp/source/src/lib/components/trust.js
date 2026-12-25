// Trust next to every ask (CRO-SPEC S3, H2, C5, P10, P12). Shopify port: snippets/trust-strip.liquid.
// Lines come only from lib/brand.js (verbatim short forms with their sources). Styles: .trust etc. in styles/base.css.
//   trustStrip()  home hero (2 × 2 on phones, one row from 768 px), footer: the four facts
//   trustLine()   collection: one line under the chips (three short facts)
//   policyLine()  under every buy button (and the bag): the policy line, its return scope is the rule
//   payMarks()    payment methods as plain marks (no card-brand artwork)
import { escapeHtml } from '../data.js';
import { brand } from '../brand.js';

const mark = '<span class="trust__mark" aria-hidden="true"></span>';

export function trustStrip({ items = brand.trust, cls = '', label = 'Shipping, returns and payment' } = {}) {
  if (!items?.length) return '';
  return `<ul class="trust${cls ? ` ${cls}` : ''}" role="list" aria-label="${escapeHtml(label)}">${items.map((t) =>
    `<li class="trust__i">${mark}<span>${escapeHtml(t.text ?? t)}</span></li>`).join('')}</ul>`;
}

export function trustLine({ items = brand.trustShort, cls = '' } = {}) {
  return `<p class="trust-line${cls ? ` ${cls}` : ''}">${items.map((t) => `<span>${escapeHtml(t)}</span>`).join('<span class="trust-line__dot" aria-hidden="true">·</span>')}</p>`;
}

export const policyLine = (cls = '', text = brand.policyLine) => `<p class="policy-line${cls ? ` ${cls}` : ''}">${escapeHtml(text)}</p>`;

export const payMarks = ({ label = 'We accept' } = {}) =>
  `<ul class="pay-marks" role="list" aria-label="${escapeHtml(label)}">${brand.payment.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`;
