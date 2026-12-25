// The swipe: Recode's own zig-zag swatch stroke, traced once from Velvet Vibes photo 12 (09 Sunday's swatch,
// source/assets/web/products/recode-velvet-vibes-lip-crayon-1-5-g-12.webp) and recoloured by token.
// Every hand-drawn line on the site comes from here: hero strokes, door labels, card dot → stroke, the collection
// ribbon, the PDP swipe, the bag meter. Draw them with drawStroke() (lib/motion-lite.js).
// Shopify port: snippets/swipe.liquid (same path data).

/** Zig-zag centreline of photo 12 (viewBox 0 0 1160 500): rise, hook back, rise, hook, long feathered tail. */
export const SWIPE_D =
  'M30 470 C120 340 230 200 340 172 C400 158 392 300 336 410 C322 442 362 446 402 404 ' +
  'C482 316 580 176 660 136 C704 116 704 204 692 282 C690 312 722 304 762 272 C882 182 1002 104 1130 40';
export const SWIPE_VIEWBOX = '0 0 1160 500';

/** A low, wide swipe for underlines, meters and the collection ribbon (viewBox 0 0 600 40). */
export const SWIPE_LINE_D = 'M6 30 C60 10 110 8 150 22 C190 36 230 34 280 18 C330 4 380 6 420 22 C460 36 520 30 594 12';
export const SWIPE_LINE_VIEWBOX = '0 0 600 40';

/**
 * Inline SVG swipe. `color` is any CSS colour (defaults to the live --shade). `drawn: false` renders it hidden
 * (dashoffset 1) for a later drawStroke; the default is drawn, so a no-JS page and reduced motion show it whole.
 * `width` is the stroke width in viewBox units (photo 12's stroke is ~110).
 */
export function swipeSvg({ cls = '', color = 'var(--shade)', width = 104, drawn = true, line = false, label = '' } = {}) {
  const d = line ? SWIPE_LINE_D : SWIPE_D;
  const vb = line ? SWIPE_LINE_VIEWBOX : SWIPE_VIEWBOX;
  const w = line ? Math.min(width, 18) : width;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="swipe${cls ? ` ${cls}` : ''}" viewBox="${vb}" preserveAspectRatio="none" ${a11y}>` +
    `<path d="${d}" pathLength="1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ` +
    `style="stroke-dasharray:1;stroke-dashoffset:${drawn ? 0 : 1}" vector-effect="${line ? 'non-scaling-stroke' : 'none'}"/></svg>`;
}

/* ---------- Velvet Vibes shades (products.json variant order) → tokens ---------- */
/** The Moods 01–08 and The Week 09–15, keyed by the variant's leading number. Colours are the §2 tokens. */
export const SHADE_TOKENS = {
  '01': '--m01-cocoa-glaze', '02': '--m02-cherry-chaos', '03': '--m03-bubblegum-blur', '04': '--m04-pink-era',
  '05': '--m05-red-flag', '06': '--m06-berry-byte', '07': '--m07-vintage-crush', '08': '--m08-pastel-pulse',
  '09': '--sun', '10': '--mon', '11': '--tue', '12': '--wed', '13': '--thu', '14': '--fri', '15': '--sat',
};
/** "05 Red Flag Energy" → "var(--m05-red-flag)"; unknown → the brand pink. */
export const shadeVar = (variantTitle = '') => {
  const n = String(variantTitle).match(/^\s*(\d{2})/)?.[1];
  return n && SHADE_TOKENS[n] ? `var(${SHADE_TOKENS[n]})` : 'var(--pink)';
};
/** Weekday crayon cut-outs (public/img/crayons/<day>-{1200,640}.webp, DESIGN-DIRECTION appendix). */
export const WEEK = [
  { n: '09', day: 'Sunday', short: 'SUN', key: 'sun' }, { n: '10', day: 'Monday', short: 'MON', key: 'mon' },
  { n: '11', day: 'Tuesday', short: 'TUE', key: 'tue' }, { n: '12', day: 'Wednesday', short: 'WED', key: 'wed' },
  { n: '13', day: 'Thursday', short: 'THU', key: 'thu' }, { n: '14', day: 'Friday', short: 'FRI', key: 'fri' },
  { n: '15', day: 'Saturday', short: 'SAT', key: 'sat' },
];
