// The cards that open over the room: the message thread, the phone, the wall (gallery) and the pegboard (board).
// The TV plays on the painting itself (room.js), the mug opens Story Time (story.js), the laptop the Lab (lab.js).
import { $, el, html, narrow, reduce, statusTone } from './lib.js';
import { person, contact, mailto, bookCall, gallery, board, projectBySlug, QUALIFIERS, lounge, about } from './data.js';
import { toggleMusic, musicOn } from './audio.js';

const hooks = { openProject: () => {}, onChange: () => {}, openArcade: () => {}, openStory: () => {} };
export const setCardHooks = (h) => Object.assign(hooks, h);
const stack = [];
export const topCard = () => stack[stack.length - 1] || null;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function openCard(id, arg) {
  const n = $(id); if (!n) return;
  if (!stack.includes(id)) stack.push(id);
  n.classList.add('on'); document.body.classList.add('open');
  if (id === 'gallery') showGallery(arg);
  if (id === 'phone') n.querySelector('video')?.play?.().catch(() => {});
  if (id === 'lap') setTimeout(() => (narrow() ? null : n.querySelector('input')?.focus({ preventScroll: true })), 400);
  setTimeout(() => n.focus({ preventScroll: true }), 50);
  hooks.onChange();
}
export function closeCard(id = topCard()) {
  if (!id) return false;
  const n = $(id); n.classList.remove('on');
  stack.splice(stack.indexOf(id), 1);
  if (id === 'phone') n.querySelector('video')?.pause?.();
  if (id === 'gallery') { n.querySelector('.site video')?.pause?.(); n.querySelector('.site iframe')?.remove(); }
  if (id === 'lounge') hooks.afterLounge?.(); // nothing to look at on the beanbag once the card is gone: the camera goes home
  if (!stack.length && !document.getElementById('os').classList.contains('on') && !document.body.classList.contains('lab-open')) document.body.classList.remove('open');
  hooks.onChange();
  return true;
}
export const closeAllCards = () => { while (stack.length) closeCard(); };

const closeBtn = (id) => { const b = el('button', 'x', '✕'); b.type = 'button'; b.setAttribute('aria-label', 'Close'); b.onclick = () => closeCard(id); return b; };

// ----- Laptop: messages that end in an email -----
function buildLap() {
  const n = $('lap'); n.append(closeBtn('lap'));
  const head = html('header', '', `<div class="who"><img src="/img/portrait.jpg" alt="" width="44" height="44"><div><b>${person.name}</b><small><i class="dot"></i>${person.title} · replies by email · Remote</small></div></div>`);
  const body = el('div', 'body');
  const list = el('nav', 'threads'); list.setAttribute('aria-label', 'Start from');
  list.append(el('h3', '', 'Start from'));
  const thread = el('div', 'thread');
  thread.append(el('p', 'them', contact.greeting));
  const chips = el('div', 'chips');
  for (const c of contact.chips) {
    const b = el('button', 'chip', c.label); b.type = 'button'; b.onclick = () => reply(c.label, c.subject); chips.append(b);
    const t = el('button', '', c.label); t.type = 'button'; t.onclick = () => reply(c.label, c.subject); list.append(t);
  }
  const form = el('form');
  const input = el('input'); input.placeholder = 'Or type what you want built…'; input.setAttribute('aria-label', 'Your message'); input.autocomplete = 'off';
  const send = el('button', 'btn', 'Email it'); send.type = 'submit';
  form.append(input, send);
  form.onsubmit = (e) => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; reply(t, 'A build: ' + t.slice(0, 60), t); };
  const honest = el('p', 'honest', contact.honest);
  const pane = el('div', 'pane'); pane.append(thread, chips, form, honest);
  body.append(list, pane);
  n.append(head, body);
  function reply(text, subject, bodyText) {
    thread.append(el('p', 'me', text));
    const r = html('p', 'them', `${esc(contact.reply)}<br>`);
    const a = el('a', 'btn', 'Open the email'); a.href = mailto(subject, bodyText || `Hi Sarthak,\n\n${text}.\n\nWhat we do by hand today: \nTools it touches: \n`); a.style.marginTop = '8px';
    const call = el('a', 'btn ghost', 'Book a call'); call.href = bookCall(); call.style.marginTop = '8px'; call.style.marginLeft = '6px';
    r.append(a, call);
    setTimeout(() => { thread.append(r); pane.scrollTop = pane.scrollHeight; a.focus({ preventScroll: true }); }, reduce ? 0 : 450);
    pane.scrollTop = pane.scrollHeight;
  }
}

// ----- Phone: the moving portrait -----
function buildPhone() {
  const n = $('phone');
  const scr = el('div', 'scr');
  const v = el('video'); v.src = '/media/portrait.mp4'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.poster = '/img/portrait.jpg'; v.setAttribute('aria-label', 'A moving portrait of Sarthak');
  const sb = html('div', 'sb', `<span>${person.handle}</span><span>●●●</span>`);
  const who = html('div', 'who', `<b>${person.name}</b><span>${person.title} · Remote</span>`);
  const a = el('a', 'btn', 'Say hi'); a.href = mailto('Hi Sarthak'); who.append(a);
  scr.append(v, sb, who); n.append(closeBtn('phone'), scr);
}

// ----- Gallery: the pictures on the wall -----
function buildGallery() {
  const n = $('gallery'); n.append(closeBtn('gallery'));
  n.append(html('header', '', `<h2>Work on the wall</h2><p>Four frames: the agency, Dubai, Opus Edge and the content system behind Rohit Khatri AI.</p>`));
  const body = el('div', 'body');
  const grid = el('div', 'grid');
  for (const g of gallery) {
    const b = el('button'); b.type = 'button';
    b.innerHTML = `<span class="pic"><img src="${g.src}" alt="${esc(g.title)}" loading="lazy"></span><b>${esc(g.title)}</b><small>${esc(g.caption)}</small>`;
    b.onclick = () => { showGallery(g.id); hooks.onChange?.(); }; grid.append(b);
  }
  const view = el('div', 'view');
  body.append(grid, view); n.append(body);
}
let galleryItem = null;
export const viewingFrame = () => (document.getElementById('gallery')?.classList.contains('on') && galleryItem) || null;
function showGallery(id) {
  galleryItem = id || null;
  const n = $('gallery'), view = n.querySelector('.view');
  if (!id) { n.classList.remove('viewing'); view.innerHTML = ''; return; }
  const g = gallery.find((x) => x.id === id); if (!g) return;
  n.classList.add('viewing');
  const ident = g.logo ? `<span class="ident logo ${g.logo.onLight ? 'light' : ''}"><img src="${g.logo.src}" alt="${esc(g.logo.alt || g.title)}"></span>`
    : g.avatar ? `<span class="ident avatar"><img src="${g.avatar.src}" alt="${esc(g.avatar.alt)}"><span><b>${esc(g.avatar.alt)}</b><small>${esc(g.avatar.handle)}</small></span></span>` : '';
  // The agency (round 7): the whole home page scrolling (a recording of the live site), and the real site embedded on request; no capture still, no badge above it.
  const picture = g.live
    ? `<div class="site"><video src="${g.live.src}" poster="${g.live.poster}" muted autoplay loop playsinline disablepictureinpicture aria-label="${esc(g.title)}: the home page, scrolling"></video></div>`
    : `<div class="pic ${g.tall ? 'tall' : ''}"><img src="${g.src}" alt="${esc(g.title)}"></div>`;
  view.innerHTML = `<button type="button" class="chip up">‹ All pictures</button>
    ${ident}
    ${picture}
    <div class="meta"><b>${esc(g.title)}</b></div>
    <p class="cap">${esc(g.caption)}</p>
    ${g.lead ? `<p class="lead">${esc(g.lead)}</p>` : ''}
    ${g.body ? `<p class="body">${esc(g.body)}</p>` : ''}
    ${g.list ? `<h3>${esc(g.list.title)}</h3><ul class="what">${g.list.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
  view.querySelector('.up').onclick = () => { showGallery(null); hooks.onChange?.(); };
  if (g.live) { // browse the real site here (the host allows framing), or watch the recording again
    const v = view.querySelector('video'); v.muted = true; v.play?.().catch(() => {});
    const sa = el('div', 'siteacts');
    const browse = el('button', 'chip', 'Browse the live site here'); browse.type = 'button';
    browse.onclick = () => {
      const box = view.querySelector('.site');
      if (box.classList.contains('browsing')) { box.querySelector('iframe')?.remove(); box.classList.remove('browsing'); v.hidden = false; v.play?.().catch(() => {}); browse.textContent = 'Browse the live site here'; return; }
      const f = el('iframe'); f.src = g.live.url; f.title = g.title + ': the live site'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer'; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
      v.pause(); v.hidden = true; box.append(f); box.classList.add('browsing'); browse.textContent = 'Back to the walkthrough';
    };
    sa.append(browse); view.querySelector('.site').after(sa);
  }
  const acts = el('div', 'acts');
  if (g.project) { const b = el('button', 'btn', 'Open the project'); b.type = 'button'; b.onclick = () => hooks.openProject(g.project); acts.append(b); }
  if (g.link) { const a = el('a', 'btn ghost', g.link.label); a.href = g.link.href; a.target = '_blank'; a.rel = 'noopener'; acts.append(a); }
  if (acts.childNodes.length) view.append(acts);
  n.querySelector('.body').scrollTop = 0;
}

// ----- Board: the pegboard, with what each pin points at -----
function buildBoard() {
  const n = $('board'); n.append(closeBtn('board'));
  n.append(html('header', '', `<h2>${esc(board.title)}</h2><p>${esc(board.sub)}</p>`));
  const body = el('div', 'body'), pins = el('div', 'pins');
  board.pins.forEach((pin, i) => {
    const p = projectBySlug(pin.slug); if (!p) return;
    const b = el('button', 'pin' + (i >= 4 ? ' sticky' : '') + (pin.shot ? ' shot' : '')); b.type = 'button';
    b.innerHTML = `${pin.shot ? `<span class="thumb"><img src="${pin.shot}" alt="" loading="lazy"><small>${esc(pin.shotKind || '')}</small></span>` : ''}<b>${esc(pin.label || p.title)}</b><small>${esc(p.client)}</small>${pin.does ? `<span class="does">${esc(pin.does)}</span>` : ''}<span class="stamps">${stampHTML(pin.tag || p.statuses[0])}</span>`;
    b.onclick = () => hooks.openProject(p.slug); pins.append(b);
  });
  body.append(pins); n.append(body);
}

// ----- Lounge: Off the Clock, behind the beanbag (round 7). The personal side of the room, from what is already in it: the music, the console, the Dubai frame, the film, the lines he says. -----
const ICONS = {
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
  arcade: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".8" fill="currentColor"/><circle cx="18.5" cy="13.5" r=".8" fill="currentColor"/></svg>',
  frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M8 20V9l4-3 4 3v11"/></svg>',
  story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
};
let saysTimer = 0;
function buildLounge() {
  const n = $('lounge'); n.append(closeBtn('lounge'));
  n.append(html('header', '', `<h2>${esc(lounge.title)}</h2><p class="line">${esc(lounge.line)}</p>`));
  const body = el('div', 'body'), tiles = el('div', 'tiles');
  for (const t of lounge.tiles) {
    const b = el('button', 'tile ' + t.kind); b.type = 'button'; b.dataset.tile = t.id;
    b.innerHTML = `<span class="ic">${ICONS[t.kind] || ''}</span><span><b>${esc(t.title)}</b><small>${esc(t.line)}</small>${t.kind === 'music' ? '<span class="state"><i class="eq"><b></b><b></b><b></b></i><span class="txt">Off</span></span>' : ''}</span>`;
    b.onclick = () => {
      if (t.kind === 'music') { toggleMusic(); return; }
      closeCard('lounge');
      if (t.kind === 'arcade') hooks.openArcade();
      else if (t.kind === 'story') hooks.openStory();
      else if (t.kind === 'frame') { openCard('gallery', t.arg); }
      hooks.onChange();
    };
    tiles.append(b);
  }
  const paintMusic = (on) => { const b = tiles.querySelector('.tile.music'); if (!b) return; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('.txt').textContent = on ? 'Playing' : 'Off'; };
  document.addEventListener('sd:music', (e) => paintMusic(!!e.detail?.on)); paintMusic(musicOn());
  // Things he says, one at a time.
  const says = el('div', 'says'); says.append(el('h3', '', lounge.saysTitle));
  const line = el('p'); line.setAttribute('aria-live', 'polite'); says.append(line);
  const dots = el('div', 'dots'); let si = 0;
  const showSay = (i) => { si = i; line.textContent = about.says[i]; dots.querySelectorAll('button').forEach((d, j) => d.classList.toggle('on', j === i)); };
  about.says.forEach((s, i) => { const d = el('button'); d.type = 'button'; d.setAttribute('aria-label', `Line ${i + 1} of ${about.says.length}`); d.onclick = () => { showSay(i); rotate(); }; dots.append(d); });
  says.append(dots); showSay(0);
  const rotate = () => { clearInterval(saysTimer); if (reduce) return; saysTimer = setInterval(() => { if (!n.classList.contains('on')) return; showSay((si + 1) % about.says.length); }, 6500); };
  rotate();
  body.append(tiles, says); n.append(body);
}

export function buildCards() { buildLap(); buildPhone(); buildGallery(); buildBoard(); buildLounge(); }
export const stampHTML = (s) => `<span class="stamp ${statusTone(s)}${QUALIFIERS.includes(s) ? ' q' : ''}">${esc(s)}</span>`;
export { esc };
