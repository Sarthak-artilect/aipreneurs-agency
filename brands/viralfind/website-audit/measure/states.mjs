import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
import fs from 'fs';
const SITE = 'https://viralfind-preview.vercel.app/';
const SEL = 'button, a';
const RE = /get early access|register interest/i;
function parse(c) { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: a[0], g: a[1], b: a[2], a: a[3] === undefined ? 1 : a[3] }; }
const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const L = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
const cr = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const over = (f, g) => ({ r: f.r * f.a + g.r * (1 - f.a), g: f.g * f.a + g.g * (1 - f.a), b: f.b * f.a + g.b * (1 - f.a), a: 1 });
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const read = (el) => {
  const cs = getComputedStyle(el);
  let g = el.parentElement, ground = null, gi = null;
  while (g) {
    const s = getComputedStyle(g);
    if (s.backgroundImage !== 'none' && !gi) gi = s.backgroundImage.slice(0, 60);
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') { ground = s.backgroundColor; break; }
    g = g.parentElement;
  }
  return { bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor, bw: cs.borderTopWidth, tr: cs.transform, sh: cs.boxShadow.slice(0, 70), ol: cs.outlineColor, olw: cs.outlineWidth, olo: cs.outlineOffset, ols: cs.outlineStyle, ground, gi, hd: el.closest('header') ? el.closest('header').className : null };
};
async function handles(p) { const all = await p.$$(SEL); const out = []; for (const h of all) { const t = await h.evaluate((e) => e.innerText); if (RE.test(t)) out.push(h); } return out; }
const out = [];
const b = await chromium.launch({ channel: 'chrome' });
const d = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await d.goto(SITE, { waitUntil: 'networkidle' }); await d.waitForTimeout(1200);
const N = (await handles(d)).length;
for (let i = 0; i < N; i++) {
  for (const mode of (i === 0 ? ['top', 'scrolled'] : ['x'])) {
    await d.goto(SITE, { waitUntil: 'networkidle' }); await d.waitForTimeout(800);
    const h = (await handles(d))[i];
    if (mode === 'scrolled') { await d.mouse.wheel(0, 1600); await d.waitForTimeout(900); }
    else if (i > 0) { await h.scrollIntoViewIfNeeded(); await d.evaluate(() => window.scrollBy(0, -200)); await d.waitForTimeout(900); }
    const row = { i, mode, label: await h.evaluate((e) => e.innerText.trim()), cls: await h.evaluate((e) => e.className) };
    await d.mouse.move(2, 2); await d.waitForTimeout(400);
    row.rest = await h.evaluate(read);
    const bx = await h.boundingBox();
    await d.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await d.waitForTimeout(500);
    row.hover = await h.evaluate(read);
    await d.mouse.down(); await d.waitForTimeout(300); row.pressed = await h.evaluate(read);
    await d.mouse.move(2, 2); await d.mouse.up(); await d.waitForTimeout(300);
    await d.keyboard.press('Shift+Tab'); await h.evaluate((e) => e.focus()); await d.waitForTimeout(300);
    row.focus = { fv: await h.evaluate((e) => e.matches(':focus-visible')) };
    Object.assign(row.focus, await h.evaluate(read));
    out.push(row);
  }
}
const m = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
for (let i = 0; i < N; i++) {
  await m.goto(SITE, { waitUntil: 'networkidle' }); await m.waitForTimeout(800);
  const h = (await handles(m))[i]; await h.scrollIntoViewIfNeeded(); await m.waitForTimeout(700);
  const rest = await h.evaluate(read);
  const vis = await h.evaluate((e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.width > 0 && getComputedStyle(e).display !== 'none'; });
  if (!vis) { out.push({ phone: true, i, hidden: true }); continue; }
  await h.tap(); await m.waitForTimeout(500);
  const dlg = await m.evaluate(() => { const x = document.querySelector('dialog[open], [role=dialog]:not([hidden])'); return x ? (x.innerText || '').slice(0, 90) : null; });
  await m.keyboard.press('Escape'); await m.waitForTimeout(600);
  const dlgAfter = await m.evaluate(() => !!document.querySelector('dialog[open], [role=dialog]:not([hidden])'));
  const after = await h.evaluate(read);
  out.push({ phone: true, i, label: await h.evaluate((e) => e.innerText.trim()), rest, after, dlg, dlgAfter, hoverMedia: await m.evaluate(() => matchMedia('(hover: hover)').matches) });
}
await b.close();
for (const r of out) {
  for (const s of ['rest', 'hover', 'pressed', 'focus', 'after']) {
    if (!r[s]) continue; const x = r[s];
    const ground = parse(x.ground || 'rgb(255,255,255)'); const fill = over(parse(x.bg), ground);
    x.fillHex = hex(fill); x.groundHex = hex(ground); x.fillVsGround = +cr(fill, ground).toFixed(2);
    x.textVsFill = +cr(over(parse(x.color), fill), fill).toFixed(2);
    const bc = parse(x.border); x.borderVsGround = bc && bc.a > 0 ? +cr(over(bc, ground), ground).toFixed(2) : null;
    const oc = parse(x.ol); x.outlineVsGround = oc && x.ols !== 'none' && parseFloat(x.olw) > 0 ? +cr(over(oc, ground), ground).toFixed(2) : null;
  }
}
fs.writeFileSync('states.json', JSON.stringify(out, null, 1));
for (const r of out) {
  if (r.phone) { console.log('PHONE', r.i, r.label, r.hidden ? 'hidden' : `rest ${r.rest.fillHex} after ${r.after.fillHex} tr ${r.rest.tr}->${r.after.tr} dlg:${r.dlg} open-after:${r.dlgAfter} hov:${r.hoverMedia}`); continue; }
  console.log(r.i, r.mode, r.label.slice(0, 28), '| ground', r.rest.groundHex, r.rest.gi ? '(grad)' : '', '| rest', r.rest.fillHex, r.rest.fillVsGround, '| hover', r.hover.fillHex, r.hover.fillVsGround, '| press', r.pressed.fillHex, r.pressed.fillVsGround, '| focus fv', r.focus.fv, r.focus.ols, r.focus.olw, r.focus.outlineVsGround, '| txt', r.rest.textVsFill, r.hover.textVsFill);
}
