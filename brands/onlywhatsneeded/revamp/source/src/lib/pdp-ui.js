// Small render helpers shared by the product sections (DOM-free). Platform port: snippets/pdp-head.liquid.
import { escapeHtml } from './data.js';
import { lines } from './chapter.js';

/** Section head: mono eyebrow + H2 that widens on entry (§4.3). `title` lines are verbatim section titles. */
export const pdpHead = (id, eyebrow, titleLines, { sub = '', tail = '' } = {}) => `<header class="phead">
  <p class="phead__e t-eyebrow"><span class="t-num">${escapeHtml(eyebrow)}</span></p>
  <h2 class="phead__h t-display" id="${id}" data-reveal="widen">${lines(titleLines, tail)}</h2>
  ${sub ? `<p class="phead__sub">${sub}</p>` : ''}
</header>`;

/** A verbatim title split into nowrap display lines of at most `max` characters (whole words), so the kinetic
 *  width lines (§4.3) never overflow 390 px. Joined back with spaces, the lines equal the title. */
export function titleLines(title, max = 13) {
  const out = [];
  for (const w of title.split(' ')) {
    const last = out[out.length - 1];
    if (last && (last + ' ' + w).length <= max) out[out.length - 1] = last + ' ' + w; else out.push(w);
  }
  return out;
}

/** Zoomable image (lib/lightbox.js): a button around a responsive <img>; `big` is the large file. */
export const zoomPic = (imgHtml, big, label) =>
  `<button class="zpic" type="button" data-zoom="${big}" aria-label="Zoom: ${escapeHtml(label)}">${imgHtml}<span class="zpic__tag t-mono" aria-hidden="true">Zoom +</span></button>`;
