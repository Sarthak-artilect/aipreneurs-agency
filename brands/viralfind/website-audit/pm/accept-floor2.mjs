// PM acceptance (second look): the floor numbers accept-floor.mjs reads too narrowly.
// Counts each ring pseudo-element separately (::before and ::after), SVG circles/ellipses/arc paths wider than 120 px,
// chips as pill labels 18 to 48 px tall (v2 chips are tap targets), and the header CARD (not the transparent wrapper).
// Usage: node clients/viralfind/audit/pm/accept-floor2.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const T = { v13: 'file://<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/intake/drafts/rohit-v13.5.1.html', v2: process.argv[2] || 'http://localhost:4390/' };
const m = () => {
  const px = parseFloat; const all = [...document.querySelectorAll('body *')];
  let rings = 0; const ringList = [];
  for (const e of all) for (const ps of ['::before', '::after']) { const s = getComputedStyle(e, ps); if (s.content !== 'none' && px(s.borderTopLeftRadius) > 0 && (s.borderRadius.includes('50%') || px(s.borderTopLeftRadius) > 100) && px(s.borderTopWidth) > 0) { rings++; ringList.push(((e.closest('section,header,footer') || {}).className || '').toString().slice(0, 14) + ps); } }
  for (const e of all) { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); if (s.borderRadius.includes('50%') && px(s.borderTopWidth) > 0 && r.width > 120 && !/^\d{1,2}$/.test((e.innerText || '').trim())) { rings++; ringList.push('el ' + String(e.className).slice(0, 20)); } }
  const svgArcs = [...document.querySelectorAll('svg circle, svg ellipse, svg path')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 120 && getComputedStyle(e).fill === 'none'; }).length;
  const chips = all.filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return r.height >= 18 && r.height <= 48 && r.width >= 24 && px(s.borderTopLeftRadius) >= r.height / 2 - 1 && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || px(s.borderTopWidth) > 0) && e.innerText && e.innerText.trim().length > 1 && e.innerText.length < 28 && !e.matches('.btn, .btn *'); });
  const card = [...document.querySelectorAll('header *, header')].find((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return px(s.borderTopLeftRadius) >= 12 && r.height >= 50 && r.width > 300 && s.backgroundColor !== 'rgba(0, 0, 0, 0)'; });
  const cs = card && getComputedStyle(card); const cr = card && card.getBoundingClientRect();
  const pill = [...document.querySelectorAll('header a, header button')].find((e) => /get early access/i.test(e.innerText));
  return { rings, ringList, svgArcs, chips: chips.length, chipSample: chips.slice(0, 10).map((e) => e.innerText.trim().slice(0, 18) + ' ' + Math.round(e.getBoundingClientRect().height)),
    card: card && { x: Math.round(cr.left), top: Math.round(cr.top), w: Math.round(cr.width), h: Math.round(cr.height), r: cs.borderRadius, bg: cs.backgroundColor, sh: cs.boxShadow.slice(0, 50), bd: cs.borderTopWidth + ' ' + cs.borderTopColor, blur: cs.backdropFilter },
    pill: pill && { bg: getComputedStyle(pill).backgroundColor, w: Math.round(pill.getBoundingClientRect().width), h: Math.round(pill.getBoundingClientRect().height) } };
};
const b = await chromium.launch({ channel: 'chrome' });
for (const [n, u] of Object.entries(T)) for (const [w, h, mob] of [[390, 844, true], [1440, 900, false]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob })).newPage();
  await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(2000);
  const top = await p.evaluate(m);
  await p.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' })); await p.waitForTimeout(900);
  const sc = await p.evaluate(m);
  console.log(n, w, JSON.stringify({ rings: top.rings, ringList: top.ringList, svgArcs: top.svgArcs, chips: top.chips, chipSample: top.chipSample }));
  console.log('   header top     ', JSON.stringify(top.card), 'pill', JSON.stringify(top.pill));
  console.log('   header scrolled', JSON.stringify(sc.card), 'pill', JSON.stringify(sc.pill));
}
await b.close();
