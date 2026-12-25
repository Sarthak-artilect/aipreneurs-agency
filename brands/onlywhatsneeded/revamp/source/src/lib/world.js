// The two worlds and the pouch worlds (DESIGN-DIRECTION §1, §4.1 "World flip", §4.2 "Pouch worlds").
// <html data-world="shelf|label"> flips the surface scheme; <html data-pack="whey|plant|isolate|yeast|unflavoured">
// picks the pastel (--metal is a registered colour, so the change transitions in CSS: tokens.css + base.css).
// Platform port: assets/world.js (custom component; no Liquid on this store).
import { prefersReduced, IS_BROWSER } from './motion.js';

export const WORLDS = ['shelf', 'label'];
export const PACK_KEYS = ['whey', 'plant', 'isolate', 'yeast', 'unflavoured'];
const PACK_KEY = 'own-pack';
const root = () => document.documentElement;

/** Paper vs pastel for the browser chrome (meta theme-color follows the world). */
function syncThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  meta.content = getComputedStyle(root()).getPropertyValue(root().dataset.world === 'label' ? '--metal' : '--paper').trim() || '#FAFAF5';
}

export const getWorld = () => (IS_BROWSER ? root().dataset.world || 'shelf' : 'shelf');
/** Set the world. Cheap to call every frame: it only writes when the value changes. Fires `world:change`. */
export function setWorld(world) {
  if (!IS_BROWSER || getWorld() === world) return;
  root().dataset.world = world;
  syncThemeColor();
  window.dispatchEvent(new CustomEvent('world:change', { detail: { world } }));
}

export const getPack = () => (IS_BROWSER ? root().dataset.pack || 'whey' : 'whey');
/** Set the pouch world site-wide; remembered for the session so it survives navigation (§3.3). Fires `pack:change`. */
export function setPack(pack, { remember = true } = {}) {
  if (!IS_BROWSER || !PACK_KEYS.includes(pack)) return;
  root().dataset.pack = pack;
  if (remember) try { sessionStorage.setItem(PACK_KEY, pack); } catch {}
  requestAnimationFrame(syncThemeColor);
  window.dispatchEvent(new CustomEvent('pack:change', { detail: { pack } }));
}

/**
 * Boot: restore the pack from the session; under reduced motion load straight into the Label world (§3.1),
 * because the moments that would flip it (the Unfold) render their end state instead.
 * Call once, before sections mount. The inline head script in each page applies the stored pack before first paint.
 */
export function initWorld() {
  if (!IS_BROWSER) return;
  let stored = null;
  try { stored = sessionStorage.getItem(PACK_KEY); } catch {}
  if (stored && PACK_KEYS.includes(stored)) root().dataset.pack = stored;
  else if (!root().dataset.pack) root().dataset.pack = 'whey';
  if (!root().dataset.world) root().dataset.world = 'shelf';
  if (prefersReduced()) root().dataset.world = 'label';
  syncThemeColor();
}

/**
 * Scroll-driven world flip (the KK Eclipse mechanism): call from a ScrollTrigger onUpdate with its progress.
 * Crossing `at` sets Label; going back below it restores Shelf.
 */
export const flipAt = (at = 0.55) => (progress) => setWorld(progress >= at ? 'label' : 'shelf');

/** Inline script for <head>: applies the stored pack before first paint (no flash of the wrong pastel). */
export const HEAD_SCRIPT = `try{var p=sessionStorage.getItem('${PACK_KEY}');if(p&&/^(${PACK_KEYS.join('|')})$/.test(p))document.documentElement.dataset.pack=p;if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.world='label'}catch(e){}`;
