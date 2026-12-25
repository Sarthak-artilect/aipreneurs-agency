// PM acceptance (first look): the content and behaviour checks of every section row in design/SELL-PLAN.json pages.home.
// Usage: node clients/viralfind/audit/pm/accept-content.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const URL = process.argv[2] || 'http://localhost:4390/';
const ROOT = '<workspace>/01_Projects/viralfind-revamp/clients/viralfind/';
const launch = JSON.parse(fs.readFileSync(ROOT + 'source/facts/launch.json', 'utf8'));
const samples = JSON.parse(fs.readFileSync(ROOT + 'source/facts/samples.json', 'utf8'));
const creators = JSON.parse(fs.readFileSync(ROOT + 'source/facts/creators.json', 'utf8'));
const out = {};
const log = (k, v) => { out[k] = v; console.log(k.padEnd(28), typeof v === 'string' ? v : JSON.stringify(v)); };
const b = await chromium.launch({ channel: 'chrome' });
const phoneCtx = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

// ---------- 1) at load, before any scroll (390) ----------
{
  const ctx = await b.newContext(phoneCtx); const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  log('opacity0 waiting (load)', await p.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return parseFloat(cs.opacity) < 0.05 && r.width > 8 && r.height > 8 && !e.closest('dialog,[aria-hidden="true"]'); }).map((e) => (e.closest('section') || {}).id + ' .' + String(e.className).slice(0, 30))));
  log('hero', await p.evaluate(() => {
    const k = document.querySelector('.hero .eyebrow'), h1 = document.querySelector('h1'), lead = document.querySelector('.hero .lead'), fr = document.querySelector('.hero .friction');
    const by = document.querySelector('.hero [class*=byline]'); const img = by && by.querySelector('img');
    const cta = document.querySelector('.hero .btn:not(.btn--text)'); const see = document.querySelector('.hero .btn--text');
    return { kicker: k.innerText, kickerPx: getComputedStyle(k).fontSize, h1: h1.innerText.replace(/\n/g, ' '), lead: lead.innerText, sentences: lead.innerText.split(/[.!?](\s|$)/).filter((s) => s && s.trim().length > 2).length, friction: fr.innerText, byline: by && by.innerText.replace(/\n/g, ' · '), portraitBottom: img && Math.round(img.getBoundingClientRect().bottom), portraitAlt: img && img.alt, ctaTop: Math.round(cta.getBoundingClientRect().top), ctaBottom: Math.round(cta.getBoundingClientRect().bottom), seeBg: getComputedStyle(see).backgroundColor, seeHref: see.getAttribute('href') };
  }));
  log('header', await p.evaluate(() => {
    const hd = document.querySelector('header'); const r = hd.getBoundingClientRect();
    const menu = [...hd.querySelectorAll('button')].find((x) => /menu/i.test(x.getAttribute('aria-label') || x.innerText)); const mr = menu && menu.getBoundingClientRect();
    return { h: Math.round(r.height), pos: getComputedStyle(hd).position, menu: mr && [Math.round(mr.width), Math.round(mr.height)], menuLabel: menu && (menu.getAttribute('aria-label') || menu.innerText) };
  }));
  // header pill at every half-screen stop
  const stops = await p.evaluate(() => document.documentElement.scrollHeight);
  const miss = [];
  for (let y = 0; y < stops; y += 422) {
    await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(120);
    const ok = await p.evaluate(() => { const b = [...document.querySelectorAll('header .btn')].find((x) => /get early access/i.test(x.innerText)); if (!b) return 'none'; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.top >= 0 && r.bottom <= innerHeight && (b === e || b.contains(e)) ? 'ok' : `off ${Math.round(r.top)} top=${e && e.className}`; });
    if (ok !== 'ok') miss.push(y + ':' + ok);
  }
  log('pill every stop (390)', miss.length ? miss : 'on screen and on top at every stop');
  // email step: open from the hero, fields, order, network, Esc
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(300);
  const reqs = []; p.on('request', (r) => reqs.push(r.url()));
  await p.locator('.hero .btn:not(.btn--text)').first().tap(); await p.waitForTimeout(600);
  const sheet = await p.evaluate(() => {
    const d = document.querySelector('dialog[open]'); if (!d) return null;
    const inputs = [...d.querySelectorAll('input:not([type=hidden]),select,textarea')].map((i) => ({ type: i.type, label: (i.labels && i.labels[0] && i.labels[0].innerText) || i.getAttribute('aria-label') }));
    const txt = d.innerText; return { inputs, notConnectedBeforeContinue: txt.indexOf('Sign-up is not connected yet') > -1 && txt.indexOf('Sign-up is not connected yet') < txt.lastIndexOf('Continue'), text: txt.replace(/\n+/g, ' | ').slice(0, 220) };
  });
  reqs.length = 0;
  await p.locator('dialog[open] input[type=email]').fill('test@example.com').catch(() => {});
  await p.locator('dialog[open] button', { hasText: 'Continue' }).first().tap().catch(() => {}); await p.waitForTimeout(800);
  const afterSubmit = await p.evaluate(() => { const d = document.querySelector('dialog[open]'); return d ? d.innerText.replace(/\n+/g, ' | ').slice(0, 200) : 'closed'; });
  const netAfterOpen = reqs.filter((u) => !/\.(webp|png|jpg|avif|woff2?|svg|css|js)(\?|$)/.test(u));
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  log('email step', { ...sheet, afterSubmit, requestsAfterOpen: netAfterOpen, closedByEsc: !(await p.evaluate(() => !!document.querySelector('dialog[open]'))) });
  // pricing sheets name plan and region
  const named = [];
  for (const reg of ['india', 'global']) {
    await p.locator(`#pricing [data-region="${reg}"]`).scrollIntoViewIfNeeded(); await p.locator(`#pricing [data-region="${reg}"]`).tap(); await p.waitForTimeout(500);
    for (let i = 0; i < 2; i++) {
      const btn = p.locator('#pricing .btn').filter({ hasText: 'Register interest' }).nth(i);
      await btn.scrollIntoViewIfNeeded(); await btn.tap(); await p.waitForTimeout(500);
      named.push(reg + ' ' + i + ': ' + (await p.evaluate(() => { const d = document.querySelector('dialog[open]'); return d ? d.innerText.split('\n').filter(Boolean).slice(0, 3).join(' | ') : 'no sheet'; })));
      await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    }
  }
  log('pricing sheets', named);
  await ctx.close();
}

// ---------- 2) the demo: positions, controls, re-sort timing (390) ----------
for (const vp of [phoneCtx, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }]) {
  const ctx = await b.newContext(vp); const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); const t0 = Date.now(); await p.waitForTimeout(300);
  const W = vp.viewport.width;
  log(`demo controls ${W}`, await p.evaluate(() => {
    const win = document.querySelector('.demo__win'); const sz = (sel) => [...document.querySelectorAll(sel)].map((e) => { const r = e.getBoundingClientRect(); return { t: e.innerText.trim().replace(/\s+/g, ' '), w: Math.round(r.width), h: Math.round(r.height), vis: r.width > 0 && r.height > 0 }; });
    return { winTop: Math.round(win.getBoundingClientRect().top + scrollY), tabs: sz('#demo [data-screen]'), chips: sz('#demo [data-niche]'), rank: sz('#demo [data-rank]') };
  }));
  const order = () => p.evaluate(() => [...document.querySelectorAll('#demo [data-feed] .reel')].map((r) => ({ r, y: r.getBoundingClientRect().top, vis: getComputedStyle(r).display !== 'none' && r.getBoundingClientRect().height > 0 && parseFloat(getComputedStyle(r).opacity) > 0.5 })).filter((x) => x.vis).sort((a, b) => a.y - b.y).map(({ r }) => (r.querySelector('.reel__h') || {}).innerText + ' ' + (r.querySelector('.x') || {}).innerText + ' ' + ((r.querySelector('.reel__v, [class*=views]') || {}).innerText || '')).slice(0, 6));
  const before = await order();
  // wait at rest 4 s: nothing should re-sort without a scroll
  await p.waitForTimeout(4000);
  const atRest = await order();
  // first scroll: bring the window face-on
  await p.mouse.wheel(0, Math.round(vp.viewport.height * 0.5)); const tScroll = Date.now();
  const sy0 = await p.evaluate(() => scrollY);
  const timeline = []; let last = JSON.stringify(atRest);
  for (let k = 0; k < 40; k++) { await p.waitForTimeout(100); const o = await order(); const s = JSON.stringify(o); if (s !== last) { timeline.push({ ms: Date.now() - tScroll, first: o[0] }); last = s; } }
  const sy1 = await p.evaluate(() => scrollY);
  const after = await order();
  await p.waitForTimeout(3000); const later = await order();
  const anims = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.getComputedTiming().iterations === Infinity).map((a) => (a.effect.target && (a.effect.target.className || a.effect.target.tagName)) + ' ' + (a.animationName || '')));
  log(`demo re-sort ${W}`, { before, atRestChanged: JSON.stringify(before) !== JSON.stringify(atRest), timeline, after, changedLater: JSON.stringify(after) !== JSON.stringify(later), scrollHeldOrMoved: [sy0, sy1], infiniteAnims: anims });
  log(`demo text ${W}`, await p.evaluate(() => { const t = document.querySelector('#demo').innerText; return { captured: /captured/i.test(t), nov30: /30 Nov/.test(t), illustrative: /illustrative/i.test(t) }; }));
  await ctx.close();
}
// reduced motion: final order shown, at load
{
  const ctx = await b.newContext({ ...phoneCtx, reducedMotion: 'reduce' }); const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  log('demo reduced motion', await p.evaluate(() => [...document.querySelectorAll('#demo [data-feed] .reel')].filter((r) => r.getBoundingClientRect().height > 0 && getComputedStyle(r).display !== 'none').sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map((r) => (r.querySelector('.reel__h') || {}).innerText + ' ' + (r.querySelector('.x') || {}).innerText).slice(0, 6)));
  // mcp under reduced motion
  await p.locator('#mcp').scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
  log('mcp reduced motion', await p.evaluate(() => document.querySelector('#mcp').innerText.replace(/\n+/g, ' | ').slice(0, 400)));
  await ctx.close();
}

// ---------- 3) sections: ranking, founder, features, how, pricing, mcp, faq, closing, footer (390) ----------
{
  const ctx = await b.newContext(phoneCtx); const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H + 1000; y += 400) { await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(80); }
  await p.waitForTimeout(1200);
  const text = (sel) => p.evaluate((s) => { const e = document.querySelector(s); return e ? e.innerText.replace(/\n+/g, ' | ') : null; }, sel);
  // ranking
  const rows = async () => p.evaluate(() => [...document.querySelectorAll('#ranking li, #ranking [data-row], #ranking .rank__row')].filter((r) => r.getBoundingClientRect().height > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map((r) => r.innerText.replace(/\n+/g, ' ')).slice(0, 8));
  const rh = async () => p.evaluate(() => Math.round(document.querySelector('#ranking').getBoundingClientRect().height));
  const rk = {}; const hgt = {};
  for (const m of ['outlier', 'views', 'eng', 'outlier']) { const s = p.locator(`#ranking [data-sort="${m}"]`); await s.scrollIntoViewIfNeeded(); await s.tap(); await p.waitForTimeout(900); rk[m] = await rows(); hgt[m] = await rh(); }
  log('ranking rows', rk); log('ranking heights', hgt);
  log('ranking sizes', await p.evaluate(() => [...document.querySelectorAll('#ranking [data-sort]')].map((e) => Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height))));
  log('ranking text', await text('#ranking'));
  log('worked example count', await p.evaluate(() => { const t = document.querySelector('main').innerText; return { '97K': (t.match(/97K/g) || []).length, '636K': (t.match(/636K/g) || []).length, 'normally gets 97K': (t.match(/normally gets 97K/g) || []).length }; }));
  // founder
  log('founder', await p.evaluate(() => {
    const s = document.querySelector('#founder'); const name = [...s.querySelectorAll('h2,h3,b,strong,p,span')].find((e) => e.innerText.trim() === 'Rohit Khatri');
    const cta = [...s.querySelectorAll('.btn:not(.btn--text)')].find((e) => /get early access/i.test(e.innerText)); const img = s.querySelector('img');
    const small = [...s.querySelectorAll('p, li, small, span')].filter((e) => e.children.length === 0 && e.innerText.trim().length > 20).map((e) => ({ t: e.innerText.trim().slice(0, 50), px: getComputedStyle(e).fontSize }));
    const handle = [...s.querySelectorAll('a')].find((a) => /rohitkhatri/.test(a.href));
    const nameR = name && name.getBoundingClientRect(), ctaR = cta && cta.getBoundingClientRect(), imgR = img && img.getBoundingClientRect();
    return { nameToCta: nameR && ctaR ? Math.round(ctaR.top - nameR.bottom) : null, portraitNameSameScreen: imgR && nameR ? Math.max(imgR.bottom, nameR.bottom) - Math.min(imgR.top, nameR.top) <= innerHeight : null, alt: img && img.alt, handle: handle && { href: handle.href, target: handle.target, rel: handle.rel, label: handle.getAttribute('aria-label'), text: handle.innerText }, small, text: s.innerText.replace(/\n+/g, ' | ') };
  }));
  log('founder bg in launch.json', await p.evaluate((bg) => document.querySelector('#founder').innerText.replace(/\s+/g, ' ').includes(bg), launch.founder.background));
  // features
  log('features', await p.evaluate(() => { const s = document.querySelector('#features'); const cards = [...s.querySelectorAll('article, li, [data-feature], .feat')].filter((c) => c.getBoundingClientRect().height > 40); return { n: cards.length, titles: [...s.querySelectorAll('h3')].map((h) => h.innerText), chips: [...s.querySelectorAll('[data-screen], [data-open], button')].map((x) => x.innerText.trim().replace(/\s+/g, ' ')).slice(0, 14), hiddenWords: [...s.querySelectorAll('[aria-hidden="true"]')].filter((e) => !e.parentElement.closest('[aria-hidden="true"]')).reduce((n, e) => n + (e.innerText || '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length, 0), text: s.innerText.replace(/\n+/g, ' | ') }; }));
  // features: a card opens the demo on its screen
  const fb = p.locator('#features [data-screen], #features [data-open]').nth(0);
  if (await fb.count()) { const want = await fb.evaluate((e) => e.dataset.screen || e.dataset.open); await fb.scrollIntoViewIfNeeded(); await fb.tap(); await p.waitForTimeout(1500); log('feature opens demo', { want, pressed: await p.evaluate(() => [...document.querySelectorAll('#demo [data-screen][aria-pressed="true"]')].map((e) => e.dataset.screen)), demoTopNow: await p.evaluate(() => Math.round(document.querySelector('.demo__win').getBoundingClientRect().top)) }); }
  // how: steps, tabs, height, auto-advance
  await p.locator('#how').scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
  const howH = []; const tabs = p.locator('#how [role=tab], #how [data-step]');
  const nt = await tabs.count();
  const pressed0 = await p.evaluate(() => [...document.querySelectorAll('#how [role=tab], #how [data-step]')].findIndex((e) => e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true'));
  await p.waitForTimeout(6000);
  const pressed6 = await p.evaluate(() => [...document.querySelectorAll('#how [role=tab], #how [data-step]')].findIndex((e) => e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true'));
  const stepTexts = [];
  for (let i = 0; i < nt; i++) { await tabs.nth(i).tap(); await p.waitForTimeout(500); howH.push(await p.evaluate(() => Math.round(document.querySelector('#how').getBoundingClientRect().height))); stepTexts.push(await p.evaluate(() => { const pn = document.querySelector('#how [role=tabpanel]:not([hidden]), #how [data-panel]'); return pn ? pn.innerText.replace(/\n+/g, ' | ').slice(0, 300) : null; })); }
  log('how', { tabs: nt, sizes: await p.evaluate(() => [...document.querySelectorAll('#how [role=tab], #how [data-step]')].map((e) => Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height))), autoAdvance: pressed0 !== pressed6, pressed0, pressed6, heights: howH, struck: await p.evaluate(() => [...document.querySelectorAll('#how *')].filter((e) => /line-through/.test(getComputedStyle(e).textDecorationLine) || e.tagName === 'S' || e.tagName === 'DEL').length), text: await text('#how') });
  log('how step screens', stepTexts);
  // pricing
  log('pricing', await p.evaluate(() => {
    const s = document.querySelector('#pricing'); const st = s.getBoundingClientRect().top; const price = s.querySelector('[data-priceline] b, .pl__price b');
    return { firstPriceFromAnchor: Math.round(price.getBoundingClientRect().top - st), switch: [...s.querySelectorAll('[data-region]')].map((e) => e.innerText + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)), text: s.innerText.replace(/\n+/g, ' | ') };
  }));
  const pg = p.locator('#pricing [data-region="global"]'); await pg.tap(); await p.waitForTimeout(800);
  log('pricing global', await p.evaluate(() => ({ prices: [...document.querySelectorAll('#pricing .pl__price')].map((e) => e.innerText), h: Math.round(document.querySelector('#pricing').getBoundingClientRect().height) })));
  await p.locator('#pricing [data-region="india"]').tap(); await p.waitForTimeout(600);
  // mcp height at load vs after typing (if input exists)
  log('mcp', await p.evaluate(() => { const s = document.querySelector('#mcp'); return { h: Math.round(s.getBoundingClientRect().height), screens: +(s.getBoundingClientRect().height / innerHeight).toFixed(3), inputs: s.querySelectorAll('input,textarea').length, small: [...s.querySelectorAll('p,small,li,span')].filter((e) => e.children.length === 0 && /verification|endorsement/i.test(e.innerText)).map((e) => e.innerText.trim().slice(0, 40) + ' ' + getComputedStyle(e).fontSize), text: s.innerText.replace(/\n+/g, ' | ') }; }));
  // faq
  log('faq', await p.evaluate(() => { const s = document.querySelector('#faq'); const q = [...s.querySelectorAll('summary, button[aria-expanded]')]; return { n: q.length, sizes: q.map((e) => Math.round(e.getBoundingClientRect().height)), open: s.querySelectorAll('details[open], [aria-expanded="true"]').length, qs: q.map((e) => e.innerText.trim()) }; }));
  log('faq answers', await p.evaluate(() => [...document.querySelectorAll('#faq details')].map((d) => { const s = d.querySelector('summary'); const c = d.cloneNode(true); c.querySelector('summary').remove(); return [s.innerText.trim(), c.textContent.replace(/\s+/g, ' ').trim()]; })));
  // closing + footer
  log('closing', await p.evaluate(() => {
    const s = document.querySelector('main section:last-of-type, .cl, #closing'); const cta = s.querySelector('.btn'); const by = s.querySelector('[class*=byline]'); const fr = s.querySelector('.friction');
    const c = cta.getBoundingClientRect(), y = by && by.getBoundingClientRect();
    const gap = y ? Math.max(0, Math.max(y.top - c.bottom, c.top - y.bottom), Math.max(y.left - c.right, c.left - y.right)) : null;
    return { friction: fr && fr.innerText, heroFriction: document.querySelector('.hero .friction').innerText, same: fr && fr.innerText === document.querySelector('.hero .friction').innerText, bylineGap: gap, next: s.nextElementSibling && s.nextElementSibling.tagName, text: s.innerText.replace(/\n+/g, ' | ') };
  }));
  log('footer', await p.evaluate(() => {
    const f = document.querySelector('footer'); const ph = (el) => (el.innerText.match(/needs client input/gi) || []).length;
    const main = document.querySelector('main');
    const links = [...f.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    const deadIn = links.filter((h) => h && h.startsWith('#') && h.length > 1 && !document.querySelector(h));
    const smallText = [...f.querySelectorAll('*')].filter((e) => e.children.length === 0 && e.innerText && e.innerText.trim() && parseFloat(getComputedStyle(e).fontSize) < 14).map((e) => e.innerText.trim().slice(0, 30) + ' ' + getComputedStyle(e).fontSize);
    const aboveFooter = [...main.querySelectorAll('*')].filter((e) => e.children.length === 0 && /needs client input/i.test(e.textContent) && e.getBoundingClientRect().height > 0).map((e) => (e.closest('section') || {}).id + ': ' + e.textContent.trim().slice(0, 70));
    return { inFooter: ph(f), aboveFooter, links, deadIn, smallText, h: Math.round(f.getBoundingClientRect().height), text: f.innerText.replace(/\n+/g, ' | ') };
  }));
  log('header links (1440 check below)', 'see next');
  // whole page banned words
  log('banned words', await p.evaluate(() => { const t = document.body.innerText; const words = ['Sandcastles', 'GST', 'GSTIN', 'all-inclusive', 'Most popular', 'Best value', 'Studio', '4,999', '$99', '160 credits', 'yearly', 'Yearly', '2 months free', 'captured', '30 Nov', 'llustrative', 'unlike', 'exclusive', 'available now', 'Fictional sample', 'testimonial', 'Featured', 'Flagship plan']; return Object.fromEntries(words.map((w) => [w, (t.split(w).length - 1)])); }));
  log('first/only words', await p.evaluate(() => { const t = document.querySelector('main').innerText; return (t.match(/[^.|\n]{0,40}\b(first|only)\b[^.|\n]{0,40}/gi) || []); }));
  await ctx.close();
}
// ---------- 4) desktop header links ----------
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  log('header links 1440', await p.evaluate(() => [...document.querySelectorAll('header nav a')].filter((a) => a.getBoundingClientRect().width > 0).map((a) => a.innerText.trim() + ' -> ' + a.getAttribute('href') + (a.getAttribute('href').startsWith('#') ? (document.querySelector(a.getAttribute('href')) ? ' ok' : ' MISSING') : ''))));
  log('header 1440 pill', await p.evaluate(() => { const b = document.querySelector('header .btn'); return getComputedStyle(b).backgroundColor; }));
  await ctx.close();
}
await b.close();
fs.writeFileSync(ROOT + 'audit/pm/accept-content.json', JSON.stringify(out, null, 1));
