// "Into the Lane" scene engine (DESIGN-DIRECTION §4.1, the home signature). Brand code, ≈ 3 KB gz.
// The flat hero lies back on its bottom edge like a table top; a jute street of stalls opens around it in perspective
// with the logo's dashed cyan line up the middle; four tinted boards (KITCHEN, KARIGARS, ART FORMS, GIFTS) lie on the
// road ahead, stand up and widen as you reach them, and pass under you; at the end the street flattens and its far
// stalls become the real "Pick a lane" grid. One GSAP scrub (scrub .5) drives render(p), which writes only transform
// and opacity on ≤ 9 composited layers (+ ≤ 10 width steps per board). All geometry is measured on ScrollTrigger
// refresh, never on scroll. Built from the measured probe (design/probes/lane-probe/index.html) with its fixes:
// boards hidden until p .20, copy gone by .08, hero translateZ(1px).
//
// Markup: laneScene() below (DOM-free, prerendered by the hero section); styles: styles/lane.css (structure) + the
// section's own CSS (look). Mount: mountLane(runwayEl, { onProgress, clearFold }) from the section's mount().
//   Phone (< 768): 2-stall lane at full width, 760 px perspective, 140svh travel in a 100svh sticky stage. The scrub
//   starts once `clearFold` (the hero's stall tag with its + Add) has fully cleared the bottom of the screen, so on short
//   phones the tag is tappable before the photo tilts (at most the runway's own top: the stage sticks there).
//   Wide  (≥ 768): 4-stall lane (min(92vw, clamp(1100px, 72vw, 1400px))), perspective on the same clamp, 200svh travel;
//   gutters scale with the floor so stalls stay ≤ 260 px (the 480 px street files stay sharp at 2×). Same beats, same end.
//   Boards are jump links to their chapters (aria-hidden, out of the tab order: the chapters have their own links).
//   Reduced motion / no JS: no runway, no sticky (CSS): frame 0, then "Pick a lane" in normal flow; the street photos
//   are never requested. Save-Data: the street reuses the six Pick-a-lane photos; boards use the static face.
//   Street photos: phone 360 px WebP (≤ 150 KB in all); wide 480 px AVIF with the WebP as fallback (≤ 450 KB in all).
// Shopify port: sections/hero-lane.liquid (collection-list setting for stalls, blocks for boards) + assets/lane.js.
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, smoothScrollTo, whenIdle, RESTORED } from './motion.js';
import { escapeHtml, img } from './data.js';

/* =====================================================================================================
   Markup (DOM-free: render-time and browser-safe)
   ===================================================================================================== */
/**
 * @param {object} o
 * @param {string} o.copy   flat copy block HTML (eyebrow, H1, sub, CTAs, proof, trust strip)
 * @param {string} o.hero   the best-seller <picture> + its stall tag (the LCP; no entrance, never at opacity 0)
 * @param {string} o.cross  the end frame: "Pick a lane" H2 + 6 real links (tiles: <a><img><span class=lane-cross__label></a>)
 * @param {{near: string[], rows: {word: string, tint: string, photos: string[], jump?: string}[]}} o.street
 *        near: 3 source files for the first row beside the hero (phone uses 1); rows: the 4 boards, each with 4 source
 *        files (phone uses 2) and `jump`, the id of the chapter heading its board jumps to. Files are source names; the
 *        phone gets -360, wide -480 (made by the build).
 */
export function laneScene({ copy, hero, cross, street, section = 'hero-lane', cls = '', id = '' }) {
  const sized = (files, n, w, ext) => files.slice(0, n).map((f) => img(f, w, ext).split('/').pop());
  // Wide street: 480 px AVIF first (§4.12 budget ≤ 450 KB), the WebP of the same name as the fallback. Both names are
  // written here so the build makes both files (scripts/images-plugin.mjs reads image names from the HTML).
  const data = {
    near: { ph: sized(street.near, 1, 360), dk: sized(street.near, 3, 480), av: sized(street.near, 3, 480, 'avif') },
    rows: street.rows.map((r) => ({ w: r.word, t: r.tint, j: r.jump || '', ph: sized(r.photos, 2, 360), dk: sized(r.photos, 4, 480), av: sized(r.photos, 4, 480, 'avif') })),
  };
  return `<section class="lane-runway${cls ? ` ${cls}` : ''}" data-section="${escapeHtml(section)}"${id ? ` id="${escapeHtml(id)}"` : ''} data-lane="${escapeHtml(JSON.stringify(data))}">
  <div class="lane-stage">
    <div class="lane-copy">${copy}</div>
    <div class="lane-floor">
      <div class="lane-track">
        <div class="lane-ground" aria-hidden="true"></div>
        <div class="lane-hero">${hero}</div>
        <div class="lane-cross">${cross}</div>
      </div>
    </div>
    <div class="lane-haze" aria-hidden="true"></div>
  </div>
</section>`;
}

/* =====================================================================================================
   Engine (browser)
   ===================================================================================================== */
const TH = 55; // tilt, degrees
const lerp = (a, b, t) => a + (b - a) * t;
const cl = (t) => Math.max(0, Math.min(1, t));
const seg = (p, a, b) => cl((p - a) / (b - a));
const io = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2); // power2.inOut inside the scrub

/**
 * @param {HTMLElement} runway  section.lane-runway (laneScene markup)
 * @param {object} o  onProgress(p): called when p crosses .06 either way (drive the phone bar: shown at p ≥ .06)
 *                    clearFold: an element inside the stage (the stall tag) that must be fully on screen before the
 *                    phone scrub starts
 * @returns {{ progress: () => number }}
 */
export function mountLane(runway, { onProgress, clearFold = null } = {}) {
  const $ = (s) => runway.querySelector(s);
  const stage = $('.lane-stage'), floor = $('.lane-floor'), track = $('.lane-track'), ground = $('.lane-ground');
  const hero = $('.lane-hero'), copy = $('.lane-copy'), haze = $('.lane-haze'), cross = $('.lane-cross');
  const api = { p: 0, progress: () => api.p };
  if (!stage || !floor || !track || !ground || !hero || !cross) return api;
  let data;
  try { data = JSON.parse(runway.dataset.lane || '{}'); } catch { data = { near: {}, rows: [] }; }
  const saveData = document.documentElement.classList.contains('save-data');

  mm.add({ phone: PHONE_MQ, wide: WIDE_MQ }, (ctx) => {
    const wide = !!ctx.conditions.wide;
    const key = wide ? 'dk' : 'ph';
    // Wide boards are 15 % taller (≤ 184 px, styles/lane.css); the gap after each grows by 16 px and the ground's far
    // slack shrinks by the same 64 px, so the ground texture is no larger than in round 1.
    const cols = wide ? 4 : 2, boardGap = wide ? 186 : 124, heroSlot = wide ? 2 : 0, slack = wide ? 836 : 900;
    runway.classList.add('lane-on');

    // ---- Build the street once per branch: stalls (photos come later, in one batch) and boards. ----
    const stalls = [];
    const addStall = (file) => { // no label: after perspective a mono label is 5–8 px (a kraft sill marks each stall, CSS)
      const el = document.createElement('div');
      el.className = 'lane-stall';
      ground.append(el);
      stalls.push({ el, file });
      return el;
    };
    const near = data.near?.[key] || [];
    const rows = (data.rows || []).map((r) => ({ ...r, files: r[key] || [] }));
    const nearEls = Array.from({ length: cols - 1 }, (_, i) => addStall(near[i]));
    const rowEls = rows.map((r) => Array.from({ length: cols }, (_, i) => addStall(r.files[i])));
    const boards = rows.map((r) => {
      const el = document.createElement(r.j ? 'a' : 'div');
      el.className = `lane-board t-board lane-board--${r.t}`;
      el.setAttribute('aria-hidden', 'true');
      if (r.j) {
        el.href = `#${r.j}`; el.tabIndex = -1;
        el.dataset.track = 'home_lane_board'; el.dataset.trackValue = r.w.toLowerCase().replace(/\s+/g, '-');
      }
      el.textContent = r.w;
      track.insertBefore(el, cross);
      return { el, y: 0, w: -1 };
    });

    // ---- Geometry: measured on every refresh (layout boxes only; transforms do not change them). ----
    let G = null;
    const layout = () => {
      const W = floor.offsetWidth, FH = floor.offsetHeight;
      const gut = wide ? W * 0.12 : 40, pad = wide ? W * 0.035 : 8, gap = wide ? W * 0.03 : 0;
      const sw = wide ? (W - 2 * pad - gut - 2 * gap) / 4 : (W - 2 * pad - gut) / 2;
      const pitch = sw + 40;
      const xs = wide ? [pad, pad + sw + gap, W / 2 + gut / 2, W / 2 + gut / 2 + sw + gap] : [pad, W / 2 + gut / 2];
      const place = (el, x, y) => Object.assign(el.style, { left: `${x.toFixed(1)}px`, bottom: `${y.toFixed(1)}px`, width: `${sw.toFixed(1)}px`, height: `${sw.toFixed(1)}px` });
      let y = 0;
      xs.filter((_, c) => c !== heroSlot).forEach((x, i) => place(nearEls[i], x, y));
      y += pitch;
      boards.forEach((b, r) => {
        y += 10; b.y = y; b.el.style.bottom = `${y}px`; y += boardGap;
        xs.forEach((x, c) => place(rowEls[r][c], x, y));
        y += pitch;
      });
      const crossY = y + 40;
      ground.style.height = `${crossY + slack}px`;
      cross.style.bottom = `${crossY}px`;
      const crossH = cross.offsetHeight;
      const floorTop = floor.offsetTop; // phone: under the copy; wide: 0 (copy overlays)
      const trackEnd = 64 - floorTop - (FH - crossY - crossH); // the grid's top at 64 px with the floor flat
      const walkEnd = trackEnd - (wide ? 380 : 260);
      const hb = { x: hero.offsetLeft, w: hero.offsetWidth, h: hero.offsetHeight, bottom: FH - (hero.offsetTop + hero.offsetHeight) };
      G = { sw, pitch, trackEnd, walkEnd, s: sw / hb.w, hx: xs[heroSlot] - hb.x, hy: hb.bottom };
    };

    // ---- render(p): transform + opacity only. ----
    let lastBar = null, lastBoards = null;
    const render = (p) => {
      if (!G) return;
      api.p = p;
      const t = io(seg(p, 0, 0.25)), w = seg(p, 0.25, 0.8), c = io(seg(p, 0.8, 1));
      const th = TH * t * (1 - c);
      const ty = lerp(0, G.walkEnd, w) + (G.trackEnd - G.walkEnd) * c;
      floor.style.transform = `rotateX(${th.toFixed(2)}deg)`;
      track.style.transform = `translate3d(0,${ty.toFixed(1)}px,0)`;
      hero.style.transform = `translate3d(${(G.hx * t).toFixed(1)}px,${(G.hy * t).toFixed(1)}px,1px) scale(${lerp(1, G.s, t).toFixed(4)})`;
      if (copy) {
        copy.style.transform = `translate3d(0,${(-60 * seg(p, 0, 0.2)).toFixed(1)}%,0)`;
        copy.style.opacity = (1 - seg(p, 0, 0.08)).toFixed(3);
        copy.style.visibility = p > 0.08 ? 'hidden' : '';
      }
      // Crossroads: the street and its boards stay until the floor is nearly flat (.88–.97), then the labels land (.94–1).
      ground.style.opacity = (seg(p, 0.06, 0.2) * (1 - seg(p, 0.88, 0.97))).toFixed(3);
      if (haze) haze.style.opacity = (seg(p, 0.05, 0.25) * (1 - c)).toFixed(3);
      cross.style.setProperty('--lbl', seg(p, 0.94, 1).toFixed(3));
      cross.classList.toggle('is-live', p >= 0.97);
      const bo = (seg(p, 0.2, 0.23) * (1 - seg(p, 0.88, 0.97))).toFixed(3);
      for (const b of boards) {
        const k = 1 - cl((b.y - ty - G.pitch * 0.4) / (G.pitch * 1.6));
        b.el.style.transform = `rotateX(${(-TH * k * (1 - c)).toFixed(2)}deg)`;
        b.el.style.opacity = bo;
        const wd = Math.round((75 + 50 * k) / 5) * 5;
        if (wd !== b.w && !saveData) { b.w = wd; b.el.style.fontVariationSettings = `"wdth" ${wd}`; }
      }
      // Boards take taps only while they are shown: hidden (opacity 0) they still sit over the hero's stall tag.
      const boardsOn = +bo > 0.5;
      if (boardsOn !== lastBoards) { lastBoards = boardsOn; track.classList.toggle('boards-on', boardsOn); }
      const bar = p >= 0.06;
      if (bar !== lastBar) { lastBar = bar; onProgress?.(p); }
    };

    // ---- Scroll: one scrub to the runway's end. Wide: from scroll 0 (the runway sits under the header, lane.css).
    // Phone: from the moment clearFold has cleared the fold (layout boxes
    // only: the tag's offset inside the stage plus the runway's top; transforms never change them). ----
    const foldStart = () => {
      if (!clearFold) return 0;
      let y = 0, n = clearFold;
      while (n && n !== stage) { y += n.offsetTop; n = n.offsetParent; }
      if (n !== stage) return 0;
      const top = runway.getBoundingClientRect().top + scrollY;
      return Math.min(top, Math.max(0, Math.ceil(top + y + clearFold.offsetHeight + 12 - innerHeight)));
    };
    // Follower (fix round 3). The scene mounts after first paint, and for its first moments the scrub cannot be trusted
    // to move smoothly: a visitor may already be part-way down the runway, and for 0.5 s after it registers
    // ScrollTrigger sets a scrubbed animation directly instead of easing it (its `_startup` window), so an early wheel
    // step jumped the copy's opacity .39 in one frame. Until both have passed, a ticker step draws the scene instead:
    //   · mid-runway at mount: it starts from frame 0 and walks to where the scroll is (the scrub's own value × k, k 0 → 1
    //     power2.out over 3.4 × the distance in progress, 0.5–3.4 s: ≈ 0.9 s for a 320 px flick on a phone);
    //   · otherwise it follows the scroll the way the scrub does (exponential, τ 72 ms ≈ scrub 0.5 expo).
    // Per frame its clock advances ≤ 17 ms and the drawn progress ≤ .014, so a long task, a slow phone or a refresh
    // slows the walk instead of skipping it: the tilt moves ≤ 6.2° and the copy's opacity ≤ .18 per frame. It hands
    // over to the scrub with no seam. A position the browser set (reload, back / forward, #hash: RESTORED) is drawn
    // directly, as before.
    const proxy = { p: 0 };
    const fromZero = !RESTORED && scrollY > 0 && runway.getBoundingClientRect().bottom > 0;
    let f = RESTORED ? null : { p: 0, t: 0, D: null, warm: false };
    const draw = () => render(f ? f.p : proxy.p);
    const tween = gsap.to(proxy, { p: 1, ease: 'none', onUpdate: () => { if (!f) render(proxy.p); },
      scrollTrigger: { trigger: runway, start: wide ? 0 : foldStart, end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true,
        onRefresh: () => { layout(); draw(); } } });
    layout(); render(0);
    let followStep = null;
    if (f) {
      const ease = gsap.parseEase('power2.out'), STEP = 0.014, TAU = 0.072;
      gsap.delayedCall(0.6, () => { if (f) f.warm = true; }); // after ScrollTrigger's own 0.5 s (same GSAP clock, registered later)
      followStep = (time, dt) => {
        const d = Math.min(dt, 17) / 1000;
        f.t += d;
        // The walk's length, once: settle() has refreshed every trigger before this first tick, so proxy.p is the scroll.
        if (f.D == null) f.D = fromZero && proxy.p > 0.005 ? Math.min(3.4, Math.max(0.5, 3.4 * proxy.p)) : 0;
        const walking = f.t < f.D;
        const want = walking ? proxy.p * ease(f.t / f.D) : f.p + (proxy.p - f.p) * (1 - Math.exp(-d / TAU));
        const next = want > f.p ? Math.min(want, f.p + STEP) : Math.max(want, f.p - STEP);
        if (Math.abs(next - f.p) > 1e-5) { f.p = next; render(next); }
        if (walking || !f.warm || Math.abs(f.p - proxy.p) > 1e-4) return;
        gsap.ticker.remove(followStep); followStep = null; f = null; render(proxy.p);
      };
      gsap.ticker.add(followStep);
    }

    // will-change only while the runway is within a screen of the viewport (§4.1 Layering).
    const live = [floor, track, hero, ...boards.map((b) => b.el)];
    const wc = ScrollTrigger.create({ trigger: runway, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => {
        live.forEach((el) => { el.style.willChange = self.isActive ? 'transform' : ''; });
        [ground, haze].forEach((el) => { if (el) el.style.willChange = self.isActive ? 'opacity' : ''; });
      } });

    // A tabbed link in the end grid is never a moving far stall: jump to the runway's end first.
    const onFocus = () => {
      if (api.p >= 0.97) return;
      const end = runway.getBoundingClientRect().top + scrollY + runway.offsetHeight - innerHeight;
      smoothScrollTo(end);
    };
    cross.addEventListener('focusin', onFocus);

    // A board is a jump to its chapter (the same walk as the hero's secondary link).
    const onJump = (e) => {
      const a = e.target.closest?.('a.lane-board');
      const to = a && document.getElementById(a.hash.slice(1));
      if (!to) return;
      e.preventDefault();
      smoothScrollTo(to, { offset: -16 });
      history.replaceState(null, '', a.hash);
      if (!to.hasAttribute('tabindex')) to.tabIndex = -1;
      to.focus?.({ preventScroll: true });
    };
    track.addEventListener('click', onJump);

    // Street photos: after load, on idle, decode them all, then paint them in one batch (one repaint of the ground).
    // Save-Data: reuse the six Pick-a-lane photos already on the page instead of loading the street's own.
    let cancelled = false;
    const decode = (u) => { const im = new Image(); im.src = u; return im.decode().then(() => u); };
    const paint = async () => {
      if (cancelled) return;
      const tiles = [...cross.querySelectorAll('img')].map((i) => i.currentSrc || i.src).filter(Boolean);
      // Wide: the AVIF of each street photo, falling back to its WebP where AVIF does not decode (older Safari).
      const urls = await Promise.all(stalls.map((s, i) => {
        if (saveData) return tiles[i % Math.max(1, tiles.length)] || null;
        if (!s.file) return null;
        const webp = img(s.file);
        return (wide ? decode(webp.replace(/\.webp$/, '.avif')).catch(() => decode(webp)) : decode(webp)).catch(() => webp);
      }));
      if (cancelled) return;
      stalls.forEach((s, i) => { if (urls[i]) s.el.style.backgroundImage = `url("${urls[i]}")`; });
    };
    const start = () => whenIdle(paint);
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });

    return () => { // branch change (resize across 768): undo everything this branch wrote
      cancelled = true;
      if (followStep) gsap.ticker.remove(followStep);
      followStep = null; f = null;
      tween.scrollTrigger?.kill(); tween.kill(); wc.kill();
      cross.removeEventListener('focusin', onFocus);
      track.removeEventListener('click', onJump);
      stalls.forEach((s) => s.el.remove()); boards.forEach((b) => b.el.remove());
      [floor, track, hero, copy, ground, haze].forEach((el) => el?.removeAttribute('style'));
      cross.removeAttribute('style'); cross.classList.remove('is-live'); track.classList.remove('boards-on');
      runway.classList.remove('lane-on');
      api.p = 0; onProgress?.(0);
    };
  });
  return api;
}
