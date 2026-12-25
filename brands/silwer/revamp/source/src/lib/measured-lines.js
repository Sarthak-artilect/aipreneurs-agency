// MEASURED (DESIGN-DIRECTION §4.6): where each dimension line is drawn on each colour's own side profile, in the
// coordinates of its 1200 × 760 side crop (viewBox 0 0 1200 820: the figure adds a 60 px band of the photo's own
// ground under the crop, y 760–820, for the ground-contact meter). scripts/sides.mjs normalises every colour's -4 photo
// to the same frame (toe tip x 99, heel x 1103), but the five sample shoes do not sit identically (the Ice Blue collar
// is 23 px lower than Ink Blue's, the Lime White tread 15 px lower), so every colour has its own measured features
// below, and every line end was checked by eye on its own photo (audit/measured/<colour>.jpg, drawn by sides.mjs from
// this file).
// How each feature was measured (colour sampled down the column, then looked at):
//   ground   the tread's lower edge mid-sole (x 400–960), above the soft contact shadow (the shadow is darker sage /
//            ember; it is not the sole). §4.6's y 694 / 653 were read with the shadow; corrected here.
//   toe      the toe's underside at x 115 · heel  the heel's underside at x 1080 (toe and heel spring)
//   soleHeel where the upper meets the midsole at x 960 (stack, drop) · soleToe  the same at x 300 (drop)
//   bottom   the sole's lower edge at x 960 (stack) · collar  the collar's highest point (collar height)
//   tab      the pull tab's top, so the collar's extension line passes above it (Active) · back  the heel's back at
//            the sole-top level (where the lower extension starts)
//   upper    the upper's top at x 340 (the drop's number sits above it)
// Active: the collar dimension stands outside the heel at x 1132 with extension lines (slate reads on sage, not on
// the black heel counter). Ease: the pull tab fills x 1040–1115 at the collar's height, so the collar dimension stands
// inside the heel at its highest point (x 985). Kohl Black's black upper meets a black sole: its sole-top values are
// read from the change of texture (suede panel ≈ 80 → sole ≈ 40) and checked against Castle Grey's.
// DOM-free: the section prerenders it; scripts/sides.mjs imports it in Node. Shopify port: a product metafield (JSON).

export const FEATURES = {
  'silwer-active-ink-blue': { series: 'active', file: 'active-side', band: 'rgb(187 207 195)', ground: 660, toe: 573, heel: 611, soleHeel: 503, soleToe: 543, bottom: 658, collar: 216, collarX: 1045, back: 1079, upper: 410 },
  'silwer-active-ice-blue': { series: 'active', file: 'ice-blue-side', band: 'rgb(179 194 185)', ground: 673, toe: 585, heel: 620, soleHeel: 520, soleToe: 566, bottom: 674, collar: 239, collarX: 1040, back: 1059, upper: 434 },
  'silwer-active-lime-white': { series: 'active', file: 'lime-white-side', band: 'rgb(181 199 188)', ground: 675, toe: 583, heel: 614, soleHeel: 523, soleToe: 563, bottom: 675, collar: 270, collarX: 1050, back: 1045, upper: 441 },
  'silwer-ease-castle-grey': { series: 'ease', file: 'castle-grey-side', band: 'rgb(221 82 38)', ground: 674, toe: 614, heel: 647, soleHeel: 539, soleToe: 602, bottom: 672, collar: 281, collarX: 985, upper: 444 },
  'silwer-ease-kohl-black': { series: 'ease', file: 'kohl-black-side', band: 'rgb(221 81 37)', ground: 673, toe: 610, heel: 638, soleHeel: 557, soleToe: 595, bottom: 672, collar: 276, collarX: 985, upper: 434 },
};

/** The lines of one colour. `d`: the solid dimension with end ticks · `dash`: a dashed reference level · `ext`: thin
 *  dashed extension lines · `lead`: a dotted leader to the number · `cap`: the number's centre (desktop). */
export function linesFor(handle) {
  const f = FEATURES[handle];
  if (!f) return null;
  const g = f.ground, cy = g + 40; // bottom numbers sit in the sage / ember strip under the tread
  const tick = (x, y) => `M${x - 12} ${y}H${x + 12}`;
  const collar = f.series === 'active'
    ? { ext: `M${f.collarX + 7} ${f.collar}H1120M${f.back + 9} ${f.soleHeel}H1120`, d: `${tick(1132, f.collar)}M1132 ${f.collar}V${f.soleHeel}${tick(1132, f.soleHeel)}`, lead: `M1132 ${f.collar - 28}V${f.collar}`, cap: [1100, f.collar - 52] } // cap pulled in from 1132: the capsule cleared the stage edge by 0 px at 1366
    : { d: `${tick(985, f.collar)}M985 ${f.collar}V${f.soleHeel}${tick(985, f.soleHeel)}`, lead: `M985 ${f.collar - 25}V${f.collar}`, cap: [985, f.collar - 49] };
  return {
    stack: { d: `${tick(960, f.soleHeel)}M960 ${f.soleHeel}V${f.bottom}${tick(960, f.bottom)}`, lead: `M960 ${f.bottom}V${cy - 22}`, cap: [940, cy] },
    drop: { dash: `M960 ${f.soleHeel}H300`, d: `${tick(300, f.soleHeel)}M300 ${f.soleHeel}V${f.soleToe}${tick(300, f.soleToe)}`, lead: `M300 ${f.upper - 8}V${f.soleHeel}`, cap: [282, f.upper - 32] },
    collar,
    toe: { d: `M99 ${g}H330M115 ${g}V${f.toe}${tick(115, f.toe)}`, cap: [115, cy] },
    heel: { d: `M1040 ${g}H1110M1080 ${g}V${f.heel}${tick(1080, f.heel)}`, cap: [1106, cy] },
    contact: { meter: { x0: 99, x1: 1109, y: 790 }, cap: [604, cy] },
  };
}
