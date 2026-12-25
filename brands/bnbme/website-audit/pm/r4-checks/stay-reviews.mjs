// The stay page's own reviews block (PM accept 2026-11-29 send-back): on all 27 stay pages at 390×844, the block's size and start,
// its cards, that every quote and reply is in that home's own source page word for word, the "Show all" link, the Read in full
// toggle and the pdp_reviews_all event on c6fbb, and that nothing from the home page's block leaks in. Screenshots of the block.
import fs from 'node:fs';
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
const R = new URL('../../../', import.meta.url).pathname; // clients/bnbme/
const built = JSON.parse(fs.readFileSync(`${R}preview/src/lib/built-homes.json`, 'utf8'));
const norm = (x) => x.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/…/g, '').trim();
const s = await serve(); const b = await launchBrowser(); const out = []; let fails = 0;
const say = (ok, t) => { out.push(`${ok ? 'PASS' : 'FAIL'} ${t}`); if (!ok) fails++; };
try {
  let maxH = 0, maxTop = 0, cards = 0;
  for (const h of built) {
    const src = norm(fs.readFileSync(`${R}source/content/properties__${h}.md`, 'utf8'));
    const { ctx, page } = await open(b, s.base, `/properties/${h}/`, 390, 844); await page.waitForTimeout(600);
    const r = await page.evaluate(() => {
      const sec = document.querySelector('[data-section="reviews"]'); if (!sec) return null;
      const q = sec.getBoundingClientRect();
      const txt = sec.textContent.replace(/\s+/g, ' ');
      return { top: q.top + scrollY, h: q.height, cards: sec.querySelectorAll('.pdp-rv').length, head: sec.querySelector('.pdp-sub')?.textContent.trim(),
        quotes: [...sec.querySelectorAll('.pdp-rv__q')].map((e) => (e.querySelector('.pdp-rv__more') || e.querySelector('p')).textContent),
        replies: [...sec.querySelectorAll('.pdp-rv__r p')].map((e) => e.textContent.replace(/^bnbme replied · /, '')),
        names: [...sec.querySelectorAll('.pdp-rv__n')].map((e) => e.textContent), showAll: sec.querySelector('.pdp-link')?.getAttribute('href') || null,
        leak: /1,272|guest whisperer|Read in full on|home_review_open/.test(txt) || !!sec.querySelector('.rev__small, .q--small'), btn: !!sec.querySelector('[data-rv-more]') };
    });
    if (!r) { say(false, `${h.slice(-5)}: no reviews section`); await ctx.close(); continue; }
    maxH = Math.max(maxH, r.h); maxTop = Math.max(maxTop, r.top); cards += r.cards;
    const badQ = r.quotes.filter((q) => !src.includes(norm(q).slice(0, 80)));
    const badR = r.replies.filter((x) => !src.includes(norm(x).replace(/…$/, '').slice(0, 60)));
    say(r.h <= 760 && r.top <= 844 * 2 && !badQ.length && !badR.length && !r.leak, `${h.slice(-5)}: block ${Math.round(r.h)} px (≤ 760) at ${Math.round(r.top)} (≤ 1688), ${r.cards} cards [${r.names.join(', ')}], head "${r.head}", showAll ${r.showAll ? 'live#reviews' : 'none'}${badQ.length ? ' QUOTE NOT IN SOURCE: ' + JSON.stringify(badQ.map((x) => x.slice(0, 40))) : ''}${badR.length ? ' REPLY NOT IN SOURCE' : ''}${r.leak ? ' HOME BLOCK LEAK' : ''}`);
    if (h.endsWith('c6fbb')) {
      const ev = await page.evaluate(async () => {
        window.dataLayer = window.dataLayer || [];
        const btn = document.querySelector('[data-rv-more]'); btn.click(); await new Promise((r) => setTimeout(r, 50));
        const more = document.querySelector('.pdp-rv__more'), ex = document.querySelector('.pdp-rv__ex');
        const a = document.querySelector('[data-section="reviews"] .pdp-link'); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); await new Promise((r) => setTimeout(r, 300));
        return { opened: !more.hidden && ex.hidden && btn.textContent === 'Show less', events: window.dataLayer.filter((e) => e.event === 'pdp_reviews_all').length, href: a.href, target: a.target };
      });
      say(ev.opened && ev.events === 1 && /bnbmehomes\.com\/.*#reviews$/.test(ev.href) && ev.target === '_blank', `c6fbb: Read in full opens ${ev.opened}; pdp_reviews_all fired ${ev.events}; Show all → ${ev.href} (${ev.target})`);
      await page.evaluate(() => document.querySelector('[data-rv-more]').click());
      const q = await page.evaluate(() => { const e = document.querySelector('[data-section="reviews"]').getBoundingClientRect(); return { y: e.top + scrollY, h: e.height }; });
      await page.evaluate((y) => scrollTo(0, y - 8), q.y); await page.waitForTimeout(500);
      await page.screenshot({ path: `${SHOTS}/stay-reviews-c6fbb-390.png`, fullPage: false });
    }
    if (h.endsWith('7c2b8') || h.endsWith('0ea91')) { const q = await page.evaluate(() => { const e = document.querySelector('[data-section="reviews"]').getBoundingClientRect(); return e.top + scrollY; }); await page.evaluate((y) => scrollTo(0, y - 8), q); await page.waitForTimeout(400); await page.screenshot({ path: `${SHOTS}/stay-reviews-${h.slice(-5)}-390.png` }); }
    await ctx.close();
  }
  say(maxH <= 760, `max block height over 27 pages ${Math.round(maxH)} px (plan 0.9 screen = 760); max top ${Math.round(maxTop)} px; ${cards} cards shown in all`);
  const { ctx, page } = await open(b, s.base, '/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb/', 1440, 900); await page.waitForTimeout(600);
  const y = await page.evaluate(() => document.querySelector('[data-section="reviews"]').getBoundingClientRect().top + scrollY);
  await page.evaluate((v) => scrollTo(0, v - 24), y); await page.waitForTimeout(500);
  await page.screenshot({ path: `${SHOTS}/stay-reviews-c6fbb-1440.png` }); await ctx.close();
} finally { await b.close(); await s.close(); }
console.log(out.join('\n')); console.log(`FAILS: ${fails}`);
