// B7, second check: EVERY visible control above the first card (every chip, scrolled into view in its rail), 1 px inside its top and bottom edge
// and at its middle, must be hit by itself; height >= 44; and no two controls' boxes overlap (chips are measured where the rail shows them).
import { serve, launchBrowser, open } from './lib.mjs';
const sizes = (process.argv[2] || '390x844,390x664,375x553,360x640,360x800,768x1024,1024x768,1440x900,1470x840').split(',').map((x) => x.split('x').map(Number));
const s = await serve(); const b = await launchBrowser(); let bad = 0;
try {
  for (const [w, h] of sizes) for (const q of ['', '?bedrooms=1,2&feature=pets&guests=4']) {
    const { ctx, page } = await open(b, s.base, '/stays/dubai/' + q, w, h);
    await page.waitForTimeout(1200);
    const r = await page.evaluate(async () => {
      scrollTo(0, 0);
      const firstCard = document.querySelector('[data-list="a"] .card').getBoundingClientRect().top;
      const head = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
      const rail = document.querySelector('.coll-rail');
      const els = [...document.querySelectorAll('main a[href], main button, main select, main input, main label')].filter((e) => {
        const q = e.getBoundingClientRect(), cs = getComputedStyle(e);
        return q.width > 0 && q.height > 0 && cs.visibility !== 'hidden' && cs.pointerEvents !== 'none' && q.top >= head - 2 && q.bottom <= firstCard + 2 && !e.closest('[inert],[aria-hidden="true"],dialog:not([open])');
      });
      const fails = []; let tested = 0; const fixed = [], nested = [];
      for (const e of els) {
        const inRail = rail && rail.contains(e);
        if (inRail) { e.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); }
        const q = e.getBoundingClientRect(); const name = (e.textContent.trim() || e.getAttribute('aria-label') || e.tagName).slice(0, 26);
        if (e.disabled) continue;
        tested++;
        if (q.height < 43.95) fails.push(`${name}: ${q.height.toFixed(1)} px tall`);
        for (const [lab, y] of [['top', q.top + 1], ['mid', q.top + q.height / 2], ['bottom', q.bottom - 1]]) {
          const hit = document.elementFromPoint(q.left + q.width / 2, y);
          if (!hit || !(e === hit || e.contains(hit) || (e.tagName === 'LABEL' && hit.closest('label') === e))) fails.push(`${name}: ${lab} edge hits ${hit ? hit.tagName + '.' + String(hit.className).slice(0, 24) : 'nothing'}`);
        }
        if (!inRail) fixed.push([name, q, e]);
      }
      if (rail) fixed.push(['(chip rail)', rail.getBoundingClientRect()]);
      for (let i = 0; i < fixed.length; i++) for (let j = i + 1; j < fixed.length; j++) { const a = fixed[i][1], c = fixed[j][1]; if (fixed[i][2] && fixed[j][2] && (fixed[i][2].contains(fixed[j][2]) || fixed[j][2].contains(fixed[i][2]))) { nested.push(fixed[i][0].slice(0, 10) + ' wraps ' + fixed[j][2].tagName); continue; } if (a.left < c.right - .5 && c.left < a.right - .5 && a.top < c.bottom - .5 && c.top < a.bottom - .5) fails.push(`overlap ${fixed[i][0]} / ${fixed[j][0]}`); }
      return { tested, fails, nested };
    });
    if (r.fails.length) bad++;
    console.log(`${w}x${h}${q ? ' +filters' : ''}: ${r.tested} controls, ${r.fails.length ? 'FAIL ' + r.fails.slice(0, 6).join(' | ') : 'ok'}${r.nested.length ? ' (label around its own control: ' + r.nested.join(', ') + ')' : ''}`);
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
console.log(bad ? `FAILED states: ${bad}` : 'ALL OK');
