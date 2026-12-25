// The 2D layer above the WebGL stage: three long lines that cross the screen through the mark and stay still until
// they are touched, the electricity that jumps between them when one is, and the blast's flash, ring and sparks.
// Technique studied on trionn.com: lines as screen-space curves forced through an anchor on the object, a touch as
// several short bursts of bolts to the neighbouring lines. Drawing code, shapes and numbers are our own.
// Nothing here uses canvas shadows (they cost whole frames on large screens): glow is drawn as wider, fainter strokes.
// The canvas is only redrawn while something on it is changing.
const TAU = Math.PI * 2, N = 110, MAX_PIXELS = 3.6e6;
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/** Midpoint-displacement bolt from a to b. */
function jag(a, b, rough, depth, out = []) {
  if (depth <= 0) { out.push(b); return out; }
  const dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1;
  const off = (Math.random() - 0.5) * len * rough;
  const m = [(a[0] + b[0]) / 2 - (dy / len) * off, (a[1] + b[1]) / 2 + (dx / len) * off];
  jag(a, m, rough, depth - 1, out); jag(m, b, rough, depth - 1, out); return out;
}

export function createFx(canvas, { phone = false } = {}) {
  const ctx = canvas.getContext('2d'); let W = 0, H = 0, dpr = 1, time = 0, stale = true, drawn = -1;
  const items = []; const timers = []; let ring = null;
  const api = { reveal: 0, onArrive: null, onZap: null };
  function resize(w, h) {
    if (w === W && h === H) return;
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / Math.max(1, w * h)));
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); layout();
  }

  // ---- lines
  // a / b: where a curved line enters and leaves the stage ([x, y] as shares of its width and height); or dir(): the unit direction of a straight one.
  // anchor(): where it passes through the mark.
  const lines = [];
  function setLines(defs) { lines.length = 0; for (const d of defs) lines.push({ ...d, x: new Float32Array(N), y: new Float32Array(N), w: new Float32Array(N), glow: 0, armed: true, ok: false }); layout(); }
  // where the words are: the lines fade out before they reach them, and cannot be touched there
  let keep = [];
  const clear = (x, y) => { let w = 1; for (const r of keep) { const d = Math.max(r.x - x, x - r.r, r.y - y, y - r.b); w = Math.min(w, clamp(d / 46)); } return w; };
  /** Lays the lines out once. They do not move after that. */
  function layout() {
    for (const L of lines) {
      const a = L.anchor(); if (!a) { L.ok = false; continue; }
      if (L.dir) { // a straight line through the anchor, off both edges of the stage; the anchor stays the middle sample
        const d = L.dir(); if (!d) { L.ok = false; continue; }
        const reach = (sx, sy) => Math.min(sx > 0 ? (W + 40 - a[0]) / sx : sx < 0 ? (-40 - a[0]) / sx : 1e9, sy > 0 ? (H + 40 - a[1]) / sy : sy < 0 ? (-40 - a[1]) / sy : 1e9);
        const t0 = reach(-d[0], -d[1]), t1 = reach(d[0], d[1]), m = (N - 1) / 2;
        for (let i = 0; i < N; i++) { const t = i <= m ? -t0 * (1 - i / m) : t1 * ((i - m) / m); L.x[i] = a[0] + d[0] * t; L.y[i] = a[1] + d[1] * t; L.w[i] = clear(L.x[i], L.y[i]); }
        L.ok = true; continue;
      }
      const p0 = [W * L.a[0], H * L.a[1]], p2 = [W * L.b[0], H * L.b[1]];
      const cx = 2 * a[0] - (p0[0] + p2[0]) / 2, cy = 2 * a[1] - (p0[1] + p2[1]) / 2; // control point that puts the anchor at the middle of the curve
      for (let i = 0; i < N; i++) { const s = i / (N - 1), u = 1 - s; L.x[i] = u * u * p0[0] + 2 * s * u * cx + s * s * p2[0]; L.y[i] = u * u * p0[1] + 2 * s * u * cy + s * s * p2[1]; L.w[i] = clear(L.x[i], L.y[i]); }
      L.ok = true;
    }
    stale = true;
  }
  function drawLines() {
    const r = api.reveal; if (r <= 0) return;
    const mid = (N - 1) / 2, half = Math.max(1, Math.round(mid * r));
    ctx.lineCap = 'round';
    for (const L of lines) {
      if (!L.ok) continue;
      const i0 = Math.round(mid - half), i1 = Math.round(mid + half); ctx.lineWidth = 1.1 + L.glow * 0.6;
      // drawn in short runs: dimmer where the line passes behind the mark, gone where the words are
      for (let i = i0; i < i1; i += 2) {
        const j = Math.min(i1, i + 2), dip = clamp(Math.abs((i + j) / 2 - mid) / (N * 0.13)); const a = (0.14 + 0.36 * dip + L.glow * (0.3 + 0.15 * dip)) * Math.min(L.w[i], L.w[j]);
        if (a < 0.01) continue;
        ctx.strokeStyle = `rgba(128,142,168,${a.toFixed(3)})`; ctx.beginPath(); ctx.moveTo(L.x[i], L.y[i]); for (let k = i + 1; k <= j; k++) ctx.lineTo(L.x[k], L.y[k]); ctx.stroke();
      }
    }
  }
  /** Nearest point on any line to (x, y). */
  function hit(x, y) {
    let best = null;
    lines.forEach((L, li) => { if (!L.ok) return; for (let i = 0; i < N; i++) { if (L.w[i] < 0.5) continue; const d = Math.hypot(L.x[i] - x, L.y[i] - y); if (!best || d < best.d) best = { li, idx: i, d, x: L.x[i], y: L.y[i] }; } });
    return best;
  }
  const at = (L, i) => { i = clamp(Math.round(i), 0, N - 1); return [L.x[i], L.y[i]]; };
  function nearestOn(L, p) { let bi = 0, bd = 1e9; for (let i = 0; i < N; i += 2) { const d = Math.hypot(L.x[i] - p[0], L.y[i] - p[1]); if (d < bd) { bd = d; bi = i; } } return bi; }

  // ---- strokes: a white core inside two wider, fainter passes
  function stroke(pts, alpha, width, glow = '80,150,255', core = '255,255,255', mid = '140,195,255') {
    if (pts.length < 2 || alpha <= 0) return;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = `rgba(${glow},${alpha * 0.12})`; ctx.lineWidth = width * 10; ctx.stroke();
    ctx.strokeStyle = `rgba(${glow},${alpha * 0.26})`; ctx.lineWidth = width * 5; ctx.stroke();
    ctx.strokeStyle = `rgba(${mid},${alpha * 0.75})`; ctx.lineWidth = width * 2.4; ctx.stroke();
    ctx.strokeStyle = `rgba(${core},${alpha})`; ctx.lineWidth = width; ctx.stroke();
  }
  const dot = (p, r, rgb, a) => { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); };

  /** A bolt from a to b: it re-strikes on a new path every few frames, with an optional fork. */
  function bolt(a, b, { life = 0.1, width = 1.4, forks = 0, rough = 0.24 } = {}) {
    let path = null, next = 0;
    items.push({ t: 0, life, draw(t) {
      if (t >= next) { const main = jag(a, b, rough, 3, [a]); const tw = []; for (let f = 0; f < forks; f++) { const s = main[Math.floor(rnd(0.25, 0.75) * main.length)]; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + rnd(-1.1, 1.1); const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * rnd(0.16, 0.36); tw.push(jag(s, [s[0] + Math.cos(ang) * len, s[1] + Math.sin(ang) * len], 0.34, 2, [s])); } path = { main, tw }; next = t + rnd(0.03, 0.06); }
      const alpha = (1 - t / life) * (0.6 + Math.random() * 0.4);
      stroke(path.main, alpha, width); for (const f of path.tw) stroke(f, alpha * 0.6, width * 0.7);
    } });
  }

  /** A stretch of one line shaking with current, spreading both ways from where it was touched. */
  function surge(li, idx, { life = 0.7, reach = 46, amp = 8 } = {}) {
    const L = lines[li];
    items.push({ t: 0, life, draw(t) {
      if (!L.ok) return; const k = t / life; const span = Math.max(2, Math.round(reach * (1 - Math.pow(1 - k, 2.2)))); const env = 1 - k;
      let i0 = clamp(idx - span, 0, N - 1), i1 = clamp(idx + span, 0, N - 1); const out = [];
      while (i0 < idx && L.w[i0] < 0.5) i0++; while (i1 > idx && L.w[i1] < 0.5) i1--; // the current stops where the words begin
      for (let i = i0; i <= i1; i++) { const a = at(L, i - 1), b = at(L, i + 1); const dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1; const edge = Math.min(i - i0, i1 - i) / Math.max(1, (i1 - i0) / 2); const j = (Math.random() - 0.5) * 2 * amp * env * (1.15 - edge * 0.7); out.push([L.x[i] - (dy / len) * j, L.y[i] + (dx / len) * j]); }
      stroke(out, env * (0.65 + Math.random() * 0.35), 1.25);
      dot(out[0], 24, '200,228,255', 0.8 * env); dot(out[out.length - 1], 24, '200,228,255', 0.8 * env);
    } });
  }

  /** Touching a line: several bursts, each throwing bolts to the nearest points of the neighbouring lines. */
  function touch(li, idx, power = 1) {
    const L = lines[li]; if (!L?.ok) return;
    L.glow = 1; surge(li, idx, { reach: power > 1 ? 54 : 40, amp: power > 1 ? 10 : 7 });
    const bursts = (phone ? 4 : 5) + Math.floor(rnd(0, 2)) + (power > 1 ? 2 : 0); let when = 0;
    const others = lines.map((_, i) => i).filter((i) => i !== li && lines[i].ok);
    for (let n = 0; n < bursts; n++) {
      timers.push({ at: time + when, run() {
        if (!L.ok) return; const from = at(L, idx + rnd(-3, 3));
        const picks = others.slice().sort(() => Math.random() - 0.5).slice(0, 1 + (Math.random() < 0.6 ? 1 : 0));
        const shots = phone ? 3 : 5;
        for (const o of picks) { const T = lines[o]; const j = nearestOn(T, from); const per = Math.ceil(shots / picks.length); for (let s = 0; s < per; s++) bolt(from, at(T, j + rnd(-9, 9)), { life: rnd(0.05, 0.14), width: rnd(1, 1.7), forks: Math.random() < 0.3 ? 1 : 0 }); T.glow = Math.max(T.glow, 0.55); }
        items.push({ t: 0, life: 0.09, draw(t) { dot(from, 34, '190,220,255', 0.9 * (1 - t / 0.09)); } }); api.onZap?.(power, from[0], from[1]);
      } });
      when += rnd(0.04, 0.1);
    }
    // the current runs down the line to the mark and lands on it
    timers.push({ at: time + 0.05, run() { runner(li, idx, 0.3, power); } });
  }

  /** The current of a touch: a pulse that runs along line li from sample `from` to the mark in `dur` seconds, ember head, blue tail. */
  function runner(li, from, dur = 0.4, power = 1) {
    const L = lines[li]; const mid = (N - 1) / 2;
    items.push({ t: 0, life: dur + 0.12, done: false, draw(t) {
      if (!L.ok) return; const k = clamp(t / dur); const e = k * k * (3 - 2 * k); const h = from + (mid - from) * e; const dirn = Math.sign(mid - from) || 1;
      const tail = []; const len = 16 * (1 - e * 0.5); for (let s = 0; s <= len; s += 1) tail.push(at(L, h - dirn * s));
      const fade = t > dur ? 1 - (t - dur) / 0.12 : 1;
      stroke(tail, 0.75 * fade, 1.1, '80,150,255', '225,238,255', '120,180,255');
      dot(at(L, h), 22, '90,235,150', 0.95 * fade); dot(at(L, h), 6, '225,255,235', fade);
      if (k >= 1 && !this.done) { this.done = true; api.onArrive?.(li, power); }
    } });
  }

  // owner 2026-11-23: the flash, the ring and the sparks are silver-white and quiet: no green wash over the background
  function flash(x, y, { life = 0.3, r = 420 } = {}) { items.push({ t: 0, life, draw(t) { const k = 1 - t / life; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(240,244,248,${0.2 * k * k})`); g.addColorStop(0.35, `rgba(200,210,222,${0.05 * k * k})`); g.addColorStop(1, 'rgba(200,210,222,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); } }); }
  function shock(x, y, { life = 0.75, r = 560 } = {}) { items.push({ t: 0, life, draw(t) { const k = t / life; const e = 1 - Math.pow(1 - k, 3); const w = 2.5 * (1 - k) + 0.5;
    ctx.beginPath(); ctx.ellipse(x, y, r * e, r * e * 0.62, -0.2, 0, TAU);
    ctx.strokeStyle = `rgba(200,210,222,${(1 - k) * 0.08})`; ctx.lineWidth = w * 6; ctx.stroke(); ctx.strokeStyle = `rgba(232,238,245,${(1 - k) * 0.5})`; ctx.lineWidth = w; ctx.stroke(); } }); }
  function sparks(x, y, n = 46, speed = 640) {
    const ps = Array.from({ length: n }, () => { const a = rnd(0, TAU), s = rnd(0.25, 1) * speed; return { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.8, l: rnd(0.45, 1.05), hot: Math.random() < 0.35 }; }); let last = 0;
    items.push({ t: 0, life: 1.1, draw(t) { const dt = t - last; last = t; ctx.lineCap = 'round';
      for (const p of ps) { if (t > p.l) continue; const drag = Math.exp(-2.4 * dt); p.vx *= drag; p.vy = p.vy * drag + 260 * dt; const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; const a = 1 - t / p.l; ctx.strokeStyle = p.hot ? `rgba(240,244,248,${a * 0.9})` : `rgba(190,200,214,${a * 0.7})`; ctx.lineWidth = p.hot ? 1.8 : 1.4; ctx.beginPath(); ctx.moveTo(ox - p.vx * 0.012, oy - p.vy * 0.012); ctx.lineTo(p.x, p.y); ctx.stroke(); } } });
  }

  function frame(dt) {
    time += dt;
    for (let i = timers.length - 1; i >= 0; i--) if (timers[i].at <= time) { const tm = timers.splice(i, 1)[0]; tm.run(); }
    let glowing = false; for (const L of lines) if (L.glow > 0) { L.glow = Math.max(0, L.glow - dt * 2.4); glowing = true; }
    const busy = items.length > 0 || !!ring || glowing;
    if (!busy && !stale && api.reveal === drawn) return; // still: the last frame stands
    drawn = api.reveal; stale = busy; // one clean frame after the last thing ends
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    drawLines();
    for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; it.t += dt; if (it.t >= it.life) { items.splice(i, 1); continue; } it.draw(it.t); }
    if (ring) { const { x, y, c } = ring; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 30, -TAU / 4, -TAU / 4 + TAU * c); ctx.strokeStyle = 'rgba(43,213,126,.28)'; ctx.lineWidth = 8; ctx.stroke();
      ctx.strokeStyle = `rgba(${43 + Math.round(c * 150)},${213 + Math.round(c * 40)},${126 + Math.round(c * 90)},.95)`; ctx.lineWidth = 2.5; ctx.stroke(); }
  }
  return Object.assign(api, { resize, layout, frame, setLines, setKeepOut(rects) { keep = rects; layout(); }, hit, touch, bolt, flash, shock, sparks, lines, setRing(r) { if (r || ring) stale = true; ring = r; } });
}
