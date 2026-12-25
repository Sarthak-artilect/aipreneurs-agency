// Seven Stamps (DESIGN-DIRECTION §4.7): the product page's signature moment. Split out of lib/moments.js so the PDP
// loads only this and lib/flap.js. Styles: styles/moments.css + sections/pdp-stamps/section.css. Platform port:
// assets/stamps.js.
import { gsap, ScrollTrigger, isPhone, PIN_MQ } from './motion.js';
import { flapReel, motionOK } from './flap.js';

const $ = (root, sel) => (typeof sel === 'string' ? root.querySelector(sel) : sel);
const $$ = (root, sel) => (typeof sel === 'string' ? [...root.querySelectorAll(sel)] : [...(sel || [])]);

/** Where the printed "7 Critical Lab Tests PASSED" band sits on gallery tile 1, the badge-free hero cut-out
 *  (whey-protein-2-1-cut-1600, 1600 x 1257): x and w as fractions of the image's width, y of its height. Measured
 *  from the file (V2): the band's printed rule runs from x 4 % to 68 %, its text from y 7.6 % to 10.7 %. `from`
 *  is that <img>, whose box equals the rendered image (width/height auto inside the tile). */
export const PACK_STRIP = { x: 0.04, y: 0.062, w: 0.64 };

/* =====================================================================================================
   Seven Stamps (§4.7): product batch report. The server HTML has all 7 rows stamped and the counter at "7/7";
   JS re-arms them only under motion. A reading line passes down; each row it crosses gets its stamp once.
   Contract: section[data-stamps] > [data-stamp-band] (the report box; its [data-stamp-head] is the pouch's top band),
             [data-stamp-row] × 7 (each with [data-stamp]), [data-reading-line] (inside the rows list, first child),
             [data-stamp-counter] (text "7/7", aria-hidden).
   CSS: .is-armed hides stamps; .is-pressed on a row plays the ink-stamp press; .is-done (7/7) fades the reading line;
        .is-flight (desktop) marks the flying report; .is-dock-wait (phone) hides the report head and folds the rows
        until the strip has docked; .is-sticky-line pins the line.
   V2 (V2-PLAN root cause 5, visual audit #8 "cut the spacer"): NO pin on any device, so the page never carries an
   empty pin spacer. Desktop: 1. Entry, scrubbed while the section scrolls in (section top from `entryAt` x the
   viewport down to `entryEnd`): the report's band sits on the "7 Critical Lab Tests PASSED" band printed on the hero
   cut-out (`from` = that <img>, tracked every frame, so it stays on the strip while the gallery is sticky AND after it
   releases), holds there for the first `hold` of the entry, then lifts off (FLIP by transform + scale) and grows into
   the full report. Nothing else is drawn in the report's place while it flies (W1 r2: no ghost copy, so no row is ever
   drawn twice); once it lands exactly on its own rect it is settled (no clip, no transform) and stays so.
   2. The reading line is CSS-sticky at 62 % of the viewport; rows press as they scroll under it, at the visitor's
   own scroll speed (Lenis on desktop); a row the line reaches before the band has landed presses on landing.
   Phone (same story, same final frame): when the report's head scrolls in, the printed strip lifts off the gallery
   tile (or, when the tile is off-screen, a small fixed crop of the same cut-out enters under the header), flies down
   and docks as the report head (crossfade), then the 7 rows unfold under it (clip-path) and are stamped by the same
   sticky line. Transforms, opacity and clip-path only.
   ===================================================================================================== */
export function sevenStamps(section, { lineAt = 'top 62%', from = null, strip = PACK_STRIP, entryAt = 1, entryEnd = 'top 40%', hold = 0.45, onPress } = {}) {
  if (!section) return null;
  const band = $(section, '[data-stamp-band]');
  const head = $(section, '[data-stamp-head]');
  const rows = $$(section, '[data-stamp-row]');
  const counterEl = $(section, '[data-stamp-counter]');
  const total = rows.length;
  if (!motionOK() || !total) { section.classList.add('is-static'); return null; }

  section.classList.add('is-armed');
  const counter = counterEl ? flapReel(counterEl) : null;
  counter?.to(`0/${total}`, { instant: true });
  let pressed = 0, landed = true; // landed: false only while the band is in flight (desktop) or docking (phone)
  const queued = new Set();
  const press = (row) => {
    if (!row || row.classList.contains('is-pressed')) return; // stamps never un-press
    if (!landed) { queued.add(row); return; } // the line reached it mid-flight: it presses the moment the band lands
    row.classList.add('is-pressed');
    pressed += 1;
    counter?.to(`${pressed}/${total}`, { duration: 0.5, stagger: 0 });
    onPress?.(pressed, total, row);
    if (pressed === total) section.classList.add('is-done'); // the line fades with the last press
  };
  const flush = () => [...queued].forEach((r) => { queued.delete(r); press(r); });

  if (!isPhone() && matchMedia(PIN_MQ).matches && band && from) {
    section.classList.add('is-flight');
    landed = false;
    // Measured with the band's transform cleared, on every refresh (fonts, images and resizes move things): the band's
    // natural page position and size, the pack strip's x offset and scale (x does not depend on scroll), and the
    // entry start. The strip's y is read live every frame (the gallery is sticky, then scrolls).
    let m = { top: 0, left: 0, headH: 0, h: 1, dx: 0, s: 1, s0: 0 };
    const measure = () => {
      gsap.set(band, { clearProps: 'transform' });
      const br = band.getBoundingClientRect(), sr = from.getBoundingClientRect();
      m = { top: br.top + scrollY, left: br.left, h: band.offsetHeight, headH: head ? head.offsetTop + head.offsetHeight : 0,
        dx: sr.left + sr.width * strip.x - br.left, s: from.offsetWidth ? (sr.width * strip.w) / br.width : 1,
        s0: section.getBoundingClientRect().top + scrollY - innerHeight * entryAt };
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    const fl = { p: 0 }, grow = { v: 0 };
    const col = from.closest('[data-gal]');
    let last = ''; // DOM writes only on change
    const write = (k, v) => { if (band.style[k] !== v) band.style[k] = v; };
    /** Band transform for flight progress p (0 = on the pack's printed strip, 1 = its own place), from the strip's
     *  live viewport position, so the band sits on the strip whether the gallery is stuck or scrolling. */
    const place = () => {
      const p = fl.p, sr = from.getBoundingClientRect();
      const dy = sr.top + sr.height * strip.y - (m.top - scrollY);
      const t = `${(m.dx * (1 - p)).toFixed(2)},${(dy * (1 - p)).toFixed(2)},${(m.s + (1 - m.s) * p).toFixed(4)}`;
      if (t === last) return;
      last = t;
      gsap.set(band, { x: m.dx * (1 - p), y: dy * (1 - p), scale: m.s + (1 - m.s) * p, transformOrigin: '0 0' });
    };
    const settle = () => { // landed exactly on its own rect: no clip, no transform; queued rows press now
      if (landed) return;
      landed = true; last = '';
      section.classList.add('is-landed');
      write('clipPath', ''); write('opacity', ''); write('visibility', '');
      gsap.set(band, { clearProps: 'transform' });
      flush();
    };
    // Clip (band-local px; wide sides: the READING tag hangs in the left gutter): the report grows from the band to
    // its full height, and while any part of it is still above the blue section it is cut at the gallery column's
    // right edge, so the flying strip never crosses into the buy column.
    const clip = () => {
      if (landed) return;
      if (innerHeight > 1800) return settle(); // a full-page capture (viewport = page height): show the landed report
      const secTop = section.getBoundingClientRect().top;
      if (secTop > innerHeight && entry.progress() < 0.01) { // parked: the section is still below the screen, so the
        // report rests on its own rect (unseen while browsing; whole in full-page captures and for no-scroll readers)
        if (last !== 'parked') { last = 'parked'; write('clipPath', ''); write('opacity', ''); write('visibility', ''); gsap.set(band, { clearProps: 'transform' }); }
        return;
      }
      place();
      const w = band.offsetWidth, vb = Math.max(0, Math.min(m.h, grow.v));
      const r = band.getBoundingClientRect(), sc = r.width / w || 1;
      const L = -64, R = w + 64;
      const gx = col ? Math.min(R, Math.max(L, (col.getBoundingClientRect().right - r.left) / sc)) : R;
      const sy = Math.min(vb, Math.max(0, (secTop - r.top) / sc));
      write('clipPath', `polygon(${L}px 0, ${gx.toFixed(1)}px 0, ${gx.toFixed(1)}px ${sy.toFixed(1)}px, ${R}px ${sy.toFixed(1)}px, ${R}px ${vb.toFixed(1)}px, ${L}px ${vb.toFixed(1)}px)`);
      // A short fade in on the strip (3 % of the entry).
      const a = Math.min(1, entry.progress() / 0.03);
      write('opacity', String(a)); write('visibility', a ? '' : 'hidden');
    };
    const takeOff = () => { if (landed) { landed = false; section.classList.remove('is-landed'); clip(); } }; // scrolled back above: the band flies again

    // Entry: the band holds on the printed strip, lifts off and grows into the report.
    const entry = gsap.timeline({ defaults: { ease: 'none' }, onComplete: settle })
      .to(fl, { p: 1, duration: 1 - hold, ease: 'power2.inOut' }, hold)
      .fromTo(grow, { v: () => m.headH }, { v: () => m.h, duration: 0.35, ease: 'power1.out' }, 0.65);
    entry.eventCallback('onUpdate', () => { if (entry.progress() >= 0.998) settle(); else clip(); }); // 0.998: < 0.1 px from its rect, so the swap is invisible
    clip();
    ScrollTrigger.create({
      trigger: section, start: () => m.s0, end: entryEnd, scrub: 0.5, animation: entry, invalidateOnRefresh: true,
      // Lands only when the (scrubbed) flight itself reaches 1, so the band is exactly on its own rect at the swap.
      onEnterBack: takeOff,
      onRefresh: (self) => { if (self.progress >= 1) { entry.progress(1); settle(); } else takeOff(); },
    });
  } else if (isPhone() && band && head && from) {
    dockPhone(section, { band, head, from, strip, onStart: () => { landed = false; }, onDocked: () => { landed = true; flush(); } });
  }
  // Every device: the reading line is CSS-sticky at 62 % of the viewport; a row presses when its middle scrolls
  // under it. Press points come from layout offsets (offsetTop, transform-free) against the section, so the band's
  // flight transform never moves them; they re-measure on every refresh.
  section.classList.add('is-sticky-line');
  const vp = String(lineAt).split(' ')[1] || '62%';
  const mid = (r) => { let y = r.offsetTop + r.offsetHeight / 2, n = r.offsetParent; while (n && n !== section) { y += n.offsetTop; n = n.offsetParent; } return y; };
  rows.forEach((r) => ScrollTrigger.create({ trigger: section, start: () => `top+=${Math.round(mid(r))} ${vp}`, once: true, onEnter: () => press(r) }));
  // Safety nets: rows already under the line when this runs (late init on a scrolled page) press now; a jump past
  // the whole section presses everything, so no row is ever left blank below the line.
  const lineY = innerHeight * (parseFloat(vp) / 100 || 0.62), top = section.getBoundingClientRect().top;
  rows.forEach((r) => { if (top + mid(r) <= lineY) press(r); });
  ScrollTrigger.create({ trigger: section, start: `bottom ${vp}`, once: true, onEnter: () => rows.forEach(press) });
  return null;
}

/** Phone band beat (W1 r2): the printed "7 Critical Lab Tests PASSED" strip lifts off the gallery tile and docks as
 *  the report head, then the rows unfold. The flier is a fixed crop of the same cut-out <img> (same file, already
 *  loaded: 0 extra bytes): from the strip's own place when the tile is on screen, else entering under the header at
 *  the strip's gallery x and size. Its target is the head's live rect (read each frame: the page keeps scrolling).
 *  ~1.1 s once; reduced motion never gets here (end state is the server HTML). Writes: the flier's transform/opacity,
 *  the head's opacity (a class) and the rows' clip-path, nothing else. */
const CROP = { x: 0.03, y: 0.045, w: 0.67, h: 0.075 }; // the strip with a little margin, fractions of the cut-out
function dockPhone(section, { band, head, from, onStart, onDocked }) {
  const rowsList = band.querySelector('.sreport__rows');
  // Already scrolled past the dock point at init (late load, anchor jump): leave the end state.
  if (head.getBoundingClientRect().top < innerHeight * 0.88) return;
  section.classList.add('is-dock-wait');
  ScrollTrigger.create({
    trigger: head, start: 'top 88%', once: true,
    onEnter: () => {
      onStart?.();
      const fr = from.getBoundingClientRect();
      const hdr = document.getElementById('header-root');
      const hb = hdr ? Math.max(0, hdr.getBoundingClientRect().bottom) : 0;
      const cw = fr.width * CROP.w, ch = fr.height * CROP.h;
      const onScreen = fr.top + fr.height * CROP.y > hb && fr.top + fr.height * (CROP.y + CROP.h) < innerHeight;
      const sx = fr.left + fr.width * CROP.x, sy = onScreen ? fr.top + fr.height * CROP.y : hb + 10;
      const fly = document.createElement('div');
      fly.className = 'sfly'; fly.setAttribute('aria-hidden', 'true');
      fly.style.cssText = `width:${cw}px;height:${ch}px;`;
      const im = new Image();
      im.alt = ''; im.decoding = 'sync'; im.src = from.currentSrc || from.src;
      im.style.cssText = `width:${fr.width}px;height:${fr.height}px;left:${-fr.width * CROP.x}px;top:${-fr.height * CROP.y}px;`;
      fly.append(im);
      section.append(fly);
      const st = { p: 0, a: onScreen ? 1 : 0 };
      let lastT = '';
      const put = () => {
        const hr = head.getBoundingClientRect();
        const s1 = hr.width / cw, ty = hr.top + (hr.height - ch * s1) / 2;
        const p = st.p, s = 1 + (s1 - 1) * p;
        const t = `translate3d(${(sx + (hr.left - sx) * p).toFixed(1)}px,${(sy + (ty - sy) * p).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
        if (t !== lastT) { lastT = t; fly.style.transform = t; }
        fly.style.opacity = st.a.toFixed(3);
      };
      put();
      gsap.timeline({ onComplete: () => { fly.remove(); section.classList.remove('is-dock-wait', 'is-docking'); gsap.set(rowsList, { clearProps: 'clipPath' }); onDocked?.(); } })
        .to(st, { a: 1, duration: 0.18, ease: 'none', onUpdate: put }, 0)
        .to(st, { p: 1, duration: 0.75, ease: 'power3.inOut', onUpdate: put }, 0.05) // lift off → dock
        .add(() => section.classList.add('is-docking'), 0.8) // the head prints in under the flier (CSS 180 ms)
        .to(st, { a: 0, duration: 0.18, ease: 'none', onUpdate: put }, 0.84)
        .fromTo(rowsList, { clipPath: 'inset(0px 0px 100% 0px)' }, { clipPath: 'inset(0px 0px 0% 0px)', duration: 0.55, ease: 'power2.out' }, 0.86); // rows unfold under the head
    },
  });
}
