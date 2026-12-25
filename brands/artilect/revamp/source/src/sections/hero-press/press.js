// Next port: site/src/lib/press.ts. The press language shared by the load-in (§4.2) and the enquiry bookend (§4.4):
// each letter starts pressed flat on its baseline, presses up past rest (a heavy landing), then settles in one move.
// Animates scaleY on the letters' innermost span (transform-origin at the baseline, set by the caller's CSS).
import { gsap } from '../../lib/motion.js';

/** Returns a paused-able gsap timeline. Letters left to right, `stagger` s apart. Total = (n − 1) × stagger + up + settle. */
export function pressIn(letters, { stagger = 0.045, up = 0.45, settle = 0.2, from = 0.08, peak = 1.04 } = {}) {
  const tl = gsap.timeline();
  letters.forEach((l, i) => {
    tl.add(gsap.timeline()
      .fromTo(l, { scaleY: from }, { scaleY: peak, duration: up, ease: 'power3.out', immediateRender: i === 0 || undefined })
      .to(l, { scaleY: 1, duration: settle, ease: 'power2.inOut' }), i * stagger);
  });
  gsap.set(letters, { scaleY: from });
  return tl;
}

/** Wraps each character of `text` in the three spans the press needs (outer for layout, inner for the press). */
export const pressLetters = (text, cls = 'pl') => [...text].map((ch) => (ch === ' '
  ? `<span class="${cls} ${cls}--sp"> </span>`
  : `<span class="${cls}"><span class="${cls}-i">${ch}</span></span>`)).join('');
