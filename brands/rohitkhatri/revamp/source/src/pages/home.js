// home page: sections in order (DESIGN-DIRECTION §5, STORYBOARD home 1–12). Each entry is a section module.
// The hero is prerendered into index.html (<!--prerender:hero-inking-->); the rest render client-side after it.
// Page-level motion: chapterTint over every [data-tint] (chapters + SHARE's world bands), and the host extras module
// loaded lazily after the first interaction (never under reduced motion; skipped under Save-Data).
import * as heroInking from '../sections/hero-inking/section.js';
import * as chapterRail from '../sections/chapter-rail/section.js';
import * as buildStamp from '../sections/build-stamp/section.js';
import * as learnHype from '../sections/learn-hype/section.js';
import * as shareWorlds from '../sections/share-worlds/section.js';
import * as openTeaser from '../sections/open-teaser/section.js';
import * as beyondUninking from '../sections/beyond-uninking/section.js';
import * as proofRow from '../sections/proof-row/section.js';
import * as repeatContact from '../sections/repeat-contact/section.js';
import { chapterTint, prefersReduced } from '../lib/motion.js';

export const sections = [heroInking, chapterRail, buildStamp, learnHype, shareWorlds, openTeaser, beyondUninking, proofRow, repeatContact];

export function mount(app) {
  // The header bar takes the chapter colour discretely at each edge's midpoint (never a per-frame restyle).
  const hdr = document.querySelector('.hdr');
  chapterTint([...app.querySelectorAll('[data-tint]')], { onTint: (c) => hdr?.style.setProperty('--hdr-tint', c) });
  // No refresh here: settle() (main.js) re-measures once after fonts + load.
  if (prefersReduced() || navigator.connection?.saveData) return;
  let loaded = false;
  const load = () => {
    if (loaded) return; loaded = true;
    ['pointerdown', 'keydown', 'scroll'].forEach((t) => removeEventListener(t, load));
    import('../lib/host-extras.js').then((m) => m.initHostExtras(app));
  };
  ['pointerdown', 'keydown', 'scroll'].forEach((t) => addEventListener(t, load, { once: true, passive: true }));
  (window.requestIdleCallback || ((f) => setTimeout(f, 2500)))(load, { timeout: 4000 });
}
