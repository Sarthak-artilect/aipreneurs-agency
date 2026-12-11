// Contact sheet: every <prefix>*.jpg in a folder on one labelled grid, for a quick read of a whole walk.
// node tools/sheet.mjs <dir> <prefix> <out.jpg> [cols=4] [cellWidth=460]
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [dir, prefix, out, cols = '4', cw = '460'] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => f.startsWith(prefix) && f.endsWith('.jpg')).sort();
const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${f.replace(prefix, '').replace(/\.jpg$/, '')}</figcaption></figure>`).join('');
const html = `<!doctype html><style>body{margin:0;background:#888;font:12px/1.2 -apple-system,sans-serif}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0;background:#fff;padding:4px}img{display:block;width:100%;height:auto}figcaption{padding:4px 2px 0;color:#222;font-weight:600}</style><main>${cells}</main>`;
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const pg = await b.newPage({ viewport: { width: +cols * (+cw + 10) + 10, height: 1000 } });
await pg.setContent(html); await pg.waitForTimeout(800);
await pg.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 70 });
console.log(out, files.length, 'shots');
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
