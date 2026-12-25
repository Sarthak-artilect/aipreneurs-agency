// B17: navy (#1B2140) against the pixels behind the H1 glyphs on the window view, 14 areas x 7 phone sizes. Two screenshots per check: with the text, and with it transparent;
// the glyph pixels are where they differ; the background there is the second shot. Targets: 4.5:1 for "Holiday homes in", 3:1 for the word.
import { serve, launchBrowser, open } from './lib.mjs';
import sharp from 'sharp';
const slugs = ['', 'downtown', 'palm-jumeirah', 'dubai-marina', 'business-bay', 'jumeirah-village-circle', 'jumeirah-lake-towers', 'the-greens', 'al-badia-hillside', 'al-barsha-south', 'dubai-creek-harbour', 'dubai-maritime-city', 'dubai-production-city', 'dubai-sport-city', 'jumeirah-beach-residence'];
const sizes = [[390, 844], [360, 800], [390, 664], [360, 640], [375, 553], [430, 932], [600, 960]];
const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const NAVY = lum(0x1B, 0x21, 0x40);
const cr = (L) => (Math.max(L, NAVY) + .05) / (Math.min(L, NAVY) + .05);
const s = await serve(); const b = await launchBrowser();
const all = [];
try {
  for (const [w, h] of sizes) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, timezoneId: 'Asia/Dubai' });
    for (const sl of slugs) {
      const page = await ctx.newPage();
      await page.goto(s.base + '/stays/dubai/' + (sl ? `?area=${sl}` : ''), { waitUntil: 'networkidle' });
      await page.evaluate(() => sessionStorage.clear()); await page.waitForTimeout(1500);
      await page.addStyleTag({ content: '[data-consent]{display:none!important}' });
      const g = await page.evaluate(() => { const r = (sel) => { const x = document.querySelector(sel).getBoundingClientRect(); return { x: x.left, y: x.top, w: x.width, h: x.height }; }; return { win: r('.coll-window'), pre: r('.coll-h1__pre'), word: r('[data-h1-word]'), text: document.querySelector('[data-h1-word]').textContent }; });
      const clip = { x: 0, y: Math.floor(g.win.y), width: w, height: Math.ceil(g.win.h) };
      const A = await page.screenshot({ clip });
      await page.addStyleTag({ content: '.coll-h1, .coll-h1 * { color: transparent !important; }' });
      const B = await page.screenshot({ clip });
      const [a, bb] = await Promise.all([sharp(A).raw().toBuffer({ resolveWithObject: true }), sharp(B).raw().toBuffer({ resolveWithObject: true })]);
      const ch = a.info.channels, W = a.info.width;
      const grp = { pre: [], word: [] };
      const inBox = (bx, x, y) => x >= bx.x && x <= bx.x + bx.w && y >= bx.y - clip.y && y <= bx.y - clip.y + bx.h;
      for (let y = 0; y < a.info.height; y++) for (let x = 0; x < W; x++) {
        const i = (y * W + x) * ch;
        const d = Math.abs(a.data[i] - bb.data[i]) + Math.abs(a.data[i + 1] - bb.data[i + 1]) + Math.abs(a.data[i + 2] - bb.data[i + 2]);
        if (d < 90) continue; // glyph body, not an anti-aliased edge
        const L = cr(lum(bb.data[i], bb.data[i + 1], bb.data[i + 2]));
        if (inBox(g.pre, x, y)) grp.pre.push(L); else if (inBox(g.word, x, y)) grp.word.push(L);
      }
      const p5 = (arr) => { const s2 = [...arr].sort((m, n) => m - n); return s2[Math.floor(s2.length * 0.05)] ?? null; };
      const under = (arr, t) => (arr.length ? arr.filter((v) => v < t).length / arr.length * 100 : null);
      all.push({ size: `${w}x${h}`, area: g.text, preP5: p5(grp.pre), wordP5: p5(grp.word), preUnder: under(grp.pre, 4.5), wordUnder: under(grp.word, 3), n: [grp.pre.length, grp.word.length] });
      await page.close();
    }
    await ctx.close();
    const rows = all.filter((x) => x.size === `${w}x${h}`);
    console.log(`${w}x${h}: ${rows.length} names; lowest 5th-percentile contrast: small line ${Math.min(...rows.map((x) => x.preP5)).toFixed(2)}, word ${Math.min(...rows.map((x) => x.wordP5)).toFixed(2)}; most glyph pixels under target: small ${Math.max(...rows.map((x) => x.preUnder)).toFixed(1)}%, word ${Math.max(...rows.map((x) => x.wordUnder)).toFixed(1)}%; worst: ${rows.sort((m, n) => m.wordP5 - n.wordP5)[0].area}`);
  }
  const bad = all.filter((x) => x.preUnder > 0.5 || x.wordUnder > 0.5);
  console.log(`checks ${all.length}; with more than 0.5% of glyph pixels under target: ${bad.length} ${JSON.stringify(bad.map((x) => [x.size, x.area, x.preUnder?.toFixed(1), x.wordUnder?.toFixed(1)]))}`);
  console.log('overall lowest p5: small', Math.min(...all.map((x) => x.preP5)).toFixed(2), 'word', Math.min(...all.map((x) => x.wordP5)).toFixed(2));
} finally { await b.close(); await s.close(); }
