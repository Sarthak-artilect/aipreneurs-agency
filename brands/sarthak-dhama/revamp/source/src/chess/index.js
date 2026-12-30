// Chess in After Hours (round 8). Play Online and Play a Friend are real games on Lichess against real people (lichess.js); Practice is this page's own small
// computer opponent (bot.worker.js) and says so. The rules come from chess.js; the position always follows the server in an online game.
import { Chess } from 'chess.js';
import { el, html, copyText } from '../lib.js';
import { createBoard } from './board.js';
import * as li from './lichess.js';
import './chess.css';

const TIMES = [{ time: 10, inc: 0 }, { time: 15, inc: 10 }, { time: 30, inc: 0 }]; // rapid and classical: what Lichess allows for public seeks through its Board API
const tc = (t) => `${t.time}+${t.inc}`;
const LAST = 'sd-chess-game';
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const other = (c) => (c === 'w' ? 'b' : 'w'), word = (c) => (c === 'w' ? 'White' : 'Black');
const clockText = (ms) => { ms = Math.max(0, ms); const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : s < 20 ? `${m}:${x}.${Math.floor(ms / 100) % 10}` : `${m}:${x}`; };

export function createChess(host, { touch, onExit, onLeave }) {
  const root = el('div', 'chess'); host.append(root);
  let view = '', dead = false, me = null, time = TIMES[0], running = []; // running: my unfinished games on Lichess
  let evCtl = null, seekCtl = null, gameCtl = null, inviteId = null, known = new Set(), linkUp = true;
  let G = null, board = null, ui = {}, tick = 0, worker = null; // G: the game on the board

  const show = (name, node) => { view = name; root.dataset.view = name; root.innerHTML = ''; root.append(node); board = null; };
  const button = (label, cls, fn) => { const b = el('button', cls, label); b.type = 'button'; b.onclick = fn; return b; };
  const back = () => button(touch ? '‹ Console' : 'Esc · Console', 'cback', () => { if (!api.back()) onExit(); });

  // ----- The start -----
  function lobby(note) {
    stopSearch(); G = null; clearInterval(tick);
    const n = el('div', 'lobby'), box = el('div', 'panel');
    box.append(html('div', 'top', '<h2>Chess</h2>' + (note ? `<p class="note" role="status">${esc(note)}</p>` : '<p>Pick a clock, then an opponent.</p>')));
    const times = el('div', 'times'); times.setAttribute('role', 'radiogroup'); times.setAttribute('aria-label', 'Minutes each, plus seconds per move');
    TIMES.forEach((t) => { const b = button(tc(t), '', () => { time = t; paint(); }); b.setAttribute('role', 'radio'); times.append(b); });
    const paint = () => [...times.children].forEach((b, i) => b.setAttribute('aria-checked', TIMES[i] === time)); paint();
    const ways = el('div', 'ways');
    const way = (title, line, fn, cls = '') => { const b = html('button', 'way ' + cls, `<b>${title}</b><small>${line}</small>`); b.type = 'button'; b.onclick = fn; ways.append(b); return b; };
    for (const g of running.slice(0, 1)) way('Back to your game', `Against ${esc(g.opponent?.username || 'your opponent')}. The clock is running.`, () => online(g.gameId, g.color), 'main');
    way('Play Online', 'A real person, matched by Lichess', () => need(findOpponent), running.length ? '' : 'main');
    way('Play a Friend', 'Send a link. They need no account', () => need(friend, true));
    way('Practice', 'Against the computer, on this page', practice);
    box.append(times, ways, html('p', 'fine', me ? `Signed in to Lichess as <b>${esc(me.username)}</b>. <button type="button" class="out">Sign out</button>` : 'Online games run on <a href="https://lichess.org" target="_blank" rel="noopener">Lichess</a>, a free chess server. <a href="/licenses.txt" target="_blank" rel="noopener">Credits</a>'));
    const out = box.querySelector('.out'); if (out) out.onclick = async () => { out.disabled = true; endEvents(); await li.signOut(); me = null; running = []; if (view === 'lobby') lobby('Signed out of Lichess.'); };
    n.append(box, back()); show('lobby', n); ways.querySelector('.main')?.focus({ preventScroll: true });
  }

  // ----- Signing in: the visitor's own Lichess account, on Lichess's own page -----
  async function need(then, withFriend) {
    if (li.signedIn()) { if (me || await hello()) then(); return; }
    const n = el('div', 'lobby'), box = html('div', 'panel', withFriend
      ? '<div class="top"><h2>Play a friend</h2><p>Lichess hosts the game and keeps the clock. Sign in there once, or make a free account, then send your friend the link. They need no account.</p></div>'
      : '<div class="top"><h2>Play real people</h2><p>Lichess finds your opponent and keeps the clock. Sign in there once, or make a free account, and you come straight back to this board.</p></div>');
    const go = button('Continue to Lichess', 'cta', async () => { go.disabled = true; go.textContent = 'Opening Lichess…'; try { await li.signIn(); } catch { go.disabled = false; go.textContent = 'Continue to Lichess'; } });
    const acts = el('div', 'acts'); acts.append(go, button('Not now', 'quiet', () => lobby()));
    box.append(acts, html('p', 'fine', 'This page may only play games and send invitations for you. Nothing is stored after you close the tab. Prefer their site? <a href="https://lichess.org" target="_blank" rel="noopener">Play on lichess.org</a>'));
    n.append(box, back()); show('signin', n); go.focus({ preventScroll: true });
  }
  const why = (e) => (e?.status === 429 ? 'Lichess asked for a short pause. Try again in a minute.' : e?.status === 401 ? 'The Lichess sign-in has ended. Please sign in again.' : e?.message && e.status !== undefined && e.message[0] !== 'H' ? e.message : 'Lichess could not be reached. Check your connection and try again.');
  async function hello() {
    try { me = await li.account(); beginEvents(); await li.sleep(700); return !dead; } catch (e) { if (!dead) lobby(why(e)); return false; }
  }

  // ----- Lichess tells this page when a game of mine starts or ends -----
  function beginEvents() {
    if (evCtl) return; evCtl = new AbortController();
    li.events((m) => {
      if (dead) return; const g = m.game;
      if (m.type === 'gameStart' && g?.compat?.board !== false && g.speed !== 'correspondence' && (g.variant?.key || 'standard') === 'standard') {
        const fresh = !known.has(g.gameId); known.add(g.gameId); running = running.filter((x) => x.gameId !== g.gameId).concat(g);
        if (fresh && (view === 'seek' || (view === 'friend' && g.gameId === inviteId))) { inviteId = null; stopSearch(); online(g.gameId, g.color); } else if (view === 'lobby') lobby();
      }
      if (m.type === 'gameFinish') { running = running.filter((x) => x.gameId !== g?.gameId); if (view === 'lobby') lobby(); }
    }, evCtl.signal).catch(() => { evCtl = null; if (!dead && ['seek', 'friend'].includes(view)) lobby('The Lichess sign-in has ended. Please sign in again.'); });
  }
  const endEvents = () => { evCtl?.abort(); evCtl = null; };
  function stopSearch() { seekCtl?.abort(); seekCtl = null; if (inviteId) { li.cancelInvite(inviteId); inviteId = null; } }

  async function findOpponent() {
    if (running.length) { lobby('Finish the game you have open first.'); return; }
    const n = el('div', 'lobby'), box = html('div', 'panel wait', `<div class="top"><i class="seeker" aria-hidden="true"></i><h2>Finding an opponent</h2><p role="status">${tc(time)}, casual. <span class="since">0:00</span></p></div>`);
    box.append(button('Cancel', 'quiet', () => lobby())); n.append(box, back()); show('seek', n);
    const t0 = Date.now(), since = box.querySelector('.since'), ctl = (seekCtl = new AbortController());
    clearInterval(tick); tick = setInterval(() => { since.textContent = `${Math.floor((Date.now() - t0) / 60000)}:${String(Math.floor((Date.now() - t0) / 1000) % 60).padStart(2, '0')}`; }, 500);
    try {
      while (!ctl.signal.aborted && Date.now() - t0 < 5 * 60000) { const t = Date.now(); await li.seek(time, ctl.signal); await li.sleep(Math.max(2500, 6000 - (Date.now() - t)), ctl.signal); } // matched: the event above opens the game; expired: ask again
      if (!ctl.signal.aborted) lobby('No one took this game yet. Try again, or another clock.');
    } catch (e) { if (!ctl.signal.aborted && !dead) lobby(why(e)); }
  }
  async function friend() {
    if (running.length) { lobby('Finish the game you have open first.'); return; }
    const n = el('div', 'lobby'), box = html('div', 'panel wait', `<div class="top"><h2>Play a friend</h2><p role="status">Making your link…</p></div>`), st = box.querySelector('[role=status]');
    n.append(box, back()); show('friend', n);
    try {
      const v = await li.invite(time); if (view !== 'friend' || !box.isConnected) { li.cancelInvite(v.id); return; } inviteId = v.id; known.delete(v.id);
      st.textContent = `Send this link. The game opens here when they join. ${tc(time)}, casual.`;
      const row = el('div', 'link'), inp = el('input'); inp.readOnly = true; inp.value = v.url; inp.setAttribute('aria-label', 'Invitation link'); inp.onfocus = () => inp.select();
      const cp = button('Copy link', 'cta', async () => { cp.textContent = (await copyText(v.url)) ? 'Copied' : 'Select and copy'; setTimeout(() => (cp.textContent = 'Copy link'), 1800); }); row.append(inp, cp); box.append(row);
      const acts = el('div', 'acts'); if (navigator.share && touch) acts.append(button('Share', 'quiet', () => navigator.share({ url: v.url, title: 'A game of chess' }).catch(() => {}))); acts.append(button('Cancel', 'quiet', () => lobby())); box.append(acts);
      box.append(html('p', 'fine', 'Your friend plays on lichess.org, with or without an account. The link lasts an hour.'));
    } catch (e) { if (view === 'friend') lobby(why(e)); }
  }

  // ----- The table: the board, the two players, the clocks, the moves -----
  function table(kind, color) {
    clearInterval(tick);
    G = { kind, id: null, color, chess: new Chess(), moves: [], status: 'started', winner: null, names: { w: '', b: '' }, clock: null, at: 0, gone: 0, wait: 0, over: false, pending: null, offer: {}, note: '' };
    const n = el('div', 'table');
    ui = { top: el('div', 'seat'), bot: el('div', 'seat mine'), side: el('div', 'side'), moves: el('div', 'moves'), msg: el('div', 'msg'), acts: el('div', 'acts'), slot: el('div', 'slot') };
    ui.msg.setAttribute('role', 'status'); ui.msg.setAttribute('aria-live', 'polite');
    board = null; const b = createBoard({ legal: (s) => G.chess.moves({ square: s, verbose: true }).map((m) => ({ to: m.to, promotion: m.promotion })), onMove: play });
    ui.slot.append(b.root); ui.side.append(ui.top, ui.moves, ui.msg, ui.acts, ui.bot); n.append(ui.slot, ui.side, back()); show(kind, n); board = b;
    tick = setInterval(clocks, 100); draw(true);
  }
  const live = () => G && G.kind === 'online' && !G.over;
  function draw(jump) {
    if (!board) return; const c = G.chess, pos = {}; for (const r of c.board()) for (const p of r) if (p) pos[p.square] = p.color + p.type;
    const l = G.moves[G.moves.length - 1], turn = c.turn(); let check = null; if (c.inCheck()) for (const s in pos) if (pos[s] === turn + 'k') check = s;
    board.set(pos, { last: l && [l.slice(0, 2), l.slice(2, 4)], check, can: !G.over && turn === G.color ? G.color : null, flip: G.color === 'b', jump });
    const top = other(G.color); for (const [n, k] of [[ui.top, top], [ui.bot, G.color]]) { n.innerHTML = `<i class="pc ${k}"></i><span class="nm">${esc(G.names[k])}</span><b class="ck"></b>`; n.classList.toggle('turn', !G.over && turn === k); }
    const san = c.history(); ui.moves.innerHTML = san.map((m, i) => (i % 2 ? '' : `<em>${i / 2 + 1}</em>`) + `<span${i === san.length - 1 ? ' class="on"' : ''}>${m}</span>`).join(''); ui.moves.scrollTop = 1e6; ui.moves.scrollLeft = 1e6;
    message(); actions(); clocks();
  }
  function clocks() {
    if (!G || !board) return;
    if (G.kind !== 'online') return;
    const spent = !G.over && G.clock && G.moves.length >= 2 && !G.pending ? Date.now() - G.at : 0, turn = G.chess.turn();
    for (const [n, k] of [[ui.top, other(G.color)], [ui.bot, G.color]]) { const c = n.querySelector('.ck'); if (!c || !G.clock) continue; const ms = G.clock[k] - (k === turn ? spent : 0); c.textContent = clockText(ms); c.classList.toggle('low', ms < 20000 && !G.over); }
    if (G.gone || G.wait) message();
  }
  function message() {
    const c = G.chess, turn = c.turn(); let t = '';
    if (G.over) t = G.result; else if (G.note) t = G.note;
    else if (G.kind === 'online' && !linkUp) t = 'Connection lost. Reconnecting…';
    else if (G.gone) { const s = Math.ceil((G.gone - Date.now()) / 1000); t = s > 0 ? `Your opponent left. You can claim the win in ${s} s.` : 'Your opponent left. You can claim the win.'; if (s <= 0 && !ui.acts.querySelector('.claim')) actions(); }
    else if (G.wait && G.moves.length < 2) { const s = Math.max(0, Math.ceil((G.wait - Date.now()) / 1000)); t = turn === G.color ? `Your first move: ${s} s, or the game is called off.` : `Waiting for their first move: ${s} s.`; }
    else if (G.offer.draw) t = 'Your opponent offers a draw.'; else if (G.offer.back) t = 'Your opponent asks to take a move back.'; else if (G.offer.mine) t = 'Draw offered.';
    else t = turn === G.color ? (c.inCheck() ? 'You are in check.' : 'Your move.') : G.kind === 'practice' ? 'The computer is thinking.' : 'Their move.';
    if (ui.msg.textContent !== t) ui.msg.textContent = t;
  }
  function actions() {
    const a = ui.acts; a.innerHTML = ''; const add = (l, cls, fn) => { const b = button(l, cls, async () => { b.disabled = true; try { await fn(); } catch (e) { flash(why(e)); } b.disabled = false; }); a.append(b); };
    if (G.over) { add('New game', 'cta', () => (G.kind === 'practice' ? practice() : lobby())); if (G.id) { const l = el('a', 'quiet', 'See it on Lichess'); l.href = `${li.SITE}/${G.id}`; l.target = '_blank'; l.rel = 'noopener'; a.append(l); } return; }
    if (G.kind === 'practice') { add('Take back', 'quiet', undo); add('Start again', 'quiet', practice); return; }
    if (G.gone && G.gone <= Date.now()) add('Claim the win', 'cta claim', () => li.claimWin(G.id));
    if (G.offer.draw) { add('Accept draw', 'cta', () => li.draw(G.id, true)); add('Decline', 'quiet', () => li.draw(G.id, false)); return; }
    if (G.offer.back) { add('Allow', 'cta', () => li.takeback(G.id, true)); add('Decline', 'quiet', () => li.takeback(G.id, false)); return; }
    if (G.moves.length < 2) add('Call it off', 'quiet', () => li.abort(G.id)); else { if (!G.offer.mine) add('Offer draw', 'quiet', () => li.draw(G.id, true)); add('Resign', 'quiet', () => sheet()); }
  }
  let noteT = 0; const flash = (t) => { if (!G) return; G.note = t; message(); clearTimeout(noteT); noteT = setTimeout(() => { if (G) { G.note = ''; if (board) message(); } }, 3500); };
  const load = (ucis) => { const c = new Chess(); for (const u of ucis) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); return c; };
  /** Lichess may write castling as king-takes-rook; the board and chess.js want where the king lands. */
  function normal(ucis) {
    const c = new Chess(); return ucis.map((u) => { let to = u.slice(2, 4); const f = u.slice(0, 2), k = c.get(f), r = c.get(to); if (k?.type === 'k' && r?.type === 'r' && r.color === k.color) to = (to[0] > f[0] ? 'g' : 'c') + f[1]; c.move({ from: f, to, promotion: u[4] }); return f + to + (u[4] || ''); });
  }
  function finish(result) { G.over = true; G.result = result; G.note = ''; ui.sheet?.remove(); root.dataset.over = '1'; }
  /** How a finished game reads. */
  function verdict(status, winner) {
    const won = winner && winner === G.color, w = winner ? (won ? 'You won' : 'You lost') : '';
    return { mate: `Checkmate. ${w}.`, resign: won ? 'They resigned. You won.' : 'You resigned.', timeout: won ? 'They left. You won.' : 'You left the game.', outoftime: winner ? (won ? 'They ran out of time. You won.' : 'You ran out of time.') : 'Out of time. A draw.', stalemate: 'Stalemate. A draw.', draw: 'A draw.', aborted: 'The game was called off.', noStart: 'The game never started.', insufficientMaterialClaim: 'Not enough pieces to win. A draw.' }[status] || (w ? w + '.' : 'Game over.');
  }

  // ----- An online game: whatever Lichess says is the position -----
  function online(id, color) {
    known.add(id); gameCtl?.abort(); gameCtl = new AbortController(); stopBot(); delete root.dataset.over;
    table('online', color?.[0] === 'b' ? 'b' : 'w'); G.id = id; G.names = { w: '', b: '' }; G.names[G.color] = me?.username || 'You'; linkUp = true;
    try { sessionStorage.setItem(LAST, id); } catch {}
    const mine = G, state = (s) => {
      if (G !== mine) return; const ucis = normal(s.moves ? s.moves.split(' ') : []), fresh = ucis.join() !== G.moves.join();
      if (fresh || G.pending) { G.moves = ucis; G.chess = load(ucis); G.pending = null; }
      G.clock = { w: s.wtime, b: s.btime }; G.at = Date.now(); const f = G.color === 'w' ? 'w' : 'b', o = other(f); G.offer = { draw: !!s[o + 'draw'], back: !!s[o + 'takeback'], mine: !!s[f + 'draw'] }; G.gone = 0;
      G.wait = s.expiration ? Date.now() + s.expiration.millisToMove - s.expiration.idleMillis : 0;
      if (!['created', 'started'].includes(s.status)) { finish(verdict(s.status, s.winner?.[0])); running = running.filter((x) => x.gameId !== id); }
      if (fresh) board.settle(); draw();
    };
    const who = (p) => (p.aiLevel ? `Computer, level ${p.aiLevel}` : p.name ? `${p.title ? p.title + ' ' : ''}${p.name}${p.rating ? ` (${p.rating}${p.provisional ? '?' : ''})` : ''}` : 'Guest');
    li.follow(id, (m) => {
      if (G !== mine) return;
      if (m.type === 'gameFull') { if (me && m.white?.id === me.id) G.color = 'w'; else if (me && m.black?.id === me.id) G.color = 'b'; G.names = { w: who(m.white || {}), b: who(m.black || {}) }; state(m.state); }
      else if (m.type === 'gameState') state(m); else if (m.type === 'opponentGone') { G.gone = m.gone && m.claimWinInSeconds != null ? Date.now() + m.claimWinInSeconds * 1000 : 0; message(); actions(); }
    }, gameCtl.signal, { over: () => G !== mine || mine.over, onLink: (up) => { linkUp = up; if (G === mine && board) message(); } }).catch((e) => { if (G === mine && !dead) lobby(why(e)); });
  }
  async function play(uci) {
    const g = G; if (!g || g.over || g.chess.turn() !== g.color) return;
    try { g.chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }); } catch { board.settle(); return; }
    if (g.clock) { const c = other(g.chess.turn()); if (g.moves.length >= 2) g.clock[c] -= Date.now() - g.at; g.at = Date.now(); }
    g.moves = [...g.moves, uci];
    if (g.kind === 'practice') { ended(); draw(); if (!g.over) think(); return; }
    g.pending = uci; draw();
    for (let i = 0; ; i++) {
      try { await li.move(g.id, uci); return; } catch (e) {
        if (G !== g || g.over || g.pending !== uci) return; // the stream already moved on: it arrived
        if (e.status === undefined && i < 3) { await li.sleep(900 * (i + 1)); if (G !== g || g.pending !== uci) return; continue; } // the network dropped it: the same move again is safe, Lichess takes it once
        g.moves = g.moves.slice(0, -1); g.chess = load(g.moves); g.pending = null; draw(true); board.settle(); flash(e.status === 429 ? why(e) : 'Lichess did not take that move.'); return;
      }
    }
  }

  // ----- Practice: the computer, and it says so -----
  function practice() {
    stopSearch(); gameCtl?.abort(); delete root.dataset.over; const c = Math.random() < .5 ? 'w' : 'b';
    table('practice', c); G.names = { [c]: 'You', [other(c)]: 'Computer (practice)' }; draw(true); if (c === 'b') think();
  }
  let ask = 0; function think() {
    if (!worker) worker = new Worker(new URL('./bot.worker.js', import.meta.url), { type: 'module' });
    const g = G, id = ++ask, t0 = Date.now();
    worker.onmessage = async ({ data }) => { if (data.id !== ask || G !== g) return; await li.sleep(Math.max(0, 550 - (Date.now() - t0))); if (data.id !== ask || G !== g || g.over) return; g.chess.move({ from: data.uci.slice(0, 2), to: data.uci.slice(2, 4), promotion: data.uci[4] }); g.moves = [...g.moves, data.uci]; ended(); draw(); };
    worker.postMessage({ id, moves: g.moves });
  }
  function ended() { const c = G.chess; if (!c.isGameOver()) return; if (c.isCheckmate()) finish(verdict('mate', other(c.turn()))); else finish(c.isStalemate() ? 'Stalemate. A draw.' : c.isThreefoldRepetition() ? 'The same position three times. A draw.' : c.isInsufficientMaterial() ? 'Not enough pieces to win. A draw.' : 'A draw.'); }
  function undo() { ask++; let m = G.moves.slice(0, -1); if (load(m).turn() !== G.color) m = m.slice(0, -1); if (!m.length && G.color === 'b') return; G.moves = m; G.chess = load(m); draw(); if (G.chess.turn() !== G.color) think(); }
  const stopBot = () => { ask++; worker?.terminate(); worker = null; };

  // ----- Leaving a running game is a choice, never an accident -----
  function sheet(leaving) {
    ui.sheet?.remove(); const s = html('div', 'sheet', `<div><h3>${leaving ? 'Leave this game?' : 'Resign this game?'}</h3><p>${leaving ? 'It keeps running on Lichess, and so does your clock. You can come back to it from this screen.' : 'Your opponent wins and the game ends.'}</p></div>`), a = el('div', 'acts'); s.setAttribute('role', 'alertdialog'); s.setAttribute('aria-label', leaving ? 'Leave this game?' : 'Resign this game?');
    const keepOn = button('Keep playing', 'cta', () => { s.remove(); ui.sheet = null; }); a.append(keepOn, button('Resign', 'quiet', async () => { s.remove(); ui.sheet = null; const early = G.moves.length < 2; try { await (early ? li.abort(G.id) : li.resign(G.id)); } catch (e) { flash(why(e)); } }));
    if (leaving) a.append(button('Leave it running', 'quiet', () => { gameCtl?.abort(); G = null; lobby(); }));
    s.firstChild.append(a); root.append(s); ui.sheet = s; keepOn.focus({ preventScroll: true });
  }
  const warn = (e) => { if (live()) { e.preventDefault(); e.returnValue = ''; } }; addEventListener('beforeunload', warn);
  root.addEventListener('keydown', (e) => { if (e.key !== 'Escape') e.stopPropagation(); }); // the room's own keys stay out of a game

  const api = {
    async start() {
      const answer = window.__sdAuth; delete window.__sdAuth;
      if (answer) { show('load', html('p', 'loading', 'Signing in to Lichess…')); try { await li.finishSignIn(answer); } catch (e) { if (!dead) lobby(why(e)); return; } }
      if (!li.signedIn()) { lobby(); return; }
      if (!answer) show('load', html('p', 'loading', 'Connecting to Lichess…'));
      if (!(await hello()) || dead) return;
      let last = null; try { last = sessionStorage.getItem(LAST); } catch {} const g = running.find((x) => x.gameId === last); if (g) online(g.gameId, g.color); else lobby(); // a reload in the middle of a game returns to it
    },
    /** One step back. True when it was used up here. */
    back() {
      if (ui.sheet?.isConnected) { ui.sheet.remove(); ui.sheet = null; return true; }
      if (board?.cancel()) return true;
      if (live()) { sheet(true); return true; }
      if (view !== 'lobby' && view !== 'load') { stopBot(); gameCtl?.abort(); lobby(); return true; }
      return false;
    },
    destroy() { dead = true; clearInterval(tick); stopSearch(); endEvents(); gameCtl?.abort(); stopBot(); removeEventListener('beforeunload', warn); root.remove(); },
    resize() {}, state: () => ({ view, id: G?.id, color: G?.color, moves: G?.moves, fen: G?.chess.fen(), over: G?.over, result: G?.result, clock: G?.clock, linkUp }),
  };
  return api;
}
