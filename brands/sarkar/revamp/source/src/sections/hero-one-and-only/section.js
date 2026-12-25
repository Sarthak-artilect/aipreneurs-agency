// Shopify port: sections/hero-one-and-only.liquid (+ assets/hero-one-and-only.js). Markup: ./markup.js (prerendered).
// Signature moment "The One & Only" (DESIGN-DIRECTION §4.1), sell-plan pass: never scroll-armed. The prerendered HTML is the
// finished state (eyebrow, H1, The Four with price and Add to Cart, "The One & Only." + "Tap to play"). A tap plays the
// existing timeline on a timer (about 9 s) inside the hero's own box (the .oo-four area, overlays only, so nothing below
// moves): per seat the square lights → opens into Bhuvan Bam's persona photo → the triplet rises word by word → the frame
// closes onto the bottle in his hand → hand-off → the king lands; then the line and the fold into The Four. A scroll,
// Skip, or a tap on the hero jumps straight to the finished state. Reduced motion / low power: the tap shows the four
// persona squares, no movement. Photos: crop and frame only, never altered; persona use is "client to confirm".
import { render, ssrId, persona, SQUARES } from './markup.js';
import { escapeHtml } from '../../lib/data.js';
import { PIECES, PIECE_ORDER } from '../../lib/pieces.js';
import { gsap, setPiece, splitWords, prefersReduced, lowPower, lenis } from '../../lib/motion.js';

export { render, ssrId };

const SEAT = 0.18;
const seatStart = (n) => 0.04 + SEAT * n;           // Throne .04, Regal .22, Noble .40, Orion .58
// 'end' is the last label: every tween is finished by END and the finished shop holds from there to p = 1.
const END = 0.95;
const PLAY_S = 9;                                    // a tap plays the whole piece in about 9 s
const LABELS = { hold: 0, throne: 0.13, regal: 0.31, noble: 0.49, orion: 0.67, one: 0.86, end: END };
const WIDE = '(min-width: 1024px)';                  // layout breakpoint (desktop split stage)
const TONES = ['light', 'dark', 'dark', 'light'];   // 2 × 2 checker (a1 light), phones and desktop
// Desktop seat steps (offsets from the seat start s). The next persona only appears once the previous king has
// landed (s + LAND + LAND_D = next s − 0.008), so a travelling cut-out never crosses another persona photo.
const DK = { rise: 0.006, occ: 0.05, out: 0.096, close: 0.102, closeD: 0.026, hand: 0.128, land: 0.135, landD: 0.037, lead: 0.008 };

function layersHTML() {
  const sq = PIECE_ORDER.map((k, i) => `<div class="oo-sq" data-piece="${k}" data-i="${i}">
      <i class="oo-sq__spot"></i><span class="board-label"></span><span class="oo-slot"><i class="oo-shadow"></i></span></div>`).join('');
  const frames = PIECE_ORDER.map((k) => {
    const p = PIECES[k]; const ph = persona(k); const b = ph.box;
    return `<div class="oo-frame" data-piece="${k}" data-square="deep">
      <div class="oo-photo" style="--bx:${b.bx}%;--by:${b.by}%;--bw:${b.bw}%;--bh:${b.bh}%">
        <span class="oo-photo__miss" aria-hidden="true">${p.name.toUpperCase()}</span>
        <span class="oo-photo__pic"><img class="persona-img" data-src="${ph.s780}" data-srcset="${ph.s780} 780w, ${ph.lg} ${ph.lgWidth}w"
          sizes="(min-width: 1024px) 36vw, 84vw" width="780" height="975" alt="${ph.alt}" decoding="async"></span>
        <span class="oo-bbox" aria-hidden="true"></span>
        <span class="confirm-tag">Client to confirm</span>
      </div>
    </div>`;
  }).join('');
  // Triplet + occasion: a layer of their own (not inside the clipped frame). Phones: over the frame's letterbox under
  // the photo. Desktop: the column between the photo and the board, bottom-aligned with the board (§4.1 Desktop).
  const words = PIECE_ORDER.map((k) => {
    const p = PIECES[k];
    return `<div class="oo-words" data-piece="${k}" aria-hidden="true">
      <p class="oo-wname"><span class="board-label" data-sq></span><span>${p.name}</span></p>
      <p class="oo-trip">${p.triplet.map((w) => `<span class="w"><span>${w}</span></span>`).join('')}</p>
      <p class="oo-occ">${p.occasion}</p>
    </div>`;
  }).join('');
  return { rest: `<div class="oo-board" aria-hidden="true"><div class="oo-board__grid">${sq}</div></div>${frames}${words}<div class="oo-prog" aria-hidden="true">${PIECE_ORDER.map((k) => `<i data-piece="${k}"></i>`).join('')}</div>` };
}

export function mount(el) {
  // Add to Cart ([data-atc]) is delegated once for the whole page in pages/home.js.
  const four = el.querySelector('.oo-four');
  const cueBtn = el.querySelector('.oo-cue');
  if (!four || !cueBtn) return;
  const reduced = lowPower() || prefersReduced();
  const { rest } = layersHTML();
  four.insertAdjacentHTML('beforeend', `${rest}<button class="oo-skip" type="button">Skip</button>`);
  const skipBtn = el.querySelector('.oo-skip');
  const the4 = el.querySelector('.the-four');

  const q = (s) => [...el.querySelectorAll(s)];
  const squares = q('.oo-sq');
  const prog = q('.oo-prog i');
  const progWrap = el.querySelector('.oo-prog');
  const spots = q('.oo-sq__spot');
  const slots = q('.oo-slot');
  const shadows = q('.oo-shadow');
  const frames = q('.oo-frame');
  const photos = q('.oo-photo__pic img');
  const bboxes = q('.oo-bbox');
  const wordLayers = q('.oo-words');
  const trips = wordLayers.map((f) => [...f.querySelectorAll('.oo-trip .w > span')]);
  const photoBoxes = q('.oo-photo');
  const board = el.querySelector('.oo-board');
  const grid = el.querySelector('.oo-board__grid');
  const lineEl = el.querySelector('.oo-line');
  const occs = q('.oo-occ');
  const wnames = q('.oo-wname');
  const tiles = q('.tile');
  const cuts = q('.tile__img');
  const tilePieces = q('.tile__piece');
  const tileBgs = q('.tile__bg');
  const lineWordsEl = el.querySelector('.oo-line__words');
  const sig = el.querySelector('.oo-line__sig');
  let lineWords = [];
  const stage = four;

  /* Persona loading (§4.1 LCP strategy): Throne now, Regal at idle after load, the rest one seat ahead. */
  const loadPhoto = (n) => {
    const im = photos[n];
    if (!im || im.dataset.loaded) return;
    im.dataset.loaded = '1';
    im.srcset = im.dataset.srcset; im.src = im.dataset.src;
    const ready = () => im.closest('.oo-photo').classList.add('is-ready');
    (im.decode ? im.decode() : Promise.reject()).then(ready, () => im.addEventListener('load', ready, { once: true }));
  };
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));

  /* Persona photos load in idle time after the page, so a tap starts on a painted photo. */
  const warm = () => { loadPhoto(0); loadPhoto(1); };
  if (!reduced) { if (document.readyState === 'complete') idle(warm); else addEventListener('load', () => idle(warm), { once: true }); }

  /* Board tones and labels: a 2 × 2 board at every width. */
  const applyLayout = () => {
    const mode = matchMedia(WIDE).matches ? 'desktop' : 'phone';
    squares.forEach((s, i) => {
      const name = SQUARES[mode][i];
      s.dataset.tone = TONES[i];
      s.querySelector('.board-label').textContent = name;
      // Edge labels (files under the bottom row, ranks left of the first column): decoration only (§6).
      if (i >= 2) s.dataset.file = name[0]; else delete s.dataset.file;
      if (i % 2 === 0) s.dataset.rank = name[1]; else delete s.dataset.rank;
      wordLayers[i].querySelector('[data-sq]').textContent = name;
    });
  };

  let natural = 460;
  let tl = null;
  let playing = false;
  let strip = null;
  let last = { piece: undefined, ended: null, seat: null, done: -1 };

  function measure() {
    gsap.set(photoBoxes, { clearProps: 'transform,scale' }); // keep their --bx/--by/--bw/--bh inline vars
    gsap.set([...cuts, ...photos, ...frames, board, grid, ...wordLayers, ...lineWords, ...shadows, ...spots, ...squares, skipBtn, sig, lineWordsEl, ...tileBgs, ...tilePieces, ...occs, ...wnames, ...trips.flat(), ...q('.tile [data-rise]')],
      { clearProps: 'all' });
    applyLayout();
    const S = four.getBoundingClientRect();
    const rel = (node) => { const r = node.getBoundingClientRect(); return { x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height }; };
    return PIECE_ORDER.map((k, i) => {
      const img = rel(cuts[i]); const F = rel(frames[i]);
      let B = rel(bboxes[i]);
      const photoBox = rel(bboxes[i].parentElement);
      if (!(B.w > 4 && B.h > 4)) B = { x: photoBox.x + photoBox.w * 0.35, y: photoBox.y + photoBox.h * 0.275, w: photoBox.w * 0.3, h: photoBox.h * 0.45 };
      return { img, F, B, sq: rel(squares[i]), slot: rel(slots[i]), photo: photoBox, S, grid: rel(grid), line: rel(four) };
    });
  }

  /** Uniform scale (never distorts the bottle): contain `r` inside `t`; bottom-aligned when it stands on a square. */
  const fit = (r, t, bottom = false) => {
    const s = Math.min(t.w / r.w, t.h / r.h);
    const cx = t.x + t.w / 2; const cy = bottom ? t.y + t.h - (r.h * s) / 2 : t.y + t.h / 2;
    return { x: cx - (r.x + r.w / 2), y: cy - (r.y + r.h / 2), scale: s };
  };
  /** Clip insets [top, right, bottom, left] in px of rect t inside frame F. */
  const inset = (t, F) => [t.y - F.y, F.x + F.w - t.x - t.w, F.y + F.h - t.y - t.h, t.x - F.x];
  const OPEN = [0, 0, 0, 0];
  const clipCSS = (a) => `inset(${a.map((v) => `${v.toFixed(1)}px`).join(' ')})`;
  /** Scrubbed clip from inset a to inset b. Interpolated by hand: GSAP's string tween of clip-path held the start
   *  value on the first forward pass through this timeline (it only snapped to the end), so the frame never
   *  visibly contracted onto the bottle. A proxy tween writes the exact inset at every progress, both directions. */
  const clipTween = (t, el, a, b, vars, at) => {
    const o = { k: 0 };
    t.to(o, { k: 1, ...vars, onUpdate: () => { el.style.clipPath = clipCSS(a.map((v, i) => v + (b[i] - v) * o.k)); } }, at);
  };
  /** Clip start for seat n: its square when the square sits inside the frame (phones); on the desktop split the
   *  square is outside the frame (e–h vs a–d), so the clip starts as a zero-width slit on the frame's right edge at
   *  the square's row and opens leftwards, away from the lit square. */
  const fromSquare = (sq, F) => {
    if (sq.x >= F.x && sq.x + sq.w <= F.x + F.w) return inset(sq, F);
    const y = Math.max(F.y, sq.y); const h = Math.min(F.y + F.h, sq.y + sq.h) - y;
    return inset({ x: F.x + F.w, y, w: 0, h: Math.max(0, h) }, F);
  };
  let shift = 0; // desktop: the accent switch leads by DK.lead (the next frame is already there)

  function onUpdate(self) {
    const p = self.progress;
    const piece = p < 0.22 - shift ? 'throne' : p < 0.40 - shift ? 'regal' : p < 0.58 - shift ? 'noble' : p < 0.76 ? 'orion' : null;
    if (piece !== last.piece) { last.piece = piece; setPiece(piece); }
    const ended = p >= END;
    if (ended !== last.ended) { last.ended = ended; el.classList.toggle('is-ended', ended); }
    const seat = p >= 0.76 ? 4 : p < 0.04 ? 0 : Math.min(3, Math.floor((p - 0.04) / SEAT));
    if (seat !== last.seat) { last.seat = seat; prog.forEach((b, i) => { b.classList.toggle('is-done', i < seat); b.classList.toggle('is-now', i === seat); }); }
    // Load personas one seat ahead.
    if (p > 0) loadPhoto(1);
    for (let n = 0; n < 4; n++) if (p >= seatStart(n) - 0.02) loadPhoto(n + 2);
  }

  function build() {
    const g = measure();
    const wide = matchMedia(WIDE).matches;
    shift = wide ? DK.lead : 0;
    // Desktop: the play layers run from the four's top to the bottom edge of the hero (inside it, nothing shifts).
    // Phones: the box is the width-based persona box, capped to the screen so the words, progress row and Skip fit.
    natural = four.clientHeight;
    const R = wide ? Math.round(el.getBoundingClientRect().bottom - four.getBoundingClientRect().top) : natural;
    four.style.setProperty('--area-h', `${R}px`);
    four.style.setProperty('--play-h', `${Math.min(R, Math.round((innerWidth - 2 * 16) * 1.25 + 158 + 12), Math.max(300, innerHeight - 68))}px`);

    // Start state (the rewind of the prerendered end state).
    gsap.set(spots, { opacity: (i) => (i === 0 ? 1 : 0) });
    // Phones: each frame opens out of its square. Desktop: frames are full size from the start and cross-fade.
    frames.forEach((f, i) => gsap.set(f, { autoAlpha: 0, clipPath: clipCSS(wide ? OPEN : fromSquare(g[i].sq, g[i].F)) }));
    gsap.set(photos, { opacity: 0, scale: wide ? 1.06 : 1.12 });
    gsap.set(trips.flat(), { yPercent: 110, opacity: 0, fontWeight: 300 });
    gsap.set([...occs, ...wnames], { opacity: 0 });
    if (wide) {
      // Hold (p 0–.04) is a composed split on desktop: Throne's frame already open at full size in columns 1–6,
      // the board on 7–12 with Throne's triplet and occasion line set under it.
      gsap.set(frames[0], { autoAlpha: 1 });
      gsap.set(photos[0], { opacity: 1, scale: 1 });
      gsap.set(trips[0], { yPercent: 0, opacity: 1, fontWeight: (j) => (j === trips[0].length - 1 ? 800 : 400) });
      gsap.set([occs[0], wnames[0]], { opacity: 1 });
    }
    cuts.forEach((c, i) => gsap.set(c, { opacity: 0, ...fit(g[i].img, g[i].B) }));
    gsap.set(shadows, { opacity: 0, scaleX: 0.4 });
    gsap.set(lineWordsEl, { opacity: 1 });
    gsap.set(lineWords, { yPercent: 110, opacity: 0 });
    gsap.set(lineWords[lineWords.length - 1], { fontWeight: 300 });
    gsap.set(sig, { opacity: 0 });
    gsap.set(tileBgs, { opacity: 0 });
    gsap.set(tilePieces, { '--shadow-o': 0 });
    gsap.set(q('.tile [data-rise]'), { opacity: 0, y: 16 });

    // No snap: 'labelsDirectional' + Lenis produced non-monotonic states (it could pull the scroll back a seat, or
    // out of the finished shop). Progress maps 1:1 to the scroll position, so every state is reachable both ways.
    tl = gsap.timeline({ paused: true, onUpdate: () => onUpdate({ progress: tl.progress() }), onComplete: () => finish() });
    ((t) => {
      t.set({}, {}, 1); // timeline length = 1, positions are absolute progress
      Object.entries(LABELS).forEach(([k, v]) => t.addLabel(k, v));
      PIECE_ORDER.forEach((k, n) => {
        const s = seatStart(n); const G = g[n];
        if (wide) {
          // Desktop: the persona holds (frame full size, words beside it), then closes onto the bottle; the cut-out
          // travels from the bottle box across to its square. Throne is already open at p = 0.
          if (n > 0) {
            const xf = s - DK.lead;
            t.to(spots[n], { opacity: 1, duration: 0.018, ease: 'power2.out' }, xf);
            t.to(spots[n - 1], { opacity: 0.35, duration: 0.018, ease: 'power2.out' }, xf);
            t.to(frames[n], { autoAlpha: 1, duration: 0.02, ease: 'none' }, xf);
            t.to(photos[n], { opacity: 1, duration: 0.014, ease: 'none' }, xf);
            t.to(photos[n], { scale: 1, duration: 0.05, ease: 'power3.out' }, xf);
            t.to(wnames[n], { opacity: 1, duration: 0.014, ease: 'none' }, xf);
            trips[n].forEach((w, j) => {
              const at = s + DK.rise + j * 0.018;
              t.to(w, { yPercent: 0, opacity: 1, fontWeight: 800, duration: 0.018, ease: 'expo.out' }, at);
              if (j < trips[n].length - 1) t.to(w, { fontWeight: 400, duration: 0.012, ease: 'none' }, at + 0.018);
            });
            t.to(occs[n], { opacity: 1, duration: 0.012, ease: 'none' }, s + DK.occ);
          }
          t.to([...trips[n], occs[n], wnames[n]], { opacity: 0, yPercent: -30, duration: 0.012, ease: 'power1.in' }, s + DK.out);
          clipTween(t, frames[n], OPEN, inset(G.B, G.F), { duration: DK.closeD, ease: 'power3.inOut' }, s + DK.close);
          // Hand-off, then the travel across to the square (a deliberate move, so in-out rather than a snap).
          t.to(cuts[n], { opacity: 1, duration: 0.007, ease: 'none' }, s + DK.hand);
          t.to(frames[n], { autoAlpha: 0, duration: 0.007, ease: 'none' }, s + DK.hand);
          t.to(cuts[n], { ...fit(G.img, G.slot, true), duration: DK.landD, ease: 'power3.inOut' }, s + DK.land);
          t.to(shadows[n], { opacity: 0.6, scaleX: 1, duration: 0.012, ease: 'power2.out' }, s + DK.land + DK.landD - 0.008);
          return;
        } else {
        // 1 Light
        t.to(spots[n], { opacity: 1, duration: 0.018, ease: 'power2.out' }, s);
        if (n > 0) t.to(spots[n - 1], { opacity: 0.35, duration: 0.018, ease: 'power2.out' }, s);
        // 2 Open: clip from the square to the full frame; photo fades in and settles from 1.12
        t.set(frames[n], { autoAlpha: 1 }, s + 0.014);
        clipTween(t, frames[n], fromSquare(G.sq, G.F), OPEN, { duration: 0.058, ease: 'power3.inOut' }, s + 0.014);
        t.to(photos[n], { opacity: 1, duration: 0.02, ease: 'none' }, s + 0.014);
        t.to(photos[n], { scale: 1, duration: 0.058, ease: 'power3.out' }, s + 0.014);
        // The frame takes over the board's area, so the board and the kings already standing step back while
        // it is open (no squares peeking around a half-open or closing frame); they return as this king lands.
        t.to([board, ...cuts.slice(0, n)], { opacity: 0, duration: 0.02, ease: 'power1.in' }, s + 0.014);
        t.to([board, ...cuts.slice(0, n)], { opacity: 1, duration: 0.016, ease: 'power1.out' }, s + 0.151);
        // 3 Speak: one word at a time, its weight swells 300 → 800, the previous one settles to 400
        trips[n].forEach((w, j) => {
          const at = s + 0.054 + j * 0.018;
          t.to(w, { yPercent: 0, opacity: 1, fontWeight: 800, duration: 0.018, ease: 'expo.out' }, at);
          if (j < trips[n].length - 1) t.to(w, { fontWeight: 400, duration: 0.012, ease: 'none' }, at + 0.018);
        });
        t.to(occs[n], { opacity: 1, duration: 0.012, ease: 'none' }, s + 0.094);
        // 4 Close onto the bottle in his hand
        t.to([...trips[n], occs[n]], { opacity: 0, yPercent: -30, duration: 0.012, ease: 'power1.in' }, s + 0.112);
        clipTween(t, frames[n], OPEN, inset(G.B, G.F), { duration: 0.036, ease: 'power3.inOut' }, s + 0.112);
        }
        // 5 Hand-off: photo → cut-out (≈ 2svh of scroll, no motion)
        t.to(cuts[n], { opacity: 1, duration: 0.007, ease: 'none' }, s + 0.144);
        t.to(frames[n], { autoAlpha: 0, duration: 0.007, ease: 'none' }, s + 0.144);
        // 6 Land on the square
        t.to(cuts[n], { ...fit(G.img, G.slot, true), duration: 0.029, ease: 'expo.out' }, s + 0.151);
        t.to(shadows[n], { opacity: 0.6, scaleX: 1, duration: 0.01, ease: 'power2.out' }, s + 0.17);
      });
      // 7 The One & Only.
      t.to(spots[3], { opacity: 0.35, duration: 0.02 }, 0.76);
      let lineAt = 0.76;
      if (wide) {
        // The frame column is empty now: the board (with its four kings) moves to the centre under the line, scaled
        // to fit above the rail bar, so the beat has one focal point. The line rises once the board has arrived.
        const G0 = g[0]; const Gr = G0.grid;
        const top = Gr.y;
        const k = Math.min(1, (natural - 24 - top) / Gr.h);
        const nx = G0.S.width / 2 - (Gr.w * k) / 2;
        t.to(grid, { x: nx - Gr.x, y: top - Gr.y, scale: k, transformOrigin: '0 0', duration: 0.04, ease: 'power3.inOut' }, 0.752);
        cuts.forEach((c, i) => {
          const sl = g[i].slot;
          const moved = { x: nx + (sl.x - Gr.x) * k, y: top + (sl.y - Gr.y) * k, w: sl.w * k, h: sl.h * k };
          t.to(c, { ...fit(g[i].img, moved, true), duration: 0.04, ease: 'power3.inOut' }, 0.752);
        });
        lineAt = 0.79;
      }
      lineWords.forEach((w, j) => t.to(w, { yPercent: 0, opacity: 1, duration: 0.03, ease: 'expo.out' }, lineAt + j * 0.01));
      t.to(lineWords[lineWords.length - 1], { fontWeight: 800, duration: 0.04, ease: 'power2.out' }, lineAt + 0.02);
      t.to(sig, { opacity: 1, duration: 0.03, ease: 'none' }, lineAt + 0.04);
      // 8 Fold: the board gives way to The Four. Everything has finished by END (0.95); nothing moves after it.
      t.to([skipBtn, progWrap], { autoAlpha: 0, duration: 0.03, ease: 'none' }, 0.86);
      // Squares out and all four tile surfaces in together (no half-built panel mid-fold); each tile's text rises
      // only after its king has landed in it.
      t.to(squares, { opacity: 0, duration: 0.05, ease: 'power3.inOut' }, 0.86);
      t.to(tileBgs, { opacity: 1, duration: 0.05, ease: 'power3.inOut' }, 0.86);
      t.to(cuts, { x: 0, y: 0, scale: 1, duration: 0.07, ease: 'power3.inOut' }, 0.86);
      t.to(tilePieces, { '--shadow-o': 0.6, duration: 0.02, ease: 'none' }, 0.91);
      tiles.forEach((tile, i) => t.to(tile.querySelectorAll('[data-rise]'), { opacity: 1, y: 0, duration: 0.022, stagger: 0.003, ease: 'expo.out' }, 0.905 + i * 0.002));
    })(tl);
    tl.duration(PLAY_S);
  }

  const swallow = (e) => { if (!playing) return; e.preventDefault(); e.stopPropagation(); finish(); };
  const stop = () => finish();
  let y0 = 0;
  const onScroll = () => { if (Math.abs(scrollY - y0) > 6) finish(); };

  const onKey = (e) => { if (e.key === 'Escape') finish(); };
  four.addEventListener('focusin', (e) => { if (playing && e.target !== skipBtn) finish(); });

  function finish() {
    if (!playing) return;
    playing = false;
    tl?.kill(); tl = null;
    removeEventListener('wheel', stop); removeEventListener('touchmove', stop); removeEventListener('scroll', onScroll);
    four.removeEventListener('click', swallow, true);
    gsap.set([...cuts, ...photos, ...frames, board, grid, ...wordLayers, ...lineWords, ...shadows, ...spots, ...squares, skipBtn, progWrap, sig, lineWordsEl, ...tileBgs, ...tilePieces, ...occs, ...wnames, ...trips.flat(), ...q('.tile [data-rise]'), ...photoBoxes], { clearProps: 'all' });
    strip?.remove(); strip = null;
    prog.forEach((b) => b.classList.remove('is-done', 'is-now')); last.seat = null;
    el.classList.remove('is-playing');
    cueBtn.removeAttribute('aria-pressed');
    removeEventListener('keydown', onKey);
    setPiece(null);
    const ae = document.activeElement;
    if (!ae || ae === document.body || ae === skipBtn) cueBtn.focus({ preventScroll: true });
  }

  function play() {
    if (playing) return;
    playing = true;
    // Bring the whole stage on screen first (a tap with the button mid-screen must not play above the fold).
    const top = four.getBoundingClientRect().top + scrollY - 24;
    if (Math.abs(top - scrollY) > 4) { if (lenis) lenis.scrollTo(top, { immediate: true, force: true }); else scrollTo({ top, behavior: 'instant' }); }
    y0 = Math.round(top);
    el.classList.add('is-playing');
    skipBtn.focus({ preventScroll: true });
    addEventListener('keydown', onKey);
    cueBtn.setAttribute('aria-pressed', 'true');
    addEventListener('wheel', stop, { passive: true });
    addEventListener('touchmove', stop, { passive: true });
    requestAnimationFrame(() => { y0 = scrollY; if (playing) addEventListener('scroll', onScroll, { passive: true }); });
    four.addEventListener('click', swallow, true);
    if (reduced) {
      // No movement: the four persona squares, then Skip (or a tap) returns to the shop.
      strip = document.createElement('ul');
      strip.className = 'oo-strip'; strip.setAttribute('role', 'list'); strip.setAttribute('aria-label', 'Bhuvan Bam as the four pieces (client to confirm)');
      strip.innerHTML = PIECE_ORDER.map((key, i) => {
        const p = PIECES[key]; const ph = persona(key);
        return `<li class="oo-strip__item" data-piece="${key}"><figure>
          <div class="oo-strip__img"><img class="persona-img" src="${ph.s480}" width="480" height="600" alt="${escapeHtml(ph.alt)}" decoding="async"></div>
          <figcaption><span class="board-label">${SQUARES.phone[i]}</span><span class="oo-strip__name">${p.name}</span></figcaption>
        </figure></li>`;
      }).join('');
      four.append(strip);
      return;
    }
    if (!lineWords.length) lineWords = splitWords(lineWordsEl);
    loadPhoto(0); loadPhoto(1); loadPhoto(2); loadPhoto(3);
    build();
    setPiece('throne');
    tl.play(0);
  }

  el.classList.add('is-ready');
  cueBtn.addEventListener('click', play);
  skipBtn.addEventListener('click', finish);
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; finish(); } });
}
