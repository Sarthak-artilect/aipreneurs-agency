// Hero screenshots of any site, desktop (1440x900) and phone (390x844): first screen after the intro, then one screen down.
// node tools/shoot.mjs <outDir> <slug=url> [<slug=url> ...]   ->  <outDir>/<slug>-desk-0.jpg, -desk-1.jpg, -phone-0.jpg, -phone-1.jpg + <outDir>/shoot-log.json
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [out, ...pairs] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const logFile = path.join(out, 'shoot-log.json'); const log = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile, 'utf8')) : {};
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
for (const pair of pairs) {
  const i = pair.indexOf('='); const slug = pair.slice(0, i), url = pair.slice(i + 1); log[slug] = { url, at: new Date().toISOString() };
  for (const kind of ['desk', 'phone']) {
    const phone = kind === 'phone';
    const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA } : { viewport: { width: 1440, height: 900 } });
    const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    try {
      const res = await pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await pg.waitForTimeout(Number(process.env.INTRO || 8000)); // preloaders and intro animations
      const info = await pg.evaluate(() => ({ title: document.title, h1: [...document.querySelectorAll('h1')].map((h) => h.innerText.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 2), canvas: document.querySelectorAll('canvas').length, video: document.querySelectorAll('video').length, height: document.documentElement.scrollHeight, gen: (document.querySelector('meta[name=generator]') || {}).content || '' }));
      await pg.screenshot({ path: path.join(out, `${slug}-${kind}-0.jpg`), type: 'jpeg', quality: 72 });
      const vh = phone ? 844 : 900; for (let s = 0; s < 12; s++) { await pg.mouse.wheel(0, vh / 12); await pg.waitForTimeout(90); }
      await pg.waitForTimeout(1600);
      await pg.screenshot({ path: path.join(out, `${slug}-${kind}-1.jpg`), type: 'jpeg', quality: 72 });
      log[slug][kind] = { status: res && res.status(), ...info, errors: errs.slice(0, 3) };
    } catch (e) { log[slug][kind] = { failed: String(e).slice(0, 200) }; }
    await ctx.close();
  }
  fs.writeFileSync(logFile, JSON.stringify(log, null, 1)); console.log(slug, JSON.stringify(log[slug].desk || {}).slice(0, 200));
}
await b.close();
