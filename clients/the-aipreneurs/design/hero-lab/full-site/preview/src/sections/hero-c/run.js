// hero-c, the moving part. Two things run here:
//   line(): Version C final, ported from design/hero-lab/c-final/index.html (same numbers, same drawing). Scroll moves
//           the camera and throws the three switches; the line of orders itself runs on a clock.
//           Refinement (2026-12-11, owner's brief): the room changes with the story. Today is black; as the first gate
//           switches on (Next) the whole stage turns white and stays white through Build, Automate and Converse; Ahead
//           turns it the deep green it always did. Every colour in the scene is read from that state (ink, brand, bg),
//           and the site header is told which surface is under it.
//   Brand pass (2026-12-12, owner's brief): no neon. The gates and the mark are the kit greens (band-3 #004a30 -> band-2
//           #007049, a touch of the glow at the top edge only), the logo's own green on black (#05a862, as hero-d's 3D
//           logo landed), and the mark goes white on the green field, as the wordmark is white on the green cover.
//   cover(): the opening, hero-d's green cover restored as the live site plays it (clock, hurry, rise off the top).
//   film(): the tower film after the offer, as hero-d ran it (same numbers): the frame grows from .4 to full screen as
//           its section comes up, the film plays only while it is near the screen, and the site header is told which
//           surface is under it (paper on the offer, night on the film), as lib/scheme.js does elsewhere.
// One loop, one owner (fix 2026-12-11): the scene loop is started and stopped through start()/stop() only, which cancel
// the pending frame. Before, the stage leaving the screen and the tab being hidden each set a flag and re-queued a frame
// on return, so a frame still queued from before the pause ran alongside the new one: two loops, then three, each
// stepping the clock, and the line, the dashes and the camera ran that many times too fast after every tab switch.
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
  var PAPER = [0.19, 0.27];                             // the room turns white as the first gate switches on (Next)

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

  var still = reduced, heroTop = 0, W = 0, H = 0, dpr = 1, s = 1, phone = false, trackY = 0, pTarget = 0, pS = 0, lastW = 0, lastH = 0;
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

  // The room. Three states and two blends between them: night (Today), paper (Next: Build, Automate, Converse), then the
  // deep green of Ahead. tone(night, paper, ahead) gives any colour its value for the current blend; ink(a) is the text
  // and hairline colour at an alpha; brand is the agency green that reads on the current surface (mint on dark, emerald
  // on white).
  // The brand's greens, all from tokens.css: KIT = --brand/--band-2 (the logo on white, the cover), DEEP = --band-3 (the
  // field), EMERALD = --cta (type on white), MINT = --accent-line (labels on dark), GLOW = --metal (an edge highlight only),
  // LIVE = the logo's green on black as hero-d's 3D logo landed it (#05a862).
  var WHITE = [255, 255, 255], BLACK = [0, 0, 0], GLOW = [43, 213, 126], MINT = [183, 226, 199], EMERALD = [0, 96, 60], KIT = [0, 112, 73], DEEP = [0, 74, 48], LIVE = [5, 168, 98], FIELD = DEEP;
  var paper = 0, ahead = 0, inkT = 0, white = 0, inkRGB = WHITE, brandRGB = MINT, stampRGB = LIVE, gateHi = LIVE, gateLo = DEEP;
  function tone3(n, p, a, t) { return rgb(rgb(n, p, paper), a, t == null ? ahead : t); }
  function tone(n, p, a) { return 'rgb(' + tone3(n, p, a).join(',') + ')'; }
  function ink(a) { return 'rgba(' + inkRGB[0] + ',' + inkRGB[1] + ',' + inkRGB[2] + ',' + a + ')'; }
  function brand(a) { return 'rgba(' + brandRGB[0] + ',' + brandRGB[1] + ',' + brandRGB[2] + ',' + a + ')'; }

  var beat = -1, chap = 0, lastBg = '', lastVars = '', lastScheme = '', lastRoom = '';
  function draw(p) {
    var c1 = sm(0.80, 0.90, p), c2 = sm(0.83, LOCK, p), k, i;
    // Ahead: the field turns green over [.79, .865] (a shorter turn than before, owner's brief 12 Dec: no half-state); the
    // words and labels flip from black to white at [.83, .855], once the field is dark enough to carry white.
    ahead = ss(0.79, 0.865, p); paper = ss(PAPER[0], PAPER[1], p); inkT = ss(0.83, 0.855, p) * paper + ahead * (1 - paper);
    inkRGB = tone3(WHITE, BLACK, WHITE, inkT); brandRGB = tone3(MINT, EMERALD, MINT, inkT); stampRGB = tone3(LIVE, EMERALD, EMERALD);
    white = ss(0.82, 0.88, p); // the mark turns white as the field turns green (white on brand green, as the cover)
    gateHi = rgb(rgb(LIVE, rgb(KIT, GLOW, 0.3), paper), WHITE, white); gateLo = rgb(rgb(DEEP, KIT, paper), WHITE, white);
    g[0] = 0; g[1] = lerp(SPREAD, LOGO_STEP, c1); g[2] = g[1] + lerp(SPREAD, LOGO_STEP, c2); // gate 2 closes up first, gate 3 follows
    var T0 = g[0] - 70, T1 = g[1] - 70, T2 = g[2] - 70, T3 = g[1] - (phone ? 60 : 110);
    var fx = T0 + (T1 - T0) * sm(CAM[0][0], CAM[0][1], p) + (T2 - T1) * sm(CAM[1][0], CAM[1][1], p) + (T3 - T2) * sm(CAM[2][0], CAM[2][1], p), ax = W * (phone ? 0.56 : 0.68);
    var X = function (x) { return ax + (x - fx) * s; }, bgc = tone(BLACK, WHITE, FIELD), gy = trackY - 27 * s;
    // the room's colours go to the CSS too: the words, the chapter tag, the foot and the big background word follow them
    if (bgc !== lastBg) { lastBg = bgc; hero.style.setProperty('--c-bg', bgc); }
    var onPaper = paper * (1 - inkT), vars = inkRGB.join(',') + '|' + brandRGB.join(',') + '|' + onPaper.toFixed(2);
    if (vars !== lastVars) {
      lastVars = vars;
      hero.style.setProperty('--c-ink', 'rgb(' + inkRGB.join(',') + ')'); hero.style.setProperty('--c-brand', 'rgb(' + brandRGB.join(',') + ')');
      hero.style.setProperty('--c-vig', (1 - onPaper).toFixed(2)); hero.style.setProperty('--c-paper', onPaper.toFixed(2));
    }
    var scheme = paper > 0.5 && ahead < 0.5 ? 'paper' : 'night'; // the header goes dark as soon as the field does
    if (scheme !== lastScheme) { lastScheme = scheme; hero.dataset.scheme = scheme; setHeaderScheme(scheme); } // data-scheme follows the room: the scroll cursor disc reads it for its ink
    var room = ahead > 0.5 ? 'field' : scheme; if (room !== lastRoom) { lastRoom = room; hero.dataset.room = room; } // the button's own variant on the green field
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);

    // a gate that is on gives off light: a soft glow that stays, and a brighter one at the moment it is switched
    for (k = 0; k < 3; k++) {
      // brand pass: a faint light only (it was a neon halo): .05 at rest on black, none on white or the field
      var gl = (0.05 * ss(0.3, 0.9, sw[k]) + 0.14 * bump(sw[k], 0.58, 0.36)) * (1 - ahead) * (1 - paper); if (gl < 0.01) continue;
      var cx = X(g[k]) - 70 * s, cy = gy + 50 * s, rad = 330 * s, grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad), hc = tone3(LIVE, KIT, KIT).join(',');
      grd.addColorStop(0, 'rgba(' + hc + ',' + gl + ')'); grd.addColorStop(1, 'rgba(' + hc + ',0)'); ctx.fillStyle = grd; ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }

    // the line itself: grey where work waits; green and moving after a gate that is on, drawn out from the gate as it switches
    ctx.lineWidth = 1; ctx.strokeStyle = ink(0.2); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(0, trackY + 0.5); ctx.lineTo(W, trackY + 0.5); ctx.stroke();
    for (k = 0; k < 3; k++) {
      var run = out3((sw[k] - 0.3) / 0.7); if (run < 0.01) continue; var x0 = X(g[k]), x1 = k < 2 ? X(g[k + 1] - STOP) : W;
      ctx.strokeStyle = tone(LIVE, KIT, MINT); ctx.globalAlpha = 0.85; ctx.lineWidth = 2; ctx.setLineDash([12 * s, 12 * s]); ctx.lineDashOffset = -now * V * s;
      ctx.beginPath(); ctx.moveTo(x0, trackY + 0.5); ctx.lineTo(x0 + Math.max(0, x1 - x0) * run, trackY + 0.5); ctx.stroke(); ctx.globalAlpha = 1;
    }
    ctx.setLineDash([]);

    // the work is orders: each one a parcel seen front on, with tape over the top edge and an address label. No words on
    // them, so they read at every size. Dark while it waits (pale card on paper), a shade of the brand once a gate has
    // handled it, paper once the field turns green. Each live gate stamps one chevron of the mark on it.
    var mk = (20 * s) / 179.18;
    var BODY0 = tone3([26, 26, 26], [238, 238, 235], [236, 248, 240]), BODY3 = tone3([14, 44, 32], [214, 240, 225], [236, 248, 240]);
    var TAPE0 = tone3([52, 52, 52], [212, 212, 207], [206, 229, 215]), TAPE3 = tone3([26, 74, 54], [150, 210, 178], [206, 229, 215]);
    var LBL0 = tone3([88, 88, 88], [255, 255, 255], WHITE), LBL3 = tone3([64, 124, 95], [255, 255, 255], WHITE), LINE0 = tone3([26, 26, 26], [190, 190, 186], [150, 180, 162]);
    var edgeA = lerp(lerp(0.28, 0.16, paper), 0, ahead), stampA = lerp(lerp(0.62, 0.9, paper), 0, ahead);
    for (i = 0; i < P.length; i++) {
      var q = P[i], pw = q.w * s, ph = q.h * s, px = X(q.x) - pw / 2, py = trackY - ph; if (px > W + 20 || px + pw < -20) continue;
      var pop = clamp((now - q.stT) / 0.45, 0, 1), f3 = q.st / 3;
      var hide = ss(0.72, 1, c2), seen = hide > 0.01 ? 1 - hide * (1 - Math.max(ss(g[0] - 50, g[0] - 110, q.x), ss(g[2] - 40, g[2] + 30, q.x))) : 1; if (seen < 0.02) continue; ctx.globalAlpha = seen;
      rr(px, py, pw, ph, 3 * s); ctx.fillStyle = mix(BODY0, BODY3, f3); ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = q.st ? brand(stampA + (0.38 * (1 - pop)) * (1 - ahead)) : ink(edgeA); ctx.stroke();
      var tpw = Math.max(5 * s, pw * 0.11), lbw = pw * 0.4, lbh = Math.max(11 * s, ph * 0.3), lbx = px + pw - lbw - 6 * s, lby = py + ph - lbh - 6 * s;
      ctx.fillStyle = mix(TAPE0, TAPE3, f3); ctx.fillRect(px + pw / 2 - tpw / 2, py + 1, tpw, ph * 0.44); // tape
      rr(lbx, lby, lbw, lbh, 1.5 * s); ctx.fillStyle = mix(LBL0, LBL3, f3); ctx.fill(); // address label
      ctx.fillStyle = mix(LINE0, tone3([14, 44, 32], [150, 190, 170], [150, 180, 162]), f3); ctx.fillRect(lbx + 3 * s, lby + lbh * 0.3 - s, lbw * 0.6, 2 * s); ctx.fillRect(lbx + 3 * s, lby + lbh * 0.66 - s, lbw * 0.38, 2 * s);
      if (q.st) {
        ctx.fillStyle = 'rgb(' + stampRGB.join(',') + ')';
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
        // the brand gradient (as contact-hero and the chevron blades use it): deep at the foot, kit green through the body,
        // a touch of light at the top edge; on the green field the whole mark is white
        var gg = ctx.createLinearGradient(0, wt, 0, wb); gg.addColorStop(0, 'rgb(' + gateHi.join(',') + ')'); gg.addColorStop(0.42, 'rgb(' + rgb(gateHi, gateLo, 0.55).join(',') + ')'); gg.addColorStop(1, 'rgb(' + gateLo.join(',') + ')');
        ctx.beginPath(); ctx.moveTo(wl - sl, wt); ctx.lineTo(xe + sl, wt); ctx.lineTo(xe - sl, wb); ctx.lineTo(wl - sl, wb); ctx.closePath(); ctx.fillStyle = gg; ctx.fill();
        if (wipe < 0.999) { var ew = 16 * s; ctx.beginPath(); ctx.moveTo(xe + sl - ew, wt); ctx.lineTo(xe + sl, wt); ctx.lineTo(xe - sl, wb); ctx.lineTo(xe - sl - ew, wb); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,' + 0.9 * (1 - wipe) + ')'; ctx.fill(); }
        var fl = (0.3 * bump(t, 0.62, 0.3) + 0.22 * pulse[k] * on) * (1 - white); if (fl > 0.01) { ctx.fillStyle = 'rgba(255,255,255,' + fl + ')'; ctx.fillRect(wl - sl, wt, wr - wl + 2 * sl, wb - wt); }
        ctx.restore(); gatePath(k, gx, gy);
      }
      ctx.lineWidth = 1.2; ctx.strokeStyle = ink(lerp(0.5 + 0.35 * pulse[k], 0, on)); ctx.stroke();

      // the status above the gate: what is manual here (the on-screen word, owner's choice over "by hand"), with its waiting clock; then the name of what runs it now
      var lx = gx - 150 * s, ly = gy - 62.35 * K * s - 16, fade = 1 - c1, hand = 1 - ss(0, 0.32, t), live = ss(0.5, 0.92, t), tw;
      ctx.font = MONO;
      if (hand > 0.01 && fade > 0.01) {
        var yy = ly - 7 * (1 - hand), wait = clamp(1 - (rel[k] - now) / relDur[k], 0, 1); ctx.globalAlpha = hand * fade;
        ctx.strokeStyle = ink(0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx + 9, yy - 5, 8, 0, 6.2832); ctx.stroke();
        ctx.strokeStyle = ink(1); ctx.beginPath(); ctx.arc(lx + 9, yy - 5, 8, -1.5708, -1.5708 + 6.2832 * wait); ctx.stroke();
        ctx.fillStyle = ink(0.62); ctx.fillText(AREAS[k].toUpperCase(), lx + 26, yy); tw = ctx.measureText(AREAS[k].toUpperCase() + '  ').width;
        ctx.fillStyle = ink(0.92); ctx.fillText('MANUAL', lx + 26 + tw, yy);
      }
      if (live > 0.01 && fade > 0.01) {
        var y2 = ly + 9 * (1 - live), ping = bump(t, 0.72, 0.28), name = '0' + (k + 1) + ' ' + NAMES[k].toUpperCase(); ctx.globalAlpha = live * fade;
        ctx.fillStyle = tone(LIVE, KIT, MINT); ctx.beginPath(); ctx.arc(lx + 9, y2 - 5, 4.5, 0, 6.2832); ctx.fill();
        if (ping > 0.01) { ctx.strokeStyle = brand(0.8 * ping); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(lx + 9, y2 - 5, 4.5 + 11 * (1 - ping), 0, 6.2832); ctx.stroke(); }
        ctx.fillStyle = brand(1); ctx.fillText(name, lx + 26, y2); tw = ctx.measureText(name + '  ').width;
        ctx.fillStyle = ink(0.92); ctx.fillText('ON', lx + 26 + tw, y2);
      }
      ctx.globalAlpha = 1;
    }

    // the mark locks: one pass of light across the three chevrons, once
    var u = (now - lockT) / 1.15;
    if (locked && u > 0 && u < 1) {
      ctx.save(); ctx.beginPath(); for (k = 0; k < 3; k++) gatePath(k, X(g[k]), gy, false); ctx.clip();
      var ml = X(g[0]) - 190 * s, mr = X(g[2]) + 10 * s, bw = 150 * s, bx = ml - bw + (mr - ml + 2 * bw) * (u * u * (3 - 2 * u)), lg = ctx.createLinearGradient(bx - bw, 0, bx + bw, 0);
      lg.addColorStop(0, 'rgba(183,226,199,0)'); lg.addColorStop(0.5, 'rgba(183,226,199,' + 0.55 * Math.sin(Math.PI * u) + ')'); lg.addColorStop(1, 'rgba(183,226,199,0)');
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
  // The loop. One owner: start() and stop() are the only way in and out, and both cancel whatever frame is still queued,
  // so a pause (stage off screen, tab hidden) and a return can never leave two loops running. The first frame after a
  // start measures no time (dt from a fresh `last`), and a frame is never longer than 50 ms of story.
  var running = false, inView = false, rafId = 0, last = 0;
  function frame(t) {
    if (!running) return; rafId = 0;
    var dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t;
    pS += (pTarget - pS) * (1 - Math.exp(-dt * 8)); if (Math.abs(pTarget - pS) < 0.0004) pS = pTarget;
    switches(pS, dt); draw(pS); step(dt); rafId = requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; last = performance.now(); if (rafId) cancelAnimationFrame(rafId); rafId = requestAnimationFrame(frame); }
  function stop() { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0; }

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
  // the newest entry is the truth when several arrive in one batch (a fast scroll out and back)
  new IntersectionObserver(function (e) { inView = e[e.length - 1].isIntersecting; if (inView && !document.hidden) start(); else stop(); }).observe(stage);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (inView) { progress(); start(); } });
  addEventListener('pageshow', function (e) { if (e.persisted) { size(); progress(); if (inView && !document.hidden) start(); } }); // back from the bfcache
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

  // One loop here too, started once; it only paints when its number changed, and it never touches the hero's range.
  let rafId = 0;
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0, (now - then) / 1000)); then = now;
    const k = 1 - Math.exp(-dt * 11);
    g = g < 0 ? gT : Math.abs(gT - g) < 0.0003 ? gT : g + (gT - g) * k;
    // the site header reads the surface under its middle line. Above the offer the hero's own loop owns the header
    // (it goes black, white, green); past this section the scheme watcher takes over again.
    const mid = sy + STRIP / 2, surf = mid < offerTop ? null : mid < growTop ? 'paper' : mid < growTop + growH ? 'night' : null;
    if (surf && surf !== lastSurf) { lastSurf = surf; setHeaderScheme(surf); } else if (!surf) lastSurf = null;
    // the film frame: .4 -> 1 as its section comes up, then it holds for a screen
    if (g !== lastG) {
      lastG = g; const s = lerp(S0, 1, g);
      frame.style.transform = `translate3d(0,${(lerp(TY0, 0, g) * (vh / 900)).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
      frame.style.borderRadius = `${((1 - g) * 14 / s).toFixed(1)}px`;
      end.style.opacity = clamp((g - 0.9) / 0.1);
    }
    const gt = growTop - sy; play(gt < vh * 1.1 && gt + growH > 0);
    rafId = requestAnimationFrame(tick);
  }
  const startTick = () => { if (rafId) cancelAnimationFrame(rafId); then = performance.now(); rafId = requestAnimationFrame(tick); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(rafId); rafId = 0; play(false); } else startTick(); });
  startTick();
}

// The opening cover: hero-d's, as the live site plays it (its numbers), without the flying mark (there is no 3D logo now).
// Clock: the wordmark alone, then the three lines at .9, 1.5 and 2.1 s, held to 3.6 s; then the lines go (.3 s) and the
// green rises off the top (.45 to 1.25 s). Scroll, wheel, touch, key or pointer hurry it (the clock runs at 1.6x and the
// lines all come at once): the visitor is never held. Reduced motion, or a page opened part-way down: no cover at all.
// The stage's own words wait under it (is-covered on the root) and come in as the green lifts. The hero's own loop runs
// under the cover from the start, so nothing is set up when the cover leaves.
function cover(root) {
  var cv = root.querySelector('#cover'); if (!cv) return;
  var bg = root.querySelector('#coverBg'), wm = root.querySelector('#bigWm'), h = root.querySelector('#coverH'), lines = [].slice.call(h.children);
  function dock() { cv.classList.add('is-docked'); root.classList.remove('is-covered'); [bg, wm, h].concat(lines).forEach(function (el) { el.removeAttribute('style'); }); }
  if (reduced || scrollY > innerHeight * 0.5) { dock(); return; }
  root.classList.add('is-covered');
  var BEATS = [0.9, 1.5, 2.1], HOLD = BEATS[2] + 1.5, RISE = [0.45, 1.25];
  var items = [wm].concat(lines), adv = items.map(function () { return 0; }), shown = -1;
  function norm(x, a, b) { return clamp((x - a) / (b - a)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function measure() { var em = parseFloat(getComputedStyle(h).fontSize); adv = items.map(function (el, i) { return i < items.length - 1 ? items[i + 1].offsetTop - el.offsetTop : el.offsetHeight - 0.14 * em; }); if (shown >= 0) setBeats(shown); }
  // the stack with n lines in: the wordmark and the lines so far sit together in the middle, so each arrival moves the earlier ones up
  function setBeats(n) { shown = n; items.forEach(function (el, i) { var rest = 0; for (var j = Math.max(n + 1, i + 1); j < items.length; j++) rest += adv[j]; el.style.setProperty('--o', (rest / 2).toFixed(1) + 'px'); if (i) el.classList.toggle('is-on', i - 1 < n); }); }
  var T = 0, S = -1, hurry = false, last = 0, rafId = 0, done = false;
  function frame(t) {
    rafId = 0; var dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t;
    if (S < 0) { T += dt; var n = hurry ? 3 : BEATS.filter(function (b) { return T >= b; }).length; if (n !== shown) setBeats(n); if (T >= HOLD || hurry) { S = 0; cv.classList.add('is-live'); } }
    else S += dt * (hurry ? 1.6 : 1);
    if (S >= 0) {
      var o = ease(norm(S, RISE[0], RISE[1])), out = norm(S, 0, 0.3);
      bg.style.transform = 'scaleY(' + (1 - o).toFixed(5) + ')';
      h.style.opacity = (1 - out).toFixed(3); h.style.transform = 'translate3d(0,' + (-30 * out).toFixed(1) + 'px,0)';
      wm.style.opacity = (1 - norm(S, 0.15, 0.5)).toFixed(3);
      if (o > 0.02) root.classList.remove('is-covered'); // the stage's words come in as the green starts to lift
      if (o >= 1) { done = true; off(); dock(); return; }
    }
    rafId = requestAnimationFrame(frame);
  }
  function go() { if (done || rafId) return; last = performance.now(); rafId = requestAnimationFrame(frame); }
  function pause() { if (rafId) cancelAnimationFrame(rafId); rafId = 0; }
  var hurryUp = function () { hurry = true; }, onScroll = function () { if (scrollY > 2) hurry = true; };
  var evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'], opts = { passive: true };
  evs.forEach(function (e) { addEventListener(e, hurryUp, opts); }); addEventListener('scroll', onScroll, opts);
  var onVis = function () { if (document.hidden) pause(); else go(); }, onResize = function () { measure(); };
  document.addEventListener('visibilitychange', onVis); addEventListener('resize', onResize, opts);
  function off() { evs.forEach(function (e) { removeEventListener(e, hurryUp, opts); }); removeEventListener('scroll', onScroll, opts); document.removeEventListener('visibilitychange', onVis); removeEventListener('resize', onResize, opts); }
  // The CSS already plays the opening on the page's clock (wordmark, then the lines at .9, 1.5, 2.1 s); the script joins at
  // that clock, wherever it is: on a slow network it may arrive mid-way (it continues) or after the hold (it rises at once),
  // and past the CSS failsafe (7 s) it does not bring the cover back. Fonts are waited for .6 s at most.
  var begin = function () {
    var t = performance.now() / 1000;
    if (t > 6.4) { off(); dock(); return; }
    measure(); T = Math.min(t, HOLD); setBeats(hurry ? 3 : BEATS.filter(function (b) { return T >= b; }).length); cv.classList.add('is-in'); go();
  };
  var fontsOrSoon = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 600); })]) : Promise.resolve();
  fontsOrSoon.then(begin);
}

export function run(root) { cover(root); line(root); film(root); }
