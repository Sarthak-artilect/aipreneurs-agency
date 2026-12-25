// The Personalized Pouch as one figure (DESIGN-DIRECTION §1.6, §4.1a, §4.2): the home hero, the hero's name sheet,
// home 04 "Their name", the closing band and (later) the product page's Into the Pouch all print from here.
//   - The cut-out `cutouts/pouch-front-{600,900}.webp` (the name band is blank: cutouts/README.md).
//   - The live name on the band, in navy Nunito 900 (§4.2): the typed name (lib/name.js) or the brand's own placeholder
//     "Your Kid's Name". Markup = lettersHtml (one visually hidden copy + aria-hidden letters), prerendered final.
//   - Optional layers: the zip pull (a separate cut-out that stands above the box: trace zipPull, y0 < 0) and the slit.
// Geometry: `pouch-print-trace.json`, in px of the 900 w file (k = rendered width / 900). Positions are written as
// percentages of the 900 × 589 box, so the figure scales with no script; the name's type size is in container units.
// DOM-free at import (prerendered). Shopify port: snippets/name-pouch.liquid (+ assets/pouch.js for the live print).
import trace from '../../public/img/cutouts/pouch-print-trace.json';
import { img, srcset as srcsetOf, escapeHtml } from './data.js';
import { lettersHtml } from './motion-core.js';
import { NAME_PLACEHOLDER } from './name.js';

export const TRACE = trace;
const [FW, FH] = trace.frame; // 900 × 589
export const POUCH_RATIO = FW / FH;
const px = (v) => `${((v / FW) * 100).toFixed(3)}%`;
const py = (v) => `${((v / FH) * 100).toFixed(3)}%`;

/** Alt text from the product's own words ("Cheerful rainbow design", "Custom name print", "smooth zipper":
 *  content/products__personalized-pouch.md). */
export const POUCH_ALT = 'Personalized Pouch: a fabric zip pouch with a rainbow print and a custom name print';
export const POUCH_SRC = 'cutouts/pouch-front';

/** The band the name prints in (trace nameBand.text), as CSS box values. */
const T = trace.nameBand.text;
const BAND = `left:${px(T.x0)};top:${py(T.y0)};width:${px(T.x1 - T.x0)};height:${py(T.y1 - T.y0)}`;
/** The zip pull's box (it overflows the pouch box upwards). */
const Z = trace.zipPull;
const ZIP = `left:${px(Z.x0)};top:${py(Z.y0)};width:${px(Z.x1 - Z.x0)};height:${py(Z.y1 - Z.y0)}`;
/** The slit: a capsule along the seam, from the slider back to 22 % of the seam's length (§4.1 unzip). */
const [[sx0, sy0], [sx1, sy1]] = trace.seam.line;
export const SEAM = { x0: sx0, y0: sy0, x1: sx1, y1: sy1, angle: Math.atan2(sy1 - sy0, sx1 - sx0) };
const SLIT_X0 = sx0 + 0.22 * (sx1 - sx0);
const SLIT_X1 = Z.slider[0];
const seamY = (x) => sy0 + ((x - sx0) / (sx1 - sx0)) * (sy1 - sy0);
const SLIT = `left:${px(SLIT_X0)};top:${py(seamY((SLIT_X0 + SLIT_X1) / 2))};width:${px(SLIT_X1 - SLIT_X0)};rotate:${((SEAM.angle * 180) / Math.PI).toFixed(2)}deg`;
/** The zip's travel (unzip): from the slider to 22 % of the seam, in px of the 900 w file. */
export const ZIP_TRAVEL = { dx: SLIT_X0 - SLIT_X1, dy: seamY(SLIT_X0) - seamY(SLIT_X1) };
export { seamY };

/**
 * The pouch figure. `name` is printed as is (the hero prerenders the placeholder; the inline opening script swaps in a
 * name typed earlier in the session). `print`: 'wait' marks the hero's name for the timed opening (CSS keeps the letters
 * hidden until the opening script runs, with a 3 s safety). `eager` → the LCP image (fetchpriority high).
 */
export function pouchHtml({ sizes = '(min-width: 1024px) 460px, 330px', eager = false, zip = false, slit = false, cls = '', name = NAME_PLACEHOLDER, print = '', attrs = '', imgAttrs = '' } = {}) {
  const load = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<div class="pouch${cls ? ` ${cls}` : ''}"${attrs ? ` ${attrs}` : ''}>
  <img class="pouch__img" src="${img(`${POUCH_SRC}-600.webp`)}" srcset="${srcsetOf(POUCH_SRC, [600, 900])}" sizes="${sizes}" width="900" height="589" alt="${escapeHtml(POUCH_ALT)}" ${load}${imgAttrs ? ` ${imgAttrs}` : ''}>
  ${slit ? `<span class="pouch__slitw" style="${SLIT}" aria-hidden="true"><span class="pouch__slit" data-slit></span></span>` : ''}
  ${zip ? `<img class="pouch__zip" data-zip src="${img('cutouts/pouch-zip.webp')}" width="101" height="135" alt="" aria-hidden="true" style="${ZIP}" decoding="async">` : ''}
  <span class="pouch__name" data-pouch-name${print ? ` data-print="${print}"` : ''} style="${BAND}">${lettersHtml(name)}</span>
</div>`;
}

/* ---------------------------------------------------------------------------------------------- behaviour (browser) */

/** Fit the printed line to the band: shrink a long name, let a short one grow a little (≤ 1.2, like the brand's own
 *  "AMAY" print). Measured at weight 900 (layout width; an in-flight scale is ignored). Writes only when it changes. */
export function fitName(nameEl) {
  const pl = nameEl?.querySelector('.pl');
  if (!pl) return;
  const avail = nameEl.clientWidth, w = pl.offsetWidth;
  if (!avail || !w) return;
  const placeholder = nameEl.querySelector('.visually-hidden')?.textContent === NAME_PLACEHOLDER;
  const f = placeholder ? 1 : Math.min(1.2, avail / w);
  const v = f.toFixed(3);
  if (nameEl.style.getPropertyValue('--fit') !== v) nameEl.style.setProperty('--fit', v);
}

/**
 * Print `name` on a pouch's band. `puff` (a lib/motion.js puffLetters, passed in so this file stays GSAP-free): the
 * letters from the first changed one onward puff in (§4.2 "On input: the new letter puffs; deleted letters vanish at
 * once"). Without it, the letters are swapped at once. Returns nothing; writes only when the text changes.
 */
export function printName(nameEl, name, { puff = null } = {}) {
  if (!nameEl) return;
  const want = (name || '').trim() ? name : NAME_PLACEHOLDER;
  const have = nameEl.querySelector('.visually-hidden')?.textContent ?? '';
  if (have === want) return;
  let at = 0;
  while (at < have.length && at < want.length && have[at] === want[at]) at++;
  const grew = want !== NAME_PLACEHOLDER && have !== NAME_PLACEHOLDER && want.length > have.length && at === have.length;
  nameEl.innerHTML = lettersHtml(want);
  fitName(nameEl);
  if (puff && grew) {
    const tl = puff(nameEl, { text: want, startAt: at });
    // the letters were width-locked for the puff (px); let them go back to their natural (em) width once it lands
    tl?.eventCallback('onComplete', () => nameEl.querySelectorAll('.pl__c').forEach((c) => { c.style.width = ''; }));
  }
}
