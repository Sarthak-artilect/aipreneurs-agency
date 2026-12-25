// The parts stack: the shared engine behind The Teardown and The Settle (home), Side by Side (collection), Tap a part
// (product), the Silwer Lining tiles and the closing echo (DESIGN-DIRECTION §4). Brand choreography stays in each
// section; this file only knows where the four layers sit and how to move them between the three states.
//
// Geometry: src/lib/parts.json (scripts/parts.mjs), in SOURCE px of the brand's exploded photo. A stack box is one
// "frame" of that photo (frame O for the hero still and the floating stack; frame E for the static exploded figure).
// Each layer is absolutely placed at its photographed position (state E) and shifted UP by its state offset:
//   E exploded, as photographed · O half open (the LCP still, start of The Settle) · C the floating stack (rest).
// One source px = the box width / frame width, so CSS uses container units (--u) and GSAP uses unit(stack) × offset.
// Phones and desktop share all of this: the stack scales with its box; only the choreography differs per section.
// Reduced motion: stackHtml() renders the requested state as is; settleStack() returns null (the still stays at O).
// Shopify port: snippets/parts-stack.liquid (the four layer files as section blocks with their offsets).
import geom from './parts.json';
import { img as rootImg, escapeHtml } from './data.js';

const img = (file) => rootImg(`parts/${file}`); // every teardown file lives in public/img/parts/
import { gsap, prefersReduced } from './motion.js';

export const PART_KEYS = ['upper', 'insole', 'midsole', 'outsole'];
export const GEOM = geom;
const SCALES = { active: { s: 0.65, m: 1, l: 1.5 }, ease: { s: 0.45, m: 0.7 }, 'kohl-black': { s: 0.45, m: 0.7 } }; // per stack key in parts.json (a colour cut from its own photo: scripts/parts.mjs --colours)

/** Upward shift (source px) of part k in a state: 'E' | 'O' | 'C'. */
export const offset = (product, state, k) => geom[product].states[state]?.[k] ?? 0;

/** Turn "(min-width: 1024px) 480px, 210px" (the stack's rendered width) into the same list scaled by `ratio`. */
function scaleSizes(spec, ratio) {
  return spec.split(',').map((part) => part.replace(/(\d+(?:\.\d+)?)px\s*$/, (_, n) => `${Math.ceil(Number(n) * ratio)}px`)).join(',');
}

/**
 * DOM-free markup of a stack (prerenders at build).
 * @param {object} o
 * @param {'active'|'ease'|'kohl-black'} o.product  a stack key of parts.json (a series, or a colour cut from its own photo)
 * @param {'O'|'E'} o.frame     box: O (compact, the still's box) or E (room for the exploded state)
 * @param {'E'|'O'|'C'} o.state rendered state of the layers
 * @param {boolean} o.still     include the flattened LCP still (Active, frame O, state O only)
 * @param {boolean} o.live      layers carry data-src (fetched by liveLayers / revealLayers), not src
 * @param {boolean} o.eager     still: fetchpriority high (the hero's LCP)
 * @param {string} o.sizes      the stack box's rendered width, e.g. "(min-width: 1024px) 476px, 210px"
 * @param {string} o.alt        one description for the whole stack (layers are decorative copies of it)
 * @param {string} o.cls        extra classes
 */
export function stackHtml({ product = 'active', frame = 'O', state = 'C', still = false, live = false, eager = false, sizes = '420px', alt = '', cls = '' } = {}) {
  const g = geom[product]; const f = g.frames[frame]; const sc = SCALES[product];
  const layers = PART_KEYS.map((k, i) => {
    const p = g.parts[k];
    const ss = Object.entries(p.files).map(([, file]) => `${img(file.file)} ${file.width}w`).join(', ');
    const sz = scaleSizes(sizes, p.w / f.w);
    const small = p.files.s.file;
    // live + eager (the hero): data-early, so main.js preloads the four layers (same srcset and sizes, so the same
    // file) as soon as the still has painted, before the page chunk mounts (lib/motion-core.js preloadEarly)
    const media = live ? `data-src="${img(small)}" data-srcset="${ss}" data-sizes="${sz}"${eager ? ' data-early' : ''}` : `src="${img(small)}" srcset="${ss}" sizes="${sz}" loading="lazy"`;
    const style = `--x:${(((p.x - f.x) / f.w) * 100).toFixed(3)}%;--y:${(((p.y - f.y) / f.h) * 100).toFixed(3)}%;--w:${((p.w / f.w) * 100).toFixed(3)}%;--dy:${-offset(product, state, i)}`;
    return `<img class="stack__part stack__part--${k}" data-part="${k}" ${media} width="${Math.round(p.w * sc.s)}" height="${Math.round(p.h * sc.s)}" alt="" decoding="async" style="${style}">`;
  }).join('\n    ');
  const sh = g.shadow;
  const shadow = sh ? `<span class="stack__shadow" aria-hidden="true" data-part="shadow" style="--x:${(((sh.x - f.x) / f.w) * 100).toFixed(3)}%;--y:${(((sh.y - f.y) / f.h) * 100).toFixed(3)}%;--w:${((sh.w / f.w) * 100).toFixed(3)}%;--h:${((sh.h / f.h) * 100).toFixed(3)}%;--dy:${-offset(product, state, 3)}"></span>` : '';
  let stillHtml = '';
  if (still && product === 'active' && frame === 'O') {
    const ws = Object.values(g.still);
    stillHtml = `<img class="stack__still" src="${img(ws[0].file)}" srcset="${ws.map((w) => `${img(w.file)} ${w.width}w`).join(', ')}" sizes="${sizes}" width="${f.w}" height="${f.h}" alt="${escapeHtml(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }
  return `<div class="stack${live ? ' is-pending' : ''}${cls ? ` ${cls}` : ''}" data-stack="${product}" data-frame="${frame}" data-state="${state}" style="--fw:${f.w};aspect-ratio:${f.w} / ${f.h}"${!stillHtml && alt ? ` role="img" aria-label="${escapeHtml(alt)}"` : ''}>
    ${shadow}
    ${layers}
    ${stillHtml}
</div>`;
}

/** The <link rel=preload> for the hero still (return it from the page module's head(): the home LCP). `sizes` must
 *  equal the stack's sizes so the preload and the <img> pick the same file. Paths follow the page depth (img()). */
export function stillPreload(sizes) {
  const ws = Object.values(geom.active.still);
  return `<link rel="preload" as="image" fetchpriority="high" href="${img(ws[0].file)}" imagesrcset="${ws.map((w) => `${img(w.file)} ${w.width}w`).join(', ')}" imagesizes="${sizes}">`;
}

/* ---------------------------------------------------------------- browser helpers (call from mount) */
/** One source px in CSS px for this stack box. */
export const unit = (stack) => stack.clientWidth / geom[stack.dataset.stack].frames[stack.dataset.frame].w;
/** The stack's layers in order [upper, insole, midsole, outsole] and its shadow (or null). */
export function partsOf(stack) {
  return { layers: PART_KEYS.map((k) => stack.querySelector(`.stack__part[data-part="${k}"]`)), shadow: stack.querySelector('.stack__shadow'), still: stack.querySelector('.stack__still') };
}
/** y (CSS px) of part k in a state, for gsap; use as a function value with invalidateOnRefresh so resizes re-measure. */
export const yOf = (stack, state, k) => () => -offset(stack.dataset.stack, state, k) * unit(stack);

/** Jump every layer to a state (no tween). */
export function setState(stack, state) {
  const { layers, shadow } = partsOf(stack);
  layers.forEach((l, k) => l && gsap.set(l, { y: yOf(stack, state, k)() }));
  if (shadow) gsap.set(shadow, { y: yOf(stack, state, 3)() });
  stack.dataset.state = state;
}

/**
 * Add a move between states to a timeline: bottom-up by default (parts pressed into place), `power3.out`, firm and
 * without overshoot (§3). Function values, so a refresh (resize) re-measures the box. Returns the timeline.
 */
export function toState(tl, stack, state, { at = 0, duration = 0.7, stagger = 0.08, order = 'bottom-up', ease = 'power3.out' } = {}) {
  const { layers, shadow } = partsOf(stack);
  const seq = order === 'bottom-up' ? [3, 2, 1, 0] : [0, 1, 2, 3];
  seq.forEach((k, i) => {
    if (!layers[k]) return;
    tl.to(layers[k], { y: yOf(stack, state, k), duration, ease }, at + i * stagger);
    if (k === 3 && shadow) tl.to(shadow, { y: yOf(stack, state, 3), duration, ease }, at + i * stagger);
  });
  return tl;
}

/**
 * The Settle (§4.2): the stack arrives half open (O) and closes by itself into its floating stack (C), bottom up, once,
 * on a timer: outsole 0–700 ms, midsole 80–780 ms, insole 160–860 ms (power3.out); the floor shadow tightens (scaleX
 * 1.06 → 1, opacity .7 → 1) over 0–900 ms. Total 0.9 s, then nothing moves. A scroll during it jumps it to its end, so
 * the scrub takes over cleanly. Same on phones (distances scale with the box). Reduced motion: null (the still stays).
 * It sets every layer's y, so call it only while no scrubbed timeline owns the layers (the Teardown: before its first
 * lift); `onDone` runs when it ends (on its timer or by the scroll jump), so the caller can re-render its scrub.
 */
export function settleStack(stack, { from = 'O', to = 'C', delay = 0, onDone } = {}) {
  if (prefersReduced() || !stack) return null;
  const { layers, shadow } = partsOf(stack);
  setState(stack, from);
  const tl = gsap.timeline({ delay, onComplete: () => { stack.dataset.state = to; off(); onDone?.(); } });
  [3, 2, 1].forEach((k, i) => tl.to(layers[k], { y: yOf(stack, to, k), duration: 0.7, ease: 'power3.out' }, i * 0.08));
  if (shadow) {
    tl.fromTo(shadow, { scaleX: 1.06, opacity: 0.7 }, { scaleX: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0);
    tl.to(shadow, { y: yOf(stack, to, 3), duration: 0.7, ease: 'power3.out' }, 0);
  }
  const jump = () => { if (tl.isActive() || tl.progress() < 1) tl.progress(1); off(); };
  const off = () => removeEventListener('scroll', jump);
  addEventListener('scroll', jump, { passive: true, once: true });
  return tl;
}

/**
 * Load a stack's layers that were rendered with live: true (no still): sets src/srcset when the box nears the
 * viewport, then shows them. For stacks below the fold (Side by Side, Silwer Lining, the static figure).
 */
export function revealLayers(stack, { margin = '600px 0px' } = {}) {
  const { layers } = partsOf(stack);
  const go = () => {
    layers.forEach((l) => { if (!l) return; if (l.dataset.sizes) l.sizes = l.dataset.sizes; if (l.dataset.srcset) l.srcset = l.dataset.srcset; if (l.dataset.src) l.src = l.dataset.src; l.style.visibility = 'visible'; });
    stack.classList.remove('is-pending');
  };
  if (!('IntersectionObserver' in window)) return go();
  const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); go(); } }, { rootMargin: margin });
  o.observe(stack);
}
