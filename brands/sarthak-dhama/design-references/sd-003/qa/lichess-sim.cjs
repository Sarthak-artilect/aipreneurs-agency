// A stand-in for lichess.org, written from its published API specification, for tests only (never deployed, never reachable from the site).
// Implements: OAuth 2 + PKCE (S256 is really checked), account, event stream, seek (held open = active, closed = cancelled), open challenge + accept + cancel,
// game stream, move (legality and turn enforced), draw, takeback, resign, abort, clocks, token revocation. HTTPS with a throwaway certificate.
const https = require('https'), crypto = require('crypto'), fs = require('fs'), os = require('os'), path = require('path'); const { execFileSync } = require('child_process'); const { Chess } = require('chess.js');
module.exports = async function sim(port = 0) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sim-')); execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', d + '/k', '-out', d + '/c', '-days', '2', '-subj', '/CN=lichess.org'], { stdio: 'ignore' });
  const codes = {}, tokens = {}, ev = {}, seeks = [], ch = {}, games = {}, log = []; let n = 0, refuse = 0;
  const id = () => crypto.randomBytes(6).toString('base64url').replace(/[-_]/g, 'x').slice(0, 8), line = (r, o) => r.write(JSON.stringify(o) + '\n');
  const clocks = (g) => { const t = { ...g.clk }; if (g.moves.length >= 2 && g.status === 'started') t[g.c.turn()] -= Date.now() - g.at; return t; };
  const st = (g) => { const t = clocks(g); return { type: 'gameState', moves: g.moves.join(' '), wtime: Math.round(t.w), btime: Math.round(t.b), winc: g.inc, binc: g.inc, status: g.status, ...(g.winner ? { winner: g.winner } : {}), ...(g.off ? { [g.off + 'draw']: true } : {}), ...(g.moves.length < 2 && g.status === 'started' ? { expiration: { idleMillis: Date.now() - g.at, millisToMove: 30000 } } : {}) }; };
  const cast = (g) => g.streams.forEach((r) => { line(r, st(g)); if (g.status !== 'started') r.end(); });
  const info = (g, u) => ({ fullId: g.id + 'abcd', gameId: g.id, id: g.id, color: g.w === u ? 'white' : 'black', speed: 'rapid', variant: { key: 'standard' }, compat: { bot: false, board: true }, opponent: { username: g.w === u ? g.b : g.w } });
  const tell = (u, m) => (ev[u] || []).forEach((r) => line(r, m));
  function start(w, b, sec, inc, gid = id()) { const g = (games[gid] = { id: gid, w, b, c: new Chess(), moves: [], clk: { w: sec * 1000, b: sec * 1000 }, inc: inc * 1000, at: Date.now(), status: 'started', streams: new Set() }); for (const u of [w, b]) tell(u, { type: 'gameStart', game: info(g, u) }); return g; }
  const end = (g, status, winner) => { g.clk = clocks(g); g.status = status; g.winner = winner; cast(g); for (const u of [g.w, g.b]) tell(u, { type: 'gameFinish', game: info(g, u) }); };
  const srv = https.createServer({ key: fs.readFileSync(d + '/k'), cert: fs.readFileSync(d + '/c') }, (q, r) => {
    let body = ''; q.on('data', (x) => (body += x)); q.on('end', () => {
      const u = new URL(q.url, 'https://lichess.org'), p = u.pathname, f = new URLSearchParams(body), tok = (q.headers.authorization || '').slice(7), me = tokens[tok]; log.push(q.method + ' ' + p);
      const H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Authorization, Content-Type', 'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS' }, js = (o, s = 200) => { r.writeHead(s, { ...H, 'content-type': 'application/json' }); r.end(JSON.stringify(o)); }, open = () => { r.writeHead(200, { ...H, 'content-type': 'application/x-ndjson' }); r.write('\n'); const k = setInterval(() => r.write('\n'), 4000); r.on('close', () => clearInterval(k)); };
      if (q.method === 'OPTIONS') { r.writeHead(204, H); return r.end(); }
      if (p === '/oauth') { if (!u.searchParams.get('user')) { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(`<h1>Simulated consent</h1><p>${u.searchParams.get('scope')}</p>` + ['Asha', 'Ben'].map((x) => `<a id="${x}" href="${u.pathname}${u.search}&user=${x}">Authorize as ${x}</a>`).join(' ') + ` <a id="no" href="${u.searchParams.get('redirect_uri')}?error=access_denied&state=${u.searchParams.get('state')}">Cancel</a>`); } const c = id(); codes[c] = { ch: u.searchParams.get('code_challenge'), ru: u.searchParams.get('redirect_uri'), ci: u.searchParams.get('client_id'), user: u.searchParams.get('user') }; r.writeHead(302, { location: `${u.searchParams.get('redirect_uri')}?code=${c}&state=${u.searchParams.get('state')}` }); return r.end(); }
      if (p === '/api/token' && q.method === 'POST') { const c = codes[f.get('code')]; delete codes[f.get('code')]; if (!c || c.ru !== f.get('redirect_uri') || c.ci !== f.get('client_id') || crypto.createHash('sha256').update(f.get('code_verifier') || '').digest('base64url') !== c.ch) return js({ error: 'invalid_grant' }, 400); const t = 'lio_' + ++n; tokens[t] = c.user; return js({ token_type: 'Bearer', access_token: t, expires_in: 31536000 }); }
      if (p === '/api/challenge/open') { const c = { id: id(), sec: +f.get('clock.limit'), inc: +f.get('clock.increment'), seats: {} }; ch[c.id] = c; return js({ id: c.id, url: 'https://lichess.org/' + c.id }); }
      if (!me) return js({ error: 'No such token' }, 401);
      if (p === '/api/token') { delete tokens[tok]; r.writeHead(204, H); return r.end(); }
      if (p === '/api/account') return js({ id: me.toLowerCase(), username: me });
      if (p === '/api/stream/event') { open(); (ev[me] ||= new Set()).forEach((x) => x.end()); ev[me] = new Set([r]); r.on('close', () => ev[me]?.delete(r)); for (const g of Object.values(games)) if (g.status === 'started' && [g.w, g.b].includes(me)) line(r, { type: 'gameStart', game: info(g, me) }); return; }
      if (p === '/api/board/seek') { const s = { me, t: +f.get('time') * 60, i: +f.get('increment'), r }; if (s.t + 40 * s.i < 480) return js({ error: 'Invalid time control' }, 400); const o = seeks.findIndex((x) => x.me !== me && x.t === s.t && x.i === s.i); open(); if (o >= 0) { const [x] = seeks.splice(o, 1); x.r.end(); r.end(); start(x.me, me, s.t, s.i); } else { seeks.push(s); r.on('close', () => { const k = seeks.indexOf(s); if (k >= 0) seeks.splice(k, 1); }); } return; }
      let m = p.match(/^\/api\/challenge\/(\w+)\/(accept|cancel)$/); if (m) { const c = ch[m[1]]; if (!c) return js({ error: 'Not found' }, 404); if (m[2] === 'cancel') { delete ch[c.id]; return js({ ok: true }); } let col = u.searchParams.get('color') || (c.seats.white ? 'black' : 'white'); c.seats[col] = me; js({ ok: true }); if (c.seats.white && c.seats.black) { delete ch[c.id]; start(c.seats.white, c.seats.black, c.sec, c.inc, c.id); } return; }
      m = p.match(/^\/api\/board\/game\/stream\/(\w+)$/); if (m) { const g = games[m[1]]; if (!g) return js({ error: 'Not found' }, 404); open(); const pl = (x) => ({ id: x.toLowerCase(), name: x, rating: 1500, provisional: true }); line(r, { type: 'gameFull', id: g.id, white: pl(g.w), black: pl(g.b), initialFen: 'startpos', state: st(g) }); if (g.status !== 'started') return r.end(); g.streams.add(r); r.on('close', () => g.streams.delete(r)); return; }
      m = p.match(/^\/api\/board\/game\/(\w+)\/(move|resign|abort|draw|takeback)\/?(\w+)?$/); if (m) {
        const g = games[m[1]], my = g?.w === me ? 'w' : 'b'; if (!g || g.status !== 'started') return js({ error: 'Game over' }, 400);
        if (m[2] === 'resign') { end(g, 'resign', my === 'w' ? 'black' : 'white'); return js({ ok: true }); } if (m[2] === 'abort') { if (g.moves.length > 1) return js({ error: 'Too late' }, 400); end(g, 'aborted'); return js({ ok: true }); }
        if (m[2] === 'draw') { if (m[3] === 'no') g.off = null; else if (g.off && g.off !== my) { g.off = null; end(g, 'draw'); return js({ ok: true }); } else g.off = my; cast(g); return js({ ok: true }); }
        if (refuse > 0) { refuse--; return js({ error: 'Not your turn, or game already over' }, 400); }
        if (g.c.turn() !== my) return js({ error: 'Not your turn' }, 400); const t = clocks(g); try { g.c.move({ from: m[3].slice(0, 2), to: m[3].slice(2, 4), promotion: m[3][4] }); } catch { return js({ error: 'Illegal move' }, 400); }
        g.clk = t; if (g.moves.length >= 2) g.clk[my] += g.inc; g.moves.push(m[3]); g.at = Date.now(); g.off = null; js({ ok: true }); if (g.c.isCheckmate()) end(g, 'mate', my === 'w' ? 'white' : 'black'); else if (g.c.isGameOver()) end(g, g.c.isStalemate() ? 'stalemate' : 'draw'); else cast(g); return;
      }
      js({ error: 'Not found' }, 404);
    });
  });
  await new Promise((r) => srv.listen(port, '127.0.0.1', r));
  return { port: srv.address().port, log, games, seeks, tokens, ch, drop: () => { for (const g of Object.values(games)) g.streams.forEach((r) => r.destroy()); }, refuseNext: () => (refuse = 1), close: () => { srv.closeAllConnections?.(); srv.close(); } };
};
