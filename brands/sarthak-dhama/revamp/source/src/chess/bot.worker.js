// The practice opponent: a small alpha-beta search in a worker. Used for Practice only; it is never started while an online game is open.
import { Chess } from 'chess.js';
const V = { p: 100, n: 315, b: 330, r: 500, q: 900, k: 0 };
const mid = (f, r) => 14 - 4 * (Math.abs(f - 3.5) + Math.abs(r - 3.5));
function score(c) { // from the side to move
  let s = 0, n = 0; const b = c.board();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = b[r][f]; if (!p) continue; n++;
    const up = p.color === 'w' ? 7 - r : r; let v = V[p.type];
    if (p.type === 'p') v += up * 5 + (f > 1 && f < 6 ? up * 3 : 0); else if (p.type === 'n' || p.type === 'b') v += mid(f, r) + (up === 0 ? -14 : 0); else if (p.type === 'q') v += mid(f, r) * .3; else if (p.type === 'k') v += n > 14 ? (up === 0 ? 20 : -20 * up) + (f < 3 || f > 5 ? 12 : 0) : mid(f, r);
    s += p.color === c.turn() ? v : -v;
  }
  return s;
}
const order = (ms) => ms.sort((a, b) => (b.captured ? V[b.captured] * 10 - V[b.piece] : 0) + (b.promotion ? 900 : 0) - ((a.captured ? V[a.captured] * 10 - V[a.piece] : 0) + (a.promotion ? 900 : 0)));
let end = 0;
function search(c, d, a, b, ply) {
  if (Date.now() > end) throw 0;
  const ms = c.moves({ verbose: true });
  if (!ms.length) return c.inCheck() ? -99999 + ply : 0;
  if (d <= 0) { const s = score(c); if (s >= b || d < -3) return s; if (s > a) a = s; let best = s; for (const m of order(ms.filter((x) => x.captured))) { c.move(m); let v; try { v = -search(c, d - 1, -b, -a, ply + 1); } finally { c.undo(); } if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best; }
  if (c.isInsufficientMaterial() || c.isThreefoldRepetition()) return 0;
  let best = -1e9;
  for (const m of order(ms)) { c.move(m); let v; try { v = -search(c, d - 1, -b, -a, ply + 1); } finally { c.undo(); } if (v > best) best = v; if (v > a) a = v; if (a >= b) break; }
  return best;
}
onmessage = ({ data }) => {
  const c = new Chess(); for (const m of data.moves) c.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
  end = Date.now() + 900; let list = order(c.moves({ verbose: true })).map((m) => ({ m, v: 0 }));
  try { for (let d = 1; d <= 3; d++) { const next = []; for (const { m } of list) { c.move(m); try { next.push({ m, v: -search(c, d - 1, -1e9, 1e9, 1) }); } finally { c.undo(); } } list = next.sort((x, y) => y.v - x.v); } } catch (e) { if (e !== 0) throw e; }
  const good = list.filter((x) => x.v >= list[0].v - 18).slice(0, 4), p = good[Math.floor(Math.random() * good.length)].m;
  postMessage({ id: data.id, uci: p.from + p.to + (p.promotion || '') });
};
