// The laptop: the Creative Lab. It opens out of the laptop's screen, boots for a second (an original light-line
// start, nothing borrowed from a console maker), then shows real reels, tool outputs and builds on a rail.
// Silent by default: every clip is muted. Items come from data.js (`lab`); every item names its source.
import { $, el, html, narrow, reduce } from './lib.js';
import { lab as items } from './data.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/**
 * buildLab({ onClose, onChange, onProject }) → { open(box, item), back(), close(), isOpen(), current() }
 * box = the laptop screen's rectangle on the screen (px), or null to open full size (phones, deep links).
 */
export function buildLab({ onClose, onChange, onProject } = {}) {
  const root = $('lab');
  let built = false, opened = false, cur = null, focusIdx = 0, last = null, bootT = 0;
  let rail, viewer, meta, tiles = [];
  const change = () => { try { onChange?.(); } catch {} };

  function build() {
    built = true;
    root.innerHTML = '';
    const bg = el('div', 'bg');
    const boot = html('div', 'boot', '<i class="line"></i><div class="mark"><b>SD</b><span>Creative Lab</span></div>');
    const head = html('header', 'lhead', '<div><h2>Creative Lab</h2><p>Reels, tool outputs and builds. Every piece here is a real output, and each one says what it is.</p></div>');
    const x = el('button', 'x', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Close the Creative Lab'); x.onclick = () => close();
    head.append(x);
    rail = el('div', 'rail'); rail.setAttribute('role', 'listbox'); rail.setAttribute('aria-label', 'Lab pieces');
    tiles = items.map((it, i) => {
      const t = el('button', 'ltile ' + it.kind + (it.tall ? ' tall' : '')); t.type = 'button'; t.dataset.id = it.id; t.setAttribute('role', 'option'); t.tabIndex = i ? -1 : 0;
      t.innerHTML = `<img src="${it.poster}" alt="" loading="lazy" decoding="async"><span class="cap"><b>${esc(it.title)}</b><small>${esc(it.source)}</small></span>`;
      t.addEventListener('click', () => show(it.id));
      t.addEventListener('focus', () => focusTile(i));
      t.addEventListener('pointerenter', () => focusTile(i));
      rail.append(t); return t;
    });
    meta = html('div', 'lmeta', '<span class="kind"></span><b></b><p></p>');
    viewer = el('div', 'viewer'); viewer.hidden = true;
    root.append(bg, boot, head, rail, meta, viewer);
    root.addEventListener('keydown', onKey);
  }
  function focusTile(i, moveFocus) {
    focusIdx = i; const it = items[i];
    tiles.forEach((t, j) => { t.classList.toggle('on', j === i); t.tabIndex = j === i ? 0 : -1; });
    root.style.setProperty('--bg', `url("${it.poster}")`);
    meta.querySelector('b').textContent = it.title; meta.querySelector('.kind').textContent = it.source; meta.querySelector('p').textContent = it.line;
    if (moveFocus) { tiles[i].focus({ preventScroll: true }); tiles[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' }); }
  }
  function show(id) {
    const i = items.findIndex((x) => x.id === id); if (i < 0) return;
    const it = items[i]; cur = id; focusTile(i); tiles[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
    viewer.querySelectorAll('video').forEach((v) => v.pause());
    viewer.innerHTML = '';
    const up = el('button', 'chip up', '‹ All pieces'); up.type = 'button'; up.onclick = () => back();
    const stage = el('div', 'vstage ' + (it.tall ? 'reel' : it.kind)); // a tall piece takes the portrait box whatever its kind
    if (it.src) {
      const v = el('video'); v.src = it.src; v.poster = it.poster; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.disablePictureInPicture = true;
      v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('aria-label', it.title + ', silent');
      stage.append(v); if (!reduce) v.play().catch(() => {});
      else { const p = el('button', 'btn ghost vplay', 'Play, silent'); p.type = 'button'; p.onclick = () => { v.play().catch(() => {}); p.remove(); }; stage.append(p); }
    } else {
      const strip = el('div', 'strip');
      it.images.forEach((s, n) => { const im = el('img'); im.src = s; im.alt = `${it.title}, ${n + 1} of ${it.images.length}`; im.loading = 'lazy'; im.decoding = 'async'; strip.append(im); });
      stage.append(strip);
    }
    const info = html('div', 'vinfo', `<span class="kind">${esc(it.source)}</span><h3>${esc(it.title)}</h3><p>${esc(it.line)}</p>`);
    const acts = el('div', 'acts');
    if (it.project) { const p = el('button', 'btn', 'Open the project'); p.type = 'button'; p.onclick = () => { try { onProject?.(it.project); } catch {} }; acts.append(p); }
    const prev = el('button', 'chip', '‹ Previous'); prev.type = 'button'; prev.onclick = () => show(items[(i - 1 + items.length) % items.length].id);
    const next = el('button', 'chip', 'Next ›'); next.type = 'button'; next.onclick = () => show(items[(i + 1) % items.length].id);
    const nav = el('div', 'vnav'); nav.append(prev, el('span', 'count', `${i + 1} / ${items.length}`), next);
    info.append(acts, nav);
    viewer.append(up, stage, info); viewer.hidden = false; root.classList.add('viewing');
    setTimeout(() => up.focus({ preventScroll: true }), 30);
    change();
  }
  /** One step out: the viewer closes first, then the lab. */
  function back() {
    if (!opened) return false;
    if (cur) { cur = null; viewer.querySelectorAll('video').forEach((v) => v.pause()); viewer.hidden = true; root.classList.remove('viewing'); tiles[focusIdx]?.focus({ preventScroll: true }); tiles[focusIdx]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' }); change(); return true; }
    close(); return true;
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); back(); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const d = e.key === 'ArrowRight' ? 1 : -1;
      if (cur) { e.preventDefault(); const i = items.findIndex((x) => x.id === cur); show(items[(i + d + items.length) % items.length].id); }
      else if (document.activeElement?.classList.contains('ltile')) { e.preventDefault(); focusTile((focusIdx + d + items.length) % items.length, true); }
    }
    if (e.key === 'Home' && !cur) { e.preventDefault(); focusTile(0, true); }
    if (e.key === 'End' && !cur) { e.preventDefault(); focusTile(items.length - 1, true); }
  }

  function open(box, item) {
    if (!built) build();
    if (opened) { if (item) show(item); return; }
    opened = true; last = document.activeElement;
    root.classList.remove('on', 'ready', 'viewing', 'from'); root.hidden = false;
    if (box && !narrow() && !reduce) { Object.assign(root.style, { left: box.x + 'px', top: box.y + 'px', width: Math.max(40, box.w) + 'px', height: Math.max(24, box.h) + 'px' }); root.classList.add('from'); }
    else root.style.cssText = '';
    document.body.classList.add('open', 'lab-open');
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('on')));
    const ready = () => {
      if (!opened) return;
      root.classList.add('ready'); root.classList.remove('from'); root.style.cssText = '';
      const i = item ? Math.max(0, items.findIndex((x) => x.id === item)) : 0;
      if (item && items.some((x) => x.id === item)) show(item); else focusTile(i, true);
    };
    clearTimeout(bootT); bootT = setTimeout(ready, reduce ? 0 : 1450);
    change();
  }
  function close(silent) {
    if (!opened) return;
    opened = false; clearTimeout(bootT); cur = null;
    viewer?.querySelectorAll('video').forEach((v) => v.pause());
    root.classList.remove('on', 'ready', 'viewing', 'from');
    document.body.classList.remove('lab-open');
    if (!document.querySelector('.card.on') && !$('os').classList.contains('on')) document.body.classList.remove('open');
    setTimeout(() => { if (!opened) { root.hidden = true; if (viewer) { viewer.hidden = true; viewer.innerHTML = ''; } } }, reduce ? 0 : 320);
    if (last && typeof last.focus === 'function' && document.contains(last)) last.focus({ preventScroll: true });
    last = null;
    if (!silent) { try { onClose?.(); } catch {} }
    change();
  }
  return { open, back, close, isOpen: () => opened, current: () => cur };
}
