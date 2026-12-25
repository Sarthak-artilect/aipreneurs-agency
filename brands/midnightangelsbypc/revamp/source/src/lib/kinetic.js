// Kinetic chapter words (DESIGN-DIRECTION §4.2): SLEEP sinks in narrow-thin letter by letter, SLAY punches out
// wide-heavy, MATCH steps in pairs. Each word sets ONCE as its chapter arrives, then rests (calm until touched).
// Desktop: plays at ~top 75 % (25 % visible); hover replays once. Phone (< 768 px): plays at 50 % visible, durations
// × 0.8, tap replays. Reduced motion: final axes, no transforms (kineticSet). Decorative: aria-hidden, a real heading
// sits beside each word. Shopify port: assets/kinetic.js + snippets/kinetic-word.liquid.
import { kineticSet, playInView, mm, PIN_MQ, prefersReduced } from './motion.js';

/** The three personalities. Axes stay inside the fixed .kinetic line box (sized to the widest state). */
export const WORDS = {
  // fade: false = letters move by offset only, so a paused or mid-play frame always shows the complete word (≤ 0.9 s).
  SLEEP: { from: { wdth: 50, wght: 100 }, to: { wdth: 50, wght: 200 }, letters: 'each', y: 24, duration: 0.6, stagger: 0.07, fade: false },
  SLAY: { from: { wdth: 100, wght: 500 }, to: { wdth: 150, wght: 900 }, letters: 'none', duration: 0.6, scaleX: 0.92 },
  MATCH: { from: { wdth: 110, wght: 700 }, to: { wdth: 110, wght: 800 }, letters: 'pairs', x: 16, duration: 0.6, stagger: 0.14, fade: false },
};

/** Markup for a chapter word. */
export const kineticWord = (word, cls = '') =>
  `<p class="kinetic kword kword--${word.toLowerCase()}${cls ? ` ${cls}` : ''}" aria-hidden="true" data-kword="${word}" style="--wdth:${WORDS[word].to.wdth};--wght:${WORDS[word].to.wght}">${word}</p>`;

/** Wire one word: desktop and phone variants in one matchMedia block (MOBILE-PARITY §1). */
export function mountKineticWord(el) {
  if (!el) return;
  const cfg = WORDS[el.dataset.kword];
  if (!cfg) return;
  if (prefersReduced()) { kineticSet(el, cfg); return; }
  const variant = (phone) => () => {
    const opts = phone ? { ...cfg, duration: cfg.duration * 0.8, stagger: (cfg.stagger || 0) * 0.8 } : cfg;
    let tl;
    const stop = playInView(el, () => (tl = kineticSet(el, opts)), { threshold: phone ? 0.5 : 0.25, replay: false, tapToReplay: phone, finishOnLeave: true });
    let armed = true;
    const enter = () => { if (armed && !tl.isActive()) { armed = false; tl.restart(); } };
    const leave = () => { armed = true; };
    if (!phone) { el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave); }
    return () => { stop(); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave); };
  };
  mm.add(PIN_MQ, variant(false));
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', variant(true));
}
