// glyphMatrix (DESIGN-DIRECTION §4.12): the real logo as a field of glyphs on a 2D canvas.
// Reads the real SVG geometry (lib/logo.js), samples s x s per cell, one particle per covered cell, springs
// (stiffness 55, damping 9) in Float32Arrays, one glyph atlas drawn with drawImage, DPR capped.
// Desktop: rest wobble .22 cell, glyph re-roll every 1.8 s, pointer flick (radius 6 cells), click bursts (radius 24)
//          then routes at 450 ms. Phone: one auto-sweep on entry, a soft ripple every 4 s, drag ripples
//          (touch-action: pan-y), tap bursts then routes; idle between ripples costs nothing (loop sleeps).
// Runs only while in view and the tab is visible. Keyboard and modified clicks skip the burst.
// Reduced motion: one static frame, no rAF. The <a href> stays the real link throughout.
// Lazy: imported by sections/footer when it is 800 px from view.
import { prefersReduced } from './motion.js';

const TIERS = [0.92, 0.62, 0.4, 0.22];
const MINT = '183 226 199';

const loadDoc = (doc) => new Promise((res, rej) => {
  const im = new Image();
  im.onload = () => res(im); im.onerror = rej;
  im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(doc)}`;
});

/**
 * @param {HTMLAnchorElement} link  the real link; the canvas lives inside it
 * @param {object} o
 *   layout(w, h, phone) -> [{ doc, x, y, w, h }] where to draw each SVG source, in CSS px of the canvas
 *   charset, cols, cap, dpr, sample, phone (bool)
 *   observe: element whose intersection means "revealed" (a sentinel at the end of <main> for a curtain footer,
 *            which is always geometrically on screen under the page); defaults to the canvas
 */
export async function glyphMatrix(link, {
  layout, charset = '01<>/{}+=*.:AI', cols = 120, cap = 6000, dpr = 2, sample = 3, phone = false,
  wobble = phone ? 0 : 0.22, reroll = 1.8, hover = { radius: 6, k: 0.4, max: 300 }, burst = { radius: 24, strength: 200 },
  routeDelay = 450, autoSweep = phone, ripple = phone ? { every: 4, radius: 8, strength: 30 } : null,
  observe = null, sweepMargin = '0px 0px -40% 0px',
} = {}) {
  const canvas = link.querySelector('canvas') || link.appendChild(Object.assign(document.createElement('canvas'), { ariaHidden: 'true' }));
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const reduced = prefersReduced();
  const chars = [...charset];

  // Sources: decode every distinct SVG once.
  const docs = new Map();
  const getImg = async (doc) => { if (!docs.has(doc)) docs.set(doc, await loadDoc(doc)); return docs.get(doc); };

  let W = 0, H = 0, D = 1, cell = 0, cellH = 0, n = 0;
  let ox, oy, dx, dy, vx, vy, ph, tier, glyph;
  let atlas = null, gw = 0, gh = 0;

  async function build() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    D = Math.min(devicePixelRatio || 1, dpr);
    canvas.width = Math.round(W * D); canvas.height = Math.round(H * D);
    const parts = layout(W, H, phone);
    const imgs = await Promise.all(parts.map((p) => getImg(p.doc)));

    let c = cols;
    for (let attempt = 0; attempt < 4; attempt++) {
      cell = W / c; cellH = cell * 1.25;
      const rows = Math.floor(H / cellH);
      const sw = c * sample, sh = rows * sample, sx = sample / cell, sy = sample / cellH;
      const off = new OffscreenCanvasLike(sw, sh);
      parts.forEach((p, i) => off.ctx.drawImage(imgs[i], p.x * sx, p.y * sy, p.w * sx, p.h * sy));
      const data = off.ctx.getImageData(0, 0, sw, sh).data;
      const cov = [];
      for (let ry = 0; ry < rows; ry++) for (let cx = 0; cx < c; cx++) {
        let a = 0;
        for (let yy = 0; yy < sample; yy++) for (let xx = 0; xx < sample; xx++) a += data[(((ry * sample + yy) * sw) + cx * sample + xx) * 4 + 3];
        a /= sample * sample * 255;
        if (a > 0.12) cov.push(cx, ry, a);
      }
      n = cov.length / 3;
      if (n > cap && attempt < 3) { c = Math.floor(c / Math.sqrt(n / cap)); continue; }
      n = Math.min(n, cap);
      ox = new Float32Array(n); oy = new Float32Array(n); dx = new Float32Array(n); dy = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n); ph = new Float32Array(n); tier = new Uint8Array(n); glyph = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        const a = cov[i * 3 + 2];
        ox[i] = (cov[i * 3] + 0.5) * cell; oy[i] = (cov[i * 3 + 1] + 0.5) * cellH;
        tier[i] = a > 0.85 ? 0 : a > 0.6 ? 1 : a > 0.35 ? 2 : 3;
        glyph[i] = (Math.random() * chars.length) | 0;
        ph[i] = Math.random() * Math.PI * 2;
      }
      break;
    }
    buildAtlas();
    draw();
  }

  function buildAtlas() {
    gw = Math.ceil(cell * D); gh = Math.ceil(cellH * D);
    atlas = document.createElement('canvas');
    atlas.width = gw * chars.length; atlas.height = gh * TIERS.length;
    const a = atlas.getContext('2d');
    a.font = `500 ${Math.round(cellH * 0.86 * D)}px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`;
    a.textAlign = 'center'; a.textBaseline = 'middle';
    TIERS.forEach((alpha, t) => {
      a.fillStyle = t === 0 ? `rgb(${MINT} / ${alpha})` : `rgb(255 255 255 / ${alpha})`;
      chars.forEach((ch, g) => a.fillText(ch, g * gw + gw / 2, t * gh + gh / 2 + D));
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < n; i++) {
      ctx.drawImage(atlas, glyph[i] * gw, tier[i] * gh, gw, gh,
        ((ox[i] + dx[i]) * D - gw / 2) | 0, ((oy[i] + dy[i]) * D - gh / 2) | 0, gw, gh);
    }
  }

  await build();
  if (reduced) return { destroy() {} };

  /* ---------- motion ---------- */
  const scale = () => cell / 4; // strengths are tuned in "cells", so phone and desktop feel alike
  function kick(px, py, radiusCells, strength, dirX = 0, dirY = 0) {
    const R = radiusCells * cell, R2 = R * R, s = strength * scale();
    for (let i = 0; i < n; i++) {
      const ex = ox[i] + dx[i] - px, ey = oy[i] + dy[i] - py, d2 = ex * ex + ey * ey;
      if (d2 > R2) continue;
      const d = Math.sqrt(d2) || 1, f = (1 - d / R) * s;
      // Radial push, plus a share of the pointer's own direction for flicks.
      vx[i] += (ex / d) * f + dirX * f * 0.5; vy[i] += (ey / d) * f + dirY * f * 0.5;
    }
    wake();
  }

  let raf = 0, last = 0, t = 0, visible = false, lastReroll = 0, lastRipple = 0, sweep = null;
  function step(now) {
    raf = 0;
    const dt = Math.min(1 / 30, (now - (last || now)) / 1000 || 1 / 60); last = now; t += dt;
    let energy = 0;
    const amp = wobble * cell;
    for (let i = 0; i < n; i++) {
      const wx = amp ? Math.sin(t * 1.3 + ph[i]) * amp : 0, wy = amp ? Math.cos(t * 1.1 + ph[i] * 1.7) * amp : 0;
      vx[i] += (-55 * (dx[i] - wx) - 9 * vx[i]) * dt; vy[i] += (-55 * (dy[i] - wy) - 9 * vy[i]) * dt;
      dx[i] += vx[i] * dt; dy[i] += vy[i] * dt;
      energy += Math.abs(vx[i]) + Math.abs(vy[i]);
    }
    if (reroll && (now - lastReroll) / 1000 > reroll && !phone) { rerollSome(0.08); lastReroll = now; }
    if (sweep) {
      const p = (now - sweep.t0) / 1100;
      if (p >= 1) sweep = null;
      else { const x = -0.05 * W + p * 1.1 * W; kick(x, H * 0.5, hover.radius, hover.k * hover.max * 0.6, 1, 0); }
    }
    if (ripple && now - lastRipple > ripple.every * 1000) {
      lastRipple = now;
      const i = (Math.random() * n) | 0;
      if (n) { rerollSome(0.15); kick(ox[i], oy[i], ripple.radius, ripple.strength); }
    }
    draw();
    const restless = amp > 0 || sweep || energy / Math.max(1, n) > 0.05;
    if (visible && !document.hidden && (restless || ripple)) {
      // Phone idle: when settled, sleep until the next ripple instead of drawing every frame.
      if (!restless && ripple) { setTimeoutWake(ripple.every * 1000 - (now - lastRipple)); return; }
      raf = requestAnimationFrame(step);
    }
  }
  let sleepTimer = 0;
  function setTimeoutWake(ms) { clearTimeout(sleepTimer); sleepTimer = setTimeout(wake, Math.max(16, ms)); }
  function wake() { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(step); } }
  function rerollSome(share) { const m = Math.ceil(n * share); for (let k = 0; k < m; k++) glyph[(Math.random() * n) | 0] = (Math.random() * chars.length) | 0; }

  // Pointer: hover flicks on desktop, drag ripples on touch (touch-action: pan-y is set in the footer CSS).
  let lp = null;
  const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const onMove = (e) => {
    const [x, y] = local(e), now = performance.now();
    if (lp) {
      const ddx = x - lp.x, ddy = y - lp.y, dist = Math.hypot(ddx, ddy), dts = Math.max(8, now - lp.t) / 1000;
      const speed = Math.min(dist / dts / 10, hover.max);
      if (dist > 0.5) kick(x, y, hover.radius, hover.k * speed, ddx / dist, ddy / dist);
    }
    lp = { x, y, t: now };
  };
  const onLeave = () => { lp = null; };
  const onClick = (e) => {
    // Keyboard (detail 0) and modified clicks go straight through, no burst.
    if (e.detail === 0 || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const [x, y] = local(e);
    kick(x, y, burst.radius, burst.strength);
    if (link.target === '_blank') return; // new tab must open inside the tap handler (popup blockers)
    e.preventDefault();
    setTimeout(() => { location.href = link.href; }, routeDelay);
  };
  link.addEventListener('pointermove', onMove, { passive: true });
  link.addEventListener('pointerleave', onLeave);
  link.addEventListener('click', onClick);

  // Visibility: a curtain footer is always under the page, so the caller passes a sentinel at the end of <main>.
  const target = observe || canvas;
  let swept = false;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting || (observe && e.boundingClientRect.bottom < 0);
    if (visible) { lastRipple = performance.now(); wake(); }
  });
  io.observe(target);
  const sweepIO = autoSweep ? new IntersectionObserver(([e]) => {
    if (!swept && (e.isIntersecting || e.boundingClientRect.bottom < 0)) { swept = true; sweep = { t0: performance.now() }; wake(); sweepIO.disconnect(); }
  }, { rootMargin: sweepMargin }) : null;
  sweepIO?.observe(target);
  const onVis = () => !document.hidden && wake();
  document.addEventListener('visibilitychange', onVis);

  let rw = W, rto = 0;
  const ro = new ResizeObserver(() => {
    clearTimeout(rto);
    rto = setTimeout(async () => {
      const w = Math.round(canvas.getBoundingClientRect().width);
      if (Math.abs(w - rw) > 2) { rw = w; await build(); wake(); }
    }, 150);
  });
  ro.observe(canvas);

  return {
    destroy() {
      cancelAnimationFrame(raf); clearTimeout(sleepTimer); io.disconnect(); sweepIO?.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      link.removeEventListener('pointermove', onMove); link.removeEventListener('pointerleave', onLeave); link.removeEventListener('click', onClick);
    },
  };
}

/** Plain offscreen 2D canvas (OffscreenCanvas where available; a detached <canvas> otherwise). */
function OffscreenCanvasLike(w, h) {
  const c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h });
  return { canvas: c, ctx: c.getContext('2d', { willReadFrequently: true }) };
}
