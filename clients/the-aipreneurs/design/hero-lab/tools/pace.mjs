// Frame pace of a scroll-driven page: scrolls the #hero runway top to bottom over 8 s and reports frames per second.
// node tools/pace.mjs <url> [cpuSlowdown=4]   (phone size 390 x 844; Chrome's CPU throttle stands in for a slower phone)
import { chromium } from 'playwright';
const [url, rate = '4'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const out = {};
for (const slow of [1, +rate]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const pg = await ctx.newPage(); const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow });
  await pg.goto(url); await pg.waitForTimeout(1500);
  out['cpu x' + slow] = await pg.evaluate(() => new Promise((res) => {
    const max = document.getElementById('hero').offsetHeight - innerHeight, gaps = []; let t0 = performance.now(), last = t0;
    const step = (now) => { gaps.push(now - last); last = now; const k = Math.min(1, (now - t0) / 8000); scrollTo(0, max * k); if (k < 1) requestAnimationFrame(step); else { gaps.shift(); gaps.sort((a, b) => a - b);
      res({ fps: +(1000 * gaps.length / (now - t0)).toFixed(1), frames: gaps.length, slowest5pct_ms: +gaps[Math.floor(gaps.length * 0.95)].toFixed(1), worst_ms: +gaps[gaps.length - 1].toFixed(1) }); } };
    requestAnimationFrame(step);
  }));
  await Promise.race([ctx.close(), new Promise((r) => setTimeout(r, 3000))]);
}
console.log(JSON.stringify(out)); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
