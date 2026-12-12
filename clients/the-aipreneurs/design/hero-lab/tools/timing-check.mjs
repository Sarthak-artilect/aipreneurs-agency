import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const url of ['http://127.0.0.1:4520/', 'https://the-aipreneurs-hero-c-v2.vercel.app/']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => {
    window.__t = {}; const mark = (k) => { if (!(k in window.__t)) window.__t[k] = Math.round(performance.now()); };
    addEventListener('DOMContentLoaded', () => mark('dcl')); addEventListener('load', () => mark('load'));
    document.fonts.ready.then(() => mark('fontsReady'));
    new MutationObserver(() => { const c = document.querySelector('#cover'); if (c && c.classList.contains('is-in')) mark('coverIn'); if (document.querySelector('.hd-ln.is-on')) mark('line1'); if (c && c.classList.contains('is-live')) mark('rise'); if (c && c.classList.contains('is-docked')) mark('docked'); }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });
    document.fonts.addEventListener('loadingdone', (e) => { window.__fontsDone = (window.__fontsDone || []).concat(e.fontfaces.map((f) => f.family + ' ' + f.weight + '@' + Math.round(performance.now()))); });
  });
  const pg = await ctx.newPage(); await pg.goto(url, { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(7500);
  console.log(url, JSON.stringify(await pg.evaluate(() => ({ ...window.__t, fonts: window.__fontsDone, loading: [...document.fonts].filter((f) => f.status === 'loading').map((f) => f.family + ' ' + f.weight) }))));
  await ctx.close();
}
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
