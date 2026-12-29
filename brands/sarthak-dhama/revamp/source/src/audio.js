// Sound in the room: an optional jazz bed (off until you switch it on) and a short original chime for the console.
// Both files are original procedural compositions (intake/audio/README.md). Nothing plays before a click.
import { $, el } from './lib.js';
import { audio } from './data.js';

let bed = null, on = false, ducked = 0, btn = null;
const make = () => { if (bed) return bed; bed = new Audio(audio.music); bed.loop = true; bed.preload = 'none'; bed.volume = 0.55; return bed; };
function paint() { if (!btn) return; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on); btn.querySelector('span').textContent = on ? 'Music on' : 'Music'; btn.title = on ? 'Mute the jazz' : 'Play some jazz (quiet)'; }
export function toggleMusic() { on ? stopMusic() : startMusic(); }
export function startMusic() { const a = make(); on = true; paint(); if (!ducked) a.play().catch(() => { on = false; paint(); }); }
export function stopMusic() { on = false; paint(); bed?.pause(); }
export const musicOn = () => on;
/** Something else is making sound (the film, the chime): hold the bed, bring it back after. */
export function duck(hold) {
  if (hold) { ducked++; bed?.pause(); }
  else { ducked = Math.max(0, ducked - 1); if (!ducked && on) bed?.play().catch(() => {}); }
}
export function chime() {
  const c = new Audio(audio.chime); c.volume = 0.7;
  duck(true); c.addEventListener('ended', () => duck(false), { once: true }); c.addEventListener('error', () => duck(false), { once: true });
  c.play().catch(() => duck(false));
  return c;
}
export function buildMusicButton(host) {
  btn = el('button', 'music'); btn.type = 'button'; btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg><span>Music</span><i class="eq"><b></b><b></b><b></b></i>`;
  btn.onclick = toggleMusic; host.append(btn); paint();
  // A film or the story pausing the bed: cards and modules announce it on the document.
  document.addEventListener('sd:media', (e) => duck(!!e.detail?.playing));
  addEventListener('pagehide', () => bed?.pause());
  return btn;
}
