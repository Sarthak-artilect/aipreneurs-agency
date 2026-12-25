// Screenshots of a page at sizes: node shot.mjs <url> <outprefix> <WxH[@dpr],...> [full]
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
import fs from 'node:fs';
const [url, prefix, sz, full] = process.argv.slice(2);
fs.mkdirSync(SHOTS, { recursive: true });
const s = await serve(); const b = await launchBrowser();
try {
  for (const t of sz.split(',')) {
    const [wh, d] = t.split('@'); const [w, h] = wh.split('x').map(Number);
    const { ctx, page } = await open(b, s.base, url, w, h, { dpr: d ? Number(d) : undefined });
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${SHOTS}/${prefix}-${w}x${h}${d ? '@' + d : ''}${full ? '-full' : ''}.png`, fullPage: !!full });
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
