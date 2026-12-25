// The one action as markup (design §2.4, §4.8): a pill with a round arrow chip. Ground (light or navy) comes from the
// nearest [data-ground] ancestor, so a section never passes colours. Every button that asks for something opens the
// same email step ([data-signup]) and carries a data-track name (design/MEASUREMENT.md).
// Shopify port: snippets/button.liquid.
import { escapeHtml } from './data.js';
export const ARROW = '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

/** btn('Get early access', { track: 'home_hero_cta' }) → the filled pill. variant: '', 'outline', 'text'. sm: the 44 px header size.
 *  ask: what the email step names in its strip (default: the label). value / region: what the event carries (plan, region). cover: a Reel id shown in the strip. */
export function btn(label, { track, ask, variant = '', sm = false, block = false, value, region, cover, href, chip = true, attrs = '' } = {}) {
  const cls = ['btn', variant && `btn--${variant}`, sm && 'btn--sm', block && 'btn--block'].filter(Boolean).join(' ');
  const data = [
    track && `data-track="${escapeHtml(track)}"`,
    value && `data-track-value="${escapeHtml(value)}"`,
    region && `data-region-key="${escapeHtml(region)}"`,
    cover && `data-signup-cover="${escapeHtml(cover)}"`,
  ].filter(Boolean).join(' ');
  const inner = `<span>${escapeHtml(label)}</span>${chip && variant !== 'text' ? `<span class="btn__chip">${ARROW}</span>` : ''}`;
  if (href) return `<a class="${cls}" href="${href}" ${data} ${attrs}>${inner}</a>`;
  return `<button class="${cls}" type="button" data-signup="${escapeHtml(ask ?? label)}" ${data} ${attrs}>${inner}</button>`;
}
