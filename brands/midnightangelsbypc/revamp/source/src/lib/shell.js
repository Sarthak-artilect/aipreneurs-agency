// Shared store-shell markup every page uses (CRO-SPEC S1–S10): the woven-label trust strip, the sticky phone bar,
// the policy line under a buy button. Render functions are DOM-free so sections can prerender them.
// Styles: the "Conversion shell" block in styles/base.css (.trust, .sbar, .policy). Shopify port: snippets/trust-strip.liquid,
// snippets/sticky-bar.liquid, snippets/policy-line.liquid.
import { escapeHtml, formatPrice } from './data.js';
import { brand } from './brand.js';

const bagIcon = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>';
export { bagIcon };

/** Trust strip: woven labels, verbatim facts from brand.trust (H2 under the home hero, C5 under the filters, P10). */
export function trustStrip(lines = brand.trust, { cls = '', label = 'Store promises' } = {}) {
  return `<ul class="trust${cls ? ` ${cls}` : ''}" role="list" aria-label="${escapeHtml(label)}">${lines.map((l) => `<li class="trust__i"><span class="trust__tag">${escapeHtml(typeof l === 'string' ? l : l.text)}</span></li>`).join('')}</ul>`;
}

/** The policy line under a buy button (P10) and in sheets: free prepaid shipping · store-credit returns, then COD. */
export const policyLine = ({ cod = true } = {}) =>
  `<p class="policy t-small"><span>${escapeHtml(brand.policyLine)}</span>${cod ? `<span class="policy__cod"> · ${escapeHtml(brand.codLine)}</span>` : ''}</p>`;

/**
 * Sticky phone bar (S7, lib/sticky-bar.js mountBar shows it). `main` = the solid action (a link or a [data-add]
 * button, with data-track), `side` = optional ghost action. A bag button with the live count sits on the left; it is
 * the fold target (§4.7) when the header is hidden. Phones only (base.css).
 */
export function stickyBar({ main, side = '', label = 'Shop' } = {}) {
  return `<aside class="sbar" data-sbar aria-label="${escapeHtml(label)}" aria-hidden="true">
  <div class="sbar__in${side ? ' sbar__in--split' : ''}">
    <button class="sbar__bag" type="button" data-bag-open data-bag-icon aria-label="Open bag">${bagIcon}<span class="sbar__count t-num" data-bag-count hidden>0</span></button>
    ${side}
    ${main}
  </div>
</aside>`;
}

/** "Shop women's PJs · 77" style label: outcome + count or price (CTA rule). */
export const ctaLabel = (text, { count, price } = {}) =>
  `${escapeHtml(text)}${count != null ? ` · <span class="t-num">${count}</span>` : ''}${price != null ? ` · <span class="t-num">${formatPrice(price)}</span>` : ''}`;
