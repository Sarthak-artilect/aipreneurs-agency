// PM acceptance: button states on every Get early access / Register interest (SELL-PLAN hero row, BUTTON STATES).
// Fill and ground are read from screenshot pixels: fill 8 px inside the left end at mid-height, ground 14 px outside on four
// sides, the MINIMUM contrast counts. 1440 x 900 with a mouse: rest, hover, pressed, focus ring. 390 x 844 touch: rest, pressed
// (CDP touchStart held), then tap -> sheet -> Esc -> 600 ms -> fill and transform back to rest. Plus: every :hover rule in the
// built CSS sits inside @media (hover: hover) and (pointer: fine).
// Usage: node clients/viralfind/audit/pm/accept-states.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const URL = process.argv[2] || 'http://localhost:4390/';
const RE = /get early access|register interest/i;
const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const L = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const cr = (a, b) => { const x = L(a), y = L(b); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const parse = (s) => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return a; };

async function handles(p) { const out = []; for (const h of await p.$$('main button, main a, header button, header a, footer ~ * button')) { const t = await h.evaluate((e) => e.innerText || ''); if (RE.test(t)) out.push(h); } return out; }
async function pixels(p, pts) {
  const buf = await p.screenshot();
  return p.evaluate(async ({ b64, pts }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const dpr = img.width / window.innerWidth;
    return pts.map(([x, y]) => (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) ? null : [...g.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data].slice(0, 3));
  }, { b64: buf.toString('base64'), pts });
}
async function read(p, h) {
  const bx = await h.boundingBox();
  const st = await h.evaluate((e) => { const cs = getComputedStyle(e); return { bg: cs.backgroundColor, tr: cs.transform, ink: cs.color, sh: cs.boxShadow, cls: e.className, ol: cs.outlineStyle !== 'none' ? cs.outlineColor + ' ' + cs.outlineWidth : 'none', ground: (e.closest('[data-ground]') || {}).dataset?.ground || null, sec: (e.closest('section,header,footer,dialog') || {}).id || (e.closest('header') ? 'header' : '') }; });
  const pts = [[bx.x + 8, bx.y + bx.height / 2], [bx.x + 1, bx.y + bx.height / 2], [bx.x - 14, bx.y + bx.height / 2], [bx.x + bx.width + 14, bx.y + bx.height / 2], [bx.x + bx.width / 2, bx.y - 14], [bx.x + bx.width / 2, bx.y + bx.height + 14]];
  const px = await pixels(p, pts);
  const fill = px[0], edge = px[1], grounds = px.slice(2).filter(Boolean);
  const outline = /inset 0px 0px 0px 2px/.test(st.sh);
  const vsG = grounds.map((g) => cr(outline ? edge : fill, g));
  return { ...st, fill: hex(fill), edge: hex(edge), grounds: grounds.map(hex), min: Math.min(...vsG), fillRGB: fill, outline, ink: st.ink, inkVsFill: cr(parse(st.ink), fill) };
}
const b = await chromium.launch({ channel: 'chrome' });
// 1) desktop, mouse
const rows = [];
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  const n = (await handles(p)).length;
  for (let i = 0; i < n; i++) for (const mode of (i === 0 ? ['top', 'scrolled'] : ['x'])) {
    await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
    let h = (await handles(p))[i];
    if (mode === 'scrolled') { await p.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' })); await p.waitForTimeout(900); h = (await handles(p))[i]; }
    else if (i > 0) { await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(1600); }
    await p.mouse.move(1, 1); await p.waitForTimeout(400);
    const rest = await read(p, h);
    const bx = await h.boundingBox();
    await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.waitForTimeout(450);
    const hover = await read(p, h);
    await p.mouse.down(); await p.waitForTimeout(250);
    const press = await read(p, h);
    await p.mouse.move(1, 1); await p.mouse.up(); await p.waitForTimeout(400);
    // keyboard focus ring: focus by Tab from the previous element
    await h.evaluate((e) => { const all = [...document.querySelectorAll('a[href],button,input,[tabindex]')]; const prev = all[all.indexOf(e) - 1]; if (prev) prev.focus(); });
    await p.keyboard.press('Tab'); await p.waitForTimeout(300);
    const fv = await h.evaluate((e) => e.matches(':focus-visible'));
    const ring = await h.evaluate((e) => { const cs = getComputedStyle(e); return { ol: cs.outlineColor, olw: cs.outlineWidth, ols: cs.outlineStyle, olo: cs.outlineOffset }; });
    const bb = await h.boundingBox(); const off = parseFloat(ring.olo) + parseFloat(ring.olw) / 2;
    const ringPx = await pixels(p, [[bb.x - off, bb.y + bb.height / 2], [bb.x + bb.width + off, bb.y + bb.height / 2]]);
    const gr = rest.grounds.map((g) => [parseInt(g.slice(1, 3), 16), parseInt(g.slice(3, 5), 16), parseInt(g.slice(5, 7), 16)]);
    const ringMin = ring.ols === 'none' ? null : Math.min(...gr.map((g) => cr(parse(ring.ol), g)));
    rows.push({ i, mode, label: (await h.evaluate((e) => e.innerText.trim())).slice(0, 34), rest, hover, press, fv, ring: { ...ring, ringPx: ringPx.filter(Boolean).map(hex), ringMin } });
  }
  // hover rules outside @media (hover: hover) and (pointer: fine)
  const bad = await p.evaluate(() => {
    const out = [];
    const walk = (rules, media) => { for (const r of rules) { if (r.cssRules && r.media) walk(r.cssRules, (media || '') + ' ' + r.media.mediaText); else if (r.cssRules && !r.selectorText) walk(r.cssRules, media); else if (r.selectorText && /:hover/.test(r.selectorText) && !/hover:\s*hover/.test(media || '')) out.push((media || '(none)') + ' :: ' + r.selectorText.slice(0, 90) + ' { ' + r.style.cssText.slice(0, 80) + ' }'); } };
    for (const s of document.styleSheets) { try { walk(s.cssRules, ''); } catch (e) {} }
    return out;
  });
  rows.hoverOutside = bad;
  await ctx.close();
}
// 2) phone, touch
const phone = [];
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  const n = (await handles(p)).length;
  for (let i = 0; i < n; i++) for (const mode of (i === 0 ? ['top', 'scrolled'] : ['x'])) {
    await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
    let h = (await handles(p))[i];
    if (mode === 'scrolled') { await p.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' })); await p.waitForTimeout(900); h = (await handles(p))[i]; }
    else if (i > 0) { await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(1600); }
    const vis = await h.evaluate((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; });
    if (!vis) { phone.push({ i, mode, hidden: true }); continue; }
    const rest = await read(p, h);
    const bx = await h.boundingBox(); const x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await p.waitForTimeout(250);
    const press = await read(p, h);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(700);
    const sheet = await p.evaluate(() => { const d = document.querySelector('dialog[open]'); return d ? (d.querySelector('h2,h3,[id]') || d).innerText.slice(0, 60).replace(/\n/g, ' | ') : null; });
    await p.keyboard.press('Escape'); await p.waitForTimeout(600);
    const after = await read(p, h);
    const sheetAfter = await p.evaluate(() => !!document.querySelector('dialog[open]'));
    phone.push({ i, mode, label: (await h.evaluate((e) => e.innerText.trim())).slice(0, 34), rest, press, after, sheet, sheetAfter, hoverMQ: await p.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches) });
  }
  await ctx.close();
}
await b.close();
const f = (s) => `${s.fill}${s.outline ? '/edge ' + s.edge : ''} ${String(s.min).padEnd(5)}`;
console.log('DESKTOP 1440 (fill or outline edge vs MIN ground 14 px out; ink vs fill)');
for (const r of rows) {
  const filled = !/btn--text/.test(r.rest.cls);
  const hoverDelta = cr(r.rest.fillRGB, r.hover.fillRGB);
  console.log(` ${String(r.i).padEnd(2)} ${r.mode.padEnd(8)} ${r.label.padEnd(34)} [${r.rest.sec}/${r.rest.ground || '-'}] ${r.rest.cls.padEnd(24)} grounds ${r.rest.grounds.join(',')}`);
  console.log(`      rest ${f(r.rest)} hover ${f(r.hover)} press ${f(r.press)} | hover vs rest ${hoverDelta} | hover tr ${r.hover.tr} | ink/fill ${r.rest.inkVsFill}/${r.hover.inkVsFill}/${r.press.inkVsFill} | ring fv ${r.fv} ${r.ring.ols} ${r.ring.olw} min ${r.ring.ringMin} ${filled ? '' : '(text link)'}`);
}
console.log('HOVER RULES OUTSIDE (hover: hover):', rows.hoverOutside.length); for (const x of rows.hoverOutside) console.log('   ', x);
console.log('PHONE 390 touch');
for (const r of phone) {
  if (r.hidden) { console.log(` ${r.i} ${r.mode} hidden`); continue; }
  console.log(` ${String(r.i).padEnd(2)} ${r.mode.padEnd(8)} ${r.label.padEnd(34)} [${r.rest.sec}/${r.rest.ground || '-'}] grounds ${r.rest.grounds.join(',')}`);
  console.log(`      rest ${f(r.rest)} press ${f(r.press)} after ${f(r.after)} | press vs rest ${cr(r.rest.fillRGB, r.press.fillRGB)} | after==rest ${r.after.fill === r.rest.fill} tr ${r.after.tr} | sheet "${r.sheet}" open after Esc ${r.sheetAfter} | hover MQ ${r.hoverMQ}`);
}
