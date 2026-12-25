// PM copy of measure/edges.mjs: scrolls with behavior instant and waits 2.5 s (the page has smooth scrolling, so the 0.8 s wait read a moving box); argv[3] = first button index
// Button edges: the motion half of the owner's "Get early access hover has some issue" report (DESIGN-DIRECTION §4.8).
// 1) Hover flicker: the pointer parked on each 0.25 px row of a button's bottom 2 px; a hover lift that moves the box
//    out from under the pointer makes :hover flip on and off. Pass: 0 rows with 2 or more flips in 0.8 s.
// 2) Edge press: mouse down 1 px inside the right end, then up. A press scale that shrinks the box out from under the
//    pointer loses the click. Pass: the sign-up sheet opens, as it does for a centre press.
// Usage: node clients/viralfind/audit/measure/edges.mjs [url]   (default: the live site; Chrome, 1440 x 900, DPR 2)
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const SITE = process.argv[2] || 'https://viralfind-preview.vercel.app/';
const RE = /get early access|register interest/i;
const OPEN = 'dialog[open], [role=dialog]:not([hidden]), [aria-modal=true]:not([hidden])';
const b = await chromium.launch({ channel: 'chrome' });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage();
const handles = async () => { const out = []; for (const h of await p.$$('button, a')) if (RE.test(await h.evaluate((e) => e.innerText || ''))) out.push(h); return out; };
const isOpen = () => p.evaluate((s) => [...document.querySelectorAll(s)].some((d) => d.getBoundingClientRect().height > 0), OPEN);
await p.goto(SITE, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
const n = (await handles()).length; let fails = 0;
for (let i = +(process.argv[3] || 0); i < n; i++) {
  await p.goto(SITE, { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
  const h = (await handles())[i];
  await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(2500);
  await p.mouse.move(2, 2); await p.waitForTimeout(300);
  const bx = await h.boundingBox(); const label = (await h.evaluate((e) => e.innerText.trim())).slice(0, 26);
  let rows = 0, worst = 0;
  for (let dy = 2; dy >= 0; dy -= 0.25) {
    await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height - dy - 0.01);
    const s = []; for (let k = 0; k < 16; k++) { await p.waitForTimeout(50); s.push(await h.evaluate((e) => e.matches(':hover'))); }
    const flips = s.reduce((m, v, k) => m + (k && v !== s[k - 1] ? 1 : 0), 0);
    if (flips >= 2) rows++; worst = Math.max(worst, flips);
    await p.mouse.move(2, 2); await p.waitForTimeout(250);
  }
  const press = async (x, y) => {
    await p.mouse.move(x, y); await p.waitForTimeout(300);
    await p.mouse.down(); await p.waitForTimeout(200); await p.mouse.up(); await p.waitForTimeout(500);
    const open = await isOpen();
    if (open) { await p.keyboard.press('Escape'); await p.waitForTimeout(600); await p.mouse.move(2, 2); await p.waitForTimeout(300); }
    return open;
  };
  const centre = await press(bx.x + bx.width / 2, bx.y + bx.height / 2); // control: if this fails, the sheet selector is wrong
  const edge = centre ? await press(bx.x + bx.width - 1, bx.y + bx.height / 2) : null;
  const ok = rows === 0 && edge === true; if (!ok) fails++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${i} ${label.padEnd(26)} | bottom-edge flicker rows ${rows}/9 (worst ${worst} flips in 0.8 s) | centre press opens: ${centre} | press 1 px inside the end opens: ${edge ?? 'n/a (control failed)'}`);
}
await b.close();
console.log(fails ? `${fails} of ${n} buttons fail` : `all ${n} buttons pass`);
process.exit(fails ? 1 : 0);
