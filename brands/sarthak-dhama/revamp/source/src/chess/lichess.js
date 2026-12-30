// Real opponents, through Lichess's own API (lichess.org/api): sign-in with OAuth 2 + PKCE (no client secret exists, none is shipped), the Board API for seeks,
// moves and clocks. Everything runs between the visitor's browser and lichess.org under the visitor's own account; this site has no server and sees nothing.
// The key Lichess gives back stays in this tab (sessionStorage) and is revoked by "Sign out". Casual games only; Board API rules: rapid or slower for public seeks, no engine help.
const HOST = 'https://lichess.org', CLIENT = 'sarthak-dhama-portfolio', SCOPE = 'board:play challenge:write';
const KEY = 'sd-lichess', PKCE = 'sd-lichess-pkce';
const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch {} } };
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const rand = (n) => b64(crypto.getRandomValues(new Uint8Array(n)));
const redirect = () => location.origin + '/';
export const sleep = (ms, signal) => new Promise((r) => { const t = setTimeout(r, ms); signal?.addEventListener('abort', () => { clearTimeout(t); r(); }, { once: true }); });

export class ApiError extends Error { constructor(status, msg) { super(msg || 'HTTP ' + status); this.status = status; } }
let token = store.get(KEY), pausedUntil = 0, queue = Promise.resolve();
export const signedIn = () => !!token;

async function call(path, { method = 'GET', form, signal, auth = true } = {}) {
  if (Date.now() < pausedUntil) throw new ApiError(429, 'Lichess asked for a short pause.');
  const r = await fetch(HOST + path, { method, signal, headers: auth && token ? { Authorization: 'Bearer ' + token } : {}, body: form ? new URLSearchParams(form) : undefined });
  if (r.status === 429) pausedUntil = Date.now() + 60000; // their rule: wait a full minute
  if (r.status === 401 && auth) { token = null; store.set(KEY, null); }
  if (!r.ok) { let m = ''; try { m = (await r.json()).error; } catch {} throw new ApiError(r.status, typeof m === 'string' ? m : ''); }
  return r;
}
/** Commands go one at a time, as Lichess asks. */
const post = (path, form) => { const p = queue.then(() => call(path, { method: 'POST', form })).then((r) => r.json().catch(() => ({}))); queue = p.catch(() => {}); return p; };

// ----- Sign-in -----
export async function signIn() {
  const verifier = rand(48), state = rand(12);
  store.set(PKCE, JSON.stringify({ verifier, state }));
  const challenge = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  location.assign(HOST + '/oauth?' + new URLSearchParams({ response_type: 'code', client_id: CLIENT, redirect_uri: redirect(), code_challenge_method: 'S256', code_challenge: challenge, scope: SCOPE, state }));
}
/** The answer from the sign-in page (main.js put it aside). Only accepted for a sign-in this tab started. */
export async function finishSignIn(answer) {
  let saved = null; try { saved = JSON.parse(store.get(PKCE)); } catch {} store.set(PKCE, null);
  if (!saved || answer.state !== saved.state) throw new ApiError(0, 'That sign-in was not started here. Please try again.');
  if (answer.error || !answer.code) throw new ApiError(0, 'Sign-in was cancelled.');
  let r; try { r = await call('/api/token', { method: 'POST', auth: false, form: { grant_type: 'authorization_code', code: answer.code, code_verifier: saved.verifier, redirect_uri: redirect(), client_id: CLIENT } }); } catch (e) { if (e?.status >= 400 && e.status < 429) throw new ApiError(0, 'Lichess did not accept that sign-in. Please try again.'); throw e; }
  token = (await r.json()).access_token; store.set(KEY, token);
}
export async function signOut() { try { await call('/api/token', { method: 'DELETE' }); } catch {} token = null; store.set(KEY, null); }
export const account = async () => (await call('/api/account')).json();

// ----- Streams (newline-delimited JSON; Lichess sends an empty line every few seconds, so silence means the line is dead) -----
async function stream(path, onMsg, signal, opts = {}) {
  const ctl = new AbortController(), stop = () => ctl.abort(); if (signal.aborted) return; signal.addEventListener('abort', stop, { once: true });
  let dog = 0; const pet = () => { clearTimeout(dog); if (!opts.quiet) dog = setTimeout(stop, 25000); };
  try {
    pet(); const r = await call(path, { ...opts, signal: ctl.signal }); opts.onOpen?.();
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
    for (;;) { const { done, value } = await rd.read(); if (done) break; pet(); buf += dec.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop(); for (const l of lines) if (l.trim()) onMsg(JSON.parse(l)); }
    if (buf.trim()) onMsg(JSON.parse(buf));
  } finally { clearTimeout(dog); signal.removeEventListener('abort', stop); }
}
/** Keep a stream alive: reconnect with growing pauses until it is stopped or `over()` says the reason for it is gone. */
async function keep(path, onMsg, signal, { onLink, over = () => false } = {}) {
  let wait = 800;
  while (!signal.aborted && !over()) {
    try { await stream(path, (m) => { wait = 800; onMsg(m); }, signal, { onOpen: () => onLink?.(true) }); }
    catch (e) { if (signal.aborted) return; if (e.status === 401 || e.status === 404) throw e; if (e.status === 429) wait = 61000; }
    if (signal.aborted || over()) return;
    onLink?.(false); await sleep(wait, signal); wait = Math.min(wait * 1.8, 15000);
  }
}
export const events = (onMsg, signal, onLink) => keep('/api/stream/event', onMsg, signal, { onLink });
export const follow = (id, onMsg, signal, o) => keep('/api/board/game/stream/' + id, onMsg, signal, o);

// ----- Finding a game -----
/** A public seek. It lives exactly as long as this request: aborting it takes the seek down. Resolves when Lichess closes it (matched or expired). */
export const seek = ({ time, inc }, signal) => stream('/api/board/seek', () => {}, signal, { method: 'POST', form: { rated: 'false', time, increment: inc, variant: 'standard', color: 'random' }, quiet: true });
/** A link for a friend: an open challenge with me already seated. The friend needs no account. */
export async function invite({ time, inc }) {
  const c = await post('/api/challenge/open', { rated: 'false', 'clock.limit': time * 60, 'clock.increment': inc, variant: 'standard', name: 'A game from Sarthak\'s room', expiresAt: Date.now() + 3600000 });
  await post(`/api/challenge/${c.id}/accept?color=${Math.random() < .5 ? 'white' : 'black'}`);
  return { id: c.id, url: `${HOST}/${c.id}` };
}
export const cancelInvite = (id) => post(`/api/challenge/${id}/cancel`).catch(() => {});

// ----- In a game -----
const g = (id, what) => post(`/api/board/game/${id}/${what}`);
export const move = (id, uci) => g(id, 'move/' + uci);
export const resign = (id) => g(id, 'resign');
export const abort = (id) => g(id, 'abort');
export const draw = (id, yes) => g(id, 'draw/' + (yes ? 'yes' : 'no'));
export const takeback = (id, yes) => g(id, 'takeback/' + (yes ? 'yes' : 'no'));
export const claimWin = (id) => g(id, 'claim-victory');
export const SITE = HOST;
