// B4 / B5 / B6 / B8 / B10 / B11 / B14 / B15: layout measurements on the real build. Usage: node layout.mjs <check> (word|column|chips|areaLabels|sections|breaks|proof)
import { serve, launchBrowser, open } from './lib.mjs';
const which = process.argv[2];
const s = await serve(); const b = await launchBrowser();
const slugs = ['downtown', 'palm-jumeirah', 'dubai-marina', 'business-bay', 'jumeirah-village-circle', 'jumeirah-lake-towers', 'the-greens', 'al-badia-hillside', 'al-barsha-south', 'dubai-creek-harbour', 'dubai-maritime-city', 'dubai-production-city', 'dubai-sport-city', 'jumeirah-beach-residence'];
const R = (x) => Math.round(x * 10) / 10;
try {
  if (which === 'word') { // B4 + B10 (grid top identical before and after picks): every area at 4 sizes, by a real chip click from the first visit
    for (const [w, h] of [[390, 844], [1024, 768], [1440, 900], [1470, 840]]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
      await page.waitForTimeout(1400);
      const top0 = await page.evaluate(() => document.querySelector('[data-list="a"]').getBoundingClientRect().top + scrollY);
      const rows = [];
      for (const sl of slugs) {
        await page.evaluate((x) => { scrollTo(0, 0); document.querySelector(`a[data-area="${x}"]`).click(); }, sl);
        await page.waitForTimeout(1500);
        const m = await page.evaluate(() => {
          const wd = document.querySelector('[data-h1-word]'), box = wd.parentElement.getBoundingClientRect(), cs = getComputedStyle(wd);
          const rg = document.createRange(); rg.selectNodeContents(wd); const tr = rg.getBoundingClientRect();
          const lines = new Set([...rg.getClientRects()].map((r) => Math.round(r.top))).size;
          const top = document.querySelector('[data-list="a"]').getBoundingClientRect().top + scrollY;
          return { name: wd.textContent, stretch: parseFloat(cs.fontStretch), size: parseFloat(cs.fontSize), textW: tr.width, boxW: box.width, lines, fits: tr.right <= box.right + 0.5 && tr.left >= box.left - 8, top, sw: document.documentElement.scrollWidth, iw: innerWidth, wordH: wd.getBoundingClientRect().height };
        });
        rows.push(m);
        await page.evaluate((x) => { scrollTo(0, 0); document.querySelector(`a[data-area="${x}"]`).click(); }, sl); // clear
        await page.waitForTimeout(900);
      }
      const bad = rows.filter((r) => r.stretch < 100 || r.lines !== 1 || !r.fits || R(r.top) !== R(top0) || r.sw > r.iw);
      console.log(`${w}x${h}: grid top at rest ${R(top0)}; ${rows.length} areas; min stretch ${Math.min(...rows.map((r) => r.stretch))}; max size ${Math.max(...rows.map((r) => r.size))}; tops ${[...new Set(rows.map((r) => R(r.top)))]}; bad ${bad.length} ${JSON.stringify(bad.map((r) => [r.name, r.stretch, r.lines, r.fits, R(r.top)]))}`);
      await ctx.close();
    }
  }
  if (which === 'column') { // B5
    for (const [w, h] of [[768, 1024], [1024, 768], [1280, 720], [1440, 900], [1470, 840], [1536, 864], [1728, 1117], [1920, 1080], [2560, 1440]]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
      await page.waitForTimeout(1200);
      const m = await page.evaluate(() => {
        const L = (sel) => { const e = document.querySelector(sel); return e ? e.getBoundingClientRect() : null; };
        const h1 = L('.coll-h1__txt, .coll-head__txt'), pill = L('.coll-pill__btn'), chip = L('.area-chips li'), count = L('[data-count]'), card = L('[data-list="a"] .card');
        const win = L('.coll-window'), map = L('.tool--map'), crumbs = L('.coll-crumbs'), cards = [...document.querySelectorAll('[data-list="a"] .card')].map((c) => c.getBoundingClientRect().right);
        const mapV = map && map.width ? map : L('.tool--filter');
        const ti = [...document.querySelectorAll('.trust--coll .trust__i')], t0 = ti[0].getBoundingClientRect(), t4 = ti[ti.length - 1].getBoundingClientRect(), band = L('.trust--coll'), lab = ti.map((i) => Math.round((i.querySelector('span').getBoundingClientRect().left - i.getBoundingClientRect().left) * 10) / 10), lines = ti.map((i) => Math.round(i.getBoundingClientRect().height));
        const rightEdge = Math.max(...cards.filter((x) => x <= innerWidth));
        return { left: { h1: h1.left, pill: pill.left, chip: chip.left, count: count.left, card: card.left, trust: t0.left }, right: { win: win.right, lastControl: mapV.right, lastCard: rightEdge, trust: t4.right }, trustBand: { h: Math.round(band.height * 10) / 10, labelOffsets: lab, itemH: lines } };
      });
      const lv = Object.values(m.left).map(R), rv = Object.values(m.right).map(R);
      const okL = Math.max(...lv) - Math.min(...lv) <= 1, okR = Math.max(...rv) - Math.min(...rv) <= 1;
      console.log(`${w}x${h}: left ${JSON.stringify(Object.fromEntries(Object.entries(m.left).map(([k, v]) => [k, R(v)])))} ${okL ? 'ok' : 'FAIL'}; right ${JSON.stringify(Object.fromEntries(Object.entries(m.right).map(([k, v]) => [k, R(v)])))} ${okR ? 'ok' : 'FAIL'}; trust band ${JSON.stringify(m.trustBand)}`);
      await ctx.close();
    }
  }
  if (which === 'chips') { // B6: every selected chip whole inside the rail's clear zone
    for (const [w, h] of [[360, 800], [375, 553], [390, 844], [1024, 768]]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
      await page.waitForTimeout(1300);
      const rows = [];
      for (const sl of slugs) {
        await page.evaluate((x) => { scrollTo(0, 0); document.querySelector(`a[data-area="${x}"]`).click(); }, sl);
        await page.waitForTimeout(700);
        rows.push(await page.evaluate((x) => { const rail = document.querySelector('.coll-rail'), r = rail.getBoundingClientRect(), c = document.querySelector(`a[data-area="${x}"]`).getBoundingClientRect(), cs = getComputedStyle(rail); const fl = parseFloat(cs.getPropertyValue('--fl')) || 0, fr = parseFloat(cs.getPropertyValue('--fr')) || 0; return { x, left: c.left - (r.left + fl), right: (r.right - fr) - c.right, w: c.width, fl, fr }; }, sl));
        await page.evaluate((x) => { scrollTo(0, 0); document.querySelector(`a[data-area="${x}"]`).click(); }, sl);
        await page.waitForTimeout(400);
      }
      const bad = rows.filter((r) => r.left < -0.5 || r.right < -0.5);
      console.log(`${w}x${h}: ${rows.length} selected chips; widest ${Math.max(...rows.map((r) => r.w))}; bad ${bad.length} ${JSON.stringify(bad)}`);
      await ctx.close();
    }
  }
  if (which === 'areaLabels') { // B8: 390x664 row-1 area labels do not wrap or cut (+ every phone size)
    for (const [w, h] of [[390, 664], [360, 640], [375, 553], [360, 800]]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
      await page.waitForTimeout(1300);
      const all = [];
      for (const sl of ['', ...slugs]) {
        if (sl) { await page.evaluate((x) => { scrollTo(0, 0); document.querySelector(`a[data-area="${x}"]`).click(); }, sl); await page.waitForTimeout(900); }
        all.push(...await page.evaluate((x) => [...document.querySelectorAll('.card__area')].map((a) => ({ area: x, t: a.textContent, wrap: a.getBoundingClientRect().height > 19, cut: a.scrollWidth > a.clientWidth + 0.5 })), sl));
        if (sl) { await page.evaluate((x) => { scrollTo(0, 0); document.querySelector(`a[data-area="${x}"]`).click(); }, sl); await page.waitForTimeout(500); }
      }
      const bad = all.filter((a) => a.wrap || a.cut);
      console.log(`${w}x${h}: ${all.length} area labels checked over rest + 14 picks; wrapped/cut ${bad.length} ${JSON.stringify([...new Set(bad.map((a) => a.t))])}`);
      await ctx.close();
    }
  }
  if (which === 'sections') { // B11
    for (const [w, h] of [[390, 844]]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
      await page.waitForTimeout(1300);
      const m = await page.evaluate(() => { const o = {}; for (const e of document.querySelectorAll('[data-section]')) { const r = e.getBoundingClientRect(); o[e.dataset.section] = Math.round(r.height * 10) / 10; } o.page = document.documentElement.scrollHeight; return o; });
      console.log(JSON.stringify(m), 'screens:', JSON.stringify(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, R(v / h)]))));
      await ctx.close();
    }
  }
  if (which === 'proof') { // B15
    for (const [w, h] of [[360, 800], [374, 800], [390, 844]]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/', w, h);
      const m = await page.evaluate(() => { const p = document.querySelector('.coll-pill__p'); return { t: p.textContent, w: p.clientWidth, sw: p.scrollWidth, stretch: getComputedStyle(p).fontStretch, lines: (() => { const r = document.createRange(); r.selectNodeContents(p); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; })(), h: p.getBoundingClientRect().height }; });
      console.log(`${w}x${h}`, JSON.stringify(m), m.sw <= m.w && m.lines === 1 ? 'whole, one line' : 'CUT or wrapped');
      await ctx.close();
    }
  }
} finally { await b.close(); await s.close(); }
