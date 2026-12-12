// Which resources are slow on a URL: navigation timing + the slowest resources (Chrome, desktop).
import { chromium } from 'playwright';
const url = process.argv[2] || 'https://the-aipreneurs-hero-c-v2.vercel.app/';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: process.env.NOQUIC ? ['--disable-quic'] : [] });
const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
const reqs = []; pg.on('requestfinished', async (r) => { const t = r.timing(); reqs.push({ u: r.url().replace(/^https?:\/\/[^/]+/, ''), start: Math.round(t.startTime), end: Math.round(t.responseEnd), st: Math.round(t.connectStart), ssl: Math.round(t.secureConnectionStart) }); });
pg.on('requestfailed', (r) => reqs.push({ u: r.url(), failed: r.failure()?.errorText }));
const t0 = Date.now(); await pg.goto(url, { waitUntil: 'load' }); const loadAt = Date.now() - t0; await pg.waitForTimeout(500);
const nav = await pg.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventStart), load: Math.round(n.loadEventStart), resp: Math.round(n.responseEnd) }; });
console.log(JSON.stringify({ loadAt, nav }));
for (const r of reqs.sort((a, b) => (b.end || 0) - (a.end || 0)).slice(0, 10)) console.log(JSON.stringify(r));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
