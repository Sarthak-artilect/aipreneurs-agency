// The two screens that face you (round 8). The monitor sleeps on a lock screen: a wallpaper, the live time, the date, his name. Coming near wakes it, a click
// unlocks it into the My Work desktop (os.js shows the same face over the desktop and lifts it away). The TV rests on the console's home screen: the library's
// covers taking turns, slowly. Everything is original; no maker's assets. Sizes are container units, so the same face is identical on the painting and full size.
import { el, html, reduce } from './lib.js';
import { person, arcade } from './data.js';

const clocks = new Set();
let timer = 0;
const now = () => { const d = new Date(), z = { timeZone: person.timezone }; return { time: d.toLocaleTimeString('en-GB', { ...z, hour: '2-digit', minute: '2-digit', hour12: false }), date: d.toLocaleDateString('en-GB', { ...z, weekday: 'long', day: 'numeric', month: 'long' }) }; };
function tick() {
  const t = now(); for (const c of clocks) { if (!c.isConnected && c.dataset.seen) { clocks.delete(c); continue; } if (c.isConnected) c.dataset.seen = '1'; c.querySelector('.clock').textContent = t.time; const d = c.querySelector('.date'); if (d) d.textContent = t.date; }
  clearTimeout(timer); timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 40); // on the minute, not up to half a minute late
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

/** The monitor's lock screen. Used twice: on the painting (room.js) and, for the unlock, over the desktop (os.js). */
export function lockFace() {
  const f = html('div', 'lockface', `<i class="wp"></i><i class="mist"></i><div class="t"><p class="date"></p><p class="clock"></p></div><p class="who"><span>${person.name}</span></p><p class="wake"><i></i></p>`);
  f.setAttribute('aria-hidden', 'true'); clocks.add(f); tick(); return f;
}

/** The TV at rest: the console's home screen. The selected cover changes every nine seconds; it holds still while something plays, in a hidden tab, and with reduced motion. */
export function tvHome() {
  const f = el('div', 'tvhome'); f.setAttribute('aria-hidden', 'true');
  const go = html('p', 'go', '<i></i><span></span>'), arts = el('div', 'arts'), rail = el('div', 'rail'), ttl = el('p', 'ttl');
  arcade.items.forEach((it) => { const a = el('i'); a.style.backgroundImage = `url("${it.art}-800.webp")`; arts.append(a); const t = el('i'); t.style.backgroundImage = `url("${it.art}-800.webp")`; rail.append(t); });
  f.append(arts, html('p', 'brand', arcade.title), ttl, go, rail);
  let i = -1;
  const show = (n) => { i = n; [arts, rail].forEach((g) => [...g.children].forEach((c, j) => c.classList.toggle('on', j === n))); ttl.textContent = arcade.items[n].title; go.lastChild.textContent = arcade.items[n].action; };
  show(0);
  if (!reduce) { const id = setInterval(() => { if (!f.isConnected) { clearInterval(id); return; } if (document.hidden || f.closest('#room.film')) return; show((i + 1) % arcade.items.length); }, 9000); }
  return f;
}
/** The pictures these two faces need, so the room can wait (briefly) for them before it appears. */
export const screenArt = () => ['/img/screens-v1/lock.webp', arcade.items[0].art + '-800.webp'];
