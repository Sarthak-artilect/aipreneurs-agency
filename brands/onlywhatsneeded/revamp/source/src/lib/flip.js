// Grid reflow on GSAP Flip. Split out of lib/motion.js, and the Flip plugin (about 9 KB gz) is fetched only on the
// first reflow (a filter tap), so it is in no page's initial JS (budget §3.5: JS <= 75 KB gz per page).
// Platform port: assets/flip-reflow.js.
import { gsap, prefersReduced } from './motion.js';

let Flip = null, loading = null;
const loadFlip = () => (loading ??= import('gsap/Flip').then((m) => { Flip = m.Flip; gsap.registerPlugin(Flip); return Flip; }));

/**
 * Grid reflow (filter chips; built for Underneat's outfit chips). `mutate()` changes the DOM (hide/show/reorder items); Flip animates from the old
 * layout to the new one in <= 600 ms. Items that leave fade out, items that arrive fade in.
 * Reduced motion: mutate() only, no animation. The first call waits for the Flip chunk (a few ms, local file); if it
 * fails to load, the grid still changes, without animation.
 */
export function flipReflow(items, mutate, { duration = 0.6, onComplete, inPlace = false } = {}) {
  const targets = typeof items === 'string' ? document.querySelectorAll(items) : items;
  if (prefersReduced()) { mutate(); onComplete?.(); return null; }
  const run = () => {
    if (inPlace) return runInPlace([...targets], mutate, duration, onComplete);
    const state = Flip.getState(targets);
    mutate();
    return Flip.from(state, {
      duration, ease: 'power3.out', absolute: false, nested: true, scale: false,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration, ease: 'power3.out' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: duration * 0.5, ease: 'power1.out' }),
      onComplete,
    });
  };
  if (Flip) return run();
  loadFlip().then(run, () => { mutate(); onComplete?.(); });
  return null;
}

/* In-place reflow (W2 r2, filter taps): only items that are on screen before AND after the change slide (Flip, short);
   every other item that is shown afterwards fades + scales in where it now sits, starting with the re-flow, so nothing
   ever travels in from off-screen. Items that leave are simply hidden. The whole result is final after `duration`. */
function runInPlace(els, mutate, duration, onComplete) {
  const vh = innerHeight;
  const onScreen = (e) => { if (e.hidden || !e.offsetParent) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < vh; };
  gsap.killTweensOf(els);
  gsap.set(els, { clearProps: 'opacity,transform' });
  const near = els.filter(onScreen);
  const was = new Map(near.map((e) => [e, e.getBoundingClientRect()]));
  const state = Flip.getState(near);
  mutate();
  const shown = els.filter((e) => !e.hidden && e.offsetParent);
  // Only a short hop (to a neighbouring slot) slides; a longer move would cross the cards fading in, so it fades too.
  const hop = (e) => { const a = was.get(e), b = e.getBoundingClientRect(); return Math.abs(a.left - b.left) <= b.width * 1.1 && Math.abs(a.top - b.top) <= b.height * 1.1; };
  const stay = shown.filter((e) => was.has(e) && onScreen(e) && hop(e));
  const enter = shown.filter((e) => !stay.includes(e));
  if (enter.length) gsap.fromTo(enter, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration, ease: 'power2.out', clearProps: 'opacity,transform' });
  if (!stay.length) { gsap.delayedCall(duration, () => onComplete?.()); return null; }
  return Flip.from(state, { targets: stay, duration, ease: 'power3.out', absolute: false, scale: false, onComplete });
}
