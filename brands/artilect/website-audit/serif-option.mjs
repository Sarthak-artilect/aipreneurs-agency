// Owner decision aid only: Instrument Serif on H1, H2s and the statement, injected at capture time. Never in the build.
// node clients/artilect/audit/serif-option.mjs [port]
import path from 'node:path';
import fs from 'node:fs';
import { launchBrowser } from '../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const port = process.argv[2] || '3460';
const out = path.join(here, 'after-v2');
fs.mkdirSync(out, { recursive: true });
const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(`http://localhost:${port}/`, { waitUntil: 'load' });
await p.addStyleTag({ url: 'https://fonts.googleapis.com/css2?family=Instrument+Serif&display=swap' });
await p.addStyleTag({ content: `.hp h1, .hp h2, .hp-statement p { font-family: "Instrument Serif", serif !important; font-weight: 400 !important; letter-spacing: -0.015em !important; }
  .hp h1 { font-size: clamp(2.5rem, 5.6vw, 6rem) !important; line-height: 1.04 !important; }
  .hp h2 { font-size: clamp(3rem, 5vw, 4.5rem) !important; }
  .hp-statement p { font-size: clamp(2.1rem, 3.8vw, 3.4rem) !important; line-height: 1.14 !important; }` });
await p.evaluate(() => document.fonts.load('48px "Instrument Serif"'));
await p.waitForTimeout(4500);
console.log('serif loaded', await p.evaluate(() => document.fonts.check('48px "Instrument Serif"')));
const a = path.join(out, '_serif-a.jpg'), c = path.join(out, '_serif-b.jpg');
await p.screenshot({ path: a, type: 'jpeg', quality: 90 });
await p.mouse.move(720, 450);
const y = await p.evaluate(() => document.querySelector('#statement').getBoundingClientRect().top + scrollY - 60);
for (let i = 0; i < 12 && (await p.evaluate(() => scrollY)) < y; i++) { await p.mouse.wheel(0, 200); await p.waitForTimeout(350); }
await p.waitForTimeout(1600);
await p.screenshot({ path: c, type: 'jpeg', quality: 90 });
await b.close();
const { execFileSync } = await import('node:child_process');
execFileSync('python3', ['-c', `from PIL import Image
a=Image.open(${JSON.stringify(a)});b=Image.open(${JSON.stringify(c)})
s=Image.new('RGB',(1440,1812),(246,243,238));s.paste(a,(0,0));s.paste(b,(0,912));s.save(${JSON.stringify(path.join(out, 'serif-option-1440.jpg'))},quality=88)`]);
fs.rmSync(a); fs.rmSync(c);
