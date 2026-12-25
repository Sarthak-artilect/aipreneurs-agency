// Shopify port: sections/trust-strip.liquid (icon + heading + text blocks). Reusable on every page:
// render({ keys, compact, sky }) picks a subset of lib/data.js `trust` (verbatim-sourced, sources noted there).
import { trust, escapeHtml } from '../../lib/data.js';

// Thin line glyphs drawn in the metal colour (graphics, so the approved gold stays).
const ICON = {
  ship: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
  dispatch: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  repair: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  hand: '<path d="M12 3l2.2 5.6L20 9l-4.5 3.8L17 19l-5-3.2L7 19l1.5-6.2L4 9l5.8-.4z"/>',
  pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
};

export function render({ keys, compact = false, sky = null, label = 'Why shop with us' } = {}) {
  const items = keys ? keys.map((k) => trust.find((t) => t.key === k)).filter(Boolean) : trust;
  return `
<section class="trust${compact ? ' trust--compact' : ''}"${sky ? ` data-sky="${sky}"` : ' data-sky-follow'} aria-label="${escapeHtml(label)}">
  <ul class="trust__list container" role="list">
    ${items.map((t) => `<li class="trust__item">
      <svg class="trust__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">${ICON[t.key] || ''}</svg>
      <span class="trust__text"><span class="trust__title">${escapeHtml(t.title)}</span>${compact ? '' : `<span class="trust__sub mono">${escapeHtml(t.sub)}</span>`}</span>
    </li>`).join('')}
  </ul>
</section>`;
}
