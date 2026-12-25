// "Shop all 95 →": the text link beside a section heading or a chapter line. A link to a page in the preview gets the
// arrow; a link to a page that is only on the live site gets the "↗" mark from base.css instead (never both), and a
// toast on tap (S10). DOM-free. Shopify port: snippets/more-link.liquid.
import { escapeHtml, linkAttrs, route } from '../data.js';
import { icon } from './icons.js';

/** @param {{ live: string, label: string, track?: string, value?: string, cls?: string }} o */
export function moreLink({ live, label, track = '', value = '', cls = '' }) {
  const built = route(live) !== null;
  return `<a class="shead__more${cls ? ` ${cls}` : ''}" ${linkAttrs(live)}${track ? ` data-track="${escapeHtml(track)}"` : ''}${value ? ` data-track-value="${escapeHtml(value)}"` : ''}>${escapeHtml(label)}${built ? ` ${icon.arrow()}` : ''}</a>`;
}
