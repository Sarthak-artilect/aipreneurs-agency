// The desktop inside the monitor: a menu bar, windows, a dock; on phones a home screen with full-screen sheets.
import { $, el, html, narrow, reduce, copyText, statusTone } from './lib.js';
import { person, apps, services, about, toolkit, path, contact, audit, pricingLine, mailto, bookCall, CATEGORY_LABEL, projectBySlug, brands, brandById, brandProjects, shown } from './data.js';
import { stampHTML, esc } from './cards.js';
import { lockFace } from './screens.js';

const os = $('os'), desk = $('desk'), dock = $('dock'), bar = $('bar'), homeEl = $('home');
const wins = {}, opened = [], rect = {}; let focused = null, z = 10;
const hooks = { onChange: () => {} };
export const setOSHooks = (h) => Object.assign(hooks, h);
export const osOpen = () => os.classList.contains('on');
const win = (a) => wins[a];

/** Icon tile for an app or a project. */
function tile(label, tint, glyph) {
  const t = el('span', 'tile', glyph || label.slice(0, 2)); t.style.setProperty('--tint', tint); return t;
}
const glyphs = {
  projects: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  services: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 4v16M6 8h8a3 3 0 0 1 0 6H6"/><circle cx="18" cy="18" r="2"/></svg>',
  toolkit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
};
const appTile = (a) => { const t = tile(apps[a].name, apps[a].tint); t.innerHTML = glyphs[a]; return t; };

// ----- Windows -----
function spot(a, w, h) {
  const r = { projects: [.06, .06, .72, .82], services: [.1, .08, .74, .8], about: [.18, .1, .6, .76], path: [.14, .1, .62, .76], toolkit: [.2, .14, .58, .7], mail: [.2, .12, .56, .7] }[a];
  const i = opened.indexOf(a); const o = Math.max(0, i) * 22;
  return [Math.round(r[0] * w) + o, Math.round(r[1] * h) + o, Math.round(r[2] * w), Math.round(r[3] * h)];
}
function layout() {
  const w = desk.clientWidth, h = desk.clientHeight;
  for (const a of opened) {
    if (narrow()) { Object.assign(win(a).style, { left: 0, top: 0, width: '100%', height: '100%' }); continue; }
    const r = (rect[a] ||= spot(a, w, h));
    r[2] = Math.min(r[2], w); r[3] = Math.min(r[3], h);
    r[0] = Math.min(Math.max(r[0], 80 - r[2]), w - 80); r[1] = Math.min(Math.max(r[1], 0), h - 40);
    Object.assign(win(a).style, { left: r[0] + 'px', top: r[1] + 'px', width: r[2] + 'px', height: r[3] + 'px' });
  }
  paint();
}
function paint() {
  for (const a in apps) {
    const w = win(a);
    w.classList.toggle('focus', a === focused);
    w.classList.toggle('away', a !== focused && narrow());
  }
  document.body.classList.toggle('one', !!focused);
  for (const b of dock.querySelectorAll('button[data-app]')) b.toggleAttribute('data-on', opened.includes(b.dataset.app));
  $('appname').textContent = focused ? apps[focused].name : 'Room';
  hooks.onChange();
}
function fly(w, from, out) {
  if (reduce) return Promise.resolve();
  const r = w.getBoundingClientRect(), f = from?.getBoundingClientRect?.();
  const far = f ? `translate(${f.x + f.width / 2 - r.x - r.width / 2}px,${f.y + f.height / 2 - r.y - r.height / 2}px) scale(${Math.max(.05, f.width / r.width)})` : 'scale(.9)';
  const anim = w.animate(out ? [{ transform: 'none', opacity: 1 }, { transform: far, opacity: 0 }] : [{ transform: far, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: out ? 260 : 420, easing: 'cubic-bezier(.22,1,.36,1)', delay: !out && os.classList.contains('locked') ? 230 : 0, fill: 'backwards' });
  return anim.finished.catch(() => {});
}
export function openApp(a, from, item) {
  const w = win(a); if (!w) return;
  if (!opened.includes(a)) { opened.push(a); w.classList.add('open'); }
  focused = a; w.style.zIndex = ++z; layout();
  if (!w.dataset.flown) { w.dataset.flown = 1; fly(w, from || dock.querySelector(`[data-app="${a}"]`), false).then(() => { delete w.dataset.flown; }); }
  if (item !== undefined) w.pick?.(item);
  else if (narrow() && w.pick) w.pick(null);
  w.querySelector('.main, .nread')?.scrollTo?.(0, 0);
}
export function closeApp(a = focused) {
  if (!a || !opened.includes(a)) return false;
  const w = win(a);
  opened.splice(opened.indexOf(a), 1); delete rect[a];
  if (focused === a) focused = opened[opened.length - 1] || null;
  fly(w, narrow() ? null : dock.querySelector(`[data-app="${a}"]`), true).then(() => { if (!opened.includes(a)) w.classList.remove('open'); });
  layout(); return true;
}
export const closeTopWindow = () => closeApp(focused);

function chrome(a, title) {
  const w = el('section', 'win'); w.dataset.app = a; wins[a] = w;
  const top = el('div', 'top');
  const lights = el('div', 'lights');
  const cl = el('button', 'cl'); cl.type = 'button'; cl.setAttribute('aria-label', 'Close'); cl.onclick = () => closeApp(a);
  const fs = el('button', 'fs'); fs.type = 'button'; fs.setAttribute('aria-label', 'Fill the screen'); fs.onclick = () => { rect[a] = [0, 0, desk.clientWidth, desk.clientHeight]; layout(); };
  lights.append(cl, fs);
  const back = el('button', 'nback', '‹ Back'); back.type = 'button'; back.onclick = () => w.pick?.(null);
  const done = el('button', 'done', 'Done'); done.type = 'button'; done.onclick = () => closeApp(a);
  top.append(lights, back, el('span', 'ttl', title), done);
  // Drag by the title bar.
  let drag = null;
  top.addEventListener('pointerdown', (e) => { if (narrow() || e.target.closest('button')) return; drag = { x: e.clientX, y: e.clientY, r: [...(rect[a] || [0, 0, 0, 0])] }; top.setPointerCapture(e.pointerId); });
  top.addEventListener('pointermove', (e) => { if (!drag) return; rect[a] = [drag.r[0] + e.clientX - drag.x, drag.r[1] + e.clientY - drag.y, drag.r[2], drag.r[3]]; layout(); });
  top.addEventListener('pointerup', () => { drag = null; }); top.addEventListener('pointercancel', () => { drag = null; });
  w.addEventListener('pointerdown', () => { if (focused !== a) { focused = a; w.style.zIndex = ++z; paint(); } });
  w.append(top);
  const body = el('div', 'body'); w.append(body);
  desk.append(w);
  return { w, body };
}

/** A list + reading pane (notes style). `items`: [{key, title, sub, render()}]. */
function notes(a, title, items, emptyText) {
  const { w, body } = chrome(a, title); body.classList.add('two');
  const list = el('nav', 'nlist'), read = el('article', 'nread');
  let on = null;
  const pick = (key) => {
    on = key == null ? null : items.find((i) => i.key === key) || items[0];
    list.querySelectorAll('button').forEach((b) => b.classList.toggle('on', !!on && b.dataset.key === on.key));
    w.classList.toggle('reading', !!on);
    read.innerHTML = ''; read.scrollTop = 0;
    if (on) read.append(on.render()); else read.append(el('div', 'empty', emptyText || 'Pick one.'));
  };
  for (const it of items) {
    const b = el('button'); b.type = 'button'; b.dataset.key = it.key; b.innerHTML = `<b>${esc(it.title)}</b>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}`;
    b.onclick = () => pick(it.key); list.append(b);
  }
  body.append(list, read);
  w.pick = (key) => pick(key === null && !narrow() ? items[0].key : key);
  pick(narrow() ? null : items[0].key);
  return w;
}

// ----- Work: the dashboard. Brands in the owner's order, each with its real logo, my role and its projects. -----
const glyphSVG = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
  shopify: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0" stroke-linecap="round"/></svg>',
  sd: '<b class="sdmark">SD</b>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19c3-4 6-7 10-9"/></svg>',
};
function logoHTML(b, cls = '') {
  let l = b.logo || {};
  if (cls === 'mini' && l.mark) l = { src: l.mark };
  if (l.src) return `<span class="logo ${l.wide ? 'wide' : ''} ${l.round ? 'round' : ''} ${l.onLight ? 'light' : ''} ${l.placeholder ? 'ph' : ''} ${cls}"><img src="${l.src}" alt="${esc(b.name)}"></span>`;
  return `<span class="logo text ${l.placeholder ? 'ph' : ''} ${cls}">${glyphSVG[l.glyph] || ''}<span>${esc(l.text || b.name)}</span></span>`;
}
const uniqStatuses = (list) => [...new Set(list.flatMap((p) => p.statuses))];
function buildProjects() {
  const { w, body } = chrome('projects', 'Work');
  const side = el('nav', 'side'), main = el('div', 'main work');
  side.append(el('h3', '', 'Work'));
  const views = [{ key: 'all', label: 'Overview' }, { key: 'live', label: 'Live now' }];
  for (const v of views) { const b = el('button', '', v.label); b.type = 'button'; b.dataset.f = v.key; b.onclick = () => (v.key === 'all' ? overview() : live()); side.append(b); }
  side.append(el('h3', '', 'Brands'));
  for (const b of brands) { const t = el('button'); t.type = 'button'; t.dataset.f = b.id; t.innerHTML = `${logoHTML(b, 'mini')}<span>${esc(b.name)}</span>`; t.onclick = () => brand(b.id); side.append(t); }
  const mark = (key) => side.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.f === key));
  let last = () => overview();
  const stamps = (list) => `<span class="stamps">${uniqStatuses(list).map(stampHTML).join('')}</span>`;
  function overview() {
    last = overview; mark('all'); w.classList.remove('reading'); main.innerHTML = '';
    main.append(html('div', 'whead', `<h1>What runs today</h1><p>Each brand with my role in it and the real status of every build.</p>`));
    const grid = el('div', 'bcards');
    for (const b of brands) {
      const list = brandProjects(b.id);
      const c = el('button', 'bcard' + (b.shot ? ' has-shot' : '')); c.type = 'button';
      c.innerHTML = `${b.shot ? `<span class="thumb"><img src="${b.shot}" alt="" loading="lazy"></span>` : ''}<span class="top">${logoHTML(b)}</span><b>${esc(b.name)}</b><small class="role">${esc(b.role)}</small><span class="what">${esc(b.what)}</span>${stamps(list)}`;
      c.onclick = () => brand(b.id); grid.append(c);
    }
    main.append(grid); main.scrollTop = 0;
  }
  function rows(list, crumbTo) {
    const r = el('div', 'rows');
    for (const p of list) {
      const b = el('button'); b.type = 'button';
      b.innerHTML = `<span><b>${esc(p.title)}</b><small>${esc(p.client)} · ${esc(CATEGORY_LABEL[p.category])}</small></span><span class="stamps">${p.statuses.map(stampHTML).join('')}</span>`;
      b.onclick = () => doc(p.slug, crumbTo); r.append(b);
    }
    return r;
  }
  function live() {
    last = live; mark('live'); w.classList.remove('reading'); main.innerHTML = '';
    main.append(html('div', 'whead', `<h1>Live now</h1><p>Builds that run today. Each one opens with what it does and where it stands.</p>`));
    main.append(rows(shown().filter((p) => p.statuses.includes('LIVE')), 'Live now')); main.scrollTop = 0;
  }
  function brand(id) {
    const b = brandById(id); if (!b) return;
    last = () => brand(id); mark(id); w.classList.remove('reading'); main.innerHTML = '';
    const head = html('div', 'bhead', `<span class="top">${logoHTML(b, 'big')}</span><h1>${esc(b.name)}</h1><p class="role">${esc(b.role)}</p><p>${esc(b.what)}</p>`);
    if (b.link) { const a = el('a', 'chip', 'Open ↗'); a.href = b.link; a.target = '_blank'; a.rel = 'noopener'; head.append(a); }
    main.append(head);
    if (b.shot) main.append(html('div', 'shot', `<img src="${b.shot}" alt="" loading="lazy"><small>${b.link ? esc(b.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) : ''}</small>`));
    main.append(html('h2', 'rowsh', 'Builds'), rows(brandProjects(id), b.name)); main.scrollTop = 0;
  }
  function doc(slug, crumbTo) {
    const p = projectBySlug(slug); if (!p) return;
    const b = brandById(p.brand);
    w.classList.add('reading'); main.innerHTML = '';
    const d = el('article', 'doc');
    const crumb = el('button', 'crumb', `‹ ${crumbTo || (b ? b.name : 'Overview')}`); crumb.type = 'button'; crumb.onclick = () => last(); d.append(crumb);
    d.append(html('h1', '', esc(p.title)), html('div', 'client', `${b ? logoHTML(b, 'mini') : ''}<span>${esc(p.client)} · ${esc(CATEGORY_LABEL[p.category])}</span>`));
    d.append(html('div', 'stamps', p.statuses.map(stampHTML).join('')));
    if (p.avatar) d.append(html('div', 'person', `<img src="${p.avatar.src}" alt="${esc(p.avatar.alt)}" width="56" height="56"><span><b>${esc(p.avatar.alt)}</b><small>${esc(p.avatar.handle)} · the face and voice of the channel</small></span>`));
    if (p.shot) d.append(html('div', 'shot', `<img src="${p.shot.src}" alt="${esc(p.shot.alt)}" loading="lazy"><small>${esc(p.shot.label)}</small>`));
    d.append(html('dl', '', `<dt>The problem</dt><dd>${esc(p.problem)}</dd><dt>What I built</dt><dd>${esc(p.built)}</dd><dt>My role</dt><dd>${esc(p.role)}</dd>${p.systems ? `<dt>Systems</dt><dd>${esc(p.systems)}</dd>` : ''}${p.oversight ? `<dt>Automated vs human</dt><dd>${esc(p.oversight)}</dd>` : ''}${p.evidence ? `<dt>What you can look at</dt><dd>${esc(p.evidence)}</dd>` : ''}${p.note ? `<dt>Note</dt><dd class="note">${esc(p.note)}</dd>` : ''}`));
    if (p.flow) { d.append(html('h2', '', esc(p.flowTitle || 'How it runs'))); d.append(html('div', 'flow', p.flow.map((s) => `<span>${esc(s)}</span>`).join(''))); }
    if (p.state) d.append(html('p', '', `<b>Status today.</b> ${esc(p.state)}`));
    const links = el('div', 'links');
    if (p.links?.live) { const a = el('a', 'chip', 'Open the live site ↗'); a.href = p.links.live; a.target = '_blank'; a.rel = 'noopener'; links.append(a); }
    if (p.links?.preview) { const a = el('a', 'chip', 'Open the preview ↗'); a.href = p.links.preview; a.target = '_blank'; a.rel = 'noopener'; links.append(a); }
    const svc = services.find((s) => s.slug === p.service);
    if (svc) { const c = el('button', 'chip', `Service: ${svc.name}`); c.type = 'button'; c.onclick = () => openApp('services', null, svc.slug); links.append(c); }
    d.append(links);
    const cta = el('div', 'cta'); const a = el('a', 'btn', 'Discuss a build like this'); a.href = mailto(`A build like: ${p.title}`); const c = el('a', 'btn ghost', 'Book a call'); c.href = bookCall(); cta.append(a, c, el('span', 'price', pricingLine)); d.append(cta);
    main.append(d); main.scrollTop = 0;
  }
  body.append(side, main);
  w.pick = (slug) => (slug ? doc(slug) : overview());
  overview();
}

// ----- Services -----
function buildServices() {
  notes('services', 'Services', services.map((s) => ({
    key: s.slug, title: s.name, sub: s.status,
    render: () => {
      const d = el('article', 'doc');
      d.append(html('h1', '', esc(s.name)), html('div', 'stamps', `<span class="stamp ${statusTone(s.status.toUpperCase())}${/partly|pilot/i.test(s.status) ? ' q' : ''}">${esc(s.status)}</span>`));
      d.append(html('p', '', `<b style="color:white">${esc(s.promise)}</b>`), html('p', 'client', esc(s.who)));
      d.append(html('h2', '', 'How it runs'), html('div', 'flow', s.flow.map((x) => `<span>${esc(x)}</span>`).join('')));
      d.append(html('h2', '', 'Where it stands'), html('p', '', esc(s.experience)));
      d.append(html('h2', '', 'Safeguards'), html('ul', 'list', s.safeguards.map((x) => `<li>${esc(x)}</li>`).join('')));
      if (s.proof.length) {
        d.append(html('h2', '', 'Proof, with its status'));
        const links = el('div', 'links');
        for (const slug of s.proof) { const p = projectBySlug(slug); if (!p) continue; const b = el('button', 'chip'); b.type = 'button'; b.innerHTML = `${esc(p.title)} ${stampHTML(p.statuses[0])}`; b.onclick = () => openApp('projects', null, slug); links.append(b); }
        d.append(links);
      }
      const cta = el('div', 'cta'); const a = el('a', 'btn', 'Book a call'); a.href = bookCall(); const m = el('a', 'btn ghost', 'Email about this'); m.href = mailto(s.name); cta.append(a, m, el('span', 'price', pricingLine)); d.append(cta);
      return d;
    },
  })), 'Pick a service.');
}

// ----- About -----
function buildAbout() {
  const items = [
    { key: 'me', title: 'About me', sub: about.lead, render: () => { const d = el('article', 'doc'); d.append(html('h1', '', 'About me'), html('p', '', `<b style="color:white">${esc(about.lead)}</b>`)); for (const p of about.paragraphs) d.append(html('p', '', esc(p))); d.append(html('div', 'stamps', `<span class="stamp">${esc(person.title)}</span><span class="stamp">Remote</span>`)); return d; } },
    { key: 'get', title: 'What you get', sub: 'Who I work with, what I build, what you receive.', render: () => { const d = el('article', 'doc'); d.append(html('h1', '', 'What you get')); d.append(html('div', 'blocks', about.blocks.map((b) => `<div><b>${esc(b.name)}</b>${esc(b.body)}</div>`).join(''))); return d; } },
    { key: 'how', title: about.methodTitle, sub: about.method.map((m) => m.name).join(' · '), render: () => { const d = el('article', 'doc'); d.append(html('h1', '', esc(about.methodTitle)), html('div', 'flow', about.method.map((m) => `<span>${esc(m.name)}</span>`).join(''))); d.append(html('div', 'blocks', about.method.map((m) => `<div><b>${esc(m.name)}</b>${esc(m.body)}</div>`).join(''))); return d; } },
    { key: 'start', title: 'Where to start', sub: audit.title, render: () => { const d = el('article', 'doc'); d.append(html('h1', '', esc(audit.title)), html('p', '', esc(audit.body))); const cta = el('div', 'cta'); const a = el('a', 'btn', audit.cta); a.href = mailto(audit.title); cta.append(a, el('span', 'price', pricingLine)); d.append(cta); return d; } },
    { key: 'says', title: 'Things I say', sub: about.says[0], render: () => { const d = el('article', 'doc'); d.append(html('h1', '', 'Things I say')); d.append(html('div', 'blocks', about.says.map((s) => `<div>“${esc(s)}”</div>`).join(''))); return d; } },
  ];
  notes('about', 'About', items, 'Pick a note.');
}

// ----- My path -----
function buildPath() {
  notes('path', 'My path', path.map((r) => ({
    key: r.what, title: r.what, sub: r.when,
    render: () => {
      const d = el('article', 'doc'); d.append(html('h1', '', esc(r.what)), html('div', 'client', esc(r.when)), html('p', '', esc(r.detail)));
      // Round 7: the path reads as a journey, not a status board: each build by name, its maturity in the project page itself (the Work app and the board keep their stamps).
      if (r.projects.length) { d.append(html('h2', '', 'Work from this time')); const links = el('div', 'links'); for (const s of r.projects) { const p = projectBySlug(s); if (!p) continue; const b = el('button', 'chip'); b.type = 'button'; b.textContent = p.title; b.onclick = () => openApp('projects', null, s); links.append(b); } d.append(links); }
      return d;
    },
  })), 'Pick a time.');
}

// ----- Toolkit -----
function buildToolkit() {
  const { body } = chrome('toolkit', 'Toolkit');
  const main = el('div', 'main');
  main.append(html('p', 'client', 'Grouped by what each tool was used for. Each group names the build it was used on; nothing is listed on reputation.'));
  main.append(html('div', 'kit', toolkit.map((g) => `<div><b>${esc(g.group)}</b><div class="tools">${g.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div><small>${esc(g.used)}</small></div>`).join('')));
  body.append(main);
}

// ----- Mail -----
function buildMail() {
  const { body } = chrome('mail', 'Mail');
  const main = el('div', 'main mail');
  main.append(html('div', 'from', `<img src="/img/portrait.jpg" alt=""><div><b>${esc(person.name)}</b><small>${esc(person.email)}</small></div>`));
  main.append(html('h1', '', esc(contact.headline)), html('p', '', esc(contact.body)));
  const em = html('div', 'email', `<code>${esc(person.email)}</code>`);
  const copy = el('button', 'chip', 'Copy'); copy.type = 'button'; copy.onclick = async () => { copy.textContent = (await copyText(person.email)) ? 'Copied' : 'Select it'; setTimeout(() => (copy.textContent = 'Copy'), 1600); };
  const open = el('a', 'chip', 'Open mail app'); open.href = mailto('A build');
  em.append(copy, open); main.append(em);
  main.append(html('p', 'client', 'Start from one of these:'));
  const row = el('div', 'chiprow'); for (const c of contact.chips) { const a = el('a', 'chip', c.label); a.href = mailto(c.subject); row.append(a); } main.append(row);
  const cta = el('div', 'cta'); const a = el('a', 'btn', 'Book a call'); a.href = bookCall(); cta.append(a, el('span', 'price', 'I reply by email. Remote by default.')); main.append(cta);
  body.append(main);
}

// ----- Bar, dock, home, menu -----
function buildBar() {
  const left = el('span', 'left');
  left.append(el('b', 'mark', 'SD'), el('b', '', ''), (() => { const b = el('b'); b.id = 'appname'; b.textContent = 'Room'; return b; })());
  const menus = el('span', 'menus');
  for (const a of ['services', 'about', 'path', 'toolkit', 'mail']) { const b = el('button', '', apps[a].name); b.type = 'button'; b.onclick = () => openApp(a); menus.append(b); }
  left.append(menus);
  const clock = el('span', 'mid'); clock.id = 'clock';
  const right = el('span', 'right');
  const back = el('button', '', 'Back to the room'); back.type = 'button'; back.onclick = () => hooks.leave?.();
  right.append(back, clock);
  bar.append(left, right);
  const tick = () => { clock.textContent = new Date().toLocaleString('en-GB', { timeZone: person.timezone, ...(narrow() ? {} : { weekday: 'short', day: 'numeric', month: 'short' }), hour: '2-digit', minute: '2-digit', hour12: false }).replace(',', ''); };
  tick(); setInterval(tick, 30000);
}
function buildDock() {
  const BASE = 48, PEAK = 1.6, REACH = 150;
  for (const a in apps) {
    const b = el('button'); b.type = 'button'; b.dataset.app = a; b.setAttribute('aria-label', apps[a].name);
    b.append(appTile(a), el('span', 'tip', apps[a].name), el('span', 'run'));
    b.onclick = () => openApp(a, b); dock.append(b);
  }
  dock.addEventListener('mousedown', (e) => e.preventDefault());
  const items = [...dock.querySelectorAll('button')], size = items.map(() => 1); let off = [], mx = null, raf = 0;
  const measure = () => { if (Math.max(...size) < 1.001) off = items.map((e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }); };
  function tick() {
    let more = false;
    items.forEach((it, i) => {
      const d = mx === null || !off.length ? REACH : Math.abs(mx - off[i]);
      const target = 1 + (PEAK - 1) * Math.cos(Math.min(1, d / REACH) * Math.PI / 2);
      size[i] += (target - size[i]) * .3; if (Math.abs(target - size[i]) < .002) size[i] = target; else more = true;
      it.style.width = BASE * size[i] + 'px'; it.style.setProperty('--lift', BASE * (size[i] - 1) + 'px'); it.firstChild.style.transform = `scale(${size[i]})`;
    });
    raf = more ? requestAnimationFrame(tick) : 0;
  }
  const kick = () => { raf ||= requestAnimationFrame(tick); };
  dock.addEventListener('pointermove', (e) => { if (reduce || e.pointerType !== 'mouse') return; mx = e.clientX; kick(); });
  dock.addEventListener('pointerleave', () => { mx = null; kick(); });
  dock.addEventListener('pointerenter', measure); addEventListener('resize', measure);
}
function buildHome() {
  const me = html('button', 'me', `<img src="/img/portrait.jpg" alt=""><span><b>${esc(person.name)}</b><span>${esc(person.title)} · ${esc(about.lead.replace(/^I'm an AI consultant\. /, ''))}</span></span>`);
  me.type = 'button'; me.onclick = () => openApp('about', me);
  const grid = el('div', 'hgrid');
  for (const a in apps) { const b = el('button'); b.type = 'button'; b.append(appTile(a), el('span', '', apps[a].name)); b.onclick = () => openApp(a, b); grid.append(b); }
  const book = el('a', 'btn book', 'Book a call'); book.href = bookCall();
  homeEl.append(me, grid, book);
}

export function buildOS() {
  buildBar(); buildProjects(); buildServices(); buildAbout(); buildPath(); buildToolkit(); buildMail(); buildDock(); buildHome();
  addEventListener('resize', layout);
}

/** Show the desktop in a screen rectangle (null = the whole viewport). `unlock`: it comes in under the monitor's lock screen, which then lifts away (round 8). */
let lockTimer = 0;
function dropLock() { clearTimeout(lockTimer); $('oslock')?.remove(); os.classList.remove('locked'); }
export function showOS(box, unlock) {
  dropLock();
  if (unlock && !reduce && !osOpen()) {
    const l = el('div'); l.id = 'oslock'; l.append(lockFace()); os.append(l); os.classList.add('locked');
    lockTimer = setTimeout(() => { l.classList.add('open'); lockTimer = setTimeout(dropLock, 660); }, 90);
  }
  if (box && !narrow()) Object.assign(os.style, { left: box.x + 'px', top: box.y + 'px', width: box.w + 'px', height: box.h + 'px', right: 'auto', bottom: 'auto' });
  else Object.assign(os.style, { left: 0, top: 0, width: '100%', height: '100%' });
  os.classList.add('on'); document.body.classList.add('open', 'os'); document.body.classList.remove('pre');
  layout(); setTimeout(() => os.focus({ preventScroll: true }), 50);
}
export function hideOS() {
  dropLock();
  os.classList.remove('on');
  document.body.classList.remove('one', 'os');
  if (!document.querySelector('.card.on, .panel.on')) document.body.classList.remove('open');
  hooks.onChange();
}
export const frontApp = () => focused;
export const openedApps = () => [...opened];
