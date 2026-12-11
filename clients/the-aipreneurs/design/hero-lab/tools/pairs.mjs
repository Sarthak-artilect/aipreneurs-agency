// Before / after sheet: for each label, the shot from A next to the shot from B (matched by the label after the counter).
// node tools/pairs.mjs <dirA> <prefixA> <dirB> <prefixB> <out.jpg> <label,label,...> [cellWidth=560]
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [dirA, preA, dirB, preB, out, labelsArg, cw = '560'] = process.argv.slice(2);
const find = (dir, pre, label) => { const f = fs.readdirSync(dir).find((x) => x.startsWith(pre) && x.endsWith(`-${label}.jpg`)); return f ? `data:image/jpeg;base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}` : ''; };
const rows = labelsArg.split(',').map((l) => `<tr><th>${l}</th><td><img src="${find(dirA, preA, l)}"></td><td><img src="${find(dirB, preB, l)}"></td></tr>`).join('');
const html = `<!doctype html><style>body{margin:0;background:#8a8a8a;font:13px/1.2 -apple-system,sans-serif}table{border-collapse:separate;border-spacing:10px}th{text-align:left;vertical-align:top;color:#111;padding-top:6px;width:120px;font-weight:600}td{background:#fff;padding:4px;width:${cw}px}img{display:block;width:100%;height:auto}thead td{background:none;color:#111;font-weight:700;font-size:15px;padding:0 4px}</style>
<table><thead><tr><th></th><td>Before (review link, 11 Dec)</td><td>After (this pass)</td></tr></thead>${rows}</table>`;
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const pg = await b.newPage({ viewport: { width: +cw * 2 + 180, height: 1000 } });
await pg.setContent(html); await pg.waitForTimeout(800);
await pg.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 72 });
console.log(out);
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
