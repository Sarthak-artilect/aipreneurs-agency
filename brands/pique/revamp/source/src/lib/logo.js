// Pique leaf/blade mark, rebuilt as SVG from brief/pique-brief.png (no vector file exists: source/missing.md).
// [logo: SVG rebuild, client to confirm]. New Leaf (design-options.json "logo"): same shape and hue family, filled with a
// fern -> sprout gradient (#pq-leaf, defined once in index.html) instead of the brief's lime; white rib; wordmark in pine
// ink, Funnel Display 750.
export const LEAF_PATH = 'M3.5 27.5C3.2 15.8 10.6 5.2 28.6 3.6c.4 0 .7.3.7.7C28.4 20.6 19.4 28.4 4.3 28.3a.8.8 0 0 1-.8-.8Z';
export const RIB_PATH = 'M6.5 25.6 24.8 7.4';
/** Leaf mark only. */
export function leafMark({ cls = '', size = 28, title = '' } = {}) {
  return `<svg class="leaf ${cls}" viewBox="0 0 32 32" width="${size}" height="${size}" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"'} focusable="false"><path d="${LEAF_PATH}" fill="url(#pq-leaf)"/><path d="${RIB_PATH}" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity=".75"/></svg>`;
}
/** Small solid leaf glyph (button icon, 16 px). */
export const leafGlyph = `<svg class="btn__leaf" viewBox="0 0 32 32" width="16" height="16" aria-hidden="true" focusable="false"><path d="${LEAF_PATH}"/></svg>`;
/** Mark + wordmark lockup. */
export function logo({ cls = '', size = 26 } = {}) {
  return `<span class="logo ${cls}">${leafMark({ size })}<span class="logo__word">Pique</span></span>`;
}
