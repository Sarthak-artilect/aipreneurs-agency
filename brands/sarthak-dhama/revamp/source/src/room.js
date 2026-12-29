// The room: a painting you can pan and zoom, with doors (clickable objects) that zoom in and open something.
// The TV is a real screen on the painting: an idle loop at rest, the work film when you click it.
import { sceneFor } from './scene.js';
import { $, el, html, reduce, coarse, narrow, ease, clamp, quadMatrix } from './lib.js';
import { gallery, board, projectBySlug, film } from './data.js';

const room = $('room'), sceneEl = $('scene'), art = $('art');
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
  const k = state.k;
  return flyTo(1, clamp(vw() / 2 - S.focus.x * k, vw() - S.W * k, 0), clamp(vh() / 2 - S.focus.y * k, vh() - S.H * k, 0), ms);
};
export const zoomed = () => state.z > 1.05;

// Pointer: drag to pan, wheel to zoom, pinch to zoom. A tap on a door (no drag) opens it.
const pointers = new Map();
let pinch = null, moved = 0, downDoor = null;
const busy = () => document.body.classList.contains('open') || room.classList.contains('film');
room.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.cap, .zoomer, .corner, .esc, .music, .tvface button')) return; // real controls: let them click
  downDoor = e.target.closest('button.door'); moved = 0;
  pointers.set(e.pointerId, [e.clientX, e.clientY]);
  room.setPointerCapture?.(e.pointerId);
  cancelAnimationFrame(state.anim);
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: state.z }; downDoor = null; }
  room.classList.add('grabbing'); state.touched = true; document.body.classList.remove('hint');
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
  if (moved > 3) { state.tx += dx; state.ty += dy; apply(); }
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
  if (d && e.detail === 0 && !busy()) enter(door(d.dataset.door));
});
room.addEventListener('wheel', (e) => {
  if (busy()) return;
  e.preventDefault();
  const f = Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016));
  zoomAt(state.z * f, e.clientX, e.clientY); state.touched = true; document.body.classList.remove('hint');
}, { passive: false });
room.addEventListener('dblclick', (e) => { if (!e.target.closest('button, a') && !busy()) (zoomed() ? home() : zoomAt(2.2, e.clientX, e.clientY)); });
const zoomBy = (f) => { const z = clamp(state.z * f, 1, ZMAX); return flyTo(z, vw() / 2 - ((vw() / 2 - state.tx) / state.z) * z, vh() / 2 - ((vh() / 2 - state.ty) / state.z) * z, 400); };
$('zin').onclick = () => zoomBy(1.5);
$('zout').onclick = () => zoomBy(1 / 1.5);

/** Click a door: fly to it, then open what is behind it. */
export async function enter(d, instant) {
  if (!d) return;
  document.body.classList.remove('hint');
  await frameBox(d.box, d.fit, instant ? 0 : 650);
  onOpen(d.to, d);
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
  dl.innerHTML = ''; fl.innerHTML = ''; ll.innerHTML = ''; sl.innerHTML = ''; tv = null;
  for (const d of S.doors) {
    const b = el('button', 'door ' + d.id); b.type = 'button'; b.dataset.door = d.id; b.setAttribute('aria-label', d.label);
    Object.assign(b.style, pct(...d.box));
    b.append(el('span', 'tag', d.label), el('span', 'dot'));
    dl.append(b);
  }
  for (const f of S.frames) {
    const g = gallery.find((x) => x.id === f.gallery); if (!g) continue;
    const img = el('img'); img.src = g.frame || g.src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    const box = quadBox(f.quad, 'hung', img); box.title = g.title; fl.append(box);
  }
  S.pins.forEach((q, i) => {
    const pin = board.pins[i]; if (!pin) return;
    const p = projectBySlug(pin.slug);
    const note = html('div', 'note' + (i >= 4 ? ' sticky' : ''), `<b>${pin.label}</b><i>${pin.tag}</i>${i < 4 && p ? `<s>${p.client}</s>` : ''}`);
    fl.append(quadBox(q, 'pinned', note));
  });
  // Idle life: the character breathing and blinking (cut-outs over the painting), steam off the mug, a sheen on the monitor.
  if (S.character?.src) { const b = el('div', 'breath'); Object.assign(b.style, pct(...S.character.box)); const im = el('img'); im.src = S.character.src; im.alt = ''; im.decoding = 'async'; b.append(im); ll.append(b); }
  if (S.eyes?.src) { const b = el('div', 'blink'); Object.assign(b.style, pct(...S.eyes.box)); const im = el('img'); im.src = S.eyes.src; im.alt = ''; im.decoding = 'async'; b.append(im); ll.append(b); }
  if (S.steam) { const s = el('div', 'steam'); Object.assign(s.style, pct(...S.steam)); s.append(el('i'), el('i'), el('i')); ll.append(s); }
  if (S.monitor?.quad) ll.append(quadBox(S.monitor.quad, 'glow', el('i')));
  buildTv();
}

// ----- The TV: a screen on the painting. Idle loop at rest; the work film plays on it, silent, when you click it. -----
let tv = null, tvFilm = null, tvIdle = null, holdTimer = 0;
const tvHooks = { onEnd: () => {}, onLeave: () => {}, onPlay: () => {} };
export const setTvHooks = (h) => Object.assign(tvHooks, h);
export const tvOn = () => room.classList.contains('film');
function buildTv() {
  if (!S.tv) return;
  const face = el('div', 'tvface');
  tvIdle = el('video'); tvIdle.className = 'idle'; tvIdle.muted = true; tvIdle.defaultMuted = true; tvIdle.loop = true; tvIdle.playsInline = true; tvIdle.preload = 'none';
  tvIdle.poster = film.idlePoster; tvIdle.setAttribute('aria-hidden', 'true'); tvIdle.setAttribute('playsinline', ''); tvIdle.setAttribute('muted', '');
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
  face.append(tvIdle, tvFilm, play, leave);
  tv = quadBox(S.tv.quad, 'screen tv', face); $('screens').append(tv);
  tvFilm.addEventListener('ended', () => { room.classList.add('held'); clearTimeout(holdTimer); holdTimer = setTimeout(() => tvHooks.onEnd(), 1400); });
  tvFilm.addEventListener('playing', () => { room.classList.add('rolling'); room.classList.remove('blocked'); });
  tvFilm.addEventListener('error', () => room.classList.add('tvfailed'));
  // The idle loop starts once the page is calm; never with reduced motion.
  if (!reduce) {
    const go = () => { tvIdle.src = film.idle; tvIdle.play().catch(() => {}); };
    if (document.readyState === 'complete') setTimeout(go, 900); else addEventListener('load', () => setTimeout(go, 900), { once: true });
  }
}
function startFilm() {
  room.classList.add('film'); room.classList.remove('held', 'rolling', 'blocked');
  tvIdle?.pause();
  try { tvFilm.load(); } catch {}
  tvFilm.currentTime = 0; tvFilm.muted = true;
  const p = tvFilm.play(); if (p?.catch) p.catch(() => room.classList.add('blocked'));
  tvHooks.onPlay();
}
/** Tune in: the camera is already on the TV (enter() framed it); the film starts on the screen itself. */
export function playTv() {
  if (!tv) return;
  room.classList.add('film');
  if (reduce) { room.classList.add('blocked'); tvIdle?.pause(); tv.querySelector('.tvplay')?.focus({ preventScroll: true }); return; } // a plain Play on the screen, no autoplay
  startFilm();
}
export function stopTv() {
  clearTimeout(holdTimer);
  room.classList.remove('film', 'held', 'rolling', 'blocked');
  if (tvFilm) { try { tvFilm.pause(); } catch {} }
  if (tvIdle && !reduce) tvIdle.play().catch(() => {});
}

// ----- Scene switching (desktop painting ↔ phone painting) -----
function setArt() {
  art.src = S.src.main; art.srcset = S.src.srcset || ''; art.width = S.W; art.height = S.H; art.alt = S.alt;
}
function switchScene(next) { S = next; setArt(); build(); layout(false); }

export function init() {
  setArt(); build(); layout(false);
  addEventListener('resize', () => { const n = sceneFor(narrow()); if (n !== S) switchScene(n); else layout(true); });
  // The caption's "how" line depends on the pointer.
  const touch = coarse && !matchMedia('(hover:hover)').matches;
  room.classList.toggle('touch', touch);
  setTimeout(() => { if (!state.touched && !busy()) document.body.classList.add('hint'); }, 2200);
}
