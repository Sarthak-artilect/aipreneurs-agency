// Small shared UI helpers. The preview links out to the live site, so there is nothing to intercept here yet.
import { video, escapeHtml } from './data.js';

const ARROW = '<svg class="arrow" viewBox="0 0 22 16" aria-hidden="true"><path d="M0 8h20M13 1l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
export const arrow = () => ARROW;

/** Phone-width media query shared by every loop's <source>s. */
export const PHONE_MEDIA = '(max-width: 767px), (max-aspect-ratio: 9/10)';

/**
 * A 6 s loop: poster <picture> (first frame, lazy) under a muted <video> with native controls and no autoplay.
 * The poster attribute is kept out of the HTML (posters would all load at once); lib/motion loopSolo sets it
 * from data-poster-* only in reduced motion or Save-Data, where the native controls stay.
 * dims: { d: [w, h], p: [w, h] } for the -d / -p encodes in public/video/v4/.
 */
export function loopMedia({ file, alt, label, dims, lazy = true }) {
  const d = (s) => video(`v4/${file}-${s}`);
  return `<picture><source media="${PHONE_MEDIA}" srcset="${d('p.webp')}" width="${dims.p[0]}" height="${dims.p[1]}">`
    + `<img src="${d('d.webp')}" alt="${escapeHtml(alt)}" width="${dims.d[0]}" height="${dims.d[1]}"${lazy ? ' loading="lazy"' : ''} decoding="async"></picture>`
    + `<video muted playsinline preload="none" controls aria-label="${escapeHtml(label)}" data-poster-d="${d('d.webp')}" data-poster-p="${d('p.webp')}">`
    + `<source src="${d('p.mp4')}" type="video/mp4" media="${PHONE_MEDIA}"><source src="${d('d.mp4')}" type="video/mp4"></video>`;
}
