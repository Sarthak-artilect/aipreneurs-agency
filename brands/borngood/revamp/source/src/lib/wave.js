// The wave (DESIGN-DIRECTION §2 "The wave", §7): one path traced from the curved two-colour band at the foot of every
// label (products/fragrance-detergents-1.webp). It is the site's only transition shape: hero wash crest, collection
// header foot, bag fill, sticky-bar edge, closing bands and the room wipe. Two identical periods in a 2400 × 120 box,
// so sliding it by -50 % loops seamlessly (the crest "phase shift", only while a scroll or tap drives it).
// Never the logo; never redrawn per section: import WAVE_D / waveSvg() from here.
export const WAVE_W = 2400;
export const WAVE_H = 120;
/** Top edge only (a stroke): gentle rise, crest, trough, twice. */
export const WAVE_EDGE = 'M0 60 C200 14 400 14 600 60 S1000 106 1200 60 S1600 14 1800 60 S2200 106 2400 60';
/** Filled body under the edge (a mask or a fill). */
export const WAVE_D = `${WAVE_EDGE} L2400 120 L0 120 Z`;

/**
 * Inline SVG wave. `fill` and `stroke` take CSS colours or vars ("var(--metal)"); two strokes = the label's two
 * colours (`band` draws a second, thinner edge 14 units below the first, as on the pack).
 */
export function waveSvg({ cls = '', fill = 'currentColor', stroke = '', band = '', strokeWidth = 6, preserve = 'none' } = {}) {
  return `<svg class="wave${cls ? ` ${cls}` : ''}" viewBox="0 0 ${WAVE_W} ${WAVE_H}" preserveAspectRatio="${preserve}" aria-hidden="true" focusable="false">`
    + `<path d="${WAVE_D}" fill="${fill}"/>`
    + (band ? `<path d="${WAVE_EDGE}" transform="translate(0 14)" fill="none" stroke="${band}" stroke-width="${strokeWidth}" vector-effect="non-scaling-stroke"/>` : '')
    + (stroke ? `<path d="${WAVE_EDGE}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" vector-effect="non-scaling-stroke"/>` : '')
    + '</svg>';
}
