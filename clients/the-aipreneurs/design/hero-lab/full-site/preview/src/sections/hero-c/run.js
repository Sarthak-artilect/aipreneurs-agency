// hero-c, the moving part. Two things run here:
//   line(): Version C final, ported from design/hero-lab/c-final/index.html (same numbers, same drawing). Scroll moves
//           the camera and throws the three switches; the line of orders itself runs on a clock.
//   film(): the tower film after the offer, as hero-d ran it (same numbers): the frame grows from .4 to full screen as
//           its section comes up, the film plays only while it is near the screen, and the site header is told which
//           surface is under it (night on the stage and the film, paper on the offer), as lib/scheme.js does elsewhere.
// Reduced motion (the CSS lays the hero out flat): one still frame of the finished line, no loop.
import { MARK_POLYGONS } from '../../lib/logo.js';
import { setHeaderScheme } from '../../lib/scheme.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function line(root) {
  var hero = root.querySelector('#hero'), stage = root.querySelector('#stage'), cv = root.querySelector('#scene'), ctx = cv.getContext('2d');
  var linesEl = root.querySelector('.c-lines'), footEl = root.querySelector('.c-foot');
  var lines = [].slice.call(root.querySelectorAll('.c-line')), words = [].slice.call(root.querySelectorAll('.c-word')), chapWord = root.querySelector('#chap-word');
  function ss(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function sm(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); } // softer start and stop, for the camera
  function out3(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
  function bump(v, c, w) { return clamp(1 - Math.abs(v - c) / w, 0, 1); }

  // The story, as shares of the scroll. Words change at BEAT; a gate is switched on just after its words arrive.
  var BEAT = [0.07, 0.21, 0.43, 0.62, 0.79];            // Today, Build, Automate, Converse, Ahead
  var ON = [0.215, 0.435, 0.625];                       // the three switches
  var CAM = [[0.31, 0.41], [0.53, 0.60], [0.80, 0.93]]; // camera: to gate 2, to gate 3, to the mark
  var LOCK = 0.93;                                      // the three gates are one mark from here

  // The gates are the logo's own chevrons. K turns logo units into world pixels (gate 1 is 360 world px tall).
  var K = 360 / 179.18, LOGO_STEP = 47.52 * K; // apex to apex in the real mark
  var POLY = MARK_POLYGONS.map(function (str) { return str.trim().split(/\s+/).map(Number); });
  var GATES = POLY.map(function (n) {
    var pts = [], ax = -1, ay = 0, i;
    for (i = 0; i < n.length; i += 2) { pts.push([n[i], n[i + 1]]); if (n[i] > ax) { ax = n[i]; ay = n[i + 1]; } }
    return pts.map(function (p) { return [(p[0] - ax) * K, (p[1] - ay) * K]; }); // local: apex at 0,0
  });
  var NAMES = ['Build', 'Automate', 'Converse'], AREAS = ['Store', 'Orders', 'Replies'], SPREAD = 640, V = 150, GAP = 22, STOP = 82;
  var SIZES = [[62, 46], [84, 58], [64, 44], [72, 52], [90, 62], [68, 48], [76, 50]]; // parcels; none narrower than 62, so the stamp clears the tape

  // The line. Work moves right. A gate run by hand lets one piece through at a time and each piece has to stop for it;
  // a gate that is on lets them run and stamps one chevron of the mark on each.
  var P = [], rel = [0, 0, 0], relDur = [1.5, 1.5, 1.5], hold = [1.5, 1.5, 1.5], pulse = [0, 0, 0], lit = [0, 0, 0], sw = [0, 0, 0];
  var g = [0, SPREAD, 2 * SPREAD], now = 0, lastSpawn = -9, seq = 0, lockT = -9, locked = false;
  function spawn() { var z = SIZES[seq++ % SIZES.length]; P.push({ x: g[0] - 1500, v: V, w: z[0], h: z[1], pass: [0, 0, 0], st: 0, stT: -9 }); lastSpawn = now; }
  function stamp(p, k) { if (lit[k] > 0.5 && p.st < 3) { p.st++; p.stT = now; } }
  function step(dt) {
    now += dt; var i, k, p, nx, stop, f, lim, before = 0, wait = [0, 0, 0], held;
    for (i = 0; i < P.length; i++) {
      p = P[i]; held = false;
      p.v = Math.min(V, p.v + (p.st ? 900 : 420) * dt); // work that has been through a live gate picks up faster
      for (k = 0; k < 3; k++) {
        if (p.pass[k]) continue;
        stop = g[k] - STOP - p.w / 2;
        if (p.x > stop + 3) { p.pass[k] = 1; stamp(p, k); continue; } // the gate moved over it (the closing shot)
        if (lit[k] < 0.5) p.v = Math.min(p.v, Math.sqrt(1040 * Math.max(0, stop - p.x)) + 8); // by hand: slow down for the gate
        break;
      }
      nx = p.x + p.v * dt;
      if (k < 3 && nx >= stop) {
        if (now >= rel[k]) { p.pass[k] = 1; relDur[k] = lit[k] > 0.5 ? 0.2 : hold[k]; rel[k] = now + relDur[k]; pulse[k] = 1; stamp(p, k); }
        else { nx = stop; p.v = 0; held = true; }
      }
      if (i > 0) { f = P[i - 1]; lim = f.x - f.w / 2 - GAP - p.w / 2; if (nx > lim) { nx = lim; p.v = Math.min(p.v, f.v); held = true; } }
      if (held && k < 3) wait[k]++;
      if (nx > p.x) p.x = nx;
      if (p.x < g[0] - STOP) before++;
    }
    // a team that falls behind works faster: past four waiting, a gate further down the line keeps pace with what arrives
    for (k = 1; k < 3; k++) hold[k] = wait[k] > 4 ? 0.74 : 1.5;
    while (P.length && P[0].x > 2 * SPREAD + 1900) P.shift();
    var last = P[P.length - 1];
    if (now - lastSpawn > 0.74 && before < 9 && (!last || last.x - last.w / 2 > g[0] - 1500 + 70)) spawn();
    for (k = 0; k < 3; k++) pulse[k] = Math.max(0, pulse[k] - dt * 2.4);
  }
  for (var w = 0; w < 900; w++) step(0.05); // the line is already running when the page opens

  var still = reduced, heroTop = 0, W = 0, H = 0, dpr = 1, s = 1, phone = false, trackY = 0, pTarget = 0, pS = 0, running = false, last = 0, lastW = 0, lastH = 0;
  function size() {
    heroTop = hero.getBoundingClientRect().top + scrollY;
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = stage.clientWidth; H = stage.clientHeight; phone = W < 900; lastW = innerWidth; lastH = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var vh = still ? window.innerHeight : H, want = clamp(Math.min(vh / 900, W / 520), 0.34, 1.3);
    if (still) { s = Math.max(0.5, want); trackY = H - vh * 0.3; return; }
    // Words on top, the line under them. The gates take the room between the tallest block of copy and the button;
    // if that room is too small for them, the type steps down (never below 20 px) until it is not.
    var top = stage.getBoundingClientRect().top, k = 1, room = 0, textBottom = 0, i;
    for (i = 0; i < 4; i++) {
      stage.style.setProperty('--c-k', k);
      textBottom = linesEl.getBoundingClientRect().bottom - top; room = footEl.getBoundingClientRect().top - top - textBottom - 44;
      if (room >= 360 * want * 0.8) break; k *= 0.88;
    }
    s = clamp(Math.min(want, room / 360), 0.34, 1.3);
    trackY = textBottom + 36 + Math.max(0, room - 360 * s) * 0.4 + (62.35 * K + 27) * s;
  }
  // the stage stays pinned for exactly this much scroll
  function progress() { var max = hero.offsetHeight - stage.offsetHeight; pTarget = max > 0 ? clamp((scrollY - heroTop) / max, 0, 1) : 0; }

  function rr(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function rgb(a, b, t) { return [Math.round(lerp(a[0], b[0], t)), Math.round(lerp(a[1], b[1], t)), Math.round(lerp(a[2], b[2], t))]; }
  function mix(a, b, t) { return 'rgb(' + rgb(a, b, t).join(',') + ')'; }
  function gatePath(k, gx, gy, fresh) { var pts = GATES[k], i; if (fresh !== false) ctx.beginPath(); for (i = 0; i < pts.length; i++) { var vx = gx + pts[i][0] * s, vy = gy + pts[i][1] * s; i ? ctx.lineTo(vx, vy) : ctx.moveTo(vx, vy); } ctx.closePath(); }
  var MONO = '500 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  var beat = -1, chap = 0, lastBg = '';
  function draw(p) {
    var c1 = sm(0.80, 0.90, p), c2 = sm(0.83, LOCK, p), ahead = ss(0.79, 0.92, p), k, i;
    g[0] = 0; g[1] = lerp(SPREAD, LOGO_STEP, c1); g[2] = g[1] + lerp(SPREAD, LOGO_STEP, c2); // gate 2 closes up first, gate 3 follows
    var T0 = g[0] - 70, T1 = g[1] - 70, T2 = g[2] - 70, T3 = g[1] - (phone ? 60 : 110);
    var fx = T0 + (T1 - T0) * sm(CAM[0][0], CAM[0][1], p) + (T2 - T1) * sm(CAM[1][0], CAM[1][1], p) + (T3 - T2) * sm(CAM[2][0], CAM[2][1], p), ax = W * (phone ? 0.56 : 0.68);
    var X = function (x) { return ax + (x - fx) * s; }, bgc = mix([0, 0, 0], [0, 62, 40], ahead), gy = trackY - 27 * s;
    if (bgc !== lastBg) { lastBg = bgc; hero.style.setProperty('--c-bg', bgc); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);

    // a gate that is on gives off light: a soft glow that stays, and a brighter one at the moment it is switched
    for (k = 0; k < 3; k++) {
      var gl = (0.11 * ss(0.3, 0.9, sw[k]) + 0.3 * bump(sw[k], 0.58, 0.36)) * (1 - 0.55 * ahead); if (gl < 0.01) continue;
      var cx = X(g[k]) - 70 * s, cy = gy + 50 * s, rad = 330 * s, grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grd.addColorStop(0, 'rgba(43,213,126,' + gl + ')'); grd.addColorStop(1, 'rgba(43,213,126,0)'); ctx.fillStyle = grd; ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }

    // the line itself: grey where work waits; green and moving after a gate that is on, drawn out from the gate as it switches
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(0, trackY + 0.5); ctx.lineTo(W, trackY + 0.5); ctx.stroke();
    for (k = 0; k < 3; k++) {
      var run = out3((sw[k] - 0.3) / 0.7); if (run < 0.01) continue; var x0 = X(g[k]), x1 = k < 2 ? X(g[k + 1] - STOP) : W;
      ctx.strokeStyle = 'rgba(43,213,126,.9)'; ctx.lineWidth = 2; ctx.setLineDash([12 * s, 12 * s]); ctx.lineDashOffset = -now * V * s;
      ctx.beginPath(); ctx.moveTo(x0, trackY + 0.5); ctx.lineTo(x0 + Math.max(0, x1 - x0) * run, trackY + 0.5); ctx.stroke();
    }
    ctx.setLineDash([]);

    // the work is orders: each one a parcel seen front on, with tape over the top edge and an address label. No words on
    // them, so they read at every size. Dark while it waits, a shade of the brand once a gate has handled it, paper once
    // the field turns green. Each live gate stamps one chevron of the mark on it.
    var mk = (20 * s) / 179.18;
    for (i = 0; i < P.length; i++) {
      var q = P[i], pw = q.w * s, ph = q.h * s, px = X(q.x) - pw / 2, py = trackY - ph; if (px > W + 20 || px + pw < -20) continue;
      var pop = clamp((now - q.stT) / 0.45, 0, 1), body = rgb([26, 26, 26], [14, 44, 32], q.st / 3);
      var hide = ss(0.72, 1, c2), seen = hide > 0.01 ? 1 - hide * (1 - Math.max(ss(g[0] - 50, g[0] - 110, q.x), ss(g[2] - 40, g[2] + 30, q.x))) : 1; if (seen < 0.02) continue; ctx.globalAlpha = seen;
      rr(px, py, pw, ph, 3 * s); ctx.fillStyle = mix(body, [236, 248, 240], ahead); ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = q.st ? 'rgba(183,226,199,' + lerp(0.62 + 0.38 * (1 - pop), 0, ahead) + ')' : 'rgba(255,255,255,' + lerp(0.28, 0, ahead) + ')'; ctx.stroke();
      var f3 = q.st / 3, tpw = Math.max(5 * s, pw * 0.11), lbw = pw * 0.4, lbh = Math.max(11 * s, ph * 0.3), lbx = px + pw - lbw - 6 * s, lby = py + ph - lbh - 6 * s;
      ctx.fillStyle = mix(rgb([52, 52, 52], [26, 74, 54], f3), [206, 229, 215], ahead); ctx.fillRect(px + pw / 2 - tpw / 2, py + 1, tpw, ph * 0.44); // tape
      rr(lbx, lby, lbw, lbh, 1.5 * s); ctx.fillStyle = mix(rgb([88, 88, 88], [64, 124, 95], f3), [255, 255, 255], ahead); ctx.fill(); // address label
      ctx.fillStyle = mix(body, [150, 180, 162], ahead); ctx.fillRect(lbx + 3 * s, lby + lbh * 0.3 - s, lbw * 0.6, 2 * s); ctx.fillRect(lbx + 3 * s, lby + lbh * 0.66 - s, lbw * 0.38, 2 * s);
      if (q.st) {
        ctx.fillStyle = mix([43, 213, 126], [0, 96, 60], ahead);
        for (k = 0; k < q.st; k++) {
          var poly = POLY[k], z = k === q.st - 1 ? 1 + 0.8 * (1 - out3(pop)) : 1, ox = px + 6 * s + POLY[k][0] * mk, oy = py + 6 * s + 62 * mk; // the newest stamp lands with a small press
          ctx.beginPath(); for (var j = 0; j < poly.length; j += 2) { var qx = ox + (px + 6 * s + poly[j] * mk - ox) * z, qy = oy + (py + 6 * s + poly[j + 1] * mk - oy) * z; j ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy); } ctx.closePath(); ctx.fill();
        }
      }
    }
    ctx.globalAlpha = 1;

    // gates, drawn over the work: an outline while the work is done by hand; switched on, the green runs through the
    // chevron from tail to tip and stays
    ctx.textBaseline = 'alphabetic';
    for (k = 0; k < 3; k++) {
      var gx = X(g[k]), t = sw[k], on = ss(0.3, 0.9, t), wipe = out3((t - 0.05) / 0.6);
      if (gx < -260 * s || gx > W + 260 * s) continue;
      gatePath(k, gx, gy); ctx.fillStyle = bgc; ctx.globalAlpha = 0.86; ctx.fill(); ctx.globalAlpha = 1;
      if (wipe > 0.001) {
        ctx.save(); ctx.clip();
        var wl = gx - 184 * s, wr = gx + 6 * s, wt = gy - 132 * s, wb = gy + 242 * s, sl = 46 * s, xe = wl - sl + (wr - wl + 2 * sl) * wipe;
        ctx.beginPath(); ctx.moveTo(wl - sl, wt); ctx.lineTo(xe + sl, wt); ctx.lineTo(xe - sl, wb); ctx.lineTo(wl - sl, wb); ctx.closePath(); ctx.fillStyle = '#2bd57e'; ctx.fill();
        if (wipe < 0.999) { var ew = 16 * s; ctx.beginPath(); ctx.moveTo(xe + sl - ew, wt); ctx.lineTo(xe + sl, wt); ctx.lineTo(xe - sl, wb); ctx.lineTo(xe - sl - ew, wb); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,' + 0.9 * (1 - wipe) + ')'; ctx.fill(); }
        var fl = 0.42 * bump(t, 0.62, 0.3) + 0.3 * pulse[k] * on; if (fl > 0.01) { ctx.fillStyle = 'rgba(255,255,255,' + fl + ')'; ctx.fillRect(wl - sl, wt, wr - wl + 2 * sl, wb - wt); }
        ctx.restore(); gatePath(k, gx, gy);
      }
      ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,255,255,' + lerp(0.5 + 0.35 * pulse[k], 0, on) + ')'; ctx.stroke();

      // the status above the gate: what is manual here (the on-screen word, owner's choice over "by hand"), with its waiting clock; then the name of what runs it now
      var lx = gx - 150 * s, ly = gy - 62.35 * K * s - 16, fade = 1 - c1, hand = 1 - ss(0, 0.32, t), live = ss(0.5, 0.92, t), tw;
      ctx.font = MONO;
      if (hand > 0.01 && fade > 0.01) {
        var yy = ly - 7 * (1 - hand), wait = clamp(1 - (rel[k] - now) / relDur[k], 0, 1); ctx.globalAlpha = hand * fade;
        ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx + 9, yy - 5, 8, 0, 6.2832); ctx.stroke();
        ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(lx + 9, yy - 5, 8, -1.5708, -1.5708 + 6.2832 * wait); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.62)'; ctx.fillText(AREAS[k].toUpperCase(), lx + 26, yy); tw = ctx.measureText(AREAS[k].toUpperCase() + '  ').width;
        ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillText('MANUAL', lx + 26 + tw, yy);
      }
      if (live > 0.01 && fade > 0.01) {
        var y2 = ly + 9 * (1 - live), ping = bump(t, 0.72, 0.28), name = '0' + (k + 1) + ' ' + NAMES[k].toUpperCase(); ctx.globalAlpha = live * fade;
        ctx.fillStyle = '#2bd57e'; ctx.beginPath(); ctx.arc(lx + 9, y2 - 5, 4.5, 0, 6.2832); ctx.fill();
        if (ping > 0.01) { ctx.strokeStyle = 'rgba(43,213,126,' + 0.8 * ping + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(lx + 9, y2 - 5, 4.5 + 11 * (1 - ping), 0, 6.2832); ctx.stroke(); }
        ctx.fillStyle = '#b7e2c7'; ctx.fillText(name, lx + 26, y2); tw = ctx.measureText(name + '  ').width;
        ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillText('ON', lx + 26 + tw, y2);
      }
      ctx.globalAlpha = 1;
    }

    // the mark locks: one pass of light across the three chevrons, once
    var u = (now - lockT) / 1.15;
    if (locked && u > 0 && u < 1) {
      ctx.save(); ctx.beginPath(); for (k = 0; k < 3; k++) gatePath(k, X(g[k]), gy, false); ctx.clip();
      var ml = X(g[0]) - 190 * s, mr = X(g[2]) + 10 * s, bw = 150 * s, bx = ml - bw + (mr - ml + 2 * bw) * (u * u * (3 - 2 * u)), lg = ctx.createLinearGradient(bx - bw, 0, bx + bw, 0);
      lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.5, 'rgba(255,255,255,' + 0.6 * Math.sin(Math.PI * u) + ')'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.transform(1, 0, -0.42, 1, 0.42 * gy, 0); ctx.fillStyle = lg; ctx.fillRect(ml - bw * 3, gy - 140 * s, mr - ml + bw * 6, 400 * s); ctx.restore();
    }

    // words: one block on screen at a time; the chapter tag counts chevrons the way the site's chapter tags do
    var b = p < BEAT[0] ? 0 : p < BEAT[1] ? 1 : p < BEAT[2] ? 2 : p < BEAT[3] ? 3 : p < BEAT[4] ? 4 : 5, c = p < BEAT[1] ? 1 : p < BEAT[4] ? 2 : 3;
    if (b !== beat) { beat = b; lines.forEach(function (el, n) { el.classList.toggle('is-on', n === b); el.classList.toggle('is-past', n < b); }); }
    if (c !== chap) { chap = c; stage.dataset.n = c; chapWord.textContent = ['Today', 'Next', 'Ahead'][c - 1]; words.forEach(function (el) { el.classList.toggle('is-on', +el.dataset.w === c); }); }
    var shift = -p * W * 0.5; words.forEach(function (el, n) { el.style.transform = 'translate3d(' + (shift + n * W * 0.22 + W * 0.04) + 'px,0,0)'; });
  }

  // scroll sets what should be on; the switch itself then plays on a clock, so it always lands as one clean move
  function switches(p, dt) {
    for (var k = 0; k < 3; k++) { sw[k] = p >= ON[k] ? Math.min(1, sw[k] + dt / 0.9) : Math.max(0, sw[k] - dt / 0.45); lit[k] = sw[k]; }
    if (p >= LOCK) { if (!locked) { locked = true; lockT = now; } } else if (p < LOCK - 0.03) locked = false;
  }
  function frame(t) {
    if (!running) return; var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    pS += (pTarget - pS) * (1 - Math.exp(-dt * 8)); if (Math.abs(pTarget - pS) < 0.0004) pS = pTarget;
    switches(pS, dt); draw(pS); step(dt); requestAnimationFrame(frame);
  }

  if (reduced) {
    var stillFrame = function () { size(); draw(0.97); };
    for (var k2 = 0; k2 < 3; k2++) sw[k2] = lit[k2] = 1;
    stillFrame(); for (var n2 = 0; n2 < 400; n2++) step(0.05); stillFrame();
    addEventListener('resize', stillFrame); if (document.fonts && document.fonts.ready) document.fonts.ready.then(stillFrame); return;
  }
  size(); progress(); pS = pTarget; switches(pS, 99); locked = pS >= LOCK; draw(pS);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); });
  // a phone's address bar sliding away changes the window height by a little and nothing else: not a reason to re-lay the scene
  addEventListener('resize', function () { if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 130 && phone) { progress(); return; } size(); progress(); });
  addEventListener('scroll', progress, { passive: true });
  new IntersectionObserver(function (e) { var vis = e[0].isIntersecting; if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); } else if (!vis) running = false; }).observe(stage);
  document.addEventListener('visibilitychange', function () { if (document.hidden) running = false; else if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } });
}

function film(root) {
  const filmSec = root.querySelector('#filmSec'), grow = root.querySelector('#grow'), pin = grow.querySelector('.hd-grow__pin');
  const frame = root.querySelector('#frame'), end = root.querySelector('#end'), video = root.querySelector('#film');
  const phone = matchMedia('(max-width: 767px)').matches;
  const S0 = phone ? 0.5 : 0.4, TY0 = phone ? -60 : -100, LEAD = 0.55; // start scale, start lift, lead-in (share of the viewport)
  video.src = phone ? 'media/hero-1080-sharp.mp4' : 'media/hero-1440.mp4'; video.load();
  video.addEventListener('playing', () => video.classList.add('is-on'));
  let playing = false;
  const play = (v) => { if (v === playing) return; playing = v; if (v) video.play().catch(() => {}); else video.pause(); };

  let vh = innerHeight, STRIP = 72, offerTop = 0, growTop = 0, growH = 1, sy = 0, gT = 0, g = -1, lastG = -1, lastSurf = '', then = performance.now();
  function measure() {
    vh = pin.clientHeight || innerHeight;
    STRIP = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
    const y = scrollY; growTop = grow.getBoundingClientRect().top + y; growH = grow.offsetHeight; offerTop = filmSec.getBoundingClientRect().top + y;
  }
  function read() { sy = scrollY; gT = clamp((vh * LEAD - (growTop - sy)) / (vh * LEAD)); }
  addEventListener('scroll', read, { passive: true });
  addEventListener('resize', () => { measure(); read(); lastG = -1; }, { passive: true });
  addEventListener('load', () => { measure(); read(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); read(); });
  measure(); read();

  function tick(now) {
    const dt = Math.min(0.05, (now - then) / 1000); then = now;
    const k = 1 - Math.exp(-dt * 11);
    g = g < 0 ? gT : Math.abs(gT - g) < 0.0003 ? gT : g + (gT - g) * k;
    // the site header reads the surface under its middle line. Past this section the scheme watcher takes over again.
    const mid = sy + STRIP / 2, surf = mid < offerTop ? 'night' : mid < growTop ? 'paper' : mid < growTop + growH ? 'night' : null;
    if (surf && surf !== lastSurf) { lastSurf = surf; setHeaderScheme(surf); } else if (!surf) lastSurf = null;
    // the film frame: .4 -> 1 as its section comes up, then it holds for a screen
    if (g !== lastG) {
      lastG = g; const s = lerp(S0, 1, g);
      frame.style.transform = `translate3d(0,${(lerp(TY0, 0, g) * (vh / 900)).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
      frame.style.borderRadius = `${((1 - g) * 14 / s).toFixed(1)}px`;
      end.style.opacity = clamp((g - 0.9) / 0.1);
    }
    const gt = growTop - sy; play(gt < vh * 1.1 && gt + growH > 0);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

export function run(root) { line(root); film(root); }
