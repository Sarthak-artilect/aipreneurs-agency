// The room: a painting you can pan and zoom, with doors (clickable objects) that zoom in and open something.
// The TV is a real screen on the painting: an idle loop at rest, the work film when you click it.
import { sceneFor } from './scene.js';
import { $, el, html, reduce, coarse, narrow, ease, clamp, quadMatrix } from './lib.js';
import { gallery, board, film } from './data.js';
import { lockFace, tvHome, screenArt } from './screens.js';

const room = $('room'), sceneEl = $('scene');
// The painting: the images the head script already asked for (index.html), put into the scene. A second request, or a second src on the same element, would flash.
const boot0 = window.__boot || {};
const art = boot0.art || new Image(), artNight = boot0.night || new Image();
art.id = 'art'; art.className = 'art'; art.draggable = false; artNight.id = 'artNight'; artNight.className = 'art night'; artNight.alt = ''; artNight.draggable = false; artNight.setAttribute('aria-hidden', 'true');
if (boot0.art) art.dataset.for = boot0.scene; if (boot0.night) artNight.dataset.for = boot0.scene;
sceneEl.prepend(art, artNight);
let S = sceneFor(narrow());
export const current = () => S;
export const door = (id) => S.doors.find((d) => d.id === id);
const state = { k: 1, z: 1, tx: 0, ty: 0, anim: 0, touched: false };
const ZMAX = 4;
let onOpen = () => {}; // set by main: (target, door) => void
export const setOpener = (fn) => { onOpen = fn; };

const vw = () => room.clientWidth, vh = () => room.clientHeight;
export const toScreen = (x, y) => [state.tx + x * state.k * state.z, state.ty + y * state.k * state.z];
export const scale = () => state.k * state.z;
/** The screen rectangle of a quad or a box of the painting. */
export function rectOf(q) {
  const [x0, y0, x1, y1] = Array.isArray(q[0]) ? [q[0][0], q[0][1], q[2][0], q[2][1]] : [q[0], q[1], q[0] + q[2], q[1] + q[3]];
  const a = toScreen(x0, y0), b = toScreen(x1, y1);
  return { x: Math.round(a[0]), y: Math.round(a[1]), w: Math.round(b[0] - a[0]), h: Math.round(b[1] - a[1]) };
}

function apply() {
  const s = state.k * state.z;
  state.tx = clamp(state.tx, vw() - S.W * s, 0);
  state.ty = clamp(state.ty, vh() - S.H * s, 0);
  sceneEl.style.transform = `translate3d(${state.tx}px,${state.ty}px,0) scale(${state.z})`;
  room.classList.toggle('zoomed', state.z > 1.18);
  geoEl?.upd();
}

function layout(keepView) {
  const k = Math.max(vw() / S.W, vh() / S.H);
  const prev = state.k; state.k = k;
  sceneEl.style.width = S.W * k + 'px'; sceneEl.style.height = S.H * k + 'px'; sceneEl.style.setProperty('--k', k);
  if (keepView && prev) { const r = k / prev; state.tx *= r; state.ty *= r; }
  else { state.z = 1; state.tx = vw() / 2 - S.focus.x * k; state.ty = vh() / 2 - S.focus.y * k; }
  apply();
}

/** Zoom so that image point (x, y) stays under screen point (sx, sy). */
function zoomAt(z, sx, sy) {
  z = clamp(z, 1, ZMAX);
  const s0 = state.k * state.z, s1 = state.k * z;
  const ix = (sx - state.tx) / s0, iy = (sy - state.ty) / s0;
  state.z = z; state.tx = sx - ix * s1; state.ty = sy - iy * s1; apply();
}

/** Animate the camera to a view. */
function flyTo(z, tx, ty, ms = 700) {
  cancelAnimationFrame(state.anim);
  if (reduce || ms === 0) { state.z = z; state.tx = tx; state.ty = ty; apply(); return Promise.resolve(); }
  const from = { z: state.z, tx: state.tx, ty: state.ty }, t0 = performance.now();
  return new Promise((done) => {
    const step = (t) => {
      const p = ease(clamp((t - t0) / ms, 0, 1));
      state.z = from.z + (z - from.z) * p; state.tx = from.tx + (tx - from.tx) * p; state.ty = from.ty + (ty - from.ty) * p; apply();
      if (p < 1) state.anim = requestAnimationFrame(step); else done();
    };
    state.anim = requestAnimationFrame(step);
  });
}

/** Frame a box of the painting: fill `fit` of the screen with it, centred. */
export function frameBox([x, y, w, h], fit = 0.8, ms) {
  const k = state.k;
  let z = clamp(Math.min((vw() * fit) / (w * k), (vh() * fit) / (h * k)), 1, ZMAX);
  if (narrow()) z = clamp(z, 1, 2.6);
  const s = k * z;
  const tx = clamp(vw() / 2 - (x + w / 2) * s, vw() - S.W * s, 0);
  const ty = clamp(vh() / 2 - (y + h / 2) * s, vh() - S.H * s, 0);
  return flyTo(z, tx, ty, ms);
}
export const home = (ms = 650) => {
  room.classList.remove('waking');
  const k = state.k;
  return flyTo(1, clamp(vw() / 2 - S.focus.x * k, vw() - S.W * k, 0), clamp(vh() / 2 - S.focus.y * k, vh() - S.H * k, 0), ms);
};
export const zoomed = () => state.z > 1.05;

// Pointer: drag to pan, wheel to zoom, pinch to zoom. A tap on a door (no drag) opens it.
const pointers = new Map();
let pinch = null, moved = 0, downDoor = null;
const busy = () => document.body.classList.contains('open') || room.classList.contains('film');
room.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.cap, .zoomer, .corner, .esc, .music, .tvface button, button.switch')) return; // real controls: let them click
  downDoor = e.target.closest('button.door'); moved = 0;
  pointers.set(e.pointerId, [e.clientX, e.clientY]);
  room.setPointerCapture?.(e.pointerId);
  cancelAnimationFrame(state.anim);
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: state.z }; downDoor = null; }
  room.classList.add('grabbing'); state.touched = true; interrupt();
});
room.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) return;
  const last = pointers.get(e.pointerId); pointers.set(e.pointerId, [e.clientX, e.clientY]);
  if (pointers.size === 2 && pinch) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    zoomAt(pinch.z * (d / pinch.d), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); moved += 4; return;
  }
  const dx = e.clientX - last[0], dy = e.clientY - last[1]; moved += Math.abs(dx) + Math.abs(dy);
  if (moved > 3 && !busy()) { state.tx += dx; state.ty += dy; apply(); } // nothing pans while something sits on the screen (the console, a card)
});
const up = (e) => {
  const wasDown = pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (!pointers.size) room.classList.remove('grabbing');
  if (wasDown && e.type === 'pointerup' && downDoor && moved <= 6 && !pointers.size && !busy()) {
    const d = door(downDoor.dataset.door); downDoor = null; enter(d);
  }
  if (!pointers.size) downDoor = null;
};
room.addEventListener('pointerup', up); room.addEventListener('pointercancel', up);
// Keyboard activation of a door (Enter or Space) arrives as a click with no pointer.
room.addEventListener('click', (e) => {
  const d = e.target.closest('button.door');
  if (d && e.detail === 0 && (!busy() || door(d.dataset.door)?.still)) enter(door(d.dataset.door)); // a still door (the lamp) also works while the film plays
});
room.addEventListener('wheel', (e) => {
  if (busy()) return;
  e.preventDefault();
  const f = Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016));
  zoomAt(state.z * f, e.clientX, e.clientY); state.touched = true; interrupt();
}, { passive: false });
room.addEventListener('dblclick', (e) => { if (!e.target.closest('button, a') && !busy()) (zoomed() ? home() : zoomAt(2.2, e.clientX, e.clientY)); });
const zoomBy = (f) => { const z = clamp(state.z * f, 1, ZMAX); return flyTo(z, vw() / 2 - ((vw() / 2 - state.tx) / state.z) * z, vh() / 2 - ((vh() / 2 - state.ty) / state.z) * z, 400); };
$('zin').onclick = () => zoomBy(1.5);
$('zout').onclick = () => zoomBy(1 / 1.5);

/** Click a door: fly to it, then open what is behind it. */
export async function enter(d, instant) {
  if (!d) return;
  interrupt();
  room.classList.toggle('waking', d.id === 'monitor'); // the display wakes while the camera travels to it
  if (!d.still) await frameBox(d.cam || d.box, d.fit, instant ? 0 : 650); // a still door (the lamp) acts in place: no camera move; a door with `cam` (the PS5) frames that box instead (the TV it turns on)
  onOpen(d.to, d, !!instant);
}

// ----- Overlays on the painting: doors, hung pictures, pinned cards, the TV screen, the idle motion -----
function pct(x, y, w, h) { return { left: (x / S.W) * 100 + '%', top: (y / S.H) * 100 + '%', width: (w / S.W) * 100 + '%', height: (h / S.H) * 100 + '%' }; }
export function quadBox(quad, cls, inner) {
  // A box of the quad's bounding size, mapped onto the quad with a projective transform.
  const xs = quad.map((p) => p[0]), ys = quad.map((p) => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  const n = el('div', cls); Object.assign(n.style, pct(x, y, w, h));
  const m = quadMatrix(w, h, quad.map(([qx, qy]) => [qx - x, qy - y]));
  // The inner box is sized in painting px and mapped onto the quad; CSS scales it by --k (painting px → layer px).
  const inside = el('div', 'quad'); inside.style.setProperty('--m', m); inside.style.width = w + 'px'; inside.style.height = h + 'px';
  inside.append(inner); n.append(inside);
  return n;
}
function build() {
  const dl = $('doors'), fl = $('frames'), ll = $('life'), sl = $('screens');
  dl.innerHTML = ''; fl.innerHTML = ''; ll.innerHTML = ''; sl.innerHTML = ''; tv = null; liveFrames = [];
  for (const d of S.doors) {
    const b = el('button', 'door ' + d.id); b.type = 'button'; b.dataset.door = d.id; b.setAttribute('aria-label', d.aria || d.label);
    Object.assign(b.style, pct(...d.box));
    b.append(el('span', 'tag', d.label)); // one short label: the pointer, the keyboard and the discovery pass all show this one (round 7)
    dl.append(b);
  }
  if (S.lightSwitch) { // the wall switch: a real control on the wall, the same plate in both lighting states
    const sw = el('button', 'switch'); sw.type = 'button'; sw.id = 'lightSwitch'; Object.assign(sw.style, pct(...S.lightSwitch));
    sw.innerHTML = '<i class="plate"><i class="rocker"></i><i class="dot"></i></i><span class="tag"></span>';
    sw.onclick = (e) => { e.stopPropagation(); toggleLights(); };
    dl.append(sw); syncSwitch();
  }
  for (const f of S.frames) {
    const g = gallery.find((x) => x.id === f.gallery); if (!g) continue;
    const img = el('img'); img.src = g.frame || g.src; img.alt = ''; img.decoding = 'async';
    const inner = el('div', 'pic'); inner.append(img);
    if (g.live && !reduce) { // round 7: the agency's home page scrolls inside its frame (a recording of the live site; lazy, paused when out of view or in a hidden tab)
      const v = el('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true;
      v.dataset.src = g.live.srcSmall || g.live.src; v.className = 'live'; inner.append(v); liveFrames.push(v);
      v.addEventListener('playing', () => inner.classList.add('rolling'), { once: true });
    }
    const box = quadBox(f.quad, 'hung' + (g.live ? ' livehung' : ''), inner); box.title = g.title; fl.append(box);
  }
  watchLiveFrames();
  S.pins.forEach((q, i) => {
    const pin = board.pins[i]; if (!pin) return;
    const note = html('div', 'note ' + pin.id, `<span class="pv">${pin.pic ? `<img src="${pin.pic}" alt="">` : pin.icon}</span><b>${pin.label}</b>`); // a small picture and a heading; the words are on the board itself
    fl.append(quadBox(q, 'pinned', note));
  });
  // Idle life: the character breathing and blinking (cut-outs over the painting), steam off the mug, a sheen on the monitor.
  if (S.monitor?.quad) ll.append(quadBox(S.monitor.quad, 'mon', lockFace())); // the monitor's lock screen (round 8), behind him: his shoulder may cross it
  if (S.character?.src) {
    const b = el('div', 'breath'); Object.assign(b.style, pct(...S.character.box));
    const im = el('img'); im.src = S.character.src; im.alt = ''; im.decoding = 'async'; b.append(im);
    if (S.night?.character) { const nm = el('img', 'night'); nm.src = S.night.character; nm.alt = ''; nm.decoding = 'async'; b.append(nm); } // the same cut-out, lit for the dark room: same box, same breath
    ll.append(b);
  }
  if (S.eyes?.src) { const b = el('div', 'blink'); Object.assign(b.style, pct(...S.eyes.box)); const im = el('img'); im.src = S.eyes.src; im.alt = ''; im.decoding = 'async'; b.append(im); ll.append(b); }
  if (S.steam) { const s = el('div', 'steam'); Object.assign(s.style, pct(...S.steam)); s.append(el('i'), el('i'), el('i')); ll.append(s); }
  if (S.monitor?.quad) ll.append(quadBox(S.monitor.quad, 'glow', el('i')));
  // In the dark the screens are the light: a soft screen-light on the monitor face and the laptop face (same quads as the doors; nothing in the painting moves).
  if (S.monitor?.quad) ll.append(quadBox(S.monitor.quad, 'lit monitorlit', el('i')));
  const lap = S.doors.find((d) => d.id === 'laptop'); if (lap?.quad) ll.append(quadBox(lap.quad, 'lit laptoplit', el('i')));
  buildTv();
}

// ----- Live frames: the recording in the agency frame plays only while its frame is on screen and the tab is visible; it starts once the page is calm. -----
let liveFrames = [], liveIO = null, liveArmed = false;
function liveSync() {
  for (const v of liveFrames) {
    const want = liveArmed && !document.hidden && v.dataset.seen === '1';
    if (want) { if (!v.src) { v.src = v.dataset.src; } if (v.paused) v.play().catch(() => {}); }
    else if (!v.paused) v.pause();
  }
}
function watchLiveFrames() {
  liveIO?.disconnect(); liveIO = null;
  if (!liveFrames.length) return;
  if ('IntersectionObserver' in window) {
    liveIO = new IntersectionObserver((es) => { for (const e of es) e.target.dataset.seen = e.isIntersecting ? '1' : '0'; liveSync(); }, { root: room, threshold: 0.01 });
    liveFrames.forEach((v) => liveIO.observe(v));
  } else liveFrames.forEach((v) => { v.dataset.seen = '1'; });
  if (!liveArmed) { const arm = () => setTimeout(() => { liveArmed = true; liveSync(); }, 2200); if (document.readyState === 'complete') arm(); else addEventListener('load', arm, { once: true }); }
}
addEventListener('visibilitychange', () => liveSync());

// ----- The TV: a screen on the painting. Idle loop at rest; the work film plays on it, silent, when you click it. -----
let tv = null, tvFilm = null, tvIdle = null, holdTimer = 0;
const tvHooks = { onEnd: () => {}, onLeave: () => {}, onPlay: () => {}, onBooted: () => {}, onFilmEnd: () => {} };
export const tvRect = () => (S.tv ? rectOf(S.tv.quad) : null); // the screen's rectangle on the page: the console interface sits exactly on it
export const filmOn = () => room.classList.contains('rolling') || room.classList.contains('held');
export const setTvHooks = (h) => Object.assign(tvHooks, h);
export const tvOn = () => room.classList.contains('film');
function buildTv() {
  if (!S.tv) return;
  const face = el('div', 'tvface');
  tvIdle = el('canvas'); tvIdle.className = 'idle'; tvIdle.width = 768; tvIdle.height = 432; tvIdle.setAttribute('aria-hidden', 'true');
  tvFilm = el('video'); tvFilm.className = 'film'; tvFilm.muted = true; tvFilm.defaultMuted = true; tvFilm.playsInline = true; tvFilm.preload = 'none'; tvFilm.poster = film.poster;
  tvFilm.setAttribute('aria-label', film.title + ', a silent film'); tvFilm.setAttribute('playsinline', ''); tvFilm.setAttribute('muted', ''); tvFilm.disablePictureInPicture = true;
  const s1 = el('source'); s1.src = film.src; s1.type = 'video/mp4'; s1.media = '(min-width: 900px)';
  const s2 = el('source'); s2.src = film.src720; s2.type = 'video/mp4';
  tvFilm.append(s1, s2);
  s2.addEventListener('error', () => room.classList.add('tvfailed'));
  const play = el('button', 'tvplay', 'Play the film'); play.type = 'button';
  play.onclick = (e) => { e.stopPropagation(); startFilm(); };
  const leave = el('button', 'tvleave', 'Back to the room'); leave.type = 'button';
  leave.onclick = (e) => { e.stopPropagation(); tvHooks.onLeave(); };
  face.append(tvIdle, tvFilm, tvHome(), play, leave);
  tv = quadBox(S.tv.quad, 'screen tv', face); $('screens').append(tv);
  // The sequence ends: the last frame holds, then the console's menu comes back on the screen (round 7); Back / Esc / a tap leave as before.
  tvFilm.addEventListener('ended', () => { room.classList.add('held'); clearTimeout(holdTimer); holdTimer = setTimeout(() => { room.classList.remove('held', 'rolling'); tvHooks.onFilmEnd(); }, 1400); });
  tvFilm.addEventListener('playing', () => { room.classList.add('rolling'); room.classList.remove('blocked'); });
  tvFilm.addEventListener('error', () => room.classList.add('tvfailed'));
  // At rest the TV shows the console's home screen (screens.js, round 8); the canvas under it only draws the start-up.
  ambient.start(tvIdle);
}
// ----- The start-up canvas: dark at rest (the home screen is over it), drawn only while the console boots. -----
const ambient = (() => {
  let cv = null, ctx = null, raf = 0, boot = null; // boot: { t0, ms, done } while the console starts up
  // The console start-up, drawn: a dark screen, a drift of particles gathering to the centre, a line of light opening across, a soft flash, then black for the sequence to fade into. No logo, no mark, no sound.
  const frac = (x) => x - Math.floor(x);
  function bootFrame(t) {
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2;
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#04050a'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 80; i++) {
      const a = i * 2.399 + 0.5, r0 = (0.55 + 0.45 * frac(i * 0.618)) * W * 0.62, sp = 0.7 + 0.6 * frac(i * 0.377);
      const p = clamp((t - 0.15 - 0.55 * frac(i * 0.173)) / (1.25 / sp), 0, 1); if (p <= 0 || p >= 1) continue;
      const e = 1 - Math.pow(1 - p, 3), r = r0 * (1 - e), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.62;
      ctx.fillStyle = `rgba(170,200,255,${Math.sin(p * Math.PI) * 0.9})`; ctx.beginPath(); ctx.arc(x, y, 1.4 + 1.8 * (1 - p), 0, 6.283); ctx.fill();
    }
    const g1 = clamp((t - 0.4) / 1.2, 0, 1), out = clamp((t - 1.85) / 0.45, 0, 1);
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, H * (0.14 + 0.9 * out));
    rg.addColorStop(0, `rgba(205,222,255,${0.9 * g1 * (1 - out * 0.5)})`); rg.addColorStop(0.3, `rgba(120,150,230,${0.35 * g1})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    const l = clamp((t - 1.05) / 0.75, 0, 1);
    if (l > 0) { const e = 1 - Math.pow(1 - l, 3), w = W * e; const lg = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); lg.addColorStop(0, 'rgba(140,170,255,0)'); lg.addColorStop(0.5, `rgba(230,240,255,${0.85 * (1 - out)})`); lg.addColorStop(1, 'rgba(140,170,255,0)'); ctx.fillStyle = lg; ctx.fillRect(cx - w / 2, cy - 1.5 - 7 * e, w, 3 + 14 * e); }
    ctx.globalCompositeOperation = 'source-over';
    if (out > 0) { ctx.fillStyle = `rgba(190,205,240,${0.6 * Math.sin(out * Math.PI)})`; ctx.fillRect(0, 0, W, H); }
    if (t > 2.15) { ctx.fillStyle = `rgba(4,5,10,${clamp((t - 2.15) / 0.15, 0, 1)})`; ctx.fillRect(0, 0, W, H); }
  }
  function loop(now) {
    raf = 0;
    if (!cv || document.hidden) return;
    if (boot) {
      const t = (now - boot.t0) / 1000; bootFrame(t);
      if (t * 1000 >= boot.ms) { const d = boot.done; boot = null; d(); return; }
      raf = requestAnimationFrame(loop); return;
    }
  }
  const resume = () => { if (cv && boot && !raf) raf = requestAnimationFrame(loop); };
  addEventListener('visibilitychange', resume);
  return {
    start(c) { cv = c; ctx = c.getContext('2d'); ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, c.width, c.height); },
    resume,
    boot(ms, done) { if (!cv) { done(); return; } boot = { t0: performance.now(), ms, done }; if (!raf) raf = requestAnimationFrame(loop); },
    cancelBoot() { boot = null; },
  };
})();
function startFilm() {
  room.classList.add('film', 'showing'); room.classList.remove('held', 'rolling', 'blocked', 'after', 'boot');
  if (tvFilm.networkState === 0 || tvFilm.error) { try { tvFilm.load(); } catch {} } // only when nothing is loaded: a second load() would abort the fetch in flight
  tvFilm.currentTime = 0; tvFilm.muted = true;
  const p = tvFilm.play(); if (p?.catch) p.catch(() => room.classList.add('blocked'));
  tvHooks.onPlay();
}
/** Watch Cinematic (from the console's menu): the sequence plays on the screen itself. */
export function showFilm() { if (tv) startFilm(); }
/** The film is put away (back to the console's menu): the screen goes dark under the interface. */
export function hideFilm() { clearTimeout(holdTimer); room.classList.remove('showing', 'held', 'rolling', 'blocked', 'after'); if (tvFilm) { try { tvFilm.pause(); } catch {} } }
/** Turn on: the camera is already on the TV (enter() framed it); the console boots on the screen (drawn), then hands over to the After Hours interface (round 7). */
export function playTv() {
  if (!tv) return;
  room.classList.add('film'); room.classList.remove('after', 'held', 'showing', 'rolling', 'blocked');
  tvHooks.onPlay();
  if (reduce) { tvHooks.onBooted(); return; } // no start-up animation: straight to the menu
  room.classList.add('boot'); if (tvFilm.networkState === 0) { try { tvFilm.load(); } catch {} }
  ambient.boot(film.boot || 2300, () => { if (!room.classList.contains('boot')) return; room.classList.remove('boot'); tvHooks.onBooted(); });
}
export const booting = () => room.classList.contains('boot');
export function stopTv() {
  clearTimeout(holdTimer); ambient.cancelBoot();
  room.classList.remove('film', 'held', 'rolling', 'blocked', 'boot', 'after', 'showing');
  if (tvFilm) { try { tvFilm.pause(); } catch {} }
  ambient.resume();
}

// ----- The lights: one painting, two lighting states. The dark state is the same picture under a different light map (never a new image), so every edge stays where it is. -----
const LIGHTS_KEY = 'sd-lights';
export const lightsOff = () => room.classList.contains('dark');
function syncSwitch() {
  const sw = $('lightSwitch'); if (!sw) return;
  const off = lightsOff();
  sw.setAttribute('aria-pressed', off ? 'true' : 'false'); sw.setAttribute('aria-label', off ? 'Lights: off. Turn the lights on' : 'Lights: on. Turn the lights off');
  sw.querySelector('.tag').textContent = off ? 'Lights on' : 'Lights off';
  document.querySelectorAll('#doors .door.lamp').forEach((b) => { b.setAttribute('aria-label', off ? 'Desk lamp: turn the lights on' : 'Desk lamp: turn the lights off'); const t = b.querySelector('.tag'); if (t) t.textContent = off ? 'Lights on' : 'Lights off'; });
}
function loadNight() { if (!S.night || artNight.dataset.for === S.id) return; artNight.dataset.for = S.id; artNight.sizes = '100vw'; artNight.srcset = S.night.src.srcset || ''; artNight.src = S.night.src.main; }
export function setLights(off, silent) {
  if (off) loadNight();
  if (silent) room.classList.add('nofade');
  room.classList.toggle('dark', !!off); document.body.classList.toggle('dark', !!off);
  if (silent) setTimeout(() => room.classList.remove('nofade'), 60);
  try { sessionStorage.setItem(LIGHTS_KEY, off ? 'off' : 'on'); } catch {}
  syncSwitch();
}
export function toggleLights() { interrupt(); setLights(!lightsOff()); }

// ----- Scene switching (desktop painting ↔ phone painting) -----
function setArt() {
  art.width = artNight.width = S.W; art.height = artNight.height = S.H; art.alt = S.alt;
  if (art.dataset.for !== S.id) { art.dataset.for = S.id; art.sizes = '100vw'; art.srcset = S.src.srcset || ''; art.src = S.src.main; }
  if (artNight.dataset.for && artNight.dataset.for !== S.id) { artNight.removeAttribute('srcset'); artNight.removeAttribute('src'); delete artNight.dataset.for; }
  if (lightsOff()) loadNight();
}
function switchScene(next) { S = next; setArt(); build(); layout(false); if (geoOn) geo(true); }

export function init() {
  let off = false; try { off = sessionStorage.getItem(LIGHTS_KEY) === 'off'; } catch {}
  if (off) setLights(true, true);
  setArt(); build(); layout(false);
  // The dark painting is fetched once the page is calm, so the first switch is a fade and not a wait.
  const warm = () => setTimeout(loadNight, 1500);
  if (document.readyState === 'complete') warm(); else addEventListener('load', warm, { once: true });
  addEventListener('resize', () => { const n = sceneFor(narrow()); if (n !== S) switchScene(n); else layout(true); });
  // The caption's "how" line depends on the pointer.
  const touch = coarse && !matchMedia('(hover:hover)').matches;
  room.classList.toggle('touch', touch); if (touch) { const e = $('escBtn'); e.textContent = '‹ Back'; e.setAttribute('aria-label', 'Back to the room'); }
  // Discovery starts once the painting is on screen and the room is interactive; anything you do stops it.
  painted().then(() => setTimeout(() => discover(1200), 200)); // round 7: the first hint ~1.4 s after the painting (the order asks for 1–2 s after landing)
  $('doors').addEventListener('focusin', (e) => { const b = e.target.closest('button.door, button.switch'); if (b) { interrupt(); keepTagInside(b); } });
  $('doors').addEventListener('pointerover', (e) => { if (e.target.closest('button.door, button.switch')) interrupt(); });
  addEventListener('keydown', interrupt);
  room.addEventListener('touchstart', interrupt, { passive: true }); // a finger anywhere on the room (the caption included) ends the discovery
}

// ----- First paint (round 8): the room appears once, finished. The painting must be decoded, with its night version when the lights are off; the small things on it
// (his cut-out, the hung pictures, the two screens, the typeface) get a moment to be ready too, but never hold the room back for long. -----
let paintedP = null;
export function painted() {
  if (paintedP) return paintedP;
  const within = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, ms))]);
  const pre = (src) => { const i = new Image(); i.src = src; return i.decode(); };
  // Drawn in the same frame as everything on top of them: with asynchronous decoding Chrome shows the screens and cards first and the painting a frame or more later.
  [art, artNight, ...document.querySelectorAll('#scene img')].forEach((i) => { i.decoding = 'sync'; });
  const main = [art.decode()]; if (lightsOff()) main.push(artNight.decode());
  const small = [...document.querySelectorAll('#frames img, #life .breath img')].map((i) => i.decode().catch(() => {})).concat(screenArt().map((s) => pre(s).catch(() => {})), document.fonts?.load('700 20px Manrope') || []);
  paintedP = within(Promise.all(main), 20000).then(() => within(Promise.all(small), 450)).then(() => {
    const h = document.documentElement; if (performance.now() - (boot0.t0 || 0) > 420) h.classList.add('fadein'); // the stand-in was on screen: fade from it; otherwise simply be there
    h.classList.remove('loading'); setTimeout(() => h.classList.remove('fadein'), 900);
  });
  return paintedP;
}

// ----- Discovery: when you arrive, the room shows what opens, one object at a time, with the same light and label the pointer gives it (round 7: no separate hint text).
// One pass (ten objects, ~30 s), then quiet; one more pass only after a long stretch of doing nothing, at most twice more.
// Anything you do (press, drag, scroll, hover a door, focus, a key, the lights, opening something) stops it at once. It never moves the camera, never opens anything. -----
const HINTS = ['monitor', 'laptop', 'mug', 'tv', 'me', 'pegboard', 'frames', 'beanbag', 'notebooks', 'switch'];
const HINT_SHOW = 2600, HINT_GAP = 420, IDLE_AGAIN = 45000, MAX_RUNS = 3;
let hintTimer = 0, hintEl = null, hintRuns = 0, idleTimer = 0, hintActive = false;
const hintTarget = (id) => (id === 'switch' ? $('lightSwitch') : $('doors').querySelector('.door.' + id));
function clearHint() { clearTimeout(hintTimer); hintTimer = 0; if (hintEl) { hintEl.classList.remove('hint'); hintEl = null; } hintActive = false; }
export function discover(delay = 1800) {
  clearHint(); if (busy() || zoomed() || hintRuns >= MAX_RUNS) return;
  const list = HINTS.map(hintTarget).filter(Boolean); let i = 0; hintActive = true; hintRuns++;
  const show = () => {
    if (!hintActive || busy() || zoomed()) { clearHint(); return; }
    if (i >= list.length) { clearHint(); armIdle(); return; }
    const b = list[i++];
    b.classList.add('hint'); keepTagInside(b); hintEl = b;
    const tr = b.querySelector('.tag')?.getBoundingClientRect(), cr = $('cap').getBoundingClientRect(), R = room.getBoundingClientRect();
    const onCap = tr && tr.bottom > cr.top && tr.top < cr.bottom && tr.right > cr.left && tr.left < cr.right; // it would sit on the caption
    const out = !tr || tr.top < R.top + 4 || tr.bottom > R.bottom - 4; // or off the screen
    if (onCap || out) { b.classList.remove('hint'); hintEl = null; hintTimer = setTimeout(show, 0); return; }
    hintTimer = setTimeout(() => { b.classList.remove('hint'); hintEl = null; hintTimer = setTimeout(show, HINT_GAP); }, HINT_SHOW);
  };
  hintTimer = setTimeout(show, delay);
}
function armIdle() { clearTimeout(idleTimer); if (hintRuns >= MAX_RUNS) return; idleTimer = setTimeout(() => { if (!busy() && !zoomed()) discover(0); }, IDLE_AGAIN); }
function interrupt() { if (hintActive) clearHint(); armIdle(); }
export const hinting = () => (hintEl ? hintEl.dataset.door || 'switch' : null);
/** A door's label stays inside the room: shift it when it would run off the left or right edge. */
function keepTagInside(b, sel = '.tag') {
  const tag = b.querySelector(sel); if (!tag) return;
  tag.style.marginLeft = '0px';
  const r = tag.getBoundingClientRect(), R = room.getBoundingClientRect(), pad = 8;
  const shift = r.left < R.left + pad ? R.left + pad - r.left : r.right > R.right - pad ? R.right - pad - r.right : 0;
  if (shift) tag.style.marginLeft = shift + 'px';
}

// ----- Developer diagnostics (?geo=1 or window.__sd.geo(true)): every layer's geometry, drawn from the one image coordinate system -----
let geoOn = false, geoEl = null;
export function geo(on = true) {
  geoOn = on; geoEl?.remove(); geoEl = null; document.body.classList.toggle('geo', on);
  if (!on) return;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', `0 0 ${S.W} ${S.H}`); svg.setAttribute('class', 'layer geo'); svg.setAttribute('aria-hidden', 'true');
  const add = (tag, attrs, text) => { const n = document.createElementNS(ns, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; svg.append(n); return n; };
  const fs = Math.round(S.W / 170), sw = fs / 8;
  const label = (x, y, t, c) => add('text', { x, y, fill: c, 'font-size': fs, 'font-family': 'ui-monospace, Menlo, monospace', 'font-weight': 700, 'paint-order': 'stroke', stroke: '#000', 'stroke-width': fs / 5 }, t);
  const poly = (q, c, name) => {
    add('polygon', { points: q.map((p) => p.join(',')).join(' '), fill: c, 'fill-opacity': .08, stroke: c, 'stroke-width': sw });
    q.forEach(([x, y], i) => { add('circle', { cx: x, cy: y, r: fs / 4, fill: c }); label(i % 3 === 0 ? x - fs * 4.2 : x + fs / 3, i < 2 ? y - fs / 2 : y + fs * 1.1, `${x},${y}`, c); });
    if (name) label(q[0][0], q[0][1] - fs * 1.6, name, c);
  };
  const box = ([x, y, w, h], c, name) => { add('rect', { x, y, width: w, height: h, fill: 'none', stroke: c, 'stroke-width': sw, 'stroke-dasharray': `${fs / 2} ${fs / 3}` }); label(x + fs / 3, y + h - fs / 2, `${name} ${x},${y} ${w}×${h}`, c); };
  for (const d of S.doors) { box(d.box, '#3cf', 'door:' + d.id); if (d.quad) poly(d.quad, '#f6f', 'screen:' + d.id); }
  S.frames.forEach((f) => poly(f.quad, '#5f9', 'frame:' + f.gallery));
  S.pins.forEach((q, i) => poly(q, '#ff5', 'pin' + i));
  if (S.tv) poly(S.tv.quad, '#f55', 'tv');
  if (S.character) box(S.character.box, '#fa5', 'character');
  if (S.lightSwitch) box(S.lightSwitch, '#8f8', 'switch');
  if (S.steam) box(S.steam, '#fff', 'steam');
  add('line', { x1: S.focus.x - fs * 2, y1: S.focus.y, x2: S.focus.x + fs * 2, y2: S.focus.y, stroke: '#fff', 'stroke-width': sw });
  add('line', { x1: S.focus.x, y1: S.focus.y - fs * 2, x2: S.focus.x, y2: S.focus.y + fs * 2, stroke: '#fff', 'stroke-width': sw });
  label(S.focus.x + fs, S.focus.y - fs, `camera home ${S.focus.x},${S.focus.y}`, '#fff');
  sceneEl.append(svg);
  const info = el('div', 'geoinfo');
  const upd = () => { info.textContent = `GEO · ${narrow() ? 'phone' : 'desk'} painting ${S.W}×${S.H} · viewport ${vw()}×${vh()} · k ${state.k.toFixed(4)} · z ${state.z.toFixed(2)} · ${S.doors.length} doors · ${S.frames.length} frames · ${S.pins.length} pins · cyan door box · magenta screen quad · green frame aperture · yellow pin · red tv · orange character`; };
  upd(); room.append(info); geoEl = { upd, remove: () => { svg.remove(); info.remove(); } };
}
