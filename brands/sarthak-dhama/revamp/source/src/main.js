// Sarthak Dhama · V1. The room opens; every object leads somewhere.
import { init as roomInit, setOpener, enter, home, zoomed, toScreen, scale } from './room.js';
import { doors } from './scene.js';
import { buildCards, openCard, closeCard, closeAllCards, topCard, setCardHooks } from './cards.js';
import { buildOS, showOS, hideOS, osOpen, openApp, closeTopWindow, setOSHooks, frontApp } from './os.js';
import { $, el, narrow, reduce } from './lib.js';
import { person, hero, bookCall, mailto, apps } from './data.js';

const door = (id) => doors.find((d) => d.id === id);

// ----- Caption -----
$('pitch').textContent = hero.headline;
$('line').innerHTML = `${hero.line.replace(/·/g, '·')} <a href="${mailto('Hello')}">${person.email}</a>`;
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

// ----- Opening things -----
function monitorBox() {
  const d = door('monitor'), q = d.quad;
  const [x0, y0] = toScreen(q[0][0], q[0][1]), [x1, y1] = toScreen(q[2][0], q[2][1]);
  return { x: Math.round(x0), y: Math.round(y0), w: Math.round(x1 - x0), h: Math.round(y1 - y0) };
}
function open(to, d) {
  if (to.card) { openCard(to.card, to.arg); route(); return; }
  if (to.os) { showOS(d?.quad ? monitorBox() : null); if (to.os !== 'desk') openApp(to.os, null, to.item); route(); }
}
setOpener(open);
setCardHooks({ openProject: (slug) => { closeAllCards(); showOS(zoomed() ? monitorBox() : null); openApp('projects', null, slug); route(); }, onChange: route });
setOSHooks({ onChange: route, leave: () => { hideOS(); home(); route(); } });

/** Esc: close the top card, then a window, then the desktop, then zoom out. */
function stepBack() {
  if (topCard()) { closeCard(); route(); return; }
  if (osOpen()) { if (!closeTopWindow()) { hideOS(); home(); } route(); return; }
  if (zoomed()) { home(); return; }
}
addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); stepBack(); } });
// Clicking the dimmed room closes what is open.
$('room').addEventListener('click', (e) => { if (document.body.classList.contains('open') && !e.target.closest('.cap, .zoomer, .corner')) stepBack(); }, true);
addEventListener('resize', () => { if (osOpen() && !narrow()) { const b = monitorBox(); Object.assign($('os').style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' }); } });

// ----- Routes: #projects, #projects/slug, #services/slug, #about, #path, #toolkit, #mail, #ask, #me, #gallery, #board, #lab -----
const cardRoutes = { ask: 'lap', me: 'phone', gallery: 'gallery', board: 'board', lab: 'lab' };
let routing = false;
function route() {
  if (routing) return;
  let h = '';
  const c = topCard();
  if (c) h = Object.keys(cardRoutes).find((k) => cardRoutes[k] === c) || '';
  else if (osOpen()) h = frontApp() || 'desk';
  const want = h ? '#' + h : location.pathname + location.search;
  if (location.hash !== (h ? '#' + h : '')) history.replaceState(null, '', want);
}
function fromHash() {
  const [key, item] = location.hash.slice(1).split('/');
  if (!key) return;
  routing = true;
  if (cardRoutes[key]) { const d = doors.find((x) => x.to.card === cardRoutes[key]); enter(d, true); }
  else if (apps[key] || key === 'desk') { enter({ ...door('monitor'), to: { os: key, item } }, true); }
  routing = false;
}
addEventListener('hashchange', () => { if (!routing) { closeAllCards(); if (osOpen()) hideOS(); fromHash(); } });

// ----- Start -----
buildCards(); buildOS(); roomInit();
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('pre')));
if (location.hash) setTimeout(fromHash, 60);
