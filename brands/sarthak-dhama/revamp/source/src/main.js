// Sarthak Dhama · V1.1 (SD-001). The room opens; every object leads somewhere.
import { init as roomInit, setOpener, enter, home, zoomed, toScreen, showTvIntro, hideTvIntro, introOn, setIntroHooks } from './room.js';
import { doors } from './scene.js';
import { buildCards, openCard, closeCard, closeAllCards, topCard, setCardHooks } from './cards.js';
import { buildOS, showOS, hideOS, osOpen, openApp, closeTopWindow, setOSHooks, frontApp } from './os.js';
import { buildMusicButton, chime } from './audio.js';
import { buildStory } from './story.js';
import { $, el, narrow } from './lib.js';
import { person, hero, bookCall, mailto, apps, consoleIntro } from './data.js';

const door = (id) => doors.find((d) => d.id === id);

// ----- Caption and room controls -----
$('pitch').textContent = hero.headline;
$('line').innerHTML = `${hero.line} <a href="${mailto('Hello')}">${person.email}</a>`;
const start = $('start');
const see = el('button', '', 'See my work'); see.type = 'button'; see.onclick = () => enter(door('monitor'));
const svc = el('button', '', 'Services'); svc.type = 'button'; svc.onclick = () => enter({ ...door('monitor'), to: { os: 'services' } });
const call = el('a', '', 'Book a call'); call.href = bookCall();
start.append(see, svc, call);
$('how').innerHTML = `<span class="mouse">${hero.how.mouse}</span><span class="touch">${hero.how.touch}</span>`;
$('how').className = 'how';
const corner = $('corner');
const ask = el('button', '', 'Message me'); ask.type = 'button'; ask.onclick = () => enter(door('laptop'));
const handle = el('a', '', person.handle); handle.href = mailto('Hello');
corner.append(ask, handle);
$('escBtn').onclick = () => stepBack();
buildMusicButton($('room'));

// ----- Opening things -----
function monitorBox() {
  const d = door('monitor'), q = d.quad;
  const [x0, y0] = toScreen(q[0][0], q[0][1]), [x1, y1] = toScreen(q[2][0], q[2][1]);
  return { x: Math.round(x0), y: Math.round(y0), w: Math.round(x1 - x0), h: Math.round(y1 - y0) };
}
let storyModule = null; // SD-002's Story Time player (story.js); the #storycard placeholder stays as the fallback
export const setStory = (m) => { storyModule = m; };
function open(to, d) {
  if (to.card) { openCard(to.card, to.arg); route(); return; }
  if (to.film) { hideTvIntro(); openCard('film'); route(); return; }
  if (to.intro) { chime(); showTvIntro(consoleIntro.line); return; }
  if (to.story) { if (storyModule) storyModule.open(); else openCard('storycard'); route(); return; }
  if (to.os) { showOS(d?.quad ? monitorBox() : null); if (to.os !== 'desk') openApp(to.os, null, to.item); route(); }
}
setOpener(open);
try {
  setStory(buildStory({
    onClose: () => { home(); route(); },
    onMedia: (playing) => document.dispatchEvent(new CustomEvent('sd:media', { detail: { playing } })),
  }));
} catch (e) { console.warn('Story Time not wired', e); }
setIntroHooks({ play: () => { hideTvIntro(); openCard('film'); route(); }, back: () => { hideTvIntro(); home(); } });
setCardHooks({ openProject: (slug) => { closeAllCards(); showOS(zoomed() ? monitorBox() : null); openApp('projects', null, slug || null); route(); }, onChange: route });
setOSHooks({ onChange: route, leave: () => { hideOS(); home(); route(); } });

/** Esc: close the top card, then a window, then the desktop, then the TV intro, then zoom out. */
function stepBack() {
  if (storyModule?.isOpen()) { storyModule.close(); return; }
  if (topCard()) { closeCard(); route(); return; }
  if (osOpen()) { if (!closeTopWindow()) { hideOS(); home(); } route(); return; }
  if (introOn()) { hideTvIntro(); home(); return; }
  if (zoomed()) { home(); return; }
}
addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); stepBack(); } });
// Clicking the dimmed room closes what is open.
$('room').addEventListener('click', (e) => { if (document.body.classList.contains('open') && !e.target.closest('.cap, .zoomer, .corner, .music')) stepBack(); }, true);
addEventListener('resize', () => { if (osOpen() && !narrow()) { const b = monitorBox(); Object.assign($('os').style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' }); } });

// ----- Routes: #projects, #projects/slug, #services/slug, #about, #path, #toolkit, #mail, #ask, #me, #gallery, #board, #film, #story -----
const cardRoutes = { ask: 'lap', me: 'phone', gallery: 'gallery', board: 'board', film: 'film', story: 'storycard' };
let routing = false, ready = false; // ready: the start hash has been applied; before that, nothing may rewrite it
function route() {
  if (routing || !ready) return;
  let h = '';
  const c = topCard();
  if (storyModule?.isOpen()) h = 'story';
  else if (c) h = Object.keys(cardRoutes).find((k) => cardRoutes[k] === c) || '';
  else if (osOpen()) h = frontApp() || 'desk';
  const want = h ? '#' + h : location.pathname + location.search;
  if (location.hash !== (h ? '#' + h : '')) history.replaceState(null, '', want);
}
function fromHash() {
  const [key, item] = location.hash.slice(1).split('/');
  if (!key) return;
  routing = true;
  if (key === 'story') { const d = door('mug'); enter(d, true); }
  else if (key === 'film') { enter(door('tv'), true); }
  else if (cardRoutes[key]) { const d = doors.find((x) => x.to.card === cardRoutes[key]); enter(d, true); }
  else if (apps[key] || key === 'desk') { enter({ ...door('monitor'), to: { os: key, item } }, true); }
  routing = false;
}
addEventListener('hashchange', () => { if (routing) return; routing = true; closeAllCards(); if (osOpen()) hideOS(); if (storyModule?.isOpen()) storyModule.close(); routing = false; fromHash(); });

// ----- Start -----
buildCards(); buildOS(); roomInit();
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('pre')));
setTimeout(() => { if (location.hash) fromHash(); ready = true; route(); }, 60);
