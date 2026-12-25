// Renders the character rig sheet (sketch · inked · alive push-up, plus a head close-up) to audit/rig/.
// Usage: node clients/rohitkhatri/preview/scripts/rig-render.mjs
import { launchBrowser as launch } from '../../../../engine/tools/launch.js';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const here = (p) => resolve(import.meta.dirname, p);
const { rigSVG } = await import(here('../src/lib/rig.js') + `?t=${Date.now()}`);
const css = ['tokens.css', 'rig.css'].map((f) => readFileSync(here(`../src/styles/${f}`), 'utf8')).join('\n')
  .replace(/url\("\/fonts\//g, `url("file://${here('../public/fonts')}/`);
const out = here('../../audit/rig'); mkdirSync(out, { recursive: true });
const fig = (svg, label) => `<figure>${svg}<figcaption>${label}</figcaption></figure>`;
const html = (w) => `<!doctype html><html class="js"><head><style>${css}
body{margin:0;background:var(--bg);background-image:linear-gradient(var(--grid-line) 1px,transparent 1px),linear-gradient(90deg,var(--grid-line) 1px,transparent 1px);background-size:28px 28px;font:700 14px "DM Sans",sans-serif}
.row{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:${w < 600 ? 8 : 40}px;padding:24px}
figure{margin:0;text-align:center} figure .rk{width:${w < 600 ? 170 : 300}px}
.head{width:${w < 600 ? 360 : 560}px;height:${w < 600 ? 400 : 660}px;overflow:hidden;position:relative}
.head .rk{position:absolute;width:${w < 600 ? 640 : 1000}px;left:50%;top:0;transform:translate(-50%,-6.5%)}
</style></head><body><div class="row">
${fig(rigSVG({ id: 'a', state: 'sketch', mouth: 'closed' }), 'sketch')}
${fig(rigSVG({ id: 'b', state: 'final', mouth: 'smile' }), 'inked')}
${fig(rigSVG({ id: 'c', state: 'final', mouth: 'smile', armR: 'tap' }), 'alive: push-up')}
${fig(rigSVG({ id: 'e', state: 'final', mouth: 'smile', armL: 'offer' }), 'repeat: pencil offered')}
${fig(rigSVG({ id: 'g', state: 'final', mouth: 'closed', view: 'bust' }), 'bust (dock)')}
<figure><div class="head">${rigSVG({ id: 'd', state: 'final', mouth: 'closed' })}</div><figcaption>head close-up</figcaption></figure>
</div></body></html>`;
const b = await launch();
for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
  await p.setContent(html(w)); await p.waitForTimeout(300);
  await p.screenshot({ path: `${out}/rig-${w}.png`, fullPage: true });
}
await b.close(); console.log('rendered', out);
