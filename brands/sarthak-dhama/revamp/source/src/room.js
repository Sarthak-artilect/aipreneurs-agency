// The room: a painting you can pan and zoom, with doors (clickable objects) that zoom in and open something.
import { W, H, focus, doors, frames, pins } from './scene.js';
import { $, el, html, reduce, coarse, narrow, ease, clamp, quadMatrix } from './lib.js';
import { gallery, board, projectBySlug } from './data.js';

const room = $('room'), scene = $('scene'), cap = $('cap');
const state = { k: 1, z: 1, tx: 0, ty: 0, anim: 0, dragging: false, touched: false };
const ZMAX = 4;
let onOpen = () => {}; // set by main: (target, door) => void
export const setOpener = (fn) => { onOpen = fn; };

const vw = () => room.clientWidth, vh = () => room.clientHeight;
export const toScreen = (x, y) => [state.tx + x * state.k * state.z, state.ty + y * state.k * state.z];
export const scale = () => state.k * state.z;

function apply() {
  const s = state.k * state.z;
  state.tx = clamp(state.tx, vw() - W * s, 0);
  state.ty = clamp(state.ty, vh() - H * s, 0);
  scene.style.transform = `translate3d(${state.tx}px,${state.ty}px,0) scale(${state.z})`;
  room.classList.toggle('zoomed', state.z > 1.18);
}

function layout(keepView) {
  const k = Math.max(vw() / W, vh() / H);
  const prev = state.k; state.k = k;
  scene.style.width = W * k + 'px'; scene.style.height = H * k + 'px'; scene.style.setProperty('--k', k);
  if (keepView && prev) { const r = k / prev; state.tx *= r; state.ty *= r; }
  else { const f = narrow() ? focus.phone : focus; state.z = 1; state.tx = vw() / 2 - f.x * k; state.ty = vh() / 2 - f.y * k; }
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
  if (narrow()) z = clamp(z, 1, 2.2);
  const s = k * z;
  const tx = clamp(vw() / 2 - (x + w / 2) * s, vw() - W * s, 0);
  const ty = clamp(vh() / 2 - (y + h / 2) * s, vh() - H * s, 0);
  return flyTo(z, tx, ty, ms);
}
export const home = (ms = 650) => {
  const f = narrow() ? focus.phone : focus, k = state.k;
  return flyTo(1, clamp(vw() / 2 - f.x * k, vw() - W * k, 0), clamp(vh() / 2 - f.y * k, vh() - H * k, 0), ms);
};
export const zoomed = () => state.z > 1.05;

// Pointer: drag to pan, wheel to zoom, pinch to zoom. A tap on a door (no drag) opens it.
const pointers = new Map();
let pinch = null, moved = 0, downDoor = null;
room.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.cap, .zoomer, .corner, .esc, .music, .screen')) return; // real controls: let them click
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
  if (wasDown && e.type === 'pointerup' && downDoor && moved <= 6 && !pointers.size && !document.body.classList.contains('open')) {
    const d = doors.find((x) => x.id === downDoor.dataset.door); downDoor = null; enter(d);
  }
  if (!pointers.size) downDoor = null;
};
room.addEventListener('pointerup', up); room.addEventListener('pointercancel', up);
// Keyboard activation of a door (Enter or Space) arrives as a click with no pointer.
room.addEventListener('click', (e) => {
  const door = e.target.closest('button.door');
  if (door && e.detail === 0) enter(doors.find((d) => d.id === door.dataset.door));
});
room.addEventListener('wheel', (e) => {
  if (document.body.classList.contains('open')) return;
  e.preventDefault();
  const f = Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016));
  zoomAt(state.z * f, e.clientX, e.clientY); state.touched = true; document.body.classList.remove('hint');
}, { passive: false });
room.addEventListener('dblclick', (e) => { if (!e.target.closest('button, a')) (zoomed() ? home() : zoomAt(2.2, e.clientX, e.clientY)); });
$('zin').onclick = () => flyTo(clamp(state.z * 1.5, 1, ZMAX), vw() / 2 - ((vw() / 2 - state.tx) / state.z) * clamp(state.z * 1.5, 1, ZMAX), vh() / 2 - ((vh() / 2 - state.ty) / state.z) * clamp(state.z * 1.5, 1, ZMAX), 400);
$('zout').onclick = () => { const z = clamp(state.z / 1.5, 1, ZMAX); flyTo(z, vw() / 2 - ((vw() / 2 - state.tx) / state.z) * z, vh() / 2 - ((vh() / 2 - state.ty) / state.z) * z, 400); };
addEventListener('resize', () => layout(true));

/** Click a door: fly to it, then open what is behind it. */
export async function enter(door, instant) {
  if (!door) return;
  document.body.classList.remove('hint');
  if (!instant) await frameBox(door.box, door.fit, 650);
  onOpen(door.to, door);
}

// Build the overlays: doors, frames (pictures hung in the wall frames) and pins (cards on the pegboard).
function pct(x, y, w, h) { return { left: (x / W) * 100 + '%', top: (y / H) * 100 + '%', width: (w / W) * 100 + '%', height: (h / H) * 100 + '%' }; }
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
export function build() {
  const dl = $('doors'), fl = $('frames');
  for (const d of doors) {
    const b = el('button', 'door'); b.type = 'button'; b.dataset.door = d.id; b.setAttribute('aria-label', d.label);
    Object.assign(b.style, pct(...d.box));
    b.append(el('span', 'tag', d.label), el('span', 'dot'));
    dl.append(b);
  }
  for (const f of frames) {
    const g = gallery.find((x) => x.id === f.gallery); if (!g) continue;
    const img = el('img'); img.src = g.src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    const box = quadBox(f.quad, 'hung', img); box.title = g.title; fl.append(box);
  }
  pins.forEach((q, i) => {
    const pin = board.pins[i]; if (!pin) return;
    const p = projectBySlug(pin.slug);
    const note = html('div', 'note' + (i >= 4 ? ' sticky' : ''), `<b>${pin.label}</b><i>${pin.tag}</i>${i < 4 && p ? `<s>${p.client}</s>` : ''}`);
    fl.append(quadBox(q, 'pinned', note));
  });
}

// ----- The TV as a screen: an original console-style intro drawn on the painted TV, glued to it while you pan. -----
let tvScreen = null, introTimer = 0;
const introHooks = { play: () => {}, back: () => {} };
export const setIntroHooks = (h) => Object.assign(introHooks, h);
export const introOn = () => !!tvScreen?.classList.contains('on');
function buildTvScreen() {
  const tv = doors.find((d) => d.id === 'tv');
  const face = html('div', 'ps5', `<i class="glow"></i><i class="sweep"></i><i class="grain"></i>
    <div class="mono"><b>SD</b><span>systems · sites · stores</span></div>
    <p class="ln"></p>
    <div class="acts"><button type="button" class="play">▶ Play the work film</button><button type="button" class="back">Back to the room</button></div>`);
  face.querySelector('.play').onclick = () => introHooks.play();
  face.querySelector('.back').onclick = () => introHooks.back();
  tvScreen = quadBox(tv.quad, 'screen', face);
  $('screens').append(tvScreen);
}
export async function showTvIntro(line) {
  if (!tvScreen) buildTvScreen();
  clearTimeout(introTimer);
  const tv = doors.find((d) => d.id === 'tv');
  tvScreen.querySelector('.ln').textContent = line || '';
  tvScreen.classList.remove('on', 'ready'); void tvScreen.offsetWidth;
  await frameBox(tv.box, 0.9, 650);
  tvScreen.classList.add('on'); room.classList.add('intro');
  introTimer = setTimeout(() => { tvScreen.classList.add('ready'); tvScreen.querySelector('.play')?.focus({ preventScroll: true }); }, reduce ? 0 : 2600);
}
export function hideTvIntro() { clearTimeout(introTimer); tvScreen?.classList.remove('on', 'ready'); room.classList.remove('intro'); }

export function init() {
  build(); layout(false);
  // The caption's "how" line depends on the pointer.
  const touch = coarse && !matchMedia('(hover:hover)').matches;
  room.classList.toggle('touch', touch);
  setTimeout(() => { if (!state.touched && !document.body.classList.contains('open')) document.body.classList.add('hint'); }, 2200);
  // On phones the first look is a slow pan across the room, so the whole scene is seen once.
  if (narrow() && !reduce && !location.hash) tour();
}

async function tour() {
  document.body.classList.add('tour');
  const k = state.k, s = k;
  const stop = () => { document.body.classList.remove('tour'); room.removeEventListener('pointerdown', stop); };
  room.addEventListener('pointerdown', stop, { once: true });
  const go = (x, y, ms) => flyTo(1, clamp(vw() / 2 - x * s, vw() - W * s, 0), clamp(vh() / 2 - y * s, vh() - H * s, 0), ms);
  await new Promise((r) => setTimeout(r, 900));
  if (!document.body.classList.contains('tour')) return;
  await go(4600, 1300, 3200);
  if (!document.body.classList.contains('tour')) return;
  await new Promise((r) => setTimeout(r, 500));
  if (!document.body.classList.contains('tour')) return;
  await go(focus.phone.x, focus.phone.y, 2600);
  stop();
}
