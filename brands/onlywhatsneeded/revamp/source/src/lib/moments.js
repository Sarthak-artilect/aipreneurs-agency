// Signature-moment engine (DESIGN-DIRECTION §3–§4): flapCount, The Unfold, The Colour Code, Seven Stamps.
// Sections own the markup (server-rendered, end-state readable) and call these from mount(); every helper has a
// reduced-motion end state and never hides content unless JS is running with motion allowed (html.motion-ok).
// Styles for the shared parts (flap reels, stamps, strike-out, kinetic width) are in styles/moments.css.
// Platform port: assets/moments.js (custom components on the Mosaic storefront; GSAP + ScrollTrigger + Flip).
import { gsap, ScrollTrigger, prefersReduced, isPhone, PIN_MQ, IS_BROWSER, lenis } from './motion.js';
import { setWorld, flipAt } from './world.js';

const $ = (root, sel) => (typeof sel === 'string' ? root.querySelector(sel) : sel);
const $$ = (root, sel) => (typeof sel === 'string' ? [...root.querySelectorAll(sel)] : [...(sel || [])]);
const motionOK = () => IS_BROWSER && !prefersReduced() && 'IntersectionObserver' in window;

import { flapReel, flapCount } from './flap.js';
export { flapReel, flapCount };

/* =====================================================================================================
   The Unfold (§4.1; W3 r1): home hero signature. Shelf → Label → Index.
   Markup contract (all server-rendered; frame 0 = the static Shelf hero):
     section[data-unfold]                 runway (section CSS); the content after it overlaps its last screen, so it
                                          rises over the pinned stage as the dock lands (no bare frame at the end)
       [data-unfold-stage]                position: sticky; top: 0; height: 100svh
         [data-unfold-pouch]              ① the hero <img> (LCP). Never hidden or transformed at frame 0
         [data-unfold-flood]              ② full-bleed var(--metal) layer
         [data-unfold-raster]             ③ same image file, same box as ①, clip-path to the label rect
         [data-unfold-panel] × 5          ④ live label panels: [data-unfold-box] (the pastel tile) + [data-unfold-content]
         [data-unfold-copy]               ⑤ H1, lines; [data-unfold-cue] inside fades first
       docks (opts.docks) × 5             ⑥ chapter index cells: the tiles fly into them
   Beats, in "u" (the r1 clock; T(u) maps u onto the scroll, see "Beat clock"): 0–0.08 copy clears · 0–0.26 push-in to
   the label (capped at 1× of the label's source pixels) · 0.10–0.32 flood · 0.24–0.34 the printed label lifts and
   straightens · 0.33–0.39 it fades as the five panels rise in, one stagger, each whole panel (tile + type) from opacity 0
   at its full size · → 0.62 hold (the readable mid frame) · 0.62–0.77 each panel flies into its index cell, its type
   riding along at one uniform scale and fading in the second half · 0.76 the real index bar takes over
   (html.unfold-docked) · 0.68–0.80 the pouch lands with its CTAs.
   ===================================================================================================== */

/**
 * @param {HTMLElement} section
 * @param {object} o
 *   labelRect  {x,y,w,h} in % of the pouch image
 *   scale      { phone, desktop } push-in (capped by hd.width: the label never shows above 1× of its source pixels)
 *   hd         { src, width } HD label crop, fetched after LCP, laid over the raster's label rectangle
 *   layout     (G, phone) => [{l,t,w,h}] × 5: the unfolded panel rects in stage px
 *   park       (G, phone) => { s, left, top }: the pouch's box beside the panels (desktop, mid frame)
 *   land       (G, phone) => { s, left, top }: the pouch's box in the landed frame (both)
 *   docks      selector for the dock targets
 *   runway     () => px of scroll the timeline runs over
 * @returns {ScrollTrigger|null}
 */
export function unfold(section, o = {}) {
  if (!section) return null;
  const q = (s) => section.querySelector(s);
  const stage = q('[data-unfold-stage]');
  const pouch = q('[data-unfold-pouch]'), flood = q('[data-unfold-flood]'), raster = q('[data-unfold-raster]');
  const copy = q('[data-unfold-copy]'), cue = q('[data-unfold-cue]');
  const docks = o.docks ? $$(document, o.docks) : [];
  const L = o.labelRect || { x: 15, y: 18, w: 60, h: 70 };

  if (!motionOK() || !pouch || !stage) {
    section.classList.add('is-static');
    setWorld('label');
    return null;
  }
  section.classList.add('is-live');
  if (raster) raster.style.clipPath = `inset(${L.y}% ${100 - L.x - L.w}% ${100 - L.y - L.h}% ${L.x}%)`;
  // W3 r2 (speed): the HD label crop is fetched on the first scroll into the moment, not at load, so a visitor who never
  // scrolls never downloads it (it is only seen from the push-in on).
  let hdDone = !(o.hd?.src && raster);
  const loadHD = () => {
    if (hdDone) return;
    hdDone = true;
    const hd = Object.assign(new Image(), { alt: '', decoding: 'async', className: 'unfold__hd' });
    hd.setAttribute('aria-hidden', 'true');
    Object.assign(hd.style, { position: 'absolute', left: `${L.x}%`, top: `${L.y}%`, width: `${L.w}%`, height: `${L.h}%`, opacity: 0 });
    hd.src = o.hd.src;
    hd.decode().then(() => { raster.append(hd); requestAnimationFrame(() => { hd.style.opacity = 1; }); }).catch(() => {});
  };

  const phone = isPhone();
  const origin = `${L.x + L.w / 2}% ${L.y + L.h / 2}%`;
  const parts = $$(section, '[data-unfold-panel]').map((p) => ({ p, box: $(p, '[data-unfold-box]'), c: $(p, '[data-unfold-content]') }));

  let G;
  const measure = () => {
    let l = 0, t = 0, n = pouch;
    while (n && n !== stage) { l += n.offsetLeft; t += n.offsetTop; n = n.offsetParent; }
    const box = { l, t, w: pouch.offsetWidth, h: pouch.offsetHeight };
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const lc = { x: box.l + box.w * (L.x + L.w / 2) / 100, y: box.t + box.h * (L.y + L.h / 2) / 100 };
    const lw = box.w * L.w / 100, lh = box.h * L.h / 100;
    // 1× cap: the label is never drawn wider (in device px, DPR counted up to 2) than the HD crop's own pixels.
    const maxW = o.hd?.width ? o.hd.width / Math.min(2, Math.max(1, devicePixelRatio || 1)) : Infinity;
    const S = Math.min(phone ? (o.scale?.phone ?? 2.2) : (o.scale?.desktop ?? 2), maxW / lw);
    const fit = Math.min((sw * 0.92) / lw, (sh * 0.7) / lh, maxW / lw);
    // Dock cells, relative to the index bar's top (the bar sits at the top of the screen once the header has hidden).
    const bar = docks[0]?.closest('[data-cindex]') || docks[0]?.parentElement;
    const top0 = bar ? bar.getBoundingClientRect().top : 0;
    const D = docks.map((d) => { const r = d.getBoundingClientRect(); return { l: r.left, t: r.top - top0, w: r.width, h: r.height }; });
    const dockBottom = D.length ? Math.max(...D.map((d) => d.t + d.h)) : 0;
    G = { sw, sh, lc, lw, lh, fit, S, D, dockBottom, box, dx: sw / 2 - lc.x, dy: sh / 2 - lc.y };
    G.O = { x: lc.x, y: lc.y };
    G.F = o.layout(G, phone);
    parts.forEach(({ p }, i) => {
      const F = G.F[i];
      Object.assign(p.style, { left: `${F.l}px`, top: `${F.t}px`, width: `${F.w}px`, height: `${F.h}px` });
    });
  };
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);

  // Beat clock (W3 r2): the beats above are written in "u" (the r1 timeline); T(u) maps them onto the scroll. Phones
  // compress the push / flood / lift into the first 20 % and hold the five-tile frame for 36 % (0.30 → 0.66) of a
  // 110 svh runway; desktop holds it for 16 % (0.46 → 0.62). Docking and landing keep their r1 positions.
  const K = phone ? [[0, 0], [0.34, 0.2], [0.56, 0.3], [0.62, 0.66], [1, 1]] : [[0, 0], [0.34, 0.28], [0.56, 0.46], [0.62, 0.62], [1, 1]];
  const T = (u) => {
    for (let k = 1; k < K.length; k++) {
      const [u0, t0] = K[k - 1], [u1, t1] = K[k];
      if (u <= u1) return t0 + ((Math.max(u, u0) - u0) / (u1 - u0)) * (t1 - t0);
    }
    return 1;
  };
  const dur = (u, d) => T(u + d) - T(u);

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  if (cue) tl.to(cue, { opacity: 0, duration: dur(0, 0.04) }, 0);
  if (copy) tl.to(copy, { y: -40, opacity: 0, duration: dur(0, 0.08) }, 0);
  const pack = [pouch, raster].filter(Boolean);
  gsap.set(pack, { transformOrigin: origin });
  tl.fromTo(pack, { scale: 1, x: 0, y: 0 },
    { scale: () => G.S, x: () => (phone ? 0 : G.dx), y: () => (phone ? 0 : G.dy), duration: dur(0, 0.26) }, 0);
  if (flood) {
    const at = () => `${G.lc.x + (phone ? 0 : G.dx)}px ${G.lc.y + (phone ? 0 : G.dy)}px`;
    tl.fromTo(flood, { clipPath: () => `circle(0% at ${at()})` }, { clipPath: () => `circle(150% at ${at()})`, duration: dur(0.1, 0.22) }, T(0.1));
  }
  tl.to(pouch, { opacity: 0, duration: dur(0.2, 0.04) }, T(0.2));
  if (raster) {
    tl.to(raster, { scale: () => G.fit, x: () => G.dx, y: () => G.dy, rotate: o.straighten ?? 1.5, '--lift': 0.25, duration: dur(0.24, 0.1) }, T(0.24));
    // The printed label hands over to its live panels: it recedes (a touch smaller, then gone) as they rise in.
    tl.to(raster, { opacity: 0, scale: () => G.fit * 0.94, duration: dur(0.33, 0.06) }, T(0.33));
  }
  // W3 r2: the five panels share one entrance, in chapter order: each whole panel (its pastel tile and its type
  // together) rises from opacity 0, so no tile ever shows without its text.
  parts.forEach(({ p, box, c }) => {
    gsap.set([box, c], { opacity: 1 });
    gsap.set(c, { transformOrigin: '0 0' });
    p.style.opacity = '0';
  });
  parts.forEach(({ p }, i) => {
    const u = 0.33 + i * 0.025;
    tl.fromTo(p, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: dur(u, 0.1), ease: 'power2.out', immediateRender: false }, T(u));
  });
  // The pouch comes back. Desktop: beside the panels, then home to its frame-0 spot for the landed frame. Phones (no
  // room beside a 100 vw panel deck): it slides in from the right for the landed frame.
  // park / land (G, phone) → { s, left, top }: the pouch's visual box (stage px); x/y solved about its origin.
  const at = (fn) => (k) => () => {
    const P = fn(G, phone), b = G.box;
    return k === 's' ? P.s : k === 'x' ? P.left - G.O.x - P.s * (b.l - G.O.x) : P.top - G.O.y - P.s * (b.t - G.O.y);
  };
  if (o.park && !phone) {
    const parkAt = at(o.park);
    tl.set(pouch, { scale: parkAt('s'), x: () => parkAt('x')() + G.box.w * 0.5, y: parkAt('y') }, T(0.41));
    tl.to(pouch, { x: parkAt('x'), opacity: 1, duration: dur(0.42, 0.12), ease: 'power2.out' }, T(0.42));
  }
  if (o.land) {
    const landAt = at(o.land);
    if (phone) tl.set(pouch, { scale: landAt('s'), x: () => landAt('x')() + G.sw, y: landAt('y'), opacity: 1 }, T(0.66));
    tl.to(pouch, { scale: landAt('s'), x: landAt('x'), y: landAt('y'), duration: dur(0.68, 0.12), ease: 'power2.inOut' }, T(0.68));
  }
  // Dock (W3 r2): the whole panel flies into its index cell. The tile scales to the cell; its type travels with it at
  // one uniform scale (never squashed) and fades over the second half of the flight, so the cell reads as the index
  // label as the real bar takes over (0.76). No tile flies without its text.
  parts.forEach(({ box, c, p }, i) => {
    const F = () => G.F[i], D = () => G.D[i] || G.F[i];
    const u = 0.62 + i * 0.008, d = 0.12;
    tl.to(box, {
      x: () => D().l - F().l, y: () => D().t - F().t, scaleX: () => D().w / F().w, scaleY: () => D().h / F().h,
      duration: dur(u, d), ease: 'power2.inOut',
    }, T(u));
    tl.to(c, {
      x: () => D().l - F().l, y: () => D().t - F().t, scale: () => Math.min(D().w / F().w, D().h / F().h),
      duration: dur(u, d), ease: 'power2.inOut',
    }, T(u));
    tl.to(c, { opacity: 0, duration: dur(u + 0.07, 0.06) }, T(u + 0.07));
    tl.to(p, { opacity: 0, duration: dur(0.765, 0.03) }, T(0.765));
  });
  tl.to({}, { duration: 0.001 }, 0.999); // the timeline spans 0 → 1

  const html = document.documentElement;
  let docked = null;
  const flipU = T(o.flip ?? 0.55), dockU = T(0.76);
  const st = ScrollTrigger.create({
    trigger: section, start: 'top top', end: () => `+=${o.runway ? o.runway() : section.offsetHeight - innerHeight}`,
    scrub: 0.5, fastScrollEnd: true, animation: tl, invalidateOnRefresh: true,
    onUpdate: (self) => {
      if (!hdDone && self.progress > 0) loadHD();
      flipAt(flipU)(self.progress);
      const on = self.progress >= dockU;
      if (on !== docked) { docked = on; html.classList.toggle('unfold-docked', on); } // DOM write only on change
    },
    onToggle: (self) => section.classList.toggle('is-active', self.isActive),
  });
  st.T = T; // the section maps its own beats (the CTAs) on the same clock
  return st;
}

/* =====================================================================================================
   The Colour Code (§4.6, W2 round 1): collection header. Each shelf pouch flies into the 40 px swatch of ITS chip.
   Markup contract (server-rendered; frame 0 = the static shelf row; the chips hold their pouches for no-JS / reduced
   motion):
     section[data-ccode]
       [data-ccode-shelf]               the shelf (collapsed for good once every pouch has landed and it is off-screen)
       [data-dock-slot] × n             untransformed layout box of each pouch; its parent <li> gets --gone (0 → 1) so
                                        the slot's name / price / hairline fade as its pouch leaves (no orphan labels)
         [data-dock-pouch="key"][data-dock-to="fill"]  the pouch (img, or the neutral outline with data-ar). Moves.
     rail                               the sticky chip rail (horizontal snap rail on phones). Never animated
       [data-dock-fill="fill"]          the pouch inside a chip swatch. Hidden under motion until its own shelf pouch
                                        lands (.is-in), at exactly the flying pouch's box, so the hand-off is seamless
     edge                               the rail's right-edge fade mask: a pouch whose chip is scrolled out of view
                                        lands there (shrinks and fades) instead of travelling sideways along the rail
   Per frame: read every slot and fill rect, then write each pouch at lerp(slot, fill, p) (a hand-rolled Flip: the rail
   is CSS-sticky under a header that hides on scroll, so a one-off Flip.fit snapshot would drift). Pouches stay fully
   visible until they land; the isolate and the unflavoured land on the Whey swatch and merge into it. Each landing
   pulses its chip border (.is-landed, 520 ms); the last landing plays the coded beat (.is-coded on the rail + the counts
   flap up from 0). Phones: the outline pouch (data-dock-fade) shrinks to 0.6 and fades out by half its flight. Scroll back up before the
   collapse and they undock. Same code on phones (one row of six 56 px pouches straight down into the rail).
   ===================================================================================================== */
export function colourCode(section, { rail, edge = null, start = 0, end = '+=45%', onActive, shelf = null } = {}) {
  if (!section || !rail) return null;
  shelf = shelf || $(section, '[data-ccode-shelf]');
  const slots = $$(section, '[data-dock-slot]');
  const items = slots.map((slot) => {
    const el = $(slot, '[data-dock-pouch]');
    const to = el?.dataset.dockTo || el?.dataset.dockPouch;
    const fill = el && rail.querySelector(`[data-dock-fill="${to}"]`);
    const chip = fill && fill.closest('[data-filter]');
    const ar = el && (+el.dataset.ar || (+el.getAttribute('width') || 1) / (+el.getAttribute('height') || 1));
    return { slot, li: slot.parentElement, el, fill, own: to === el?.dataset.dockPouch, chip, ar,
      soft: el?.hasAttribute('data-dock-fade'), landed: false, tf: '', op: '', gone: '' };
  }).filter((x) => x.el && x.fill);
  if (!items.length) return null;
  if (!motionOK()) { section.classList.add('is-docked'); return null; }
  section.classList.add('is-live');
  rail.classList.add('is-dock-live');
  const html = document.documentElement;
  const restart = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };
  const land = (x, on) => {
    if (x.landed === on) return;
    x.landed = on;
    if (x.own) x.fill.classList.toggle('is-in', on);
    if (on && x.chip) restart(x.chip, 'is-landed');
  };
  // The coded beat (W2 r2): the frame where the last pouch lands. The rail gets .is-coded (swatches grow 40 → 48 px,
  // each chip floods with its pastel for ~400 ms and settles; shop-chips CSS) and every chip count flaps up from 0.
  // Undocking (scroll back up before the collapse) takes it off again; it plays again on the next full landing.
  const counts = $$(rail, '[data-dock-count]');
  let coded = false;
  const code = (on) => {
    if (coded === on) return;
    coded = on;
    if (!on) { rail.classList.remove('is-coded'); return; }
    restart(rail, 'is-coded');
    counts.forEach((n, i) => {
      const r = flapReel(n), v = n.dataset.dockCount;
      r.to(v.replace(/\d/g, '0'), { instant: true });
      r.to(v, { duration: 0.7, stagger: 0.06 }).delay(0.08 + i * 0.05);
    });
  };
  // The contain-fitted pouch box inside a slot (bottom centre), from its aspect ratio.
  const box = (s, ar) => { const w = Math.min(s.width, s.height * ar), h = w / ar; return { l: s.left + (s.width - w) / 2, t: s.bottom - h, w, h }; };
  const write = (x, k, v, set) => { if (x[k] !== v) { x[k] = v; set(v); } }; // DOM writes only on change
  const state = { p: 0 }, boost = { v: 0 };
  let atRest = false, collapsed = false, idle = 0, tween = null;
  const apply = () => {
    if (collapsed) return;
    const P = Math.max(state.p, boost.v);
    if (P <= 0.0005) {
      if (atRest) return;
      atRest = true;
      items.forEach((x) => {
        write(x, 'tf', '', (v) => { x.el.style.transform = v; });
        write(x, 'op', '', (v) => { x.el.style.opacity = v; });
        write(x, 'gone', '0', (v) => { x.li.style.setProperty('--gone', v); });
        land(x, false);
      });
      code(false);
      return;
    }
    atRest = false;
    // reads first
    const rr = rail.getBoundingClientRect();
    const er = edge && edge.offsetWidth ? edge.getBoundingClientRect() : null;
    const limit = er ? er.right : rr.right; // the visible rail ends where the swipe track ends
    const reads = items.map(({ slot, fill, ar }) => {
      const b = box(slot.getBoundingClientRect(), ar);
      let t = fill.getBoundingClientRect();
      const hidden = t.right > limit + 1 || t.left < rr.left - 1;
      // Off-screen chip: land in the fade mask, at the swatch's height, as a small pouch that fades out there.
      if (hidden && er) t = { left: er.right - t.width * 0.5, top: t.top + t.height * 0.25, width: t.width * 0.5, height: t.height * 0.5 };
      return { b, t, hidden };
    });
    // then writes. Staggered, left to right: pouch i flies over [0.06 i, 0.06 i + 0.7]; the last lands at P = 1.
    const phone = innerWidth < 768;
    items.forEach((x, i) => {
      const p = Math.max(0, Math.min(1, (P - 0.06 * i) / 0.7));
      const { b, t, hidden } = reads[i];
      const dx = t.left + t.width / 2 - (b.l + b.w / 2), dy = t.top + t.height - (b.t + b.h); // bottom to bottom
      const done = p >= 0.999;
      // Phones, the outline pouch (data-dock-fade): it shrinks to 0.6 and has faded out by half its flight, so it never
      // piles onto the Whey chip. Everything else lands at its swatch size.
      const outline = phone && x.soft;
      let s = Math.min(t.width / b.w, t.height / b.h);
      if (outline) s = Math.max(s, 0.6);
      // Own pouches keep their size for most of the flight and shrink as they reach the chip; merging pouches (isolate,
      // unflavoured) are swatch-sized by 60 % of their flight, so they merge into the swatch, never over the label.
      const q = outline ? Math.min(1, p / 0.5) : x.own ? p * (0.6 + 0.4 * p) : Math.min(1, p / 0.6);
      // scale about the bottom centre: shift by half the height lost so the pouch bottom follows the straight line
      const ty = dy * p + (b.h * (1 - (1 + (s - 1) * q))) / 2;
      write(x, 'tf', done ? 'none' : `translate3d(${(dx * p).toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${(1 + (s - 1) * q).toFixed(3)})`, (v) => { x.el.style.transform = v === 'none' ? '' : v; });
      // visible until it lands; the merging pouches (isolate, unflavoured) and mask landings fade over their last 25 %
      const fade = outline ? Math.min(1, p / 0.5) : hidden || !x.own ? Math.max(0, Math.min(1, (p - 0.75) / 0.25)) : 0;
      write(x, 'op', done ? '0' : (1 - fade).toFixed(2), (v) => { x.el.style.opacity = v; });
      // the slot's hairline rule, name and price fade out with the pouch's own progress (gone by a quarter of its flight)
      write(x, 'gone', Math.min(1, p * 4).toFixed(2), (v) => { x.li.style.setProperty('--gone', v); });
      land(x, done);
    });
    code(items.every((x) => x.landed));
    if (P >= 0.999) { clearTimeout(idle); idle = setTimeout(collapse, 220); }
  };
  // Once every pouch has landed and the shelf is out of sight (above the stuck rail), the shelf is removed for good and
  // the scroll position moves by the same height, so nothing on screen shifts. Scrolling back up then shows the band
  // straight onto the rail, whose chips now carry the pouches: the landed frame is the page's resting state.
  function collapse() {
    if (collapsed || Math.max(state.p, boost.v) < 0.999 || !shelf) return;
    // never during a programmatic or smooth scroll (a filter tap settling on the grid): retry once it has ended
    if (html.classList.contains('scroll-adjust') || lenis?.isScrolling) { clearTimeout(idle); idle = setTimeout(collapse, 300); return; }
    const sr = shelf.getBoundingClientRect(), rr = rail.getBoundingClientRect();
    if (sr.bottom > rr.top - 1 || sr.height < 1) return; // still on screen right above the rail
    collapsed = true;
    const h = shelf.offsetHeight;
    html.classList.add('scroll-adjust'); // hideOnScroll ignores this one programmatic scroll
    section.classList.add('is-collapsed');
    items.forEach((x) => { x.el.style.transform = ''; x.el.style.opacity = ''; if (x.own) x.fill.classList.add('is-in'); });
    if (lenis) lenis.scrollTo(Math.max(0, lenis.scroll - h), { immediate: true, force: true });
    else window.scrollTo({ top: Math.max(0, scrollY - h), behavior: 'instant' });
    tween?.scrollTrigger?.kill();
    tween?.kill();
    section.classList.remove('is-active');
    onActive?.(false);
    ScrollTrigger.refresh();
    setTimeout(() => html.classList.remove('scroll-adjust'), 150);
  }
  tween = gsap.to(state, {
    p: 1, ease: 'none', onUpdate: apply,
    scrollTrigger: {
      trigger: section, start, end, scrub: 0.5, invalidateOnRefresh: true,
      onEnter: () => { rail.scrollLeft = 0; }, // the rail is at its start during the dock (it never animates sideways)
      onToggle: (self) => { if (collapsed) return; section.classList.toggle('is-active', self.isActive); onActive?.(self.isActive); },
    },
  });
  // A filter tap means the visitor is using the chips: the dock finishes with the 0.4 s scroll to the grid (all pouches
  // land, the coded beat plays, the shelf then collapses), so the result never shows under pouches hanging mid-air.
  addEventListener('shop:filter', () => {
    if (collapsed || boost.v >= 1) return;
    gsap.to(boost, { v: 1, duration: 0.4, ease: 'power2.out', onUpdate: apply });
  });
  const later = () => requestAnimationFrame(apply);
  rail.addEventListener('scroll', later, { passive: true });
  addEventListener('resize', later, { passive: true });
  // A refresh (e.g. after a grid filter) rewinds the tween to measure; re-apply once it has restored the progress.
  ScrollTrigger.addEventListener('refresh', () => { if (collapsed) return; state.p = tween.scrollTrigger.progress; apply(); });
  apply();
  return tween.scrollTrigger;
}

// Seven Stamps lives in lib/stamps.js (product page only; import it from there, so home never pulls it).
