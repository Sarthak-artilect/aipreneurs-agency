// SD-003 round 8: what the first frames of a load really show. For each case it records the compositor's own frames
// (CDP screencast) and a per-animation-frame log of the painting's rectangle, its file, the lighting and the overlays.
// URL=<site> OUT=<dir> [ONLY=case,case] node reload-trace.cjs  ->  OUT/<case>/*.jpg, OUT/<case>.mp4 (real time), OUT/trace.json, a summary table
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const { execFileSync } = require('child_process');
const URL_ = process.env.URL, OUT = process.env.OUT, ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const PROBE = () => {
  const L = (window.__trace = []); const t0 = performance.now();
  const step = () => {
    const a = document.getElementById('art'), n = document.getElementById('artNight'), r = document.getElementById('room');
    if (a && r) {
      const b = a.getBoundingClientRect(), op = (e) => e ? +getComputedStyle(e).opacity : null;
      const vis = (sel) => { const e = document.querySelector(sel); if (!e) return 0; const x = e.getBoundingClientRect(); let o = 1; for (let q = e; q && q !== document; q = q.parentElement) o *= +getComputedStyle(q).opacity; return x.width > 0 ? +o.toFixed(2) : 0; };
      L.push({ t: +performance.now().toFixed(0), x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), src: (a.currentSrc || '').split('/').pop(), ready: a.complete && a.naturalWidth > 0, artOp: vis('#art'), night: +(op(n) || 0).toFixed(2), nightReady: !!(n && n.complete && n.naturalWidth), dark: r.classList.contains('dark'), notes: vis('#frames .pinned'), tv: vis('.screen.tv'), pics: vis('#frames .hung'), breath: vis('.breath'), cap: vis('#cap'), scroll: scrollY + r.scrollTop });
    }
    if (performance.now() - t0 < 6000) requestAnimationFrame(step);
  }; requestAnimationFrame(step);
};
const D = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, P = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const SLOW = { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8 * 4, uploadThroughput: 750e3 / 8 };
const cases = [
  ['desk-cold', D, {}], ['desk-reload', D, { warm: 1 }], ['desk-hard', D, { warm: 1, hard: 1 }], ['desk-slow', D, { slow: 1 }], ['desk-dark-reload', D, { warm: 1, dark: 1 }], ['desk-dark-hard', D, { warm: 1, hard: 1, dark: 1 }], ['desk-hash-reload', D, { warm: 1, hash: '#board' }], ['desk-zoomed-reload', D, { warm: 1, zoom: 1 }],
  ['phone-cold', P, {}], ['phone-reload', P, { warm: 1 }], ['phone-hard', P, { warm: 1, hard: 1 }], ['phone-slow', P, { slow: 1 }], ['phone-dark-reload', P, { warm: 1, dark: 1 }],
];
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const all = {};
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const run = async ([name, dev, o]) => {
    if (ONLY.length && !ONLY.includes(name)) return;
    const ctx = await b.newContext(dev), p = await ctx.newPage(), c = await ctx.newCDPSession(p); const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
    const url = URL_ + (o.hash || '');
    if (o.warm) { await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(3000); if (o.dark) { await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(2500); } if (o.zoom) { await p.evaluate(() => window.__sd.frame('tv', .9)); await p.waitForTimeout(500); } }
    await p.addInitScript(PROBE); await c.send('Network.enable'); if (o.slow) await c.send('Network.emulateNetworkConditions', SLOW);
    const fr = []; c.on('Page.screencastFrame', (f) => { fr.push([f.metadata.timestamp, f.data]); c.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
    await c.send('Page.startScreencast', { format: 'jpeg', quality: 70, maxWidth: 960, maxHeight: 844, everyNthFrame: 1 });
    if (o.hard) c.send('Page.reload', { ignoreCache: true }); else if (o.warm) p.reload().catch(() => {}); else p.goto(url).catch(() => {});
    await p.waitForTimeout(o.slow ? 9000 : 4500); await c.send('Page.stopScreencast').catch(() => {});
    const T = await p.evaluate(() => window.__trace || []); all[name] = T;
    const t0 = fr[0]?.[0] || 0; let list = ''; fr.forEach(([t, d], i) => { const f = `${String(i).padStart(3, '0')}-${String(Math.round((t - t0) * 1000)).padStart(5, '0')}.jpg`; fs.writeFileSync(path.join(dir, f), Buffer.from(d, 'base64')); const dur = i + 1 < fr.length ? fr[i + 1][0] - t : .5; list += `file '${dir}/${f}'\nduration ${dur.toFixed(4)}\n`; });
    fs.writeFileSync(path.join(dir, 'list.txt'), list); try { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2', '-pix_fmt', 'yuv420p', path.join(OUT, name + '.mp4')]); } catch (e) { console.log('ffmpeg', String(e).slice(0, 200)); }
    // states: compress the log to the moments something changed
    let last = ''; const ch = T.filter((s) => { const k = JSON.stringify({ ...s, t: 0, cap: 0 }); if (k === last) return false; last = k; return true; });
    const V = T.filter((s) => s.artOp > 0), w = new Set(V.map((s) => s.w + '/' + s.x + '/' + s.y)), bad = V.filter((s) => !s.ready && (s.notes || s.tv || s.pics)).length, src = [...new Set(V.map((s) => s.src).filter(Boolean))], wrong = V.filter((s) => s.dark && s.ready && !s.nightReady).length + (o.dark ? V.filter((s) => !s.dark).length : 0);
    console.log(`${name.padEnd(18)} frames ${String(fr.length).padStart(3)} · painting positions ${w.size} · frames with overlays before the painting ${bad} · files ${src.join(' > ')} · wrong-light frames ${wrong}`);
    if (process.env.V) ch.slice(0, 14).forEach((s) => console.log('   ', JSON.stringify(s)));
    await ctx.close();
  };
  const todo = [...cases]; await Promise.all([0, 1, 2].map(async () => { while (todo.length) await run(todo.shift()); })); // three at a time
  fs.writeFileSync(path.join(OUT, 'trace.json'), JSON.stringify(all)); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})();
