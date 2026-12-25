// Transfer weight of the v3 page, phone and desktop, on the served preview. node clients/artilect/audit/weight-v3.mjs
import { chromium } from 'playwright';
import { gzipSync } from 'node:zlib';
const url = process.argv[2] || 'http://localhost:4380/';
const b = await chromium.launch({ channel: 'chrome' });
for (const [label, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }], ['desktop', { viewport: { width: 1440, height: 900 } }]]) {
  const ctx = await b.newContext(opts), p = await ctx.newPage(), rows = [];
  p.on('response', async (r) => { try { const buf = await r.body(); const u = new URL(r.url()).pathname; const gz = /\.(js|css|html)$|\/$/.test(u) ? gzipSync(buf).length : buf.length; rows.push({ u, gz, t: performance.now() }); } catch {} });
  await p.goto(url, { waitUntil: 'load' });
  await p.waitForTimeout(3500);
  const sum = (f) => rows.filter(f).reduce((a, r) => a + r.gz, 0);
  const kb = (n) => (n / 1024).toFixed(0) + ' KB';
  console.log(label, 'requests', rows.length, 'total', kb(sum(() => true)), '| js', kb(sum((r) => /\.js$/.test(r.u))), '| css', kb(sum((r) => /\.css$/.test(r.u))), '| html', kb(sum((r) => /\/$|html$/.test(r.u))), '| fonts', kb(sum((r) => /woff2/.test(r.u))), '| poster', kb(sum((r) => /poster/.test(r.u))), '| images', kb(sum((r) => /img\//.test(r.u))), '| film', kb(sum((r) => /mp4/.test(r.u))));
  console.log('  before film:', kb(sum((r) => !/mp4/.test(r.u))), rows.filter((r) => /img\//.test(r.u)).map((r) => r.u.split('/').pop()).join(' '));
  await ctx.close();
}
await b.close();
