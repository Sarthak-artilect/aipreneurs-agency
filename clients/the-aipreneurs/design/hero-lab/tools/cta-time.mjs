// When does a visitor first see a way to book? Loads a page and notes, every 100 ms for 14 s, which booking links
// (WhatsApp links) are really visible: inside the screen, not transparent, and not covered by something else.
// node tools/cta-time.mjs <name=url> ...   ->  JSON: per page and screen size, first-seen time in seconds per link.
import { chromium } from 'playwright';
const targets = process.argv.slice(2).map((a) => { const i = a.indexOf('='); return [a.slice(0, i), a.slice(i + 1)]; });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const out = {};
for (const [name, url] of targets) {
  out[name] = {};
  for (const kind of ['desk', 'phone']) {
    const phone = kind === 'phone';
    const ctx = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
    const pg = await ctx.newPage(); const t0 = Date.now(); const seen = {};
    await pg.goto(url, { waitUntil: 'commit' });
    while (Date.now() - t0 < 14000) {
      const now = await pg.evaluate(() => [...document.querySelectorAll('a[href*="wa.me"]')].map((a) => {
        const r = a.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.bottom > innerHeight || r.top < 0 || r.right > innerWidth || r.left < 0) return null;
        let o = 1; for (let e = a; e; e = e.parentElement) { const c = getComputedStyle(e); if (c.display === 'none' || c.visibility === 'hidden') return null; o *= parseFloat(c.opacity); }
        if (o < 0.6) return null;
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!top || !(a === top || a.contains(top))) return null;
        return (a.closest('header') ? 'header: ' : 'hero: ') + a.innerText.trim().replace(/\s+/g, ' ');
      }).filter(Boolean)).catch(() => []);
      const t = (Date.now() - t0) / 1000; for (const k of now) if (!(k in seen)) seen[k] = +t.toFixed(1);
      await pg.waitForTimeout(100);
    }
    out[name][kind] = seen; await Promise.race([ctx.close(), new Promise((r) => setTimeout(r, 4000))]);
  }
}
console.log(JSON.stringify(out, null, 1));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 4000))]); process.exit(0);
