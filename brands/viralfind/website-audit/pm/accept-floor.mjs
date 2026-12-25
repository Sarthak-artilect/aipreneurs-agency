// PM copy of measure/floor.mjs: Rohit's six axes, V13.5.1 against the built v2 (argv[2], default the local preview)
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
import fs from 'fs';
const TARGETS = {
  v13: 'file://<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/intake/drafts/rohit-v13.5.1.html',
  v2: process.argv[2] || 'http://localhost:4390/',
};
const measure = () => { if (!('innerText' in SVGElement.prototype)) Object.defineProperty(SVGElement.prototype, 'innerText', { get() { return this.textContent || ''; } });
  const vw = innerWidth, vh = innerHeight;
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const px = (s) => parseFloat(s);
  const o = {};
  o.screens = +(document.documentElement.scrollHeight / vh).toFixed(2);
  o.docH = document.documentElement.scrollHeight;
  const words = (t) => t.trim().split(/\s+/).filter(Boolean).length;
  const h1 = document.querySelector('h1');
  const hs = getComputedStyle(h1);
  o.h1 = { text: h1.innerText.replace(/\n/g, ' ').slice(0, 60), size: hs.fontSize, weight: hs.fontWeight, ls: hs.letterSpacing, lsEm: +(px(hs.letterSpacing) / px(hs.fontSize)).toFixed(3), lh: hs.lineHeight, words: words(h1.innerText), top: Math.round(h1.getBoundingClientRect().top + scrollY) };
  const h2s = [...document.querySelectorAll('h2')].filter(vis);
  const h2sz = h2s.map((e) => px(getComputedStyle(e).fontSize));
  const h2w = h2s.map((e) => words(e.innerText));
  const h2f = getComputedStyle(h2s[0]);
  o.h2 = { n: h2s.length, maxSize: Math.max(...h2sz), minSize: Math.min(...h2sz), weight: h2f.fontWeight, lsEm: +(px(h2f.letterSpacing) / px(h2f.fontSize)).toFixed(3), words: h2w, maxWords: Math.max(...h2w), avgWords: +(h2w.reduce((a, b) => a + b, 0) / h2w.length).toFixed(1), texts: h2s.map((e) => e.innerText.replace(/\n/g, ' ').slice(0, 60)) };
  const fam = getComputedStyle(document.body).fontFamily.slice(0, 60);
  o.bodyFont = fam; o.h1Font = hs.fontFamily.slice(0, 60);
  const leadEl = [...document.querySelectorAll('p')].filter(vis).find((e) => e.getBoundingClientRect().top < vh * 1.3 && words(e.innerText) > 8);
  o.lead = leadEl ? { size: getComputedStyle(leadEl).fontSize, weight: getComputedStyle(leadEl).fontWeight, words: words(leadEl.innerText) } : null;
  const eb = [...document.querySelectorAll('*')].filter((e) => vis(e) && e.children.length === 0 && getComputedStyle(e).textTransform === 'uppercase' && e.innerText.trim().length > 3 && px(getComputedStyle(e).fontSize) < 16);
  const ebs = eb.map((e) => px(getComputedStyle(e).fontSize));
  o.eyebrow = { n: eb.length, sizes: [...new Set(ebs)].slice(0, 6), first: eb[0] ? { text: eb[0].innerText.slice(0, 30), size: getComputedStyle(eb[0]).fontSize, ls: getComputedStyle(eb[0]).letterSpacing, weight: getComputedStyle(eb[0]).fontWeight } : null };
  // smallest text
  const tn = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { if (!n.nodeValue.trim()) continue; const e = n.parentElement; if (!vis(e) || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(e.tagName)) continue; tn.push(px(getComputedStyle(e).fontSize)); }
  o.text = { nodes: tn.length, min: Math.min(...tn), under12: tn.filter((x) => x < 12).length, under14: tn.filter((x) => x < 14).length, weights: [...new Set([...document.querySelectorAll('h1,h2,h3,button,a')].filter(vis).map((e) => getComputedStyle(e).fontWeight))].sort() };
  // header
  const fixed = [...document.querySelectorAll('*')].filter((e) => { const s = getComputedStyle(e); return (s.position === 'fixed' || s.position === 'sticky') && vis(e); });
  o.fixed = fixed.map((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { tag: e.tagName, cls: String(e.className).slice(0, 40), top: Math.round(r.top), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), radius: s.borderRadius, bg: s.backgroundColor, sh: s.boxShadow.slice(0, 50), bdf: s.backdropFilter.slice(0, 20), links: [...e.querySelectorAll('a')].filter(vis).length, btns: [...e.querySelectorAll('button')].filter(vis).length }; }).slice(0, 8);
  const hdr = document.querySelector('header') || document.querySelector('nav');
  if (hdr) { const r = hdr.getBoundingClientRect(); const s = getComputedStyle(hdr); o.header = { tag: hdr.tagName, cls: String(hdr.className).slice(0, 40), pos: s.position, x: Math.round(r.left), top: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), radius: s.borderRadius, bg: s.backgroundColor, sh: s.boxShadow.slice(0, 60), border: s.borderBottomWidth + ' ' + s.borderBottomColor, links: [...hdr.querySelectorAll('a')].filter(vis).map((a) => a.innerText.trim()).filter(Boolean), btns: [...hdr.querySelectorAll('button, a')].filter(vis).map((b) => ({ t: b.innerText.trim().slice(0, 25), bg: getComputedStyle(b).backgroundColor, h: Math.round(b.getBoundingClientRect().height), radius: getComputedStyle(b).borderRadius })).filter((b) => b.bg !== 'rgba(0, 0, 0, 0)') }; }
  // scroll containers
  const sc = [...document.querySelectorAll('*')].filter((e) => { if (e === document.body || e === document.documentElement) return false; const s = getComputedStyle(e); const ox = /(auto|scroll)/.test(s.overflowX), oy = /(auto|scroll)/.test(s.overflowY); return (ox && e.scrollWidth > e.clientWidth + 2) || (oy && e.scrollHeight > e.clientHeight + 2); });
  o.scrollers = sc.map((e) => { const s = getComputedStyle(e); return { cls: String(e.className).slice(0, 36), x: /(auto|scroll)/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 2, y: /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 2, cw: e.clientWidth, sw: e.scrollWidth, ch: e.clientHeight, sh: e.scrollHeight, snap: s.scrollSnapType !== 'none' }; });
  o.snapAny = [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).scrollSnapType !== 'none').length;
  o.railsX = o.scrollers.filter((s) => s.x).length; o.nestedY = o.scrollers.filter((s) => s.y).length;
  o.htmlOverflowX = document.documentElement.scrollWidth > innerWidth + 1;
  o.smoothScroll = getComputedStyle(document.documentElement).scrollBehavior;
  // bands
  const secs = [...document.querySelectorAll('main > *, body > section, body > div > section, body > main > section, section')].filter(vis);
  const seen = new Set(); const bands = [];
  for (const e of secs) { if (seen.has(e)) continue; seen.add(e); const s = getComputedStyle(e); const r = e.getBoundingClientRect(); if (r.height < 150) continue; bands.push({ cls: String(e.className).slice(0, 24), h: Math.round(r.height), bg: s.backgroundColor, grad: s.backgroundImage !== 'none' ? s.backgroundImage.slice(0, 50) : null }); }
  o.bands = bands.slice(0, 30);
  // depth: gradients, shadows, glows, arcs, backdrop
  const all = [...document.querySelectorAll('body *')].filter(vis);
  o.depth = {
    radialGradients: all.filter((e) => /radial-gradient/.test(getComputedStyle(e).backgroundImage)).length,
    linearGradients: all.filter((e) => /linear-gradient/.test(getComputedStyle(e).backgroundImage)).length,
    shadows: all.filter((e) => getComputedStyle(e).boxShadow !== 'none').length,
    bigShadows: all.filter((e) => { const m = getComputedStyle(e).boxShadow.match(/(\d+)px \d+px (\d+)px/); return m && +m[2] >= 40; }).length,
    backdrop: all.filter((e) => getComputedStyle(e).backdropFilter !== 'none').length,
    svgs: document.querySelectorAll('svg').length, imgs: document.querySelectorAll('img').length, canvas: document.querySelectorAll('canvas, video').length,
    pseudoArcs: [...document.querySelectorAll('body *')].filter((e) => { const b = getComputedStyle(e, '::before'), a = getComputedStyle(e, '::after'); return (b.content !== 'none' && b.borderRadius === '50%' && px(b.borderWidth) > 0) || (a.content !== 'none' && a.borderRadius === '50%' && px(a.borderWidth) > 0); }).length,
  };
  // cards: elements with radius>=10 border and width 160-700
  const cards = all.filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return px(s.borderTopLeftRadius) >= 10 && r.width >= 160 && r.width <= 700 && r.height >= 80 && (px(s.borderTopWidth) > 0 || s.boxShadow !== 'none') && s.backgroundColor !== 'rgba(0, 0, 0, 0)'; });
  const tally = {};
  for (const e of cards) { const s = getComputedStyle(e); const k = [s.borderTopLeftRadius, s.borderTopWidth, s.borderTopColor, s.backgroundColor, s.boxShadow.slice(0, 48)].join(' | '); tally[k] = (tally[k] || 0) + 1; }
  o.cardStyles = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 4);
  o.cardCount = cards.length;
  const pills = all.filter((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return r.height <= 40 && r.height >= 18 && r.width >= 24 && px(s.borderTopLeftRadius) >= r.height / 2 - 1 && s.backgroundColor !== 'rgba(0, 0, 0, 0)' && e.innerText && e.innerText.trim().length > 0 && e.innerText.length < 28 && e.children.length < 3; });
  o.chips = pills.length;
  o.circles = all.filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return Math.abs(r.width - r.height) < 2 && r.width >= 20 && r.width <= 56 && px(s.borderTopLeftRadius) >= r.width / 2 - 1 && /^\d{1,2}$/.test((e.innerText || '').trim()); }).length;
  const txt = document.body.innerText;
  o.has = { flagship: /flagship/i.test(txt), plus: /\+/.test([...document.querySelectorAll('summary, button, .faq *')].map((e) => e.innerText).join('')), mcpConnector: /MCP/.test(txt), faqDetails: document.querySelectorAll('details').length };
  o.btnStyles = [...document.querySelectorAll('a, button')].filter((e) => vis(e) && /get early access|register interest|see it in action|see the demo/i.test(e.innerText)).slice(0, 12).map((e) => { const s = getComputedStyle(e); return { t: e.innerText.trim().slice(0, 28), bg: s.backgroundColor, color: s.color, radius: s.borderRadius, h: Math.round(e.getBoundingClientRect().height), w: Math.round(e.getBoundingClientRect().width), fs: s.fontSize, fw: s.fontWeight, sh: s.boxShadow.slice(0, 40), trans: s.transitionProperty.slice(0, 30), bd: s.borderTopWidth + ' ' + s.borderTopColor }; });
  o.reveal = { opacity0: all.filter((e) => getComputedStyle(e).opacity === '0').length, transformedBelow: all.filter((e) => getComputedStyle(e).transform !== 'none' && e.getBoundingClientRect().top > vh).length };
  o.io = typeof IntersectionObserver;
  o.bodyBg = getComputedStyle(document.body).backgroundColor;
  o.firstScreen = { h1Top: Math.round(h1.getBoundingClientRect().top), h1InScreen: h1.getBoundingClientRect().bottom <= vh };
  return o;
};
const out = {};
const b = await chromium.launch({ channel: 'chrome' });
for (const [name, url] of Object.entries(TARGETS)) {
  for (const [vp, w, h, mobile] of [['390', 390, 844, true], ['1440', 1440, 900, false]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 80)));
    await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2200);
    const r = await p.evaluate(measure);
    // header at 0 and after scroll 400
    r.errors = errs;
    const hdrState = async () => p.evaluate(() => { const hd = document.querySelector('header') || document.querySelector('nav'); if (!hd) return null; const s = getComputedStyle(hd); const rr = hd.getBoundingClientRect(); return { top: Math.round(rr.top), w: Math.round(rr.width), h: Math.round(rr.height), bg: s.backgroundColor, sh: s.boxShadow.slice(0, 60), radius: s.borderRadius, cls: String(hd.className).slice(0, 40) }; });
    r.headerTop = await hdrState();
    await p.evaluate(() => window.scrollTo(0, 500)); await p.waitForTimeout(900);
    r.headerScrolled = await hdrState();
    // reveal check: scroll to a lower position and count opacity<1 elements
    out[`${name}-${vp}`] = r;
    await ctx.close();
  }
}
await b.close();
fs.writeFileSync('<workspace>/01_Projects/viralfind-revamp/clients/viralfind/audit/pm/accept-floor.json', JSON.stringify(out, null, 1));
console.log('done');
