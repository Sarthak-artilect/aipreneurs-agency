// Shared helpers for the r4 checks: a static server for dist (127.0.0.1, own port, closed by the caller) and a fresh-visit page.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
export const ROOT = fileURLToPath(new URL('../../../../../', import.meta.url)); // repo root
export const DIST = path.join(ROOT, 'clients/bnbme/preview/dist');
export const SHOTS = path.join(ROOT, 'clients/bnbme/audit/preview-shots/r4');
const { launchBrowser } = await import(pathToFileURL(path.join(ROOT, 'engine/tools/launch.js')).href);
export { launchBrowser };
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
export function serve(port = 0) {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(DIST, p);
      if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rsp.statusCode = 404; return rsp.end('nf'); }
      rsp.setHeader('Content-Type', MIME[path.extname(f)] || 'application/octet-stream');
      fs.createReadStream(f).pipe(rsp);
    }).listen(port, '127.0.0.1', () => res({ srv, base: `http://127.0.0.1:${srv.address().port}`, close: () => new Promise((d) => srv.close(d)) }));
  });
}
/** A fresh visit (no storage): the consent bar shows. */
export async function open(browser, base, url, w, h, { dpr, reduced = false, tz, extra = {} } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: dpr ?? (w < 768 ? 2 : 1), reducedMotion: reduced ? 'reduce' : 'no-preference', timezoneId: tz || 'Asia/Dubai', ...extra });
  const page = await ctx.newPage();
  await page.goto(base + url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  return { ctx, page };
}
export const box = (page, sel) => page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY, left: r.left, right: r.right, h: r.height, w: r.width }; }, sel);
