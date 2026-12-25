// Split-flap readout (DESIGN-DIRECTION §4.5, §4.7): flapReel + flapCount. Its own module so pages that only need the
// readout (the product page's Seven Stamps) do not load The Unfold or The Colour Code. lib/moments.js re-exports both.
// Platform port: assets/flap.js.
import { gsap, ScrollTrigger, prefersReduced, IS_BROWSER } from './motion.js';

export const motionOK = () => IS_BROWSER && !prefersReduced() && 'IntersectionObserver' in window;

/* =====================================================================================================
   flapCount: split-flap readout (§4.5, §4.7). NEW HELPER, generic for any brand with real numbers.
   ===================================================================================================== */

/**
 * Turn an element's text into split-flap reels. Digits become 0-9 reels; separators (",", "/", "%", "g") stay still.
 * Screen readers get the text through a visually hidden copy that `to()` keeps current.
 * Returns { el, to(value, opts) → timeline, value }.
 */
export function flapReel(el) {
  if (el._flap) return el._flap;
  const final = el.textContent.trim();
  el.textContent = '';
  const sr = Object.assign(document.createElement('span'), { className: 'visually-hidden', textContent: final });
  const face = document.createElement('span');
  face.className = 'flap'; face.setAttribute('aria-hidden', 'true');
  const cols = [...final].map((ch) => {
    const c = document.createElement('span');
    if (/\d/.test(ch)) {
      c.className = 'flap__col';
      c.innerHTML = `<span class="flap__reel">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span>`;
      gsap.set(c.firstChild, { yPercent: -10 * +ch });
      c._digit = +ch;
    } else { c.className = 'flap__sep'; c.textContent = ch; }
    face.append(c);
    return c;
  });
  el.append(sr, face);
  const api = {
    el, value: final,
    /** Roll to `value` (same length and separator positions as the original text). Right-most digit moves first. */
    to(value, { duration = 1.4, stagger = 0.06, instant = false } = {}) {
      const chars = [...String(value)];
      sr.textContent = String(value); api.value = String(value);
      const tl = gsap.timeline();
      const digits = cols.map((c, i) => [c, chars[i]]).filter(([c, ch]) => c._digit !== undefined && /\d/.test(ch || ''));
      digits.reverse().forEach(([c, ch], k) => {
        c._digit = +ch;
        if (instant) gsap.set(c.firstChild, { yPercent: -10 * +ch });
        else tl.to(c.firstChild, { yPercent: -10 * +ch, duration, ease: 'expo.out' }, k * stagger);
      });
      return tl;
    },
  };
  el._flap = api;
  return api;
}

/** Split-flap readout: rolls each digit column up to the number already in el's text. Separators stay still.
 *  Screen readers get the final text. Reduced motion or no IO: untouched. Returns the timeline. */
export function flapCount(el, { duration = 1.4, stagger = 0.06, start = 'top 60%', from = null, onComplete } = {}) {
  if (!el || !motionOK()) return null;
  const final = el.textContent.trim();
  const reel = flapReel(el);
  // The real number stays on screen until the readout is in view (never a row of zeros waiting below the fold); the
  // roll from zero is built and played only when its trigger fires.
  const tl = gsap.timeline({ paused: true });
  if (onComplete) tl.eventCallback('onComplete', onComplete);
  ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => {
    reel.to(from ?? final.replace(/\d/g, '0'), { instant: true });
    tl.add(reel.to(final, { duration, stagger }), 0); // sets the SR copy back to the real number
    tl.play(0);
  } });
  return tl;
}
