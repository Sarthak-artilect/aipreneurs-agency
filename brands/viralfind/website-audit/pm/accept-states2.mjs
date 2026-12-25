// PM acceptance, second pass on button states: (a) the Creator outline edge against its card in rest, hover, pressed;
// (b) keyboard focus ring on every action, including the closing band and the playbook text link; (c) the pressed fill on
// touch, held with a long synthesized tap so :active is read mid-press.
// Usage: node clients/viralfind/audit/pm/accept-states2.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const RE = /get early access|register interest/i;
const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const L = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const cr = (a, b) => { const x = L(a), y = L(b); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
const parse = (s) => String(s).match(/rgba?\(([^)]+)\)/)[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
async function handles(p) { const out = []; for (const h of await p.$$('button, a')) { const t = await h.evaluate((e) => e.innerText || ''); if (RE.test(t) && !(await h.evaluate((e) => !!e.closest('dialog')))) out.push(h); } return out; }
async function px(p, pts) {
  const buf = await p.screenshot();
  return p.evaluate(async ({ b64, pts }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const dpr = img.width / window.innerWidth;
    return pts.map(([x, y]) => [...g.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data].slice(0, 3));
  }, { b64: buf.toString('base64'), pts });
}
const b = await chromium.launch({ channel: 'chrome' });
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844, isMobile: true, hasTouch: true }]) {
  const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  console.log('VIEWPORT', vp.width);
  const n = (await handles(p)).length;
  for (let i = 0; i < n; i++) {
    const h = (await handles(p))[i];
    await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(900);
    const label = (await h.evaluate((e) => e.innerText.trim())).slice(0, 30);
    const cls = await h.evaluate((e) => e.className);
    // (b) focus ring by keyboard: focus the element before it in tab order, press Tab
    await h.evaluate((e) => { const all = [...document.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,summary,[tabindex]:not([tabindex="-1"])')].filter((x) => x.getBoundingClientRect().width > 0); const k = all.indexOf(e); (all[k - 1] || document.body).focus(); });
    await p.keyboard.press('Tab'); await p.waitForTimeout(250);
    const f = await h.evaluate((e) => { const cs = getComputedStyle(e); return { focused: document.activeElement === e, fv: e.matches(':focus-visible'), ol: cs.outlineColor, olw: parseFloat(cs.outlineWidth), ols: cs.outlineStyle, olo: parseFloat(cs.outlineOffset), deco: cs.textDecorationLine }; });
    const bx = await h.boundingBox();
    let ring = null;
    if (f.ols !== 'none' && f.olw > 0) {
      const o = f.olo + f.olw + 3; // ground just outside the ring
      const g = await px(p, [[bx.x - o, bx.y + bx.height / 2], [bx.x + bx.width + o, bx.y + bx.height / 2], [bx.x + bx.width / 2, bx.y - o], [bx.x + bx.width / 2, bx.y + bx.height + o]]);
      ring = { color: hex(parse(f.ol)), grounds: g.map(hex), min: Math.min(...g.map((c) => cr(parse(f.ol), c))) };
    }
    await p.evaluate(() => document.activeElement && document.activeElement.blur());
    // (a) outline edge: the 2 px inset ring vs the card ground, rest / hover / pressed (desktop)
    let edge = null;
    if (/btn--outline/.test(cls) && !vp.isMobile) {
      const read = async () => { const r = await h.evaluate((x) => { const q = x.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; }); const [e, g1, g2] = await px(p, [[r.x + 1, r.y + r.h / 2], [bx.x - 10, bx.y + bx.height / 2], [bx.x + bx.width / 2, bx.y - 10]]); const sh = await h.evaluate((x) => getComputedStyle(x).boxShadow); return { edge: hex(e), ground: hex(g1), min: Math.min(cr(e, g1), cr(e, g2)), sh: sh.slice(0, 40) }; };
      await p.mouse.move(1, 1); await p.waitForTimeout(300); const rest = await read();
      await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.waitForTimeout(400); const hover = await read();
      await p.mouse.down(); await p.waitForTimeout(250); const press = await read(); await p.mouse.move(1, 1); await p.mouse.up(); await p.waitForTimeout(300);
      edge = { rest, hover, press };
    }
    // (c) pressed on touch: a 700 ms synthesized tap, read mid-press
    let touch = null;
    if (vp.isMobile) {
      const q = await h.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); const x = Math.round(q.x), y = Math.round(q.y);
      const restBg = await h.evaluate((e) => getComputedStyle(e).backgroundColor);
      const tap = cdp.send('Input.synthesizeTapGesture', { x, y, duration: 700, gestureSourceType: 'touch' }).catch((e) => console.log('      tap error at', x, y, e.message));
      await p.waitForTimeout(350);
      const mid = await h.evaluate((e) => ({ active: e.matches(':active'), bg: getComputedStyle(e).backgroundColor, tr: getComputedStyle(e).transform }));
      await tap; await p.waitForTimeout(600);
      const open = await p.evaluate(() => !!document.querySelector('dialog[open]'));
      if (open) { await p.keyboard.press('Escape'); await p.waitForTimeout(650); }
      const after = await h.evaluate((e) => ({ bg: getComputedStyle(e).backgroundColor, tr: getComputedStyle(e).transform, hover: e.matches(':hover') }));
      touch = { rest: hex(parse(restBg)), mid: { ...mid, bg: hex(parse(mid.bg)) }, pressVsRest: cr(parse(restBg), parse(mid.bg)), sheet: open, after: { ...after, bg: hex(parse(after.bg)) } };
    }
    console.log(` ${String(i).padEnd(2)} ${label.padEnd(30)} ${cls.padEnd(26)} focus: tabbed ${f.focused} fv ${f.fv} ${f.ols} ${f.olw}px ${ring ? `ring ${ring.color} vs ${ring.grounds.join(',')} min ${ring.min}` : '(no outline) deco ' + f.deco}`);
    if (edge) console.log(`      outline edge vs card: rest ${edge.rest.edge}/${edge.rest.ground} ${edge.rest.min} · hover ${edge.hover.edge} ${edge.hover.min} · press ${edge.press.edge} ${edge.press.min}`);
    if (touch) console.log(`      touch: rest ${touch.rest} mid-press ${touch.mid.bg} active ${touch.mid.active} tr ${touch.mid.tr} press/rest ${touch.pressVsRest} · sheet ${touch.sheet} · after Esc ${touch.after.bg} tr ${touch.after.tr} hover ${touch.after.hover}`);
  }
  await ctx.close();
}
await b.close();
