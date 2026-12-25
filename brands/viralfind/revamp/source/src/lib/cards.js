// Shared cards: the Reel card (one component for the demo list, the ranking, the connector) and the founder byline.
// Shopify port: snippets/reel-card.liquid, snippets/byline.liquid. Facts come from lib/samples.js (facts/*.json).
import { img, escapeHtml } from './data.js';
import { brand } from './brand.js';
import { coverImg, fmtX, fmtK, times, playTag } from './samples.js';

/** One Reel as a tappable row (or a tile): cover, title, handle, views and "normally gets", the multiple in the lean.
 *  `lit` marks the climbing outlier. The whole card is one button; the section decides what the tap does (data-reel). */
export function reelCard(v, { tile = false, eager = false, lit = false, sizes = tile ? '(min-width: 900px) 200px, 45vw' : '52px', track = 'home_reel_open', pressed, attrs = '' } = {}) {
  const x = `<i class="x${lit ? ' x--lit' : ''}" data-x>${fmtX(v)}</i>`;
  return `<button class="reel${tile ? ' reel--tile' : ''}" type="button" data-reel="${v.id}" data-track="${track}" data-track-value="${v.id}"${pressed != null ? ` aria-pressed="${pressed}"` : ''} ${attrs}>
    <span class="reel__cv">${coverImg(v, { sizes, eager })}${tile ? playTag(v, false) : ''}</span>
    <span class="reel__meta"><span class="reel__t">${escapeHtml(v.title)}</span><span class="reel__h">@${v.handle}</span><span class="reel__n"><b>${fmtK(v.views)}</b> · usually <em>${fmtK(v.usual)}</em></span></span>
    ${x}
  </button>`;
}

/** The founder byline under every ask: his portrait, name and role, his handle as a marked outside link. */
export function byline({ size = 's' } = {}) {
  const f = brand.founder;
  return `<div class="byline"><img class="byline__ava" src="${img(`founder/rohit-portrait${size === 's' ? '-s' : ''}.webp`)}" width="40" height="40" alt="${escapeHtml(f.name)}" decoding="async">
    <p><b>${escapeHtml(f.name)} · ${escapeHtml(f.role)}</b><a href="${brand.founderLink}" data-ext target="_blank" rel="noopener" data-track="home_byline_handle">${escapeHtml(f.handle)}</a></p></div>`;
}
