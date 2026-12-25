// Full-page contact sheets in the finished state (reduced motion: every room at full size, no MobileCta over the page).
// node clients/artilect/audit/sheets-v2.mjs [port]
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { launchBrowser } from '../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const port = process.argv[2] || '3460';
const out = path.join(here, 'after-v2');
const b = await launchBrowser();
for (const [name, cfg, colW, cols] of [['desktop', { viewport: { width: 1440, height: 900 } }, 560, 4], ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, 300, 7]]) {
  const c = await b.newContext({ ...cfg, reducedMotion: 'reduce' });
  const p = await c.newPage();
  await p.goto(`http://localhost:${port}/`, { waitUntil: 'load' });
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(1500);
  await p.addStyleTag({ content: '.fixed.bottom-0 { display: none !important; }' });
  const png = path.join(out, `_full-${name}.png`);
  await p.screenshot({ path: png, fullPage: true });
  await c.close();
  execFileSync('python3', ['-c', `from PIL import Image
import os,math
Image.MAX_IMAGE_PIXELS=None
im=Image.open(${JSON.stringify(png)}).convert('RGB')
cw=${colW};cols=${cols};s=cw/im.width
h=round(im.height*s);im=im.resize((cw,h),Image.LANCZOS)
ch=math.ceil(h/cols)
sh=Image.new('RGB',(cols*cw+(cols-1)*16,ch),(255,255,255))
for i in range(cols): sh.paste(im.crop((0,i*ch,cw,min(h,(i+1)*ch))),(i*(cw+16),0))
sh.save(${JSON.stringify(path.join(out, `final-sheet-${name}.jpg`))},quality=86)
os.remove(${JSON.stringify(png)})`]);
}
await b.close();
