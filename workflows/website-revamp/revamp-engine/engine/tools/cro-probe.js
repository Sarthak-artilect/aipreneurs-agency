// CRO probe: the measured half of the conversion gate (engine/templates/CRO-CHECKLIST.md, library/conversion/).
// It measures what a phone visitor meets: is the headline, the price and the buy button in the first screen, how many
// screens down the buy button sits, is there a sticky bar, do taps open a working bag, are CTAs big enough and tracked.
// The CRO reviewer judges the 20 items; this tool gives it numbers instead of impressions.
//
// Usage (from the brand folder):
//   node engine/tools/cro-probe.js <slug> [page...]          build + serve the preview, probe its pages (keys of client.json "pages")
//   node engine/tools/cro-probe.js <slug> --live [page...]   probe the same pages on the LIVE site (the audit's baseline)
//   node engine/tools/cro-probe.js --url <name>=<url> [...] [--out <dir>]   any URL, e.g. a dev theme before launch
// Live and --url runs are read-only: load, wait, scroll, measure. They never click a buy button, a form or a cart.
// Output: clients/<slug>/audit/cro-probe/<page>[-live].json and a table. Preview runs exit 1 when a ✗ check fails.
import fs from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { launchBrowser } from './launch.js';

const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : null; };
const live = argv.includes('--live');
const urlMode = argv.includes('--url');
const positional = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--out');
const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };

let targets = [], outDir, server = null, slug = null;
if (urlMode) {
  targets = positional.filter((a) => a.includes('=')).map((a) => { const i = a.indexOf('='); return { name: a.slice(0, i), url: a.slice(i + 1), mode: 'url' }; });
  outDir = path.resolve(flag('out') || 'cro-probe');
} else {
  slug = positional[0];
  if (!slug) { console.error('Usage: cro-probe <slug> [--live] [page...]   or   cro-probe --url <name>=<url> [--out dir]'); process.exit(2); }
  const client = JSON.parse(readFileSync(path.resolve(`clients/${slug}/client.json`), 'utf8'));
  const keys = positional.slice(1).length ? positional.slice(1) : Object.keys(client.pages);
  outDir = path.resolve(flag('out') || `clients/${slug}/audit/cro-probe`);
  if (live) {
    targets = keys.map((k) => ({ name: `${k}-live`, type: k, url: client.liveOrigin + (client.pages[k]?.live || k), mode: 'live' }));
  } else {
    const { build, preview } = await import('vite');
    const root = path.resolve(`clients/${slug}/preview`);
    await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
    server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4327, strictPort: false } });
    const base = server.resolvedUrls.local[0].replace(/\/$/, '');
    targets = keys.map((k) => ({ name: k, type: k, url: base + (client.pages[k]?.route || k), mode: 'preview' }));
  }
}
if (!targets.length) { console.error('Nothing to probe.'); process.exit(2); }
const typeOf = (t) => t.type || (/^(home|collection|product)/.exec(t.name) || [])[1]
  || (/\/products?\//.test(t.url) ? 'product' : /\/collections?\//.test(t.url) ? 'collection' : new URL(t.url).pathname === '/' ? 'home' : 'page');

/* Runs in the page. Everything is measured at scroll 0 unless noted; y values are document pixels from the top. */
function measure() {
  const vw = innerWidth, vh = innerHeight;
  const vis = (el) => {
    if (!el || !el.getClientRects().length) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.right <= 0 || r.left >= vw) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) < 0.05) return false;
    }
    return true;
  };
  const box = (el) => { const r = el.getBoundingClientRect(); return { y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width) }; };
  const label = (el) => (el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const inFold = (b) => !!b && b.y >= 0 && b.y + Math.min(b.h, 48) <= vh;

  const h1El = [...document.querySelectorAll('h1')].find(vis);
  const h1 = h1El ? { text: label(h1El), ...box(h1El) } : null;

  // Price: a price-like element first, else the first visible money text that is not an offer or shipping line.
  const MONEY = /(₹|Rs\.?\s?|INR\s?|\$|€|£|(?:AED|SAR|QAR|OMR|KWD|BHD|USD|EUR|GBP|Dhs?|د\.إ|﷼)\s?)\s?\d[\d,]*(\.\d+)?/;
  const OFFER = /shipping|deliver|orders? (over|above)|\boff\b|save|cashback|coupon|code|upto|up to|wallet|emi/i;
  let price = null;
  for (const el of document.querySelectorAll('[data-price], [itemprop="price"], [class*="price" i]')) {
    const t = label(el);
    if (vis(el) && MONEY.test(t) && t.length < 80 && !OFFER.test(t)) { price = { text: t.match(MONEY)[0], ...box(el) }; break; }
  }
  if (!price) {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      const m = n.nodeValue.match(MONEY);
      const el = n.parentElement;
      if (!m || !el || !vis(el)) continue;
      const ctx = (el.closest('p, li, div, span, a, button') || el).innerText || '';
      if (ctx.length < 140 && OFFER.test(ctx)) continue;
      price = { text: m[0], ...box(el) }; break;
    }
  }

  const clickable = [...document.querySelectorAll('button, a[href], input[type="submit"], [role="button"]')].filter(vis);
  const BUY = /add to (bag|cart|basket)|buy( it)? now|order now|add ?\+|^\+? ?add\b/i;
  const SHOP = /\bshop\b|explore|discover|view all|browse|see all|order|buy|get /i;
  const buyEl = clickable.find((el) => BUY.test(label(el)));
  const shopEl = clickable.find((el) => { const b = box(el); return b.h >= 32 && (BUY.test(label(el)) || SHOP.test(label(el))) && !el.closest('nav, header nav, [role="navigation"]'); });
  const buyCta = buyEl ? { text: label(buyEl), tracked: buyEl.hasAttribute('data-track') || !!buyEl.closest('[data-track]'), ...box(buyEl) } : null;
  const anyCta = shopEl ? { text: label(shopEl), ...box(shopEl) } : null;

  // Tap targets: buttons and button-like links under 44 px on either side (inline text links are not counted).
  const small = clickable
    .filter((el) => el.matches('button, input, [role="button"], a.btn, a[class*="button" i], a[class*="btn" i], [data-track], [data-add]'))
    .map((el) => ({ text: label(el) || el.className.toString().slice(0, 40), ...box(el) }))
    .filter((b) => b.h < 44 || b.w < 44);

  const foot = document.querySelector('#footer-root, footer');
  const placeholders = [...document.querySelectorAll('.needs-input')].filter(vis);
  const tracked = [...document.querySelectorAll('[data-track]')];
  return {
    viewport: { w: vw, h: vh }, pageHeight: document.documentElement.scrollHeight,
    screens: Math.round((document.documentElement.scrollHeight / vh) * 10) / 10,
    overflow: document.documentElement.scrollWidth > vw + 1,
    h1, price, buyCta, anyCta,
    inFirstScreen: { h1: inFold(h1), price: inFold(price), buyCta: inFold(buyCta), anyCta: inFold(anyCta) || inFold(buyCta) },
    screensToBuy: buyCta ? Math.round((buyCta.y / vh) * 10) / 10 : null,
    smallTargets: { count: small.length, worst: small.sort((a, b) => Math.min(a.h, a.w) - Math.min(b.h, b.w)).slice(0, 6) },
    placeholders: { total: placeholders.length, aboveFooter: placeholders.filter((el) => !foot || !foot.contains(el)).length },
    unbuiltLinks: document.querySelectorAll('a[data-unbuilt]').length,
    tracked: { count: tracked.length, events: [...new Set(tracked.map((el) => el.dataset.track))].slice(0, 60) },
    addButtons: document.querySelectorAll('[data-add]').length,
  };
}

/* A fixed or sticky bar with a button, sitting at the bottom of the phone screen mid-page. */
function stickyNow() {
  const vw = innerWidth, vh = innerHeight;
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if (s.position !== 'fixed' && s.position !== 'sticky') continue;
    if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) < 0.05) continue;
    const r = el.getBoundingClientRect();
    if (r.width < vw * 0.6 || r.height < 40 || r.height > 200 || r.bottom < vh - 8 || r.bottom > vh + 8) continue;
    const bs = [...el.querySelectorAll('button, a[href], input[type="submit"]')].filter((x) => x.getBoundingClientRect().height >= 32);
    const b = bs.find((x) => /add|buy|order|shop/i.test(x.innerText || x.value || '')) || bs[0];
    if (b) return { text: (b.innerText || b.value || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 70), h: Math.round(r.height) };
  }
  return null;
}

/* A fixed overlay covering the middle of the screen (email popups, spin wheels). */
function overlayNow() {
  const vw = innerWidth, vh = innerHeight;
  for (const el of document.elementsFromPoint(vw / 2, vh / 2)) {
    for (let n = el; n && n !== document.body && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      const r = n.getBoundingClientRect();
      if (s.position === 'fixed' && r.width * r.height > vw * vh * 0.3 && r.height < vh * 1.5 && !n.matches('header, nav, #header-root *')) {
        return { text: (n.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 90) };
      }
    }
  }
  return null;
}

async function probe(browser, t, vp, phone) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1,
    userAgent: phone ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 160)));
  await page.goto(t.url, { waitUntil: 'load', timeout: 60000 }).catch((e) => errors.push('goto: ' + e.message.slice(0, 160)));
  await page.waitForTimeout(1500);
  const out = await page.evaluate(measure);
  out.errors = errors;
  if (phone) {
    // Popups: the live site gets 8 s to show one; it is measured before any scroll, as a visitor would meet it.
    if (t.mode !== 'preview') { await page.waitForTimeout(6500); }
    out.overlay = await page.evaluate(overlayNow);
    // Sticky bar: look at five stops down the page. A bar that hides while another solid button is on screen (one primary
    // action per screen) can be off at any two of them.
    out.sticky = null;
    for (const f of [0.25, 0.4, 0.55, 0.7, 0.85]) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(out.pageHeight * f));
      await page.waitForTimeout(700);
      out.sticky = out.sticky || await page.evaluate(stickyNow);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    // Bag flow: preview only. The live site's cart is never touched.
    if (t.mode === 'preview') {
      out.bag = { tried: false };
      const add = page.locator('[data-add]:visible').first();
      if (await add.count()) {
        out.bag.tried = true;
        await add.scrollIntoViewIfNeeded().catch(() => {});
        await add.click({ timeout: 4000 }).catch((e) => { out.bag.error = e.message.slice(0, 120); });
        await page.waitForTimeout(900);
        Object.assign(out.bag, await page.evaluate(() => {
          const d = [...document.querySelectorAll('[role="dialog"], .bag')].find((el) => !el.hidden && el.getBoundingClientRect().width > 0);
          const text = d ? d.innerText : '';
          return {
            drawerOpens: !!d,
            lineItems: d ? d.querySelectorAll('[data-i], .bag__item, li').length : 0,
            quantity: !!d && !!d.querySelector('[data-qty], .qty, input[type="number"]'),
            subtotal: /subtotal|total/i.test(text),
            checkout: !!d && [...d.querySelectorAll('button, a')].some((b) => /checkout|check out/i.test(b.innerText)),
            eventPushed: Array.isArray(window.dataLayer) && window.dataLayer.some((e) => e && e.event),
          };
        }));
        await page.keyboard.press('Escape').catch(() => {});
      }
    }
  }
  await ctx.close();
  return out;
}

const browser = await launchBrowser();
await fs.mkdir(outDir, { recursive: true });
let failed = 0;
for (const t of targets) {
  const type = typeOf(t);
  const phone = await probe(browser, t, PHONE, true);
  const desktop = await probe(browser, t, DESKTOP, false);
  const checks = [];
  const add = (item, ok, text) => checks.push({ item, ok, text });
  add('1★', phone.inFirstScreen.h1 && !!phone.h1.text, !phone.h1 ? 'no visible <h1>' : phone.h1.text ? `headline "${phone.h1.text}" at ${phone.h1.y} px` : `the <h1> at ${phone.h1.y} px has no text (logo or image only)`);
  if (type === 'product') {
    add('14', phone.inFirstScreen.price, phone.price ? `price ${phone.price.text} at ${phone.price.y} px (first screen ends at ${PHONE.height})` : 'no price found');
    add('14', phone.inFirstScreen.buyCta, phone.buyCta ? `buy button "${phone.buyCta.text}" at ${phone.buyCta.y} px = ${phone.screensToBuy} screens down` : 'no buy button found');
  } else {
    add('3', phone.inFirstScreen.anyCta, phone.anyCta ? `first CTA "${phone.anyCta.text}" at ${phone.anyCta.y} px` : 'no CTA found');
  }
  add('3', !!phone.sticky, phone.sticky ? `sticky bar "${phone.sticky.text}"` : 'no sticky CTA on the phone after the first screen');
  add('16', phone.smallTargets.count === 0, phone.smallTargets.count ? `${phone.smallTargets.count} tap targets under 44 px, e.g. ${phone.smallTargets.worst.slice(0, 3).map((b) => `"${b.text}" ${b.w}x${b.h}`).join(', ')}` : 'tap targets ≥ 44 px');
  add('5·mobile', !phone.overflow && !desktop.overflow, phone.overflow || desktop.overflow ? 'horizontal overflow' : 'no horizontal overflow');
  if (t.mode !== 'preview') add('pop-up', !phone.overlay, phone.overlay ? `overlay within 8 s: "${phone.overlay.text}"` : 'no overlay within 8 s');
  if (t.mode === 'preview') {
    const b = phone.bag || {};
    const bagOk = b.drawerOpens && b.lineItems > 0 && b.quantity && b.subtotal && b.checkout;
    add('19★', !!bagOk, !b.tried ? 'no [data-add] button on this page' : bagOk ? 'add opens the bag: line item, quantity, subtotal, checkout' : `bag drawer incomplete: ${JSON.stringify(b)}`);
    add('19★', !!b.eventPushed && phone.tracked.count > 0, `${phone.tracked.count} tracked elements, ${phone.tracked.events.length} event names${b.tried && !b.eventPushed ? '; the add pushed no dataLayer event' : ''}`);
    add('11★·draft', phone.placeholders.aboveFooter <= 3, `${phone.placeholders.aboveFooter} placeholder tags above the footer (${phone.placeholders.total} in all)`);
  }
  const result = { name: t.name, type, url: t.url, mode: t.mode, date: new Date().toISOString(), checks, phone, desktop };
  await fs.writeFile(path.join(outDir, `${t.name}.json`), JSON.stringify(result, null, 2));
  console.log(`\n${t.name} (${type}, ${t.mode}) ${t.url}\n  page: ${phone.screens} phone screens long · desktop first screen: headline ${desktop.inFirstScreen.h1 ? 'yes' : 'no'}, price ${desktop.inFirstScreen.price ? 'yes' : 'no'}, CTA ${desktop.inFirstScreen.anyCta ? 'yes' : 'no'}`);
  for (const c of checks) console.log(`  ${c.ok ? '✓' : '✗'} [${c.item}] ${c.text}`);
  if (phone.errors.length) console.log(`  ! page errors: ${phone.errors.slice(0, 3).join(' | ')}`);
  if (t.mode === 'preview') failed += checks.filter((c) => !c.ok).length;
}
await browser.close();
if (server) await server.close();
console.log(`\nJSON: ${path.relative(process.cwd(), outDir)}/`);
process.exit(failed ? 1 : 0);
