// Store-shell markup shared by sections (CRO-SPEC S3–S10): trust strip, policy line, payment marks, WhatsApp help,
// marked live-site links and the home/collection sticky phone bar. DOM-free strings, in the "Wide Open" language.
// Shopify port: snippets/trust-strip.liquid, snippets/policy-line.liquid, snippets/sticky-bar.liquid.
import { brand, waLink } from './brand.js';
import { escapeHtml, linkAttrs, route, formatPrice } from './data.js';
import { cardData } from './catalogue.js';

/** Keep number ranges ("1–2", "2–10") on one line. */
export const nowrapRanges = (html) => html.replace(/(\d+–\d+)/g, '<span class="nw">$1</span>');

/** Trust strip (H2, C5, under the PDP button): mono readouts on wall white, 2 × 2 on phones. `lines` = brand.trust.
 *  Each item's text sits in one <span>: .trust__i is a flex box, and loose text + the .nw span would not wrap. */
export const trustStrip = ({ lines = brand.trust, cls = '', label = 'Shipping, returns and payment' } = {}) =>
  `<ul class="trust${cls ? ` ${cls}` : ''}" role="list" aria-label="${escapeHtml(label)}">${lines.map((l) => `<li class="trust__i${(l.text || l) === brand.payment ? ' trust__i--pay' : ''}"><span>${nowrapRanges(escapeHtml(l.text || l))}</span></li>`).join('')}</ul>`;

/** The policy line under every buy button and in the bag (P10). */
export const policyLine = (cls = '') => `<p class="policy-line${cls ? ` ${cls}` : ''}">${escapeHtml(brand.bagNote)}</p>`;

/** Payment marks as text marks (no logo files in source/). */
export const paymentMarks = (cls = '') =>
  `<ul class="paymarks${cls ? ` ${cls}` : ''}" role="list" aria-label="Payment methods">${brand.paymentMarks.map((m) => `<li class="paymark">${escapeHtml(m)}</li>`).join('')}</ul>`;

/** WhatsApp help link (S5): prefilled message, "chat only, no calls", tracked. */
export const whatsappLink = ({ track, label = `WhatsApp ${brand.contact.whatsapp}`, msg, cls = 'link-arrow' } = {}) =>
  `<a class="${cls}" href="${escapeHtml(waLink(msg))}" target="_blank" rel="noopener"${track ? ` data-track="${escapeHtml(track)}"` : ''}>${escapeHtml(label)}<span class="visually-hidden"> (opens WhatsApp; ${escapeHtml(brand.contact.whatsappNote)})</span></a>`;

/** The "↗" mark (and its screen-reader words) on a link to a page that is not part of the preview (S10). */
export const LIVE_MARK = '<span class="live-mark" aria-hidden="true">↗</span><span class="visually-hidden"> (live site, not in this preview)</span>';

/** Link to a live-site path: the preview page when built, else marked "↗" before the tap (toast on tap, S10). */
export function liveLink(livePath, label, cls = '') {
  const built = route(livePath) !== null;
  return `<a class="${cls}" ${linkAttrs(livePath)}>${escapeHtml(label)}${built ? '' : LIVE_MARK}</a>`;
}

/**
 * Sticky phone bar for home and collection (S7): "Find yours" (secondary) + ink "Pro strips · from ₹749" (the short
 * label fits the pill at 360 without truncation; the link goes to the product page).
 * Mount with mountBar(el, afterEl) from lib/sticky-bar.js. Events: <page>_bar_shop, <page>_bar_finder.
 */
export function shopBar(page = 'home') {
  const pro = cardData('pureflow-nasal-strips');
  return `<aside class="sbar" data-sbar aria-label="Shop" aria-hidden="true">
  <span class="seam" aria-hidden="true"></span>
  <div class="sbar__in">
    ${liveLink('/pages/fix-your-breathing-quiz', 'Find yours', 'btn btn--ghost sbar__alt').replace('<a ', `<a data-track="${page}_bar_finder" `)}
    <a class="btn btn--solid sbar__main" ${linkAttrs(pro.live)} data-track="${page}_bar_shop">Pro strips · <span class="t-mono">from ${formatPrice(pro.price)}</span></a>
  </div>
</aside>`;
}
