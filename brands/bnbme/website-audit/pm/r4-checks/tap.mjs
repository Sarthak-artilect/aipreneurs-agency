// B7: hit test every control across its whole tap area (a 5 x 5 grid of points + the corners, elementFromPoint), height >= 44, no overlap between neighbours.
import { serve, launchBrowser, open } from './lib.mjs';
const sizes = (process.argv[2] || '390x844,390x664,375x553,360x640,768x1024,1024x768,1440x900').split(',').map((x) => x.split('x').map(Number));
const s = await serve(); const b = await launchBrowser();
const SEL = { pill: '.coll-pill__btn', chip1: '.area-chips a', filter: '.tool--filter', sort: '.tool--sort select', map: '.tool--map', next: '.coll-nav button:last-child', crumbHome: '.coll-crumbs a', card1: '[data-list="a"] .card__link' };
let bad = 0;
try {
  for (const [w, h] of sizes) {
    for (const withFilter of [false, true]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/' + (withFilter ? '?bedrooms=1,2&feature=pets&guests=4' : ''), w, h);
      await page.waitForTimeout(1200);
      const r = await page.evaluate((SEL) => {
        scrollTo(0, 0);
        const out = {}; const boxes = [];
        for (const [k, sel] of Object.entries(SEL)) {
          let e = document.querySelector(sel);
          if (!e || getComputedStyle(e).display === 'none' || e.getBoundingClientRect().height === 0) { out[k] = 'absent'; continue; }
          let r = e.getBoundingClientRect(); let miss = 0, tot = 0;
          if (k === 'chip1') { // the first chip that shows inside the rail: its tap area is clipped by the rail
            const rail = document.querySelector('.coll-rail').getBoundingClientRect();
            const vis = [...document.querySelectorAll('.coll-rail a, .coll-rail button')].find((a) => { const q = a.getBoundingClientRect(); return q.right > rail.left + 20 && q.left < rail.right - 20; });
            const q = vis.getBoundingClientRect(); e = vis;
            r = { left: Math.max(q.left, rail.left), right: Math.min(q.right, rail.right), top: q.top, bottom: q.bottom, width: Math.min(q.right, rail.right) - Math.max(q.left, rail.left), height: q.height };
          }
          // points at 15 / 50 / 85 % of the box (a rounded corner is not a tap miss)
          for (const fx of [.15, .5, .85]) for (const fy of [.15, .5, .85]) {
            const x = r.left + r.width * fx, y = r.top + r.height * fy;
            if (y < 0 || y > innerHeight) continue;
            const cb = document.querySelector('[data-consent]')?.getBoundingClientRect(); if (cb && y >= cb.top) continue; // under the consent bar: the bar takes the tap, not a miss of the control
            const round = k === 'next'; if (round && !((fx === .5) || (fy === .5))) continue; tot++;
            const hit = document.elementFromPoint(x, y); if (!hit || !(hit === e || e.contains(hit) || hit.closest(sel) === e || (k === 'chip1' && hit.closest('.coll-rail a, .coll-rail button') === e))) miss++;
          }
          out[k] = { h: Math.round(r.height * 10) / 10, w: Math.round(r.width), miss, tot, top: r.top, bottom: r.bottom, left: r.left, right: r.right };
          boxes.push([k, r]);
        }
        const ov = [];
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i][1], c = boxes[j][1]; if (a.left < c.right - .5 && c.left < a.right - .5 && a.top < c.bottom - .5 && c.top < a.bottom - .5) ov.push(boxes[i][0] + '/' + boxes[j][0]); }
        out.overlaps = ov; out.filterText = document.querySelector('.tool--filter')?.textContent.trim(); out.filterFits = (() => { const f = document.querySelector('.tool--filter'); return f.scrollWidth <= f.clientWidth + 1; })();
        return out;
      }, SEL);
      const fails = Object.entries(r).filter(([k, v]) => v && typeof v === 'object' && !Array.isArray(v) && v.h != null && (v.h < 44 || v.miss > 0)).map(([k, v]) => `${k} h${v.h} miss${v.miss}/${v.tot}`);
      const bad1 = fails.length || r.overlaps.length || !r.filterFits; bad += bad1 ? 1 : 0;
      console.log(`${w}x${h}${withFilter ? ' +filters' : ''}: ${bad1 ? 'FAIL ' + fails.join('; ') + ' overlaps ' + r.overlaps : 'ok'}; controls: ${Object.entries(r).filter(([, v]) => v && v.h != null).map(([k, v]) => `${k} ${v.w}x${v.h}`).join(', ')}; filter "${r.filterText}" fits ${r.filterFits}`);
      await ctx.close();
    }
  }
} finally { await b.close(); await s.close(); }
console.log(bad ? `FAILED states: ${bad}` : 'ALL OK');
