// Midnight Run: an original retro arcade driving game for the console on the TV (round 7). A pseudo-3D road
// (segment projection, the classic arcade technique), a neon city drawn in code, traffic to slip past, a boost,
// energy pick-ups, near-miss bonuses, a local best score. Everything is drawn here: no downloaded assets, no sound.
// createGame(host, { touch, reduce, onExit, onChange }) → { start, pause, resume, back, resize, destroy }

const STORE = 'sd-midnight-run-best';
const SEG = 200, RUMBLE = 3, LANES = 3, ROAD_W = 2000, CAM_H = 1000, FOV = 100, DRAW = 200, FOG = 4;
const T = { len: 0, segs: [] };

const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const ease = { in: (a, b, p) => a + (b - a) * Math.pow(p, 2), out: (a, b, p) => a + (b - a) * (1 - Math.pow(1 - p, 2)), io: (a, b, p) => a + (b - a) * ((-Math.cos(p * Math.PI) / 2) + .5) };
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pct = (v, total) => (v % total) / total;

// ----- The track: built once, looped; curves and gentle hills in random sections, palms, lamps, signs and buildings along it -----
function buildTrack() {
  const segs = [];
  const add = (curve, y) => { const n = segs.length; segs.push({ i: n, p1: { w: { y: segs.length ? segs[n - 1].p2.w.y : 0, z: n * SEG }, c: {}, s: {} }, p2: { w: { y, z: (n + 1) * SEG }, c: {}, s: {} }, curve, sprites: [], cars: [], color: Math.floor(n / RUMBLE) % 2 }); };
  const lastY = () => (segs.length ? segs[segs.length - 1].p2.w.y : 0);
  const road = (enter, hold, leave, curve, y) => {
    const sy = lastY(), ey = sy + y * SEG, total = enter + hold + leave;
    for (let n = 0; n < enter; n++) add(ease.in(0, curve, n / enter), ease.io(sy, ey, n / total));
    for (let n = 0; n < hold; n++) add(curve, ease.io(sy, ey, (enter + n) / total));
    for (let n = 0; n < leave; n++) add(ease.io(curve, 0, n / leave), ease.io(sy, ey, (enter + hold + n) / total));
  };
  road(40, 40, 40, 0, 0);
  const plan = [[40, 60, 40, 2.4, 10], [30, 40, 30, -3.2, 0], [50, 80, 50, 0, -18], [40, 60, 40, 3.6, 12], [60, 90, 60, -2, 0], [30, 30, 30, 4.4, -8], [50, 60, 50, 0, 24], [40, 80, 40, -3.8, -14], [40, 40, 40, 2.8, 0], [60, 60, 60, 0, 0], [30, 50, 30, -4.6, 8], [50, 70, 50, 3, -10], [40, 60, 40, 0, 0]];
  for (const [a, b, c, cv, y] of plan) road(a, b, c, cv, y);
  road(40, 40, 40, 0, -lastY() / SEG); // back to level for the loop
  // Scenery: palms close to the road, street lamps, neon signs, buildings further out.
  for (let n = 0; n < segs.length; n += 1) {
    const s = segs[n];
    if (n % 9 === 0) s.sprites.push({ kind: 'palm', off: n % 18 === 0 ? -1.55 : 1.55, s: rnd(.9, 1.3) });
    if (n % 14 === 7) s.sprites.push({ kind: 'lamp', off: n % 28 === 7 ? -1.18 : 1.18 });
    if (n % 55 === 20) s.sprites.push({ kind: 'sign', off: pick([-2.6, 2.6]), text: pick(['AFTER HOURS', 'MIDNIGHT', 'OPEN LATE', 'NEON', 'DRIVE-IN', 'MOTEL']), hue: pick([320, 190, 40, 275]) });
    if (n % 6 === 3) s.sprites.push({ kind: 'bld', off: pick([-3.4, -4.6, 3.4, 4.6]) * rnd(.9, 1.2), w: rnd(1.2, 2.4), h: rnd(1.4, 4.2), seed: Math.random() });
    if (n % 31 === 11) s.sprites.push({ kind: 'cone', off: pick([-.92, .92]) });
  }
  T.segs = segs; T.len = segs.length * SEG;
}
const segAt = (z) => T.segs[Math.floor(((z % T.len) + T.len) % T.len / SEG)];

export function createGame(host, { touch = false, reduce = false, onExit, onChange } = {}) {
  if (!T.segs.length) buildTrack();
  const cv = document.createElement('canvas'); cv.setAttribute('aria-label', 'Midnight Run, a driving game'); cv.setAttribute('role', 'img'); cv.tabIndex = 0;
  const x = cv.getContext('2d', { alpha: false });
  const gui = document.createElement('div'); gui.className = 'gui';
  gui.innerHTML = '<div class="zone l" aria-hidden="true"></div><div class="zone r" aria-hidden="true"></div><button type="button" class="gback">‹ Console</button><button type="button" class="gpause">Pause</button><button type="button" class="gboost">Boost</button>';
  host.append(cv, gui);
  const root = host.closest('#arcade'); if (touch) root?.classList.add('touch');
  const btnBack = gui.querySelector('.gback'), btnPause = gui.querySelector('.gpause'), btnBoost = gui.querySelector('.gboost'), zoneL = gui.querySelector('.zone.l'), zoneR = gui.querySelector('.zone.r');

  let W = 960, H = 600, raf = 0, lastT = 0, state = 'title', best = 0, destroyed = false, flash = 0, shake = 0, overAt = 0, t = 0;
  try { best = parseInt(localStorage.getItem(STORE) || '0', 10) || 0; } catch {}
  const keys = { left: false, right: false, boost: false };
  const G = { pos: 0, px: 0, speed: 0, max: 0, dist: 0, score: 0, bonus: 0, boost: 1, boosting: false, cars: [], pickups: [], floats: [], level: 0, rain: 0, rainTarget: 0, weatherT: 0, hue: 0, crashed: false, nearT: 0, run: 0 };
  const camD = 1 / Math.tan((FOV / 2) * Math.PI / 180);
  const change = () => { try { onChange?.(); } catch {} };

  function resize() {
    const r = host.getBoundingClientRect(); const asp = clamp(r.width / Math.max(1, r.height), .4, 2.2); // down to a tall phone's own aspect, so nothing is cropped at the sides
    H = 640; W = Math.round(H * asp); cv.width = W; cv.height = H;
    if (state !== 'play') draw(0);
  }
  function reset() {
    Object.assign(G, { pos: 0, px: 0, speed: 0, max: 7000, dist: 0, score: 0, bonus: 0, boost: 1, boosting: false, cars: [], pickups: [], floats: [], level: 0, crashed: false, nearT: 0, run: G.run + 1 });
    for (const s of T.segs) { s.cars.length = 0; }
    for (let i = 0; i < 10; i++) spawnCar(rnd(40, DRAW) * SEG);
    for (let i = 0; i < 4; i++) spawnPickup(rnd(30, DRAW) * SEG);
  }
  function spawnCar(aheadBy) {
    const z = ((G.pos + aheadBy) % T.len + T.len) % T.len, lane = pick([-.68, 0, .68]) + rnd(-.06, .06);
    for (const c of G.cars) if (Math.abs(c.z - z) < SEG * 6 && Math.abs(c.off - lane) < .5) return; // not on top of another
    const car = { z, off: lane, speed: G.max * rnd(.36, .62), color: pick(['#e5484d', '#f5a524', '#5ec2ff', '#c084fc', '#f8f8f6', '#2dd4bf', '#1f2937']), w: .62, seg: null, passed: false };
    G.cars.push(car); place(car);
  }
  function spawnPickup(aheadBy) { const z = ((G.pos + aheadBy) % T.len + T.len) % T.len; G.pickups.push({ z, off: pick([-.68, 0, .68]), got: false, seg: segAt(z) }); }
  function place(car) { const s = segAt(car.z); if (car.seg !== s) { if (car.seg) car.seg.cars.splice(car.seg.cars.indexOf(car), 1); car.seg = s; s.cars.push(car); } }

  // ----- Update -----
  function update(dt) {
    t += dt;
    if (state !== 'play') return;
    const ps = segAt(G.pos + CAM_H * camD);
    G.level = Math.floor(G.dist / 40000); G.max = Math.min(16000, 7000 + G.level * 700); // a new night every ~6 s at the start, longer as the road gets busier
    // speed: automatic, boost on demand
    G.boosting = keys.boost && G.boost > 0.02 && !G.crashed;
    const target = G.max * (G.boosting ? 1.42 : 1);
    G.speed += (target - G.speed) * Math.min(1, dt * (G.boosting ? 1.6 : .55));
    if (G.boosting) G.boost = Math.max(0, G.boost - dt * .3); else G.boost = Math.min(1, G.boost + dt * .07);
    // steering: proportional to speed, with a little inertia
    const steer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), dx = dt * 2.2 * Math.min(1, G.speed / G.max);
    G.px = clamp(G.px + steer * dx - (ps.curve * .0028) * dt * (G.speed / G.max) * 60 * .45, -1.6, 1.6);
    if (Math.abs(G.px) > 1.02) { G.speed = Math.min(G.speed, G.max * .55); shake = Math.max(shake, 2.5); } // off the road: the shoulder slows you
    G.pos = ((G.pos + G.speed * dt) % T.len + T.len) % T.len; G.dist += G.speed * dt;
    // traffic
    for (const c of G.cars) {
      c.z = ((c.z + c.speed * dt) % T.len + T.len) % T.len; place(c);
      let rel = c.z - G.pos; if (rel < -T.len / 2) rel += T.len; if (rel > T.len / 2) rel -= T.len;
      if (rel < -SEG * 6) { // behind: recycle ahead
        c.seg.cars.splice(c.seg.cars.indexOf(c), 1); c.seg = null; c.z = ((G.pos + rnd(DRAW * .8, DRAW * 1.2) * SEG) % T.len); c.off = pick([-.68, 0, .68]) + rnd(-.06, .06); c.speed = G.max * rnd(.36, .62); c.passed = false; place(c); continue;
      }
      if (!c.passed && rel < SEG * 1.6 && rel > -SEG * 1.2 && G.speed > c.speed) {
        const gap = Math.abs(G.px - c.off);
        if (gap < .46) { crash(); return; } // car centres within a car's width of each other
        if (gap < .62) { c.passed = true; const b = G.boosting ? 120 : 60; G.bonus += b; G.nearT = .8; G.floats.push({ txt: G.boosting ? 'CLOSE! +' + b : 'NEAR MISS +' + b, t: 1.1, x: c.off }); }
        else if (rel < 0) c.passed = true;
      }
    }
    while (G.cars.length < 6 + Math.min(12, G.level * 2)) spawnCar(rnd(DRAW * .7, DRAW * 1.3) * SEG); // traffic thickens with every night
    for (const p of G.pickups) {
      let rel = p.z - G.pos; if (rel < -T.len / 2) rel += T.len; if (rel > T.len / 2) rel -= T.len;
      if (!p.got && rel < SEG * 1.2 && rel > -SEG && Math.abs(G.px - p.off) < .42) { p.got = true; G.boost = Math.min(1, G.boost + .35); G.bonus += 40; G.floats.push({ txt: 'ENERGY +40', t: 1.1, x: p.off }); }
      if (rel < -SEG * 4 || (p.got && rel < 0)) { p.z = (G.pos + rnd(DRAW * .9, DRAW * 1.6) * SEG) % T.len; p.off = pick([-.68, 0, .68]); p.got = false; p.seg = segAt(p.z); }
    }
    if (!G.crashed) G.score = Math.floor(G.dist / 100) + G.bonus; // the score stops at the collision; the car still slides
    G.floats.forEach((f) => { f.t -= dt; }); G.floats = G.floats.filter((f) => f.t > 0);
    G.nearT = Math.max(0, G.nearT - dt);
    // weather and palette drift
    G.weatherT += dt; if (G.weatherT > 38) { G.weatherT = 0; G.rainTarget = G.rainTarget ? 0 : rnd(.4, .9); }
    G.rain += (G.rainTarget - G.rain) * Math.min(1, dt * .3);
    G.hue = (G.dist / 2600) % 360;
    shake = Math.max(0, shake - dt * 8); flash = Math.max(0, flash - dt * 2);
  }
  function crash() {
    if (G.crashed) return; G.crashed = true; flash = 1; shake = 14; overAt = t + .75; keys.boost = false;
    if (G.score > best) { best = G.score; try { localStorage.setItem(STORE, String(best)); } catch {} }
  }

  // ----- Draw -----
  function project(p, camX, camY, camZ) {
    p.c.x = (p.w.x || 0) - camX; p.c.y = p.w.y - camY; p.c.z = p.w.z - camZ;
    p.s.scale = camD / p.c.z;
    p.s.x = Math.round(W / 2 + p.s.scale * p.c.x * W / 2);
    p.s.y = Math.round(H * .5 - p.s.scale * p.c.y * H / 2);
    p.s.w = Math.round(p.s.scale * ROAD_W * W / 2);
  }
  const poly = (x1, y1, x2, y2, x3, y3, x4, y4, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.lineTo(x3, y3); x.lineTo(x4, y4); x.closePath(); x.fill(); };
  function sky(hue) {
    const h = (hue + 265) % 360;
    const g = x.createLinearGradient(0, 0, 0, H * .62); g.addColorStop(0, `hsl(${h} 55% 7%)`); g.addColorStop(.6, `hsl(${(h + 20) % 360} 50% 16%)`); g.addColorStop(1, `hsl(${(h + 60) % 360} 70% 36%)`);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { const sx = (i * 131.7 + G.px * -30) % W, sy = (i * 47.3) % (H * .4); x.fillStyle = `rgba(255,255,255,${.15 + .5 * ((i * 7) % 3) / 3})`; x.fillRect((sx + W) % W, sy, 1.5, 1.5); }
    const cx = W / 2 - G.px * 60 - curveShift * .35, cy = H * .47, r = H * .2;
    const sg = x.createLinearGradient(0, cy - r, 0, cy + r); sg.addColorStop(0, '#ffd36a'); sg.addColorStop(.6, '#ff6f91'); sg.addColorStop(1, '#b23fa0');
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 6.283); x.clip(); x.fillStyle = sg; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    x.fillStyle = 'rgba(20,8,40,.9)'; for (let i = 0; i < 6; i++) { const yy = cy + r * .25 + i * (r * .12) + (t * 14) % (r * .12); x.fillRect(cx - r, yy, r * 2, 2 + i * 1.6); } x.restore();
  }
  let curveShift = 0;
  function skyline(hue, horizonY) {
    const base = horizonY + 1;
    for (let layer = 2; layer >= 0; layer--) {
      const par = (G.px * 80 + curveShift * (.5 + layer * .25)) * (.25 + layer * .22), sc = .55 + layer * .35, col = layer === 0 ? '#0c0916' : layer === 1 ? '#130d22' : '#1a1230';
      for (let i = 0; i < 40; i++) {
        const seed = (i * 7919 + layer * 104729) % 1000 / 1000, bw = (26 + seed * 44) * sc, bh = (30 + ((i * 37 + layer * 11) % 17) * 9) * sc * (layer === 0 ? 1.4 : 1), bx = ((i * (bw + 10) - par) % (W + 120) + W + 120) % (W + 120) - 60;
        x.fillStyle = col; x.fillRect(bx, base - bh, bw, bh);
        if (layer < 2) { x.fillStyle = `hsla(${(hue + 40) % 360} 90% 75% / .5)`; for (let w = 2; w < bh / 9; w++) for (let k = 0; k < bw / 7; k++) if ((i * 3 + w * 5 + k * 7 + layer) % 6 < 2) x.fillRect(bx + 2 + k * 7, base - bh + 4 + w * 9, 2.5, 3.5); }
      }
    }
  }
  function sprite(s, sx, sy, scale, clipY) {
    const u = scale * ROAD_W * W / 2; // the road's half width at that depth, in px: every sprite is sized from it
    const w = u * .6, h = u * .6;
    x.save(); x.beginPath(); x.rect(0, 0, W, clipY); x.clip();
    if (s.kind === 'palm') {
      const ph = h * 1.9 * s.s, pw = w * .9 * s.s; x.translate(sx, sy); const dir = s.off < 0 ? 1 : -1;
      x.strokeStyle = '#0d0a17'; x.lineWidth = Math.max(1.5, pw * .08); x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(dir * pw * .12, -ph * .55, dir * pw * .06, -ph); x.stroke();
      x.fillStyle = '#0f0b1b'; for (let a = -2.5; a <= .7; a += .5) { const tx = dir * pw * .06, ty = -ph; x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * pw * .55, ty + Math.sin(a) * pw * .5 - pw * .1, tx + Math.cos(a) * pw * .85, ty + Math.sin(a) * pw * .85 + pw * .15); x.quadraticCurveTo(tx + Math.cos(a + .28) * pw * .45, ty + Math.sin(a + .28) * pw * .45, tx, ty); x.fill(); }
    } else if (s.kind === 'lamp') {
      x.translate(sx, sy); const lh = h * 1.5, dir = s.off < 0 ? 1 : -1;
      x.fillStyle = '#1c1830'; x.fillRect(-w * .03, -lh, w * .06, lh); x.fillRect(Math.min(0, dir * w * .3), -lh, w * .3, w * .05);
      const gx = dir * w * .3, gy = -lh + w * .07; const g = x.createRadialGradient(gx, gy, 0, gx, gy, w * .45); g.addColorStop(0, 'rgba(255,240,200,.85)'); g.addColorStop(.25, 'rgba(255,200,140,.35)'); g.addColorStop(1, 'rgba(255,200,140,0)'); x.fillStyle = g; x.fillRect(gx - w * .5, gy - w * .5, w, w);
    } else if (s.kind === 'sign') {
      x.translate(sx, sy); const sw = w * 1.7, sh = h * .55, top = -h * 1.5;
      x.fillStyle = '#17132a'; x.fillRect(-w * .04, top, w * .08, h * 1.5); x.fillStyle = '#0b0914'; x.fillRect(-sw / 2, top, sw, sh);
      x.strokeStyle = `hsl(${s.hue} 100% 70%)`; x.lineWidth = Math.max(1, sw * .02); if (sw > 40) { x.shadowColor = `hsl(${s.hue} 100% 65%)`; x.shadowBlur = sw * .12; } x.strokeRect(-sw / 2 + sw * .04, top + sh * .1, sw * .92, sh * .8);
      x.fillStyle = `hsl(${s.hue} 100% 82%)`; x.font = `800 ${Math.max(4, sh * .38)}px Manrope, system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.text, 0, top + sh * .5); x.shadowBlur = 0;
    } else if (s.kind === 'bld') {
      const bw = w * s.w, bh = h * s.h; x.translate(sx, sy); x.fillStyle = '#100c1d'; x.fillRect(-bw / 2, -bh, bw, bh);
      x.fillStyle = `hsla(${(G.hue + 40) % 360} 90% 78% / .55)`; const cols = Math.max(1, Math.floor(bw / (w * .22))), rows = Math.max(1, Math.floor(bh / (h * .22)));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (((r * 13 + c * 7 + Math.floor(s.seed * 97)) % 7) < 3) x.fillRect(-bw / 2 + (c + .25) * (bw / cols), -bh + (r + .25) * (bh / rows), bw / cols * .5, bh / rows * .5);
    } else if (s.kind === 'cone') {
      x.translate(sx, sy); const ch = h * .32, cw = w * .18; x.fillStyle = '#ff7a3d'; x.beginPath(); x.moveTo(-cw / 2, 0); x.lineTo(0, -ch); x.lineTo(cw / 2, 0); x.fill(); x.fillStyle = '#fff'; x.fillRect(-cw * .3, -ch * .5, cw * .6, ch * .14);
    }
    x.restore();
  }
  function car(sx, sy, scale, color, isPlayer, steer = 0, clipY = H) {
    const w = scale * ROAD_W * W * (isPlayer ? .2 : .22), h = w * .62; // a car is about a fifth of the road's full width
    x.save(); x.beginPath(); x.rect(0, 0, W, clipY); x.clip(); x.translate(sx, sy); if (isPlayer) x.rotate(steer * .04);
    // shadow
    x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.ellipse(0, 0, w * .55, h * .14, 0, 0, 6.283); x.fill();
    // body
    const g = x.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, shade(color, -.35)); g.addColorStop(.5, color); g.addColorStop(1, shade(color, -.35));
    rrect(-w / 2, -h * .62, w, h * .62, w * .08, g);
    // cabin and rear window
    rrect(-w * .36, -h * 1.02, w * .72, h * .46, w * .08, shade(color, -.45));
    rrect(-w * .3, -h * .98, w * .6, h * .3, w * .05, 'rgba(120,160,220,.45)');
    // wheels
    x.fillStyle = '#0a0a0f'; rrect(-w * .5, -h * .22, w * .13, h * .3, w * .02, '#0a0a0f'); rrect(w * .37, -h * .22, w * .13, h * .3, w * .02, '#0a0a0f');
    // tail lights (glow)
    const lc = isPlayer ? '#ff3b5c' : '#ff4d5e'; if (w > 48) { x.shadowColor = lc; x.shadowBlur = w * .18; } // the glow only where it reads (blur is the costly call)
    rrect(-w * .44, -h * .5, w * .22, h * .09, w * .02, lc); rrect(w * .22, -h * .5, w * .22, h * .09, w * .02, lc); x.shadowBlur = 0;
    if (isPlayer && G.boosting) { const fg = x.createRadialGradient(0, -h * .2, 0, 0, -h * .2, w * .5); fg.addColorStop(0, 'rgba(120,230,255,.55)'); fg.addColorStop(1, 'rgba(120,230,255,0)'); x.fillStyle = fg; x.fillRect(-w, -h, w * 2, h * 1.4); }
    // a thin neon accent line
    x.fillStyle = isPlayer ? 'rgba(120,230,255,.9)' : 'rgba(255,255,255,.25)'; x.fillRect(-w * .46, -h * .36, w * .92, Math.max(1, h * .025));
    x.restore();
  }
  function rrect(px, py, w, h, r, c) { x.fillStyle = c; x.beginPath(); x.roundRect ? x.roundRect(px, py, w, h, r) : x.rect(px, py, w, h); x.fill(); }
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = (v) => clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255); return `rgb(${f(r)},${f(g)},${f(b)})`; }
  function pickup(sx, sy, scale, clipY) { const w = scale * ROAD_W * W * .07; x.save(); x.beginPath(); x.rect(0, 0, W, clipY); x.clip(); x.translate(sx, sy - w * .9); x.rotate(t * 2); if (w > 10) { x.shadowColor = '#7be8ff'; x.shadowBlur = w * .6; } x.fillStyle = '#9ff0ff'; x.beginPath(); x.moveTo(0, -w * .5); x.lineTo(w * .32, 0); x.lineTo(0, w * .5); x.lineTo(-w * .32, 0); x.closePath(); x.fill(); x.restore(); }

  function draw(dt) {
    const base = segAt(G.pos), basePct = pct(G.pos, SEG), ps = segAt(G.pos + CAM_H * camD), pPct = pct(G.pos + CAM_H * camD, SEG);
    const playerY = ps.p1.w.y + (ps.p2.w.y - ps.p1.w.y) * pPct;
    let maxy = H, xo = 0, dx = -(base.curve * basePct); curveShift = 0;
    x.save(); if (shake > 0) x.translate(rnd(-shake, shake), rnd(-shake, shake));
    // the horizon: project the first visible segment to know where the ground starts
    sky(G.hue);
    // ground under the skyline
    skyline(G.hue, H * .5);
    const ground = x.createLinearGradient(0, H * .5, 0, H); ground.addColorStop(0, '#0b0a14'); ground.addColorStop(1, '#06050b'); x.fillStyle = ground; x.fillRect(0, H * .5, W, H * .5);
    // segments, near to far
    for (let n = 0; n < DRAW; n++) {
      const s = T.segs[(base.i + n) % T.segs.length], looped = s.i < base.i, fog = Math.exp(-(n / DRAW) * (n / DRAW) * FOG);
      project(s.p1, G.px * ROAD_W - xo, playerY + CAM_H, G.pos - (looped ? T.len : 0));
      project(s.p2, G.px * ROAD_W - xo - dx, playerY + CAM_H, G.pos - (looped ? T.len : 0));
      xo += dx; dx += s.curve; if (n < 30) curveShift += s.curve * 6;
      s.clip = maxy;
      if (s.p1.c.z <= camD || s.p2.s.y >= maxy || s.p2.s.y >= s.p1.s.y) continue;
      const p1 = s.p1.s, p2 = s.p2.s, r1 = p1.w / 7, r2 = p2.w / 7, l1 = p1.w / 36, l2 = p2.w / 36;
      const dark = s.color === 0;
      poly(0, p2.y, W, p2.y, W, p1.y, 0, p1.y, dark ? '#0d0b16' : '#0b0914');
      poly(p1.x - p1.w - r1, p1.y, p1.x - p1.w, p1.y, p2.x - p2.w, p2.y, p2.x - p2.w - r2, p2.y, dark ? `hsl(${(G.hue + 320) % 360} 90% 58%)` : '#1b1630');
      poly(p1.x + p1.w + r1, p1.y, p1.x + p1.w, p1.y, p2.x + p2.w, p2.y, p2.x + p2.w + r2, p2.y, dark ? `hsl(${(G.hue + 320) % 360} 90% 58%)` : '#1b1630');
      poly(p1.x - p1.w, p1.y, p1.x + p1.w, p1.y, p2.x + p2.w, p2.y, p2.x - p2.w, p2.y, dark ? '#201a35' : '#1c1730');
      if (dark) { const lw1 = p1.w * 2 / LANES, lw2 = p2.w * 2 / LANES; for (let l = 1; l < LANES; l++) { const lx1 = p1.x - p1.w + lw1 * l, lx2 = p2.x - p2.w + lw2 * l; poly(lx1 - l1 / 2, p1.y, lx1 + l1 / 2, p1.y, lx2 + l2 / 2, p2.y, lx2 - l2 / 2, p2.y, 'rgba(160,220,255,.55)'); } }
      if (G.rain > .05 && n % 2 === 0) { x.fillStyle = `rgba(140,170,255,${.06 * G.rain * fog})`; x.fillRect(p2.x - p2.w, p2.y, p2.w * 2, p1.y - p2.y); } // wet sheen
      if (fog < 1) { x.fillStyle = `rgba(8,6,16,${1 - fog})`; x.fillRect(0, p2.y, W, p1.y - p2.y); }
      maxy = p1.y;
    }
    // sprites and cars, far to near
    for (let n = DRAW - 1; n > 0; n--) {
      const s = T.segs[(base.i + n) % T.segs.length];
      for (const sp of s.sprites) { const sc = s.p1.s.scale, sx = s.p1.s.x + sc * sp.off * ROAD_W * W / 2, sy = s.p1.s.y; sprite(sp, sx, sy, sc, s.clip); }
      for (const p of G.pickups) if (p.seg === s && !p.got) { const sc = s.p1.s.scale; pickup(s.p1.s.x + sc * p.off * ROAD_W * W / 2, s.p1.s.y, sc, s.clip); }
      for (const c of s.cars) { const pc = pct(c.z, SEG), sc = s.p1.s.scale + (s.p2.s.scale - s.p1.s.scale) * pc, sx = s.p1.s.x + (s.p2.s.x - s.p1.s.x) * pc + sc * c.off * ROAD_W * W / 2, sy = s.p1.s.y + (s.p2.s.y - s.p1.s.y) * pc; car(sx, sy, sc, c.color, false, 0, s.clip); }
    }
    // rain
    if (G.rain > .05) { x.strokeStyle = `rgba(190,210,255,${.22 * G.rain})`; x.lineWidth = 1; x.beginPath(); for (let i = 0; i < 70 * G.rain; i++) { const rx = (i * 131 + t * 900) % W, ry = (i * 71 + t * 1600) % H; x.moveTo(rx, ry); x.lineTo(rx - 4, ry + 16); } x.stroke(); }
    // the player's car
    const bounce = (G.speed / 16000) * Math.sin(t * 30) * 1.5;
    car(W / 2, H * .9 + bounce, .8 / CAM_H, '#13141c', true, (keys.right ? 1 : 0) - (keys.left ? 1 : 0)); // the scale of the road at 90 % of the height
    x.restore();
    if (flash > 0) { x.fillStyle = `rgba(255,255,255,${flash * .8})`; x.fillRect(0, 0, W, H); }
    hud();
    if (state === 'title') title(); else if (state === 'paused') paused(); else if (state === 'over') over();
  }
  function hud() {
    if (state === 'title') return;
    x.save(); x.textBaseline = 'top'; x.font = `800 ${Math.round(H * .055)}px Manrope, system-ui, sans-serif`; x.fillStyle = 'white'; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 8; x.textAlign = 'left';
    const top = H * .12; // below the Console / Pause buttons that sit over the canvas
    x.fillText(String(G.score).padStart(6, '0'), W * .04, top);
    x.font = `600 ${Math.round(H * .026)}px Manrope, system-ui, sans-serif`; x.fillStyle = 'rgba(255,255,255,.7)'; x.fillText(`BEST ${String(best).padStart(6, '0')}`, W * .04, top + H * .07);
    x.textAlign = 'right'; x.fillText(`${Math.round(G.speed / 55)} km/h`, W * .96, top + H * .07); x.fillText(`NIGHT ${G.level + 1}`, W * .96, top + H * .015);
    // boost meter
    const bw = W * .22, bh = H * .018, bx = W / 2 - bw / 2, by = H * .05; x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(bx, by, bw, bh); x.fillStyle = G.boosting ? '#9ff0ff' : '#ff8fc8'; x.fillRect(bx, by, bw * G.boost, bh);
    x.font = `700 ${Math.round(H * .02)}px Manrope, system-ui, sans-serif`; x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.6)'; x.fillText('BOOST', W / 2, by + bh + 4);
    for (const f of G.floats) { x.font = `800 ${Math.round(H * .04)}px Manrope, system-ui, sans-serif`; x.fillStyle = `rgba(255,230,160,${Math.min(1, f.t)})`; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 8; x.fillText(f.txt, W / 2 + f.x * W * .2, H * .55 - (1.1 - f.t) * H * .12); }
    x.restore();
  }
  function panel(h) { x.fillStyle = 'rgba(6,5,14,.62)'; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(W / 2, H * .55, 0, W / 2, H * .55, W * .5); g.addColorStop(0, 'rgba(120,60,170,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  function text(s, y, size, weight = 800, color = 'white', spacing = '0em') {
    x.letterSpacing = spacing; x.font = `${weight} ${Math.round(size)}px Manrope, system-ui, sans-serif`;
    x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle';
    const safe = W * .88, w = x.measureText(s).width;
    if (w <= safe) { x.fillText(s, W / 2, y); x.letterSpacing = '0em'; return; }
    // A narrow (portrait) screen: shrink a little, then wrap the words over centred lines instead of cutting them.
    const words = s.split(' ');
    if (words.length < 5 || size * safe / w >= size * .8) { x.font = `${weight} ${Math.max(9, Math.floor(size * safe / w))}px Manrope, system-ui, sans-serif`; x.fillText(s, W / 2, y); x.letterSpacing = '0em'; return; } // a title or a short line only shrinks
    const sz = size * .8; x.font = `${weight} ${Math.round(sz)}px Manrope, system-ui, sans-serif`;
    const lines = []; let line = '';
    for (const word of words) { const t = line ? line + ' ' + word : word; if (x.measureText(t).width > safe && line) { lines.push(line); line = word; } else line = t; }
    if (line) lines.push(line);
    const lh = sz * 1.3, y0 = y - (lines.length - 1) * lh / 2;
    lines.forEach((l, i) => x.fillText(l, W / 2, y0 + i * lh)); x.letterSpacing = '0em';
  }
  function title() {
    panel(); x.save(); x.shadowColor = 'rgba(255,110,190,.8)'; x.shadowBlur = 30; text('MIDNIGHT RUN', H * .3, H * .13, 900, '#fff', '-0.02em'); x.restore();
    text('THE CITY IS YOURS AFTER DARK', H * .4, H * .032, 600, 'rgba(255,255,255,.8)', '0.22em');
    text('Take a late-night drive through a neon city. Slip past the traffic. See how far you get.', H * .5, H * .03, 500, 'rgba(255,255,255,.75)');
    const blink = reduce || Math.sin(t * 4) > -0.3; if (blink) text(touch ? 'TAP TO DRIVE' : 'PRESS ENTER TO DRIVE', H * .64, H * .04, 800, '#ffd9a8', '0.12em');
    text(touch ? 'Hold left or right to steer · Boost button · Tap the top-right to pause' : '← → or A D to steer · hold Space to boost · P or Esc to pause', H * .74, H * .026, 600, 'rgba(255,255,255,.6)');
    if (best) text(`BEST ${String(best).padStart(6, '0')}`, H * .84, H * .03, 700, 'rgba(255,255,255,.55)', '0.1em');
  }
  function paused() { panel(); text('PAUSED', H * .42, H * .09, 900, '#fff', '0.1em'); text(touch ? 'Tap to continue · ‹ Console to leave' : 'Enter or P to continue · Esc to leave', H * .56, H * .03, 600, 'rgba(255,255,255,.7)'); }
  function over() {
    panel(); text('Another night. Another run.', H * .3, H * .07, 800, '#fff', '-0.01em');
    text(String(G.score).padStart(6, '0'), H * .46, H * .14, 900, '#ffd9a8');
    text(G.score >= best && G.score > 0 ? 'NEW BEST' : `BEST ${String(best).padStart(6, '0')}`, H * .58, H * .03, 700, 'rgba(255,255,255,.7)', '0.12em');
    const blink = reduce || Math.sin(t * 4) > -0.3; if (blink) text(touch ? 'TAP TO PLAY AGAIN' : 'ENTER · PLAY AGAIN', H * .72, H * .038, 800, '#fff', '0.1em');
    text(touch ? '‹ Console returns to the menu' : 'ESC · BACK TO THE CONSOLE', H * .8, H * .026, 600, 'rgba(255,255,255,.55)', '0.1em');
  }

  // ----- Loop and states -----
  let frames = 0, fpsAt = 0, fps = 0; // measured frame rate, read by QA through info()
  function frame(now) {
    raf = 0; if (destroyed) return;
    frames++; if (now - fpsAt >= 1000) { fps = Math.round(frames * 1000 / (now - fpsAt)); frames = 0; fpsAt = now; }
    const dt = Math.min(.05, (now - (lastT || now)) / 1000); lastT = now;
    update(dt); if (state === 'play' && G.crashed && t >= overAt) { state = 'over'; change(); }
    draw(dt);
    if (!(state === 'paused' && reduce)) raf = requestAnimationFrame(frame);
  }
  function play() { reset(); state = 'play'; btnPause.textContent = 'Pause'; change(); }
  function pause() { if (state !== 'play') return; state = 'paused'; btnPause.textContent = 'Resume'; keys.left = keys.right = keys.boost = false; change(); }
  function resume() { if (state !== 'paused') return; state = 'play'; lastT = 0; btnPause.textContent = 'Pause'; if (!raf) raf = requestAnimationFrame(frame); change(); }
  function primary() { if (state === 'title' || state === 'over') play(); else if (state === 'paused') resume(); }
  /** Esc: a running game pauses; anything else hands back to the console (false = nothing to do here). */
  function back() { if (state === 'play') { pause(); return true; } return false; }

  function onKey(e) {
    const k = e.key, code = e.code;
    const steerKey = k === 'ArrowLeft' || k === 'ArrowRight' || code === 'KeyA' || code === 'KeyD';
    if (k === 'Escape') return; // the console handles Esc (pause / leave)
    if (steerKey || k === ' ' || k === 'Enter' || code === 'KeyP' || k === 'ArrowUp' || k === 'ArrowDown' || code === 'KeyW' || code === 'KeyS') e.preventDefault(); // nothing scrolls the room while the game has the keys
    if (e.type === 'keydown') {
      if (k === 'ArrowLeft' || code === 'KeyA') keys.left = true;
      if (k === 'ArrowRight' || code === 'KeyD') keys.right = true;
      if (k === ' ' && state === 'play') keys.boost = true;
      if (k === 'Enter' || (k === ' ' && state !== 'play')) { if (!e.repeat) primary(); }
      if (code === 'KeyP') { if (state === 'play') pause(); else if (state === 'paused') resume(); }
    } else {
      if (k === 'ArrowLeft' || code === 'KeyA') keys.left = false;
      if (k === 'ArrowRight' || code === 'KeyD') keys.right = false;
      if (k === ' ') keys.boost = false;
    }
  }
  // Touch and pointer: hold a side to steer, drag to steer continuously, tap to start / resume.
  let dragX = null;
  const onDown = (e) => { if (e.target.closest('button')) return; cv.focus({ preventScroll: true }); if (state !== 'play') { primary(); return; } dragX = e.clientX; const half = e.clientX < host.getBoundingClientRect().left + host.clientWidth / 2; keys.left = half; keys.right = !half; (half ? zoneL : zoneR).classList.add('held'); };
  const onMove = (e) => { if (dragX == null || state !== 'play') return; const d = e.clientX - dragX; if (Math.abs(d) > 24) { keys.left = d < 0; keys.right = d > 0; zoneL.classList.toggle('held', keys.left); zoneR.classList.toggle('held', keys.right); } };
  const onUp = () => { dragX = null; keys.left = keys.right = false; zoneL.classList.remove('held'); zoneR.classList.remove('held'); };
  host.addEventListener('pointerdown', onDown); host.addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
  btnBoost.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); keys.boost = true; btnBoost.classList.add('held'); });
  const boostOff = () => { keys.boost = false; btnBoost.classList.remove('held'); }; btnBoost.addEventListener('pointerup', boostOff); btnBoost.addEventListener('pointercancel', boostOff); btnBoost.addEventListener('pointerleave', boostOff);
  btnPause.onclick = (e) => { e.stopPropagation(); if (state === 'play') pause(); else if (state === 'paused') resume(); else primary(); };
  btnBack.onclick = (e) => { e.stopPropagation(); try { onExit?.(); } catch {} };
  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => resize()) : null; ro?.observe(host);

  function start() { resize(); addEventListener('keydown', onKey, true); addEventListener('keyup', onKey, true); state = 'title'; lastT = 0; if (!raf) raf = requestAnimationFrame(frame); setTimeout(() => cv.focus({ preventScroll: true }), 30); change(); }
  function destroy() { destroyed = true; cancelAnimationFrame(raf); raf = 0; removeEventListener('keydown', onKey, true); removeEventListener('keyup', onKey, true); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp); ro?.disconnect(); root?.classList.remove('touch'); cv.remove(); gui.remove(); }
  return { start, pause, resume, back, resize, destroy, state: () => state, score: () => G.score, best: () => best, crashNow: () => crash(), setKey: (k, v) => { keys[k] = v; },
    info: () => ({ px: +G.px.toFixed(3), level: G.level, speed: Math.round(G.speed), max: G.max, dist: Math.round(G.dist), cars: G.cars.length, fps, crashed: G.crashed, rain: +G.rain.toFixed(2), boost: +G.boost.toFixed(2) }) };
}
