// The board: 64 squares, sliding pieces. Drag, tap-tap, or arrow keys and Enter. It knows no rules: it asks legal(from) and reports a move.
import { el, html, reduce } from '../lib.js';
const svgs = import.meta.glob('./pieces/*.svg', { query: '?raw', import: 'default', eager: true }); // Cburnett's set (BSD), recoloured
const art = (c, t) => svgs[`./pieces/${c}${t}.svg`];
const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const sq = (f, r) => 'abcdefgh'[f] + (r + 1);

export function createBoard({ legal, onMove }) {
  const root = el('div', 'board'), grid = el('div', 'sqs'), men = el('div', 'men'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Chess board');
  root.append(grid, men);
  let flip = false, pos = {}, pieces = {}, sel = null, dests = [], can = null, drag = null, cur = 'e2', asking = null; // can: the colour that may move now, or null
  const cells = {};
  const xy = (s) => { const f = s.charCodeAt(0) - 97, r = +s[1] - 1; return flip ? [7 - f, r] : [f, 7 - r]; };
  function lay() {
    grid.innerHTML = '';
    for (let i = 0; i < 64; i++) {
      const c = i % 8, w = (i - c) / 8, f = flip ? 7 - c : c, r = flip ? w : 7 - w, s = sq(f, r);
      const b = el('button', 'sq ' + ((f + r) % 2 ? 'l' : 'd')); b.type = 'button'; b.dataset.s = s; b.tabIndex = s === cur ? 0 : -1;
      if (w === 7) b.dataset.f = s[0]; if (c === 0) b.dataset.r = s[1];
      cells[s] = b; grid.append(b);
    }
  }
  const put = (n, s) => { const [x, y] = xy(s); n.style.transform = `translate(${x * 100}%, ${y * 100}%)`; };
  const label = () => { for (const s in cells) { const p = pos[s]; cells[s].setAttribute('aria-label', s + (p ? `, ${p[0] === 'w' ? 'white' : 'black'} ${NAME[p[1]]}` : '') + (dests.some((d) => d.to === s) ? ', can move here' : '')); } };
  /** Show a position ({ e4: 'wp' }). A piece that left one square and appears on another slides there. */
  function set(next, o = {}) {
    if (o.flip != null && o.flip !== flip) { flip = o.flip; lay(); for (const s in pieces) put(pieces[s], s); }
    if (!grid.children.length) lay();
    const gone = [], come = [];
    for (const s in pos) if (next[s] !== pos[s]) gone.push(s); for (const s in next) if (next[s] !== pos[s]) come.push(s);
    const spare = gone.map((s) => { const n = pieces[s]; delete pieces[s]; return { s, n, k: pos[s] }; });
    for (const s of come) {
      let i = spare.findIndex((x) => x.k === next[s]); if (i < 0 && o.last?.[1] === s) i = spare.findIndex((x) => x.s === o.last[0]); // a pawn that became something else still travels
      let n; if (i >= 0) { [{ n }] = spare.splice(i, 1); } else { n = el('div', 'man'); }
      if (n.dataset.k !== next[s]) { n.dataset.k = next[s]; n.innerHTML = art(next[s][0], next[s][1]); }
      n.classList.toggle('jump', !!o.jump || i < 0); if (!n.isConnected) men.append(n); pieces[s] = n; put(n, s);
    }
    for (const x of spare) { x.n.classList.add('taken'); setTimeout(() => x.n.remove(), reduce ? 0 : 180); }
    pos = { ...next }; can = o.can || null;
    if (asking) { asking.remove(); asking = null; }
    if (sel && (!can || pos[sel]?.[0] !== can)) pick(null); else if (sel) pick(sel);
    for (const s in cells) { cells[s].classList.toggle('last', !!o.last?.includes(s)); cells[s].classList.toggle('check', o.check === s); }
    root.classList.toggle('mine', !!can); label();
  }
  function pick(s) {
    sel = s && can && pos[s]?.[0] === can ? s : null; dests = sel ? legal(sel) : [];
    for (const k in cells) { cells[k].classList.toggle('sel', k === sel); const d = dests.some((x) => x.to === k); cells[k].classList.toggle('to', d); cells[k].classList.toggle('hit', d && !!pos[k]); }
    label();
  }
  function go(to) {
    const from = sel, d = dests.filter((x) => x.to === to); if (!d.length) return false;
    if (d.some((x) => x.promotion)) { ask(from, to); return true; }
    pick(null); onMove(from + to); return true;
  }
  /** Which piece the pawn becomes. */
  function ask(from, to) {
    asking?.remove(); const c = pos[from][0]; asking = html('div', 'promo', ''); asking.setAttribute('role', 'dialog'); asking.setAttribute('aria-label', 'Promote to');
    const row = el('div'); for (const t of 'qrbn') { const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', NAME[t]); b.innerHTML = art(c, t); b.onclick = () => { asking.remove(); asking = null; pick(null); onMove(from + to + t); }; row.append(b); }
    asking.append(row); asking.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (e.target === asking) { asking.remove(); asking = null; put(pieces[from], from); pick(null); } });
    root.append(asking); row.firstChild.focus({ preventScroll: true });
  }
  const at = (e) => { const r = grid.getBoundingClientRect(), x = Math.floor((e.clientX - r.x) / r.width * 8), y = Math.floor((e.clientY - r.y) / r.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? null : flip ? sq(7 - x, y) : sq(x, 7 - y); };
  root.addEventListener('pointerdown', (e) => {
    if (asking || (e.button && e.pointerType === 'mouse')) return; e.preventDefault(); const s = at(e); if (!s) return;
    if (sel && s !== sel && go(s)) return;
    const again = s === sel; pick(s); if (!sel) return;
    drag = { s, n: pieces[s], x: e.clientX, y: e.clientY, on: false, again, id: e.pointerId }; root.setPointerCapture(e.pointerId);
  });
  root.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return; drag.on = true; drag.n.classList.add('held'); }
    const r = grid.getBoundingClientRect(), c = r.width / 8; drag.n.style.transform = `translate(${e.clientX - r.x - c / 2}px, ${e.clientY - r.y - c / 2 - (e.pointerType === 'touch' ? c * .55 : 0)}px) scale(${e.pointerType === 'touch' ? 1.35 : 1.12})`;
    const o = at(e); for (const k in cells) cells[k].classList.toggle('over', k === o && dests.some((d) => d.to === k));
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; for (const k in cells) cells[k].classList.remove('over'); d.n.classList.remove('held');
    if (!d.on) { if (d.again) pick(null); return; }
    const to = e.type === 'pointerup' ? at(e) : null; if (to && to !== d.s) { if (pos[d.s] && sel === d.s && go(to)) { d.n.classList.add('jump'); put(d.n, to); return; } } if (pieces[d.s] === d.n) put(d.n, d.s);
  };
  root.addEventListener('pointerup', drop); root.addEventListener('pointercancel', drop);
  grid.addEventListener('click', (e) => { if (e.detail) return; const s = e.target.closest('.sq')?.dataset.s; if (!s || asking) return; if (!(sel && s !== sel && go(s))) pick(s === sel ? null : s); }); // Enter / Space
  grid.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation();
    const [x, y] = xy(cur), nx = Math.min(7, Math.max(0, x + d[0])), ny = Math.min(7, Math.max(0, y + d[1])); cells[cur].tabIndex = -1; cur = flip ? sq(7 - nx, ny) : sq(nx, 7 - ny); cells[cur].tabIndex = 0; cells[cur].focus({ preventScroll: true });
  });
  /** Esc: put down a choice or a picked piece first. */
  const cancel = () => { if (asking) { asking.remove(); asking = null; settle(); pick(null); return true; } if (sel) { pick(null); return true; } return false; };
  /** The server refused a move: every piece back where the position says. */
  const settle = () => { for (const s in pieces) { pieces[s].classList.remove('jump'); put(pieces[s], s); } };
  return { root, set, cancel, settle, flipped: () => flip };
}
