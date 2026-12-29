// Sarthak Dhama · V2 room (SD-003). The room opens on Sarthak at his desk; every object leads somewhere.
import { init as roomInit, setOpener, enter, home, zoomed, toScreen, rectOf, door, playTv, stopTv, tvOn, setTvHooks, frameBox, geo, toggleLights, setLights, lightsOff, discover, hinting } from './room.js';
import { buildCards, openCard, closeCard, closeAllCards, topCard, setCardHooks, viewingFrame } from './cards.js';
import { buildOS, showOS, hideOS, osOpen, openApp, closeTopWindow, setOSHooks, frontApp } from './os.js';
import { buildMusicButton } from './audio.js';
import { buildStory } from './story.js';
import { buildLab } from './lab.js';
import { $, el, narrow } from './lib.js';
import { person, hero, bookCall, mailto, apps, lab as labItems } from './data.js';
import './lab.css';

// ----- Caption and room controls -----
$('pitch').textContent = hero.headline;
$('line').innerHTML = `${person.title} · <a href="${mailto('Hello')}">${person.email}</a>`;
const start = $('start');
const see = el('button', '', 'See my work'); see.type = 'button'; see.onclick = () => enter(door('monitor'));
const svc = el('button', '', 'Services'); svc.type = 'button'; svc.onclick = () => enter({ ...door('monitor'), to: { os: 'services' } });
const call = el('a', '', 'Book a call'); call.href = bookCall();
start.append(see, svc, call);
$('how').innerHTML = `<span class="mouse">${hero.how.mouse}</span><span class="touch">${hero.how.touch}</span>`;
$('how').className = 'how';
const corner = $('corner');
const ask = el('button', '', 'Message me'); ask.type = 'button'; ask.onclick = () => { openCard('lap'); route(); };
const handle = el('a', '', person.handle); handle.href = mailto('Hello');
corner.append(ask, handle);
$('escBtn').onclick = () => stepBack();
buildMusicButton($('room'));

// ----- Opening things -----
const monitorBox = () => rectOf(door('monitor').quad);
const laptopBox = () => rectOf(door('laptop').quad || door('laptop').box);
const mugPoint = () => { const b = door('mug').box; const [x, y] = toScreen(b[0] + b[2] / 2, b[1] + b[3] / 2); return { x, y }; };
const onMedia = (playing) => document.dispatchEvent(new CustomEvent('sd:media', { detail: { playing } }));

const story = buildStory({ onClose: () => { home(); route(); }, onMedia });
const lab = buildLab({
  onClose: () => { home(); route(); },
  onChange: () => route(),
  onProject: async (slug) => { lab.close(true); await toMonitor(); showOS(monitorBox()); openApp('projects', null, slug || null); route(); },
});
function open(to, d) {
  if (to.card) { openCard(to.card, to.arg); route(); return; }
  if (to.lights) { toggleLights(); return; }
  if (to.tv) { playTv(); route(); return; }
  if (to.story) { story.open(mugPoint()); route(); return; }
  if (to.lab) { lab.open(d?.quad ? laptopBox() : null, to.item); route(); return; }
  if (to.os) { showOS(d?.quad ? monitorBox() : null); if (to.os !== 'desk') openApp(to.os, null, to.item); route(); }
}
setOpener(open);
setTvHooks({ onEnd: () => { stopTv(); home(); route(); }, onLeave: () => { stopTv(); home(); route(); }, onPlay: () => route() });
setCardHooks({ openProject: async (slug) => { closeAllCards(); await toMonitor(); showOS(monitorBox()); openApp('projects', null, slug || null); route(); }, onChange: route });
/** Before the desktop opens from somewhere else (a board card, the Lab), the camera travels to the monitor, so the window is on screen. */
async function toMonitor() { const m = door('monitor'); if (m) await frameBox(m.box, m.fit, 500); }
setOSHooks({ onChange: route, leave: () => { hideOS(); home(); route(); } });

/** Esc: the story, then the lab, then the top card, then a window, then the desktop, then the TV, then zoom out. */
function stepBack() {
  if (story.isOpen()) { story.close(); return; }
  if (lab.isOpen()) { lab.back(); return; }
  if (topCard()) { closeCard(); route(); return; }
  if (osOpen()) { if (!closeTopWindow()) { hideOS(); home(); } route(); return; }
  if (tvOn()) { stopTv(); home(); route(); return; }
  if (zoomed()) { home(); return; }
}
addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); stepBack(); } });
// Clicking the dimmed room (or the room around the TV while the film plays) closes what is open.
$('room').addEventListener('click', (e) => {
  if (e.target.closest('.cap, .zoomer, .corner, .music, .tvface, button.switch, button.door.lamp')) return; // the lights stay switchable during the film
  if (document.body.classList.contains('open') || tvOn()) stepBack();
}, true);
addEventListener('resize', () => { if (osOpen() && !narrow()) { const b = monitorBox(); Object.assign($('os').style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' }); } });

// ----- Routes: #projects, #projects/slug, #services/slug, #about, #path, #toolkit, #mail, #ask, #me, #gallery, #board, #film, #story, #lab, #lab/id -----
const cardRoutes = { ask: 'lap', me: 'phone', gallery: 'gallery', board: 'board' };
const cardDoor = { me: 'phone', gallery: 'frames', board: 'pegboard' };
let routing = false, ready = false; // ready: the start hash has been applied; before that, nothing may rewrite it
function route() {
  if (routing || !ready) return;
  let h = '';
  const c = topCard();
  if (story.isOpen()) h = 'story';
  else if (lab.isOpen()) h = 'lab' + (lab.current() ? '/' + lab.current() : '');
  else if (c) { h = Object.keys(cardRoutes).find((k) => cardRoutes[k] === c) || ''; if (h === 'gallery' && viewingFrame()) h += '/' + viewingFrame(); }
  else if (osOpen()) h = frontApp() || 'desk';
  else if (tvOn()) h = 'film';
  const want = h ? '#' + h : location.pathname + location.search;
  if (location.hash !== (h ? '#' + h : '')) history.replaceState(null, '', want);
}
function fromHash() {
  const [key, item] = location.hash.slice(1).split('/');
  if (!key) return;
  routing = true;
  if (key === 'story') enter(door('mug'), true);
  else if (key === 'film') enter(door('tv'), true);
  else if (key === 'lab') enter({ ...door('laptop'), to: { lab: true, item: labItems.some((x) => x.id === item) ? item : undefined } }, true);
  else if (key === 'ask') openCard('lap');
  else if (cardDoor[key]) { const d = door(cardDoor[key]); enter(key === 'gallery' && item ? { ...d, to: { ...d.to, arg: item } } : d, true); }
  else if (apps[key] || key === 'desk') enter({ ...door('monitor'), to: { os: key, item } }, true);
  routing = false;
}
addEventListener('hashchange', () => {
  if (routing) return;
  routing = true;
  closeAllCards(); if (osOpen()) hideOS(); if (story.isOpen()) story.close(); if (lab.isOpen()) lab.close(true); if (tvOn()) stopTv();
  routing = false; fromHash();
});

// A small hook for the visual QA scripts (design/sd-003): frame a door without opening it.
window.__sd = { frame: (id, fit) => frameBox(door(id).box, fit, 0), home: () => home(0), geo, lights: (off) => setLights(off), lightsOff, story, discover, hinting };
// Developer diagnostics: ?geo=1 draws every box, quad and aperture over the painting. Off for everyone else.
if (new URLSearchParams(location.search).get('geo') === '1') geo(true);

// ----- Start -----
buildCards(); buildOS(); roomInit();
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('pre')));
setTimeout(() => { if (location.hash) fromHash(); ready = true; route(); }, 60);
