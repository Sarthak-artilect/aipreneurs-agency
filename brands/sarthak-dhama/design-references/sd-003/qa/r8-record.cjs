// Round-8 recordings, one context at a time: monitor (rest, near, unlock, back, lights off, again) · console (home, startup, library, chess, film, back).
// URL=<site> OUT=<dir> [PHONE=1] node r8-record.cjs
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const URL_ = process.env.URL, OUT = process.env.OUT, PHONE = !!process.env.PHONE; fs.mkdirSync(OUT, { recursive: true });
const vp = PHONE ? { width: 390, height: 844 } : { width: 1440, height: 900 };
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const rec = async (name, f) => { const c = await b.newContext({ viewport: vp, isMobile: PHONE, hasTouch: PHONE, recordVideo: { dir: OUT + '/raw', size: vp } }), p = await c.newPage(); await p.goto(URL_, { waitUntil: 'load' }); const W = (ms) => p.waitForTimeout(ms);
    const at = async (s) => { const r = await p.locator(s).first().boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }, hit = async (s) => { const [x, y] = await at(s); if (PHONE) await p.touchscreen.tap(x, y); else { await p.mouse.move(x, y, { steps: 24 }); await W(700); await p.mouse.click(x, y); } };
    await f(p, W, hit, at); const v = p.video(); await c.close(); fs.renameSync(await v.path(), path.join(OUT, name + (PHONE ? '-phone' : '') + '.webm')); console.log(name); };
  const away = (p) => (PHONE ? null : p.mouse.move(720, 60, { steps: 20 }));
  await rec('monitor', async (p, W, hit) => { await W(1200); for (const dark of [false, true]) { await p.evaluate((d) => window.__sd.lights(d), dark); await away(p); await W(2000); await hit('#doors .door.monitor'); await W(3200); if (PHONE) await hit('#os .done, #os button.done').catch(() => p.keyboard.press('Escape')); else await p.keyboard.press('Escape'); await W(700); if (await p.evaluate(() => document.querySelector('#os').classList.contains('on'))) await p.keyboard.press('Escape'); await W(2600); } });
  await rec('console', async (p, W, hit) => { await W(1500); await hit('#doors .door.ps5'); if (!PHONE) await p.mouse.move(5, 5); await W(5200); if (!PHONE) { for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowLeft']) { await p.keyboard.press(k); await W(1500); } await p.keyboard.press('Enter'); } else await hit('#arcade .atile.chess'); await W(3000); await p.keyboard.press('Escape'); await W(1500); await hit('#arcade .atile.film'); await W(5000); await p.keyboard.press('Escape'); await W(1500); await p.keyboard.press('Escape'); await W(2200); });
  await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
