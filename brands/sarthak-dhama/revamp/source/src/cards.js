// The cards that open over the room: the laptop (a message thread), the phone, the wall (gallery), the pegboard (board) and the TV (lab).
import { $, el, html, narrow, reduce, statusTone } from './lib.js';
import { person, contact, mailto, bookCall, gallery, board, lab, projectBySlug, QUALIFIERS } from './data.js';

const hooks = { openProject: () => {}, onChange: () => {} };
export const setCardHooks = (h) => Object.assign(hooks, h);
const stack = [];
export const topCard = () => stack[stack.length - 1] || null;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function openCard(id, arg) {
  const n = $(id); if (!n) return;
  if (!stack.includes(id)) stack.push(id);
  n.classList.add('on'); document.body.classList.add('open');
  if (id === 'gallery') showGallery(arg);
  if (id === 'lab') showLab(arg);
  if (id === 'phone') n.querySelector('video')?.play?.().catch(() => {});
  setTimeout(() => n.focus({ preventScroll: true }), 50);
  hooks.onChange();
}
export function closeCard(id = topCard()) {
  if (!id) return false;
  const n = $(id); n.classList.remove('on');
  stack.splice(stack.indexOf(id), 1);
  if (id === 'phone') n.querySelector('video')?.pause?.();
  if (!stack.length && !document.getElementById('os').classList.contains('on')) document.body.classList.remove('open');
  hooks.onChange();
  return true;
}
export const closeAllCards = () => { while (stack.length) closeCard(); };

const closeBtn = (id) => { const b = el('button', 'x', '✕'); b.type = 'button'; b.setAttribute('aria-label', 'Close'); b.onclick = () => closeCard(id); return b; };

// ----- Laptop: a message thread that ends in an email -----
function buildLap() {
  const n = $('lap'); n.append(closeBtn('lap'));
  const head = html('header', '', `<div class="who"><img src="/img/portrait.jpg" alt="" width="44" height="44"><div><b>${person.name}</b><small>${person.title} · replies by email</small></div></div>`);
  const body = el('div', 'body');
  const thread = el('div', 'thread');
  thread.append(el('p', 'them', contact.greeting));
  const chips = el('div', 'chips');
  for (const c of contact.chips) {
    const b = el('button', 'chip', c.label); b.type = 'button';
    b.onclick = () => reply(c.label, c.subject);
    chips.append(b);
  }
  const form = el('form');
  const input = el('input'); input.placeholder = 'Or type what you want built…'; input.setAttribute('aria-label', 'Your message');
  const send = el('button', 'btn', 'Email it'); send.type = 'submit';
  form.append(input, send);
  form.onsubmit = (e) => { e.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; reply(t, 'A build: ' + t.slice(0, 60), t); };
  const honest = el('p', 'honest', contact.honest);
  body.append(thread, chips, form, honest);
  n.append(head, body);
  function reply(text, subject, bodyText) {
    thread.append(el('p', 'me', text));
    const r = html('p', 'them', `${esc(contact.reply)}<br>`);
    const a = el('a', 'btn', 'Open the email'); a.href = mailto(subject, bodyText || `Hi Sarthak,\n\n${text}.\n\nWhat we do by hand today: \nTools it touches: \n`); a.style.marginTop = '8px';
    const call = el('a', 'btn ghost', 'Book a call'); call.href = bookCall(); call.style.marginTop = '8px'; call.style.marginLeft = '6px';
    r.append(a, call);
    setTimeout(() => { thread.append(r); body.scrollTop = body.scrollHeight; }, reduce ? 0 : 450);
    body.scrollTop = body.scrollHeight;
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
  n.append(html('header', '', `<h2>Work on the wall</h2><p>Real captures are captioned as captures; illustrations as illustrations.</p>`));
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
  view.innerHTML = `<button type="button" class="chip up">‹ All pictures</button><div class="pic"><img src="${g.src}" alt="${esc(g.title)}"></div>
    <div class="meta"><b>${esc(g.title)}</b><span class="kind">${g.kind === 'capture' ? 'Capture' : 'Illustration, not a screenshot'}</span></div><p style="margin:6px 0 0;color:#b8b3aa">${esc(g.caption)}</p>`;
  view.querySelector('.up').onclick = () => showGallery(null);
  if (g.project) { const b = el('button', 'btn ghost', 'Open the project'); b.type = 'button'; b.style.marginTop = '12px'; b.onclick = () => hooks.openProject(g.project); view.append(b); }
  n.querySelector('.body').scrollTop = 0;
}

// ----- Board: the pegboard -----
function buildBoard() {
  const n = $('board'); n.append(closeBtn('board'));
  n.append(html('header', '', `<h2>${esc(board.title)}</h2><p>${esc(board.sub)}</p>`));
  const body = el('div', 'body'), pins = el('div', 'pins');
  board.pins.forEach((pin, i) => {
    const p = projectBySlug(pin.slug); if (!p) return;
    const b = el('button', 'pin' + (i >= 4 ? ' sticky' : '')); b.type = 'button';
    b.innerHTML = `<b>${esc(p.title)}</b><small>${esc(p.client)}</small><span class="stamp">${esc(p.statuses.join(' · '))}</span>`;
    b.onclick = () => hooks.openProject(p.slug); pins.append(b);
  });
  body.append(pins); n.append(body);
}

// ----- Lab: the TV -----
let labOn = 0;
function buildLab() {
  const n = $('lab');
  const back = el('button', 'back', '‹ Back to the room'); back.type = 'button'; back.onclick = () => closeCard('lab');
  const bg = el('div', 'bg');
  const inner = el('div', 'inner');
  const head = html('div', '', `<h2>${esc(lab.title)}</h2><p class="sub">${esc(lab.sub)}</p>`);
  const info = el('div', 'info');
  const shelf = el('div', 'shelf');
  lab.items.forEach((it, i) => {
    const b = el('button'); b.type = 'button';
    b.innerHTML = `<span class="pic"><img src="${it.img}" alt="${esc(it.title)}" loading="lazy"></span><b>${esc(it.title)}</b><small>${esc(it.stamp)} · Illustration</small>`;
    b.onclick = () => showLab(i); b.onfocus = () => showLab(i); shelf.append(b);
  });
  inner.append(head, info, shelf, el('p', 'cap', 'Each picture is an illustration of the idea, not a sample of the piece itself.'));
  n.append(back, bg, inner);
}
function showLab(i = labOn) {
  if (typeof i !== 'number') i = labOn;
  const n = $('lab'), it = lab.items[i]; if (!it) return; labOn = i;
  n.querySelectorAll('.shelf button').forEach((b, j) => b.classList.toggle('on', j === i));
  n.querySelector('.bg').style.backgroundImage = `url(${it.img})`;
  const info = n.querySelector('.info');
  info.innerHTML = `<span class="stamp ${statusTone(it.stamp)}">${esc(it.stamp)}</span><span class="proves">${esc(it.proves)}</span><p>${esc(it.caption)}</p>`;
  if (it.project) { const b = el('button', 'btn ghost', 'Open the project'); b.type = 'button'; b.onclick = () => hooks.openProject(it.project); info.append(b); }
}

export function buildCards() { buildLap(); buildPhone(); buildGallery(); buildBoard(); buildLab(); }
export const stampHTML = (s) => `<span class="stamp ${statusTone(s)}${QUALIFIERS.includes(s) ? ' q' : ''}">${esc(s)}</span>`;
export { esc };
