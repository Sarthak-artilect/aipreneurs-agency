import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const T = { v13: 'file://<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/intake/drafts/rohit-v13.5.1.html', v5: 'https://viralfind-preview.vercel.app/' };
const b = await chromium.launch({ channel: 'chrome' });
const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
for (const [n, u] of Object.entries(T)) for (const [w, h, m] of [[390, 844, true], [1440, 900, false]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m });
  const p = await ctx.newPage();
  await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(1800);
  // reveal facts
  const rv = await p.evaluate(() => { const els = [...document.querySelectorAll('[data-reveal]')]; const e = els[0]; const s = e ? getComputedStyle(e) : null; return { n: els.length, dur: s && s.transitionDuration, delay: [...new Set(els.map((x) => getComputedStyle(x).transitionDelay))].slice(0, 6), reduced: [...document.styleSheets].some((ss) => { try { return [...ss.cssRules].some((r) => r.media && /reduced-motion/.test(r.media.mediaText)); } catch (e) { return false; } }), hoverMedia: [...document.styleSheets].some((ss) => { try { return [...ss.cssRules].some((r) => r.media && /hover:\s*hover/.test(r.media.mediaText)); } catch (e) { return false; } }), anim: document.getAnimations().length, scrollTimelineKeyframes: document.getAnimations().filter((a) => a.timeline && a.timeline.constructor.name !== 'DocumentTimeline').length }; });
  // band colours via screenshot sample at x=6 at mid of each band
  const bands = await p.evaluate(() => [...document.querySelectorAll('main > *, body > section, section, .closing, .hero')].filter((e, i, a) => a.indexOf(e) === i && e.getBoundingClientRect().height > 250).map((e) => ({ cls: String(e.className).slice(0, 22), y: Math.round(e.getBoundingClientRect().top + scrollY), h: Math.round(e.getBoundingClientRect().height) })));
  const seen = []; const res = [];
  for (const bd of bands) {
    await p.evaluate((y) => window.scrollTo(0, y), bd.y + Math.min(bd.h / 2, 300) - h / 2); await p.waitForTimeout(500);
    const png = (await p.screenshot()).toString('base64');
    const px = await p.evaluate(async ({ png, x, y }) => { const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(x, y, 1, 1).data; return [d[0], d[1], d[2]]; }, { png, x: 6, y: Math.round(h / 2) });
    res.push(`${bd.cls}:${bd.h}px:#${px.map((v) => v.toString(16).padStart(2, '0')).join('')}:L${lum(px).toFixed(2)}`);
  }
  console.log(n, w, JSON.stringify(rv)); console.log('  bands', res.join(' | '));
  // hover rule text of draft/v5 btn
  if (!m) {
    const hv = await p.evaluate(() => { const rs = []; const walk = (rules) => { for (const r of rules) { if (r.cssRules && !r.selectorText) { walk(r.cssRules); } else if (r.selectorText && /:hover/.test(r.selectorText) && /btn|\.pill|button/.test(r.selectorText)) rs.push(r.cssText.slice(0, 140)); } }; for (const ss of document.styleSheets) { try { walk(ss.cssRules); } catch (e) {} } return rs.slice(0, 8); });
    console.log('  hover rules', JSON.stringify(hv));
    const act = await p.evaluate(() => { const rs = []; const walk = (rules) => { for (const r of rules) { if (r.cssRules && !r.selectorText) walk(r.cssRules); else if (r.selectorText && /:active|:focus-visible/.test(r.selectorText) && /btn|button|a:/.test(r.selectorText)) rs.push(r.cssText.slice(0, 120)); } }; for (const ss of document.styleSheets) { try { walk(ss.cssRules); } catch (e) {} } return rs.slice(0, 6); });
    console.log('  active/focus rules', JSON.stringify(act));
  }
  await ctx.close();
}
await b.close();
