// Shopify port: snippets/proof-line.liquid (founder handle + follower count + press blocks, all theme settings).
// People proof next to every ask (CRO-SPEC ★5): the founder's reach and the press that covered the label.
// Facts: founder name and role (content/home.md Founder's Note), @thatbohogirl 1.8M (content/social-links.md,
// Instagram 2026-11-11, owner-verified), press names and article URLs (content/social-links.md). No logos, no
// quotes beyond the India.com headline, no ratings.
import { brand, escapeHtml } from '../../lib/data.js';

const ext = (href, text, hidden) => `<a class="link-underline" href="${escapeHtml(href)}" target="_blank" rel="noopener">${text} <span aria-hidden="true">↗</span><span class="visually-hidden"> (${hidden})</span></a>`;

/**
 * variant: 'line' (PDP, under the buy/why block) | 'tile' (collection grid interstitial, larger type) | 'bar' (top of a collection).
 * tag: wrapper element ('div' inside lists and forms, 'aside' on its own).
 */
export function render({ variant = 'line', tag = 'aside', sky = null } = {}) {
  const ig = `https://www.instagram.com/${brand.founderHandle}/`;
  const press = brand.press.map((p) => (p.url ? ext(p.url, escapeHtml(p.name), 'opens the article') : escapeHtml(p.name))).join('<span class="proof__sep" aria-hidden="true">·</span>');
  return `<${tag} class="proof proof--${variant}"${sky ? ` data-sky="${sky}"` : ''} aria-label="Founder and press">
  <p class="proof__founder">
    <span class="proof__k mono">Founded by</span>
    <span class="proof__v"><span class="proof__name">${escapeHtml(brand.founder.name)}</span> ${ext(ig, `@${escapeHtml(brand.founderHandle)}`, 'Instagram, opens in a new tab')} <span class="proof__n mono">${escapeHtml(brand.founderFollowers)}</span> <span class="proof__unit">on Instagram</span></span>
  </p>
  <p class="proof__press">
    <span class="proof__k mono">As seen in</span>
    <span class="proof__v">${press}</span>
  </p>
  ${variant === 'tile' && brand.press[1]?.line ? `<p class="proof__quote"><q>${escapeHtml(brand.press[1].line)}</q> <span class="mono">${escapeHtml(brand.press[1].name)}</span></p>` : ''}
</${tag}>`;
}
