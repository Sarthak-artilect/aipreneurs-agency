// Sound in the room: an optional jazz bed, off until you switch it on. The owner's late-night jazz track, cut into a seamless loop (intake/audio/round7/MUSIC.md).
// Nothing plays before a click. Web Audio plays the loop gaplessly and fades it in and out; a plain <audio> takes over if decoding is not possible.
// Story Time (and anything else that says so through the sd:media event) holds the bed and brings it back after. The choice is kept for the session.
import { $, el } from './lib.js';
import { audio } from './data.js';

const KEY = 'sd-music', VOL = 0.5, FADE = 1.1;
let ctx = null, buf = null, src = null, gain = null, loading = null, plain = null;
let on = false, ducked = 0, btn = null, armed = false;

function paint() { document.dispatchEvent(new CustomEvent('sd:music', { detail: { on } })); if (!btn) return; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on); btn.querySelector('span').textContent = on ? 'Music on' : 'Music'; btn.title = on ? 'Mute the jazz' : 'Play some jazz (quiet)'; }
const remember = () => { try { sessionStorage.setItem(KEY, on ? 'on' : 'off'); } catch {} };

async function decode() {
  if (buf) return buf;
  if (!loading) loading = (async () => { const r = await fetch(audio.music); buf = await ctx.decodeAudioData(await r.arrayBuffer()); return buf; })();
  return loading;
}
function ramp(to, d) { const t = ctx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t); gain.gain.linearRampToValueAtTime(to, t + d); }
function playLoop() {
  if (src || !buf) return;
  gain = gain || ctx.createGain(); gain.connect(ctx.destination); gain.gain.value = 0;
  src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(gain); src.start(); ramp(VOL, FADE);
}
function stopLoop(quick) {
  if (!src) return; const s = src; src = null; const d = quick ? 0.4 : FADE; ramp(0, d);
  setTimeout(() => { try { s.stop(); s.disconnect(); } catch {} }, d * 1000 + 60);
}
// The plain fallback: the same file in an <audio>, faded by hand.
let fadeTimer = 0;
function plainFade(to, d, then) { clearInterval(fadeTimer); const a = plain, from = a.volume, t0 = performance.now(); fadeTimer = setInterval(() => { const p = Math.min(1, (performance.now() - t0) / (d * 1000)); a.volume = from + (to - from) * p; if (p >= 1) { clearInterval(fadeTimer); then?.(); } }, 50); }
function plainPlay() { plain = plain || Object.assign(new Audio(audio.music), { loop: true, preload: 'auto' }); plain.volume = 0; plain.play().then(() => plainFade(VOL, FADE)).catch(() => { on = false; paint(); }); }
function plainStop(quick) { if (!plain) return; plainFade(0, quick ? 0.4 : FADE, () => plain.pause()); }

async function begin() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
    await decode(); if (on && !ducked) playLoop();
  } catch { if (on && !ducked) plainPlay(); }
}
export function startMusic() { on = true; paint(); remember(); if (!ducked) begin(); }
export function stopMusic() { on = false; paint(); remember(); stopLoop(); plainStop(); }
export function toggleMusic() { on ? stopMusic() : startMusic(); }
export const musicOn = () => on;
/** Something else has the room's attention (Story Time): hold the bed, bring it back after. */
export function duck(hold) {
  if (hold) { ducked++; stopLoop(true); plainStop(true); }
  else { ducked = Math.max(0, ducked - 1); if (!ducked && on) begin(); }
}
export function buildMusicButton(host) {
  btn = el('button', 'music'); btn.type = 'button'; btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg><span>Music</span><i class="eq"><b></b><b></b><b></b></i>`;
  btn.onclick = toggleMusic; host.append(btn); paint();
  document.addEventListener('sd:media', (e) => duck(!!e.detail?.playing));
  addEventListener('pagehide', () => { stopLoop(true); plain?.pause(); });
  // Music was on earlier in this session: it comes back on the first press anywhere (browsers allow sound only after a gesture), not before.
  let want = false; try { want = sessionStorage.getItem(KEY) === 'on'; } catch {}
  if (want && !armed) { armed = true; const once = () => { removeEventListener('pointerdown', once, true); removeEventListener('keydown', once, true); if (!on) startMusic(); }; addEventListener('pointerdown', once, true); addEventListener('keydown', once, true); }
  return btn;
}
