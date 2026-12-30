// SD-003 round 8, after review pass 10: what the compositor DREW on a reload, not what the page reported (reload-trace.cjs reads the DOM and missed this).
// Six reloads per case; every screencast frame is saved. pixel-load.py then judges the pixels. URL=<site> OUT=<dir> node pixel-load.cjs && python3 pixel-load.py <dir>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const URL_ = process.env.URL, OUT = process.env.OUT, N = +(process.env.N || 6);
const D = { viewport: { width: 1440, height: 900 } }, P = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const CASES = [['desk-day', D], ['desk-dark', D, { dark: 1 }], ['phone-day', P], ['phone-dark', P, { dark: 1 }], ['desk-slow', D, { slow: 1 }], ['phone-slow', P, { slow: 1 }], ['desk-dark-slow', D, { dark: 1, slow: 1 }]];
(async () => { fs.rmSync(OUT, { recursive: true, force: true });
  // a fresh browser for every reload (a warm one keeps the decoded painting and hides the fault) and a processor at a quarter of its speed
  const one = async (name, o, k, i) => { const b = await chromium.launch({ channel: 'chrome', headless: true }), c = await b.newContext(o), p = await c.newPage(); await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(900); if (k.dark) { await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1400); }
    const s = await c.newCDPSession(p), fr = []; s.on('Page.screencastFrame', (f) => { fr.push(f.data); s.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
    if (k.slow) { await s.send('Network.enable'); await s.send('Network.setCacheDisabled', { cacheDisabled: true }); await s.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 220e3, uploadThroughput: 90e3 }); }
    else if (i % 2) await s.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await s.send('Page.startScreencast', { format: 'jpeg', quality: 60, maxWidth: 480, maxHeight: 480, everyNthFrame: 1 }); await p.reload({ waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(1500); await s.send('Page.stopScreencast');
    const dir = path.join(OUT, name, String(i)); fs.mkdirSync(dir, { recursive: true }); fr.filter((d, j) => d !== fr[j - 1]).forEach((d, j) => fs.writeFileSync(path.join(dir, String(j).padStart(4, '0') + '.jpg'), Buffer.from(d, 'base64'))); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 2500))]); };
  const q = CASES.flatMap(([name, o, k = {}]) => Array.from({ length: k.slow ? 2 : N }, (_, i) => [name, o, k, i])); await Promise.all([0, 1, 2].map(async () => { while (q.length) await one(...q.shift()); })); process.exit(0); })().catch((e) => { console.log('CRASH', e); process.exit(1); });
