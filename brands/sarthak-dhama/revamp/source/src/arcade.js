// After Hours: the console interface on the television (round 7). The console boots on the screen (room.js), then this
// interface sits exactly on the screen's rectangle (full screen on phones) and offers Chess (chess/, real opponents through Lichess), Midnight Run, an
// original browser game (game.js, loaded only when chosen), and the original cinematic sequence (the room's film).
// Nothing borrowed: no console maker's system, no studio's marks. Silent. Esc steps back one level at a time.
import { $, el, html, narrow, reduce, coarse } from './lib.js';
import { arcade } from './data.js';

/**
 * buildArcade({ rect, onClose, onCinematic, onChange }) → { open(start), close(silent), back(), menu(), isOpen(), mode(), place() }
 * rect() = the TV screen's rectangle on the page (room.tvRect). onCinematic() plays the film on the screen itself.
 */
export function buildArcade({ rect, onClose, onCinematic, onChange } = {}) {
  const root = $('arcade');
  let built = false, opened = false, mode = null, game = null, last = null, sel = 0, tiles = [], arts, hero, menuEl, stage, gameHost, coverRaf = 0;
  const change = () => { try { onChange?.(); } catch {} };
  const touch = coarse && !matchMedia('(hover:hover)').matches;

  function loadCSS() {
    if ([...document.styleSheets].some((sh) => /arcade(\.|-)/.test(sh.href || ''))) return;
    if (import.meta.env) { import('./arcade.css').catch(() => {}); return; }
    const l = el('link'); l.rel = 'stylesheet'; l.href = new URL('./arcade.css', import.meta.url).href; document.head.append(l);
  }
  function build() {
    built = true; loadCSS();
    root.innerHTML = '';
    menuEl = el('div', 'amenu');
    // Round 8: a library. The chosen title fills the screen; the covers sit in a row under it.
    arts = el('div', 'arts'); arts.setAttribute('aria-hidden', 'true');
    const head = html('header', 'ahead', `<h2>${esc(arcade.title)}</h2><p class="sub">${esc(arcade.sub)}</p>`);
    hero = html('div', 'ahero', '<b class="ttl"></b><p class="line"></p><button type="button" class="go" tabindex="-1"><i></i><span></span></button>');
    hero.querySelector('.go').onclick = () => choose(arcade.items[sel].key);
    const list = el('div', 'atiles'); list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', 'Entertainment options');
    tiles = arcade.items.map((it, i) => {
      const bg = el('i'); bg.style.backgroundImage = `url("${it.art}.webp")`; arts.append(bg);
      const t = el('button', 'atile ' + it.key); t.type = 'button'; t.setAttribute('role', 'option'); t.setAttribute('aria-label', `${it.title}. ${it.line} ${it.action}`); t.tabIndex = i ? -1 : 0;
      const cov = el('span', 'cover');
      if (it.key === 'game') { const c = el('canvas'); c.width = 640; c.height = 400; c.setAttribute('aria-hidden', 'true'); cov.append(c); } // the approved Midnight Run cover, drawn live
      else { const im = el('img'); im.src = it.art + '-800.webp'; im.alt = ''; im.decoding = 'async'; cov.append(im); }
      t.append(cov, html('span', 'txt', `<b>${esc(it.title)}</b><small>${esc(it.line)}</small>`));
      t.addEventListener('click', () => { select(i, false); choose(it.key); });
      t.addEventListener('focus', () => select(i, false));
      t.addEventListener('pointermove', (e) => { if (!touch && (e.movementX || e.movementY) && sel !== i) select(i, false); }); // a real mouse move selects; a pointer merely resting where a tile appears does not
      list.append(t); return t;
    });
    const foot = html('footer', 'afoot', `<button type="button" class="aback">${touch ? '‹ Back to the room' : 'Esc · Back to the room'}</button>${touch ? '' : '<span class="hint">← → to browse · Enter to start</span>'}`);
    foot.querySelector('.aback').onclick = () => close();
    menuEl.append(arts, head, hero, list, foot);
    stage = el('div', 'astage'); stage.hidden = true;
    gameHost = el('div', 'ghost'); stage.append(gameHost);
    root.append(menuEl, stage);
    root.addEventListener('keydown', onKey);
    addEventListener('resize', () => { if (opened) place(); });
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // The Midnight Run cover: a neon sun over a dark city, two palms, a road running in. Drawn, not downloaded.
  function drawCover(c, t) {
    const x = c.getContext('2d'), W = c.width, H = c.height;
    const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#120a2a'); sky.addColorStop(.55, '#3a1457'); sky.addColorStop(.72, '#b23a6f'); sky.addColorStop(1, '#1a0f2e');
    x.fillStyle = sky; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const sx = (i * 97.3) % W, sy = (i * 53.7) % (H * .5); x.fillStyle = `rgba(255,255,255,${.25 + .5 * ((i * 7) % 3) / 3})`; x.fillRect(sx, sy, 1.4, 1.4); }
    const cy = H * .62, r = H * .3; const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#ffd36a'); g.addColorStop(.55, '#ff6f91'); g.addColorStop(1, '#c23fa0');
    x.save(); x.beginPath(); x.arc(W / 2, cy, r, 0, 6.283); x.clip(); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = '#2a0f3a'; for (let i = 0; i < 7; i++) { const yy = cy + r * .18 + i * (r * .11) + (t * 10) % (r * .11); x.fillRect(W / 2 - r, yy, r * 2, 2 + i * 1.2); } x.restore();
    const hy = H * .72; x.fillStyle = '#0d0818';
    for (let i = 0; i < 26; i++) { const bw = 14 + ((i * 37) % 30), bh = 30 + ((i * 53) % 90), bx = i * 25 - 10; x.fillRect(bx, hy - bh, bw, bh); x.fillStyle = 'rgba(255,220,160,.55)'; for (let w = 0; w < bh / 11; w++) for (let k = 0; k < bw / 8; k++) if ((i + w * 3 + k * 7) % 5 < 2) x.fillRect(bx + 3 + k * 8, hy - bh + 6 + w * 11, 3, 4); x.fillStyle = '#0d0818'; }
    const road = x.createLinearGradient(0, hy, 0, H); road.addColorStop(0, '#1a1230'); road.addColorStop(1, '#0a0712'); x.fillStyle = road; x.fillRect(0, hy, W, H - hy);
    x.fillStyle = '#17112a'; x.beginPath(); x.moveTo(W * .46, hy); x.lineTo(W * .54, hy); x.lineTo(W * .98, H); x.lineTo(W * .02, H); x.fill();
    x.strokeStyle = 'rgba(255,90,170,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(W * .46, hy); x.lineTo(W * .02, H); x.moveTo(W * .54, hy); x.lineTo(W * .98, H); x.stroke();
    x.strokeStyle = 'rgba(120,230,255,.9)'; x.setLineDash([14, 18]); x.lineDashOffset = -t * 60; x.beginPath(); x.moveTo(W / 2, hy); x.lineTo(W / 2, H); x.stroke(); x.setLineDash([]);
    const palm = (px, py, s, flip) => { x.save(); x.translate(px, py); x.scale(flip ? -s : s, s); x.strokeStyle = '#0b0714'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(14, -70, 8, -130); x.stroke(); x.fillStyle = '#0b0714'; for (let a = -2.4; a <= .6; a += .5) { x.beginPath(); x.moveTo(8, -130); x.quadraticCurveTo(8 + Math.cos(a) * 60, -130 + Math.sin(a) * 60 - 10, 8 + Math.cos(a) * 95, -130 + Math.sin(a) * 95 + 20); x.quadraticCurveTo(8 + Math.cos(a + .25) * 50, -130 + Math.sin(a + .25) * 50, 8, -130); x.fill(); } x.restore(); };
    palm(W * .12, H * .98, 1.05, false); palm(W * .9, H * .98, .9, true);
    x.fillStyle = 'rgba(255,255,255,.95)'; x.font = `900 ${Math.round(H * .13)}px Manrope, system-ui, sans-serif`; x.textAlign = 'center'; x.letterSpacing = '-0.02em';
    x.shadowColor = 'rgba(255,110,190,.8)'; x.shadowBlur = 24; x.fillText('MIDNIGHT RUN', W / 2, H * .25); x.shadowBlur = 0;
    x.font = `600 ${Math.round(H * .045)}px Manrope, system-ui, sans-serif`; x.fillStyle = 'rgba(255,255,255,.82)'; x.letterSpacing = '0.22em'; x.fillText('THE CITY IS YOURS AFTER DARK', W / 2, H * .33);
  }
  function coverLoop() {
    cancelAnimationFrame(coverRaf);
    const c = tiles.map((t) => t.querySelector('canvas')).find(Boolean); if (!c) return;
    const t0 = performance.now();
    const step = (now) => { if (!opened || mode !== 'menu' || document.hidden) { coverRaf = 0; return; } drawCover(c, (now - t0) / 1000); coverRaf = requestAnimationFrame(step); };
    drawCover(c, 0); if (!reduce) coverRaf = requestAnimationFrame(step);
  }

  function select(i, focus = true) { sel = i; tiles.forEach((t, j) => { t.classList.toggle('on', j === i); t.tabIndex = j === i ? 0 : -1; t.setAttribute('aria-selected', j === i ? 'true' : 'false'); }); [...arts.children].forEach((a, j) => a.classList.toggle('on', j === i)); const it = arcade.items[i]; if (hero.dataset.key !== it.key) { hero.dataset.key = it.key; hero.querySelector('.ttl').textContent = it.title; hero.querySelector('.line').textContent = it.line; hero.querySelector('.go span').textContent = it.action; if (!reduce) hero.animate([{ opacity: 0, transform: 'translateX(14px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }); } if (focus) tiles[i].focus({ preventScroll: true }); }
  function choose(key) { if (key === 'game') playGame(); else if (key === 'chess') playChess(); else cinematic(); }
  function onKey(e) {
    if (!opened || mode !== 'menu') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select((sel + 1) % tiles.length); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select((sel - 1 + tiles.length) % tiles.length); }
    else if (e.key === 'Enter' || e.key === ' ') { if (!e.target.closest('button') || e.target.closest('.atile')) { e.preventDefault(); choose(arcade.items[sel].key); } }
  }

  /** Fixed over the TV screen on wide viewports; the whole viewport on phones (a landscape panel is too small to play on). */
  function place() {
    const r = rect?.();
    if (r && !narrow() && r.w >= 420 && r.h >= 240) { Object.assign(root.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }); root.classList.remove('full'); }
    else { root.style.cssText = ''; root.classList.add('full'); }
    game?.resize?.();
  }
  function open(start = 'menu') {
    if (!built) build();
    if (!opened) { opened = true; last = document.activeElement; root.hidden = false; document.body.classList.add('arcade-open'); }
    place();
    requestAnimationFrame(() => root.classList.add('on'));
    if (start === 'game') { sel = keyAt('game'); playGame(); } else if (start === 'chess') { sel = keyAt('chess'); playChess(); } else if (start === 'film') { menu(); cinematic(); } else menu();
    change();
  }
  const keyAt = (k) => arcade.items.findIndex((x) => x.key === k);
  /** Ahead of the first opening (while the console boots): the styles and the covers, so the library arrives finished. */
  function preload() { loadCSS(); for (const it of arcade.items) { new Image().src = it.art + '-800.webp'; if (!narrow()) new Image().src = it.art + '.webp'; } }
  function menu() {
    if (!built) build();
    if (game) { game.destroy(); game = null; }
    mode = 'menu'; stage.hidden = true; menuEl.hidden = false; root.classList.remove('ingame', 'filming', 'inchess');
    select(sel, false); coverLoop();
    setTimeout(() => { if (opened && mode === 'menu') tiles[sel]?.focus({ preventScroll: true }); }, 60);
    change();
  }
  function playGame() {
    mode = 'game'; cancelAnimationFrame(coverRaf); menuEl.hidden = true; stage.hidden = false; root.classList.add('ingame'); root.classList.remove('filming');
    gameHost.innerHTML = ''; const wait = el('p', 'loading', 'Loading Midnight Run…'); gameHost.append(wait);
    import('./game.js').then((m) => {
      if (mode !== 'game') return;
      gameHost.innerHTML = '';
      game = m.createGame(gameHost, { touch, reduce, onExit: () => menu(), onChange: change });
      game.start();
    }).catch(() => { wait.textContent = 'The game could not load. Press Esc to go back.'; });
    change();
  }
  /** Chess (round 8): its own chunk, loaded only when chosen; nothing talks to Lichess before the visitor asks for an online game. */
  function playChess() {
    mode = 'chess'; cancelAnimationFrame(coverRaf); if (game) { game.destroy(); game = null; }
    menuEl.hidden = true; stage.hidden = false; root.classList.add('ingame', 'inchess'); root.classList.remove('filming');
    gameHost.innerHTML = ''; const wait = el('p', 'loading', 'Setting the board…'); gameHost.append(wait);
    import('./chess/index.js').then((m) => { if (mode !== 'chess') return; gameHost.innerHTML = ''; game = m.createChess(gameHost, { touch, reduce, onExit: () => menu(), onLeave: () => close() }); game.start(); })
      .catch(() => { wait.textContent = 'The board could not load. Press Esc to go back.'; });
    change();
  }
  function cinematic() {
    sel = keyAt('film'); mode = 'film'; cancelAnimationFrame(coverRaf); root.classList.add('filming'); // the interface steps aside: the sequence plays on the screen itself
    try { onCinematic?.(); } catch {}
    change();
  }
  /** One step back: a running game pauses, a paused game leaves, the film returns to the menu, the menu closes. Returns false when there was nothing to step back from. */
  function back() {
    if (!opened) return false;
    if (mode === 'game' || mode === 'chess') { if (game && game.back()) return true; menu(); return true; }
    if (mode === 'film') { menu(); return true; }
    close(); return true;
  }
  function close(silent) {
    if (!opened) return;
    opened = false; mode = null; cancelAnimationFrame(coverRaf);
    if (game) { game.destroy(); game = null; }
    root.classList.remove('on', 'ingame', 'filming', 'inchess'); document.body.classList.remove('arcade-open');
    setTimeout(() => { if (!opened) { root.hidden = true; } }, reduce ? 0 : 260);
    if (last && typeof last.focus === 'function' && document.contains(last)) last.focus({ preventScroll: true });
    last = null;
    if (!silent) { try { onClose?.(); } catch {} }
    change();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (mode === 'game') game?.pause?.(); } else if (opened && mode === 'menu') coverLoop(); }); // a hidden tab pauses a running game
  return { open, close, back, menu, preload, isOpen: () => opened, mode: () => mode, place, game: () => game };
}
