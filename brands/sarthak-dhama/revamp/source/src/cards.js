// The cards that open over the room: the laptop (messages), the phone, the wall (gallery), the pegboard (board),
// the TV (the work film) and the mug (Story Time).
import { $, el, html, narrow, reduce, statusTone } from './lib.js';
import { person, contact, mailto, bookCall, gallery, board, film, story, projectBySlug, QUALIFIERS } from './data.js';

const hooks = { openProject: () => {}, onChange: () => {}, openStory: null };
export const setCardHooks = (h) => Object.assign(hooks, h);
const stack = [];
export const topCard = () => stack[stack.length - 1] || null;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const media = (playing) => document.dispatchEvent(new CustomEvent('sd:media', { detail: { playing } }));

export function openCard(id, arg) {
  const n = $(id); if (!n) return;
  if (!stack.includes(id)) stack.push(id);
  n.classList.add('on'); document.body.classList.add('open');
  if (id === 'gallery') showGallery(arg);
  if (id === 'film') startFilm();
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
  if (id === 'film') stopFilm();
  if (!stack.length && !document.getElementById('os').classList.contains('on')) document.body.classList.remove('open');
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
  n.append(html('header', '', `<h2>Work on the wall</h2><p>Captures are captioned as captures, photographs as photographs.</p>`));
  const body = el('div', 'body');
  const grid = el('div', 'grid');
  for (const g of gallery) {
    const b = el('button'); b.type = 'button';
    b.innerHTML = `<span class="pic"><img src="${g.src}" alt="${esc(g.title)}" loading="lazy"></span><b>${esc(g.title)}</b><small>${esc(g.caption)}</small>`;
    b.onclick = () => showGallery(g.id); grid.append(b);
  }
  const view = el('div', 'view');
  body.append(grid, view); n.append(body);
}
function showGallery(id) {
  const n = $('gallery'), view = n.querySelector('.view');
  if (!id) { n.classList.remove('viewing'); view.innerHTML = ''; return; }
  const g = gallery.find((x) => x.id === id); if (!g) return;
  n.classList.add('viewing');
  const kind = { capture: 'Capture', photo: 'Photograph', illustration: 'Illustration, not a screenshot' }[g.kind] || g.kind;
  view.innerHTML = `<button type="button" class="chip up">‹ All pictures</button><div class="pic"><img src="${g.src}" alt="${esc(g.title)}"></div>
    <div class="meta"><b>${esc(g.title)}</b><span class="kind">${kind}</span></div><p style="margin:6px 0 0;color:#b8b3aa">${esc(g.caption)}</p>`;
  view.querySelector('.up').onclick = () => showGallery(null);
  if (g.project) { const b = el('button', 'btn ghost', 'Open the project'); b.type = 'button'; b.style.marginTop = '12px'; b.onclick = () => hooks.openProject(g.project); view.append(b); }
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
    b.innerHTML = `${pin.shot ? `<span class="thumb"><img src="${pin.shot}" alt="" loading="lazy"><small>${esc(pin.shotKind || '')}</small></span>` : ''}<b>${esc(p.title)}</b><small>${esc(p.client)}</small><span class="stamps">${p.statuses.map(stampHTML).join('')}</span>`;
    b.onclick = () => hooks.openProject(p.slug); pins.append(b);
  });
  body.append(pins); n.append(body);
}

// ----- Film: the TV -----
let fv = null, filmWasPlaying = false;
function buildFilm() {
  const n = $('film');
  const back = el('button', 'back', '‹ Back to the room'); back.type = 'button'; back.onclick = () => closeCard('film');
  const inner = el('div', 'inner');
  const stage = el('div', 'stage');
  fv = el('video'); fv.poster = film.poster; fv.preload = 'none'; fv.playsInline = true; fv.controls = true; fv.muted = true; fv.setAttribute('aria-label', film.title);
  const s1 = el('source'); s1.src = film.src; s1.type = 'video/mp4'; s1.media = '(min-width: 900px)';
  const s2 = el('source'); s2.src = film.src720; s2.type = 'video/mp4';
  fv.append(s1, s2);
  const big = el('button', 'big'); big.type = 'button'; big.setAttribute('aria-label', 'Play the film'); big.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  big.onclick = () => { if (fv.paused || fv.ended) fv.play().catch(() => {}); else fv.pause(); };
  const silent = el('span', 'sound chip', 'Silent film'); silent.title = 'The film has no soundtrack; the room music keeps playing.';
  stage.append(fv, big, silent);
  const head = html('div', 'head', `<h2>${esc(film.title)}</h2><p class="sub">${esc(film.sub)}</p>`);
  const chapters = el('div', 'chapters');
  for (const c of film.chapters) { const b = el('button', 'chip', c.name); b.type = 'button'; b.onclick = () => { fv.currentTime = c.at; fv.play().catch(() => {}); }; chapters.append(b); }
  inner.append(head, stage, chapters, el('p', 'cap', film.note));
  n.append(back, inner);
  const paint = () => { stage.classList.toggle('playing', !fv.paused && !fv.ended); big.setAttribute('aria-label', !fv.paused && !fv.ended ? 'Pause the film' : 'Play the film'); };
  const loud = () => { const now = !fv.paused && !fv.ended && !fv.muted; if (now !== filmWasPlaying) { filmWasPlaying = now; media(now); } }; // the cut is silent, so this only fires if a soundtrack is ever added
  for (const ev of ['play', 'pause', 'ended', 'volumechange']) fv.addEventListener(ev, () => { paint(); loud(); });
  paint();
}
function startFilm() {
  if (!fv) return;
  fv.load?.call(fv); // the sources are lazy: nothing downloads before the TV is opened
  if (!reduce) { fv.muted = true; fv.play().catch(() => {}); } // silent autoplay only; sound is the visitor's click
}
function stopFilm() { if (!fv) return; fv.pause(); fv.muted = true; if (filmWasPlaying) { filmWasPlaying = false; media(false); } }

// ----- Story Time: the mug. A labelled placeholder until the story exists; SD-002's module takes over when wired. -----
function buildStory() {
  const n = $('storycard'); n.append(closeBtn('storycard'));
  n.append(html('header', '', `<h2>${esc(story.title)}</h2><p>Coming in the next version.</p>`));
  const body = el('div', 'body');
  body.append(html('p', 'lead', esc(story.placeholder)));
  const row = el('div', 'links');
  const w = el('button', 'btn', 'See the work instead'); w.type = 'button'; w.onclick = () => { closeCard('storycard'); hooks.openProject(null); };
  const m = el('a', 'btn ghost', 'Say hi'); m.href = mailto('Hi Sarthak');
  row.append(w, m); body.append(row); n.append(body);
}

export function buildCards() { buildLap(); buildPhone(); buildGallery(); buildBoard(); buildFilm(); buildStory(); }
export const stampHTML = (s) => `<span class="stamp ${statusTone(s)}${QUALIFIERS.includes(s) ? ' q' : ''}">${esc(s)}</span>`;
export { esc };
