// Sell probe: the measured half of the PM gate (library/pm/). cro-probe.js asks "is the price and the button in the first
// screen"; this tool asks the question a visitor from an ad answers with a thumb: how far do I scroll before I meet a product
// I can buy, are its pictures there when I arrive, and how much of this page is selling at all.
//
// It scrolls a 390 x 844 phone half a screen at a time, the way a thumb does, and at every stop records the product cards on
// screen (picture + price + a link or a buy button), whether each picture is really painted (DOM state and pixels), the buy
// buttons, and whether the screen moved at all (a scroll-pinned section eats scroll without showing anything new).
//
// Usage (from a brand folder):
//   node engine/tools/sell-probe.js <slug> [page...]                 build + serve the preview, probe its pages
//   node engine/tools/sell-probe.js <slug> --live [page...]          the same pages on the LIVE site (read-only)
//   node engine/tools/sell-probe.js <slug> --base <url> [page...]    a hosted preview, using the routes in client.json
//   node engine/tools/sell-probe.js --url <name>=<url> [...]         any URL (a competitor, a benchmark store, a dev theme)
// Options: --category <id> (gate numbers from library/pm/gates.json; default: the brand's design/SELL-PLAN.json, then
//            client.json "category", then "default"). The plan's own gate overrides are applied too.
//          --store-type single-hero|small-range|mid-catalogue|wide-catalogue|landing (default: the plan's storeType)
//          --type home|collection|product|landing (for --url; otherwise the plan's page type, the name or the URL)
//          --action "<words on the main button>" (landing pages: what counts as the action; default: the plan's primaryAction)
//          --out <dir> · --max-screens 30 · --no-gate (never exit 1)
// A `landing` page (an app, a service, a waitlist) has no product cards: the probe follows the main action button instead.
// Live, --base and --url runs are read-only: load, wait, scroll, measure. Nothing is clicked.
// Output: <out>/<page>[-live].json and <page>[-live].jpg (1 s, 3 s, then one tile per phone screen: green = a product or
// a buy button on screen, amber = only a sticky buy bar, red = nothing to buy). Preview runs exit 1 when a gate fails.
import fs from 'node:fs/promises';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { launchBrowser } from './launch.js';
import { loadGates, gatesFor as gatesOf, readPlan, judge } from './pm-gates.js';

const argv = process.argv.slice(2);
const VALUE_FLAGS = ['out', 'category', 'type', 'base', 'max-screens', 'action', 'store-type'];
const flag = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : null; };
const has = (n) => argv.includes(`--${n}`);
const positional = argv.filter((a, i) => !a.startsWith('--') && !VALUE_FLAGS.includes((argv[i - 1] || '').replace(/^--/, '')));
const PHONE = { width: 390, height: 844 };
const MAX_SCREENS = +(flag('max-screens') || 30);
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

// Gate numbers: library/pm/gates.json (engine/tools/pm-gates.js), then the brand plan's own overrides.
const GATES = loadGates();
let plan = null;
let storeType = flag('store-type');
const gatesFor = (cat, type) => gatesOf(GATES, cat, type, (plan && plan.gates) || {}, storeType);

let targets = [], outDir, server = null, slug = null, category = flag('category');
if (has('url')) {
  targets = positional.filter((a) => a.includes('=')).map((a) => { const i = a.indexOf('='); return { name: a.slice(0, i), url: a.slice(i + 1), mode: 'url' }; });
  outDir = path.resolve(flag('out') || 'sell-probe');
} else {
  slug = positional[0];
  if (!slug) { console.error('Usage: sell-probe <slug> [--live | --base <url>] [page...]   or   sell-probe --url <name>=<url> [--type home] [--category id] [--out dir]'); process.exit(2); }
  const client = JSON.parse(readFileSync(path.resolve(`clients/${slug}/client.json`), 'utf8'));
  plan = readPlan(slug);
  category = category || (plan && !/TODO/.test(plan.category || 'TODO') ? plan.category : null) || client.category || null;
  storeType = storeType || (plan && !/TODO/.test(plan.storeType || 'TODO') ? plan.storeType : null);
  const keys = positional.slice(1).length ? positional.slice(1) : Object.keys(client.pages);
  outDir = path.resolve(flag('out') || `clients/${slug}/audit/sell-probe`);
  if (has('live')) {
    targets = keys.map((k) => ({ name: `${k}-live`, type: k, url: client.liveOrigin.replace(/\/$/, '') + (client.pages[k]?.live || k), mode: 'live' }));
  } else if (flag('base')) {
    targets = keys.map((k) => ({ name: k, type: k, url: flag('base').replace(/\/$/, '') + (client.pages[k]?.route || k), mode: 'hosted' }));
  } else {
    const { build, preview } = await import('vite');
    const root = path.resolve(`clients/${slug}/preview`);
    await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
    server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4337, strictPort: false } });
    const base = server.resolvedUrls.local[0].replace(/\/$/, '');
    targets = keys.map((k) => ({ name: k, type: k, url: base + (client.pages[k]?.route || k), mode: 'preview' }));
  }
}
if (!targets.length) { console.error('Nothing to probe.'); process.exit(2); }
const planPage = (t) => (plan && plan.pages && plan.pages[t.type || t.name]) || null;
const typeOf = (t) => flag('type') || (planPage(t) && planPage(t).type) || (/^(home|collection|product|landing)/.exec(t.type || t.name) || [])[1]
  || (/\/products?\//.test(t.url) ? 'product' : /\/(collections?|shop|category)\//.test(t.url) ? 'collection' : new URL(t.url).pathname.replace(/\/$/, '') === '' ? 'home' : 'home');

/* ---------- runs in the page ---------- */

// What is on this screen right now: product cards, buy buttons, a sticky bar, the headline and the price.
function scan(action) {
  const S = window.__sp || (window.__sp = { ids: new WeakMap(), n: 0 });
  const ACTION = action ? new RegExp(action.split('|').map((w) => w.trim().replace(/[.*+?^${}()[\]\\]/g, '\\$&')).filter(Boolean).join('|'), 'i') : null;
  const vw = innerWidth, vh = innerHeight, sy = Math.round(scrollY);
  const MONEY = /(₹|Rs\.?\s?|INR\s?|\$|€|£|(?:AED|SAR|QAR|OMR|KWD|BHD|USD|EUR|GBP|Dhs?|د\.إ|﷼)\s?)\s?\d[\d,]*(\.\d+)?/;
  const OFFER = /shipping|deliver|orders? (over|above)|cashback|coupon|\bcode\b|wallet|\bemi\b|(above|over|worth|upto|up to|flat|extra)\s?(₹|rs)/i;
  // A buy control: adds to the bag, or opens the size / pack choice that does.
  const BUY = /add to (bag|cart|basket)|buy( it)? now|order now|book (it |this )?now|\breserve( it| now)?\b|check availability|quick (add|shop|buy|view)|^\+? ?add\b|\badd\s*\+(\s|$)|pre-?order|(choose|select) (a |your )?(size|options?|variant|shade|pack)/i;
  // A link to a product (a stay on a holiday-home site: /properties/, /property/, /rooms/). The starter marks links to pages the preview has not built as href="#" data-unbuilt="/products/x".
  const PRODUCT_HREF = 'a[href*="/products/"], a[href*="/product/"], a[href*="/properties/"], a[href*="/property/"], a[href*="/rooms/"], a[data-unbuilt*="/products/"], a[data-unbuilt*="/product/"]';
  // A rail the visitor can swipe sideways: cards waiting off to the right still count as products on this screen.
  const railOf = (el) => {
    for (let a = el.parentElement, d = 0; a && a !== document.body && d < 14; a = a.parentElement, d++) {
      const cs = getComputedStyle(a);
      if (a.scrollWidth > a.clientWidth + 20 && (/(auto|scroll)/.test(cs.overflowX) || (cs.overflowX === 'hidden' && a.matches('.swiper, .flickity-viewport, .splide__track, .slick-list, [class*="slider" i], [class*="carousel" i], [class*="rail" i]')))) return a;
    }
    return null;
  };
  const opac = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.visibility === 'hidden' || s.display === 'none') return 0; o *= +s.opacity; if (o < 0.02) return 0; } return o; };
  // A bar, a drawer or a dialog is not page content. A scroll-pinned section is (GSAP pins with position: fixed too).
  const chrome = (el) => {
    for (let n = el; n && n.nodeType === 1 && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.position !== 'fixed' && s.position !== 'sticky') continue;
      const r = n.getBoundingClientRect();
      if (s.position === 'sticky' && !(r.height <= 240 && (r.bottom >= vh - 8 || r.top <= 8))) continue;
      if (r.height <= 260 || n.matches('[role="dialog"], dialog, [aria-modal="true"], [class*="drawer" i], [class*="modal" i], [class*="popup" i], .bag')) return n;
    }
    return null;
  };
  const onScreen = (r) => r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  const label = (el) => (el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const idOf = (el) => { let i = S.ids.get(el); if (!i) { i = ++S.n; S.ids.set(el, i); } return i; };
  // "Add to wishlist", "Add a note", "Add to compare" start with the same word and buy nothing.
  const NOT_BUY = /wish ?list|favou?rite|compare|registry|add (a |your )?(note|gift (note|message|wrap)|message|address|review|photo|coupon|code)|notify/i;
  // The visible label, plus aria-label and title: an icon button ("+") says what it does only there.
  const isBuy = (b) => { const t = [label(b), b.getAttribute('aria-label') || '', b.title || ''].join(' '); return b.hasAttribute('data-add') || (BUY.test(t) && !NOT_BUY.test(t)) || (b.name === 'add' && b.type === 'submit') || (!!ACTION && ACTION.test(t)); };
  // The card's picture: the largest one that is showing. Layered galleries keep hidden layers at opacity 0; those are not it.
  const mediaIn = (root) => {
    let best = null, area = 0, shown = null, shownArea = 0;
    for (const m of root.querySelectorAll('img, video, canvas, [style*="background-image"]')) {
      // A product picture: 6,400 px² or more and no side under 48 px. Tall, narrow bottle cut-outs (72 × 180) count;
      // icons, swatches and thumbnails do not.
      const r = m.getBoundingClientRect(); if (Math.min(r.width, r.height) < 48 || r.width * r.height < 6400) continue;
      const a = r.width * r.height;
      if (a > area) { area = a; best = m; }
      if (a > shownArea && opac(m) >= 0.4) { shownArea = a; shown = m; }
    }
    return shown || best;
  };

  const cards = new Map();
  // Prices. A price is often split over several text nodes ("₹" and "699" are separate nodes in React and in many
  // themes), so look for the smallest element whose whole text reads as money, not for one text node that does.
  const norm = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const priced = new Map(); // element -> price text
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    if (!/[₹$€£\d]|Rs|INR/.test(n.nodeValue)) continue;
    for (let el = n.parentElement, k = 0; el && el !== document.body && k < 3; el = el.parentElement, k++) {
      if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) break;
      const t = norm(el.textContent); if (t.length > 60) break;
      const hit = t.match(MONEY);
      if (hit) { if (!priced.has(el)) priced.set(el, hit[0]); break; }
    }
  }
  for (const [el, priceText] of priced) {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom <= 0 || r.top >= vh) continue;
    let aside = false; // in a swipe rail, beside what is on screen
    if (r.right <= 0 || r.left >= vw) {
      const rail = railOf(el); if (!rail) continue;
      const rr = rail.getBoundingClientRect(); if (rr.right <= 0 || rr.left >= vw || rr.bottom <= 0 || rr.top >= vh) continue;
      aside = true;
    }
    if (chrome(el)) continue;
    // A card waiting off to the side of a swipe rail is often kept at opacity 0 until its reveal runs: it is still a
    // product the visitor reaches with one swipe. On screen, a price nobody can see is not counted.
    if (opac(el) < 0.3 && !aside) continue;
    const ctx = (el.closest('p, li, a, button') || el).innerText || '';
    if (ctx.length < 160 && OFFER.test(ctx)) continue;
    let card = null, m = null;
    // Themes nest deeply (ten wrappers between a price and its card are common): climb until the size says it is no longer one card.
    for (let a = el.parentElement, d = 0; a && a !== document.body && d < 16; a = a.parentElement, d++) {
      const ar = a.getBoundingClientRect();
      if (ar.height > vh * 1.6 || ar.width > vw + 4) break;
      m = mediaIn(a);
      if (m) { card = a; break; }
    }
    if (!card) continue;
    const link = card.matches(PRODUCT_HREF) ? card : card.querySelector(PRODUCT_HREF) || card.closest(PRODUCT_HREF);
    const buyEl = [...card.querySelectorAll('button, a[href], input[type="submit"], [role="button"], [data-add]')].find(isBuy);
    if (!link && !buyEl) continue;
    const id = idOf(card); if (cards.has(id)) continue;
    const cr = card.getBoundingClientRect(), mr = m.getBoundingClientRect();
    const domOk = m.tagName === 'IMG' ? m.complete && m.naturalWidth > 0 : m.tagName === 'VIDEO' ? m.readyState >= 2 || !!m.poster : true;
    const x0 = Math.max(0, mr.left), y0 = Math.max(0, mr.top), x1 = Math.min(vw, mr.right), y1 = Math.min(vh, mr.bottom);
    const w = Math.max(0, x1 - x0), h = Math.max(0, y1 - y0);
    const top = w > 0 && h > 0 ? document.elementFromPoint(x0 + w / 2, y0 + h / 2) : null;
    const nameEl = card.querySelector('h3, h4, [class*="title" i], [class*="name" i]') || link || card.querySelector('h1, h2');
    cards.set(id, { id, top: Math.round(cr.top), docY: Math.round(cr.top + sy), h: Math.round(cr.height), w: Math.round(cr.width),
      name: nameEl ? label(nameEl) : '', price: priceText, hasBuy: !!buyEl, hasLink: !!link, aside,
      media: { x: Math.round(x0), y: Math.round(y0), w: Math.round(w), h: Math.round(h), domOk, opacity: +opac(m).toFixed(2),
        covered: !!top && !card.contains(top) && !top.contains(card) } });
  }

  const buys = [];
  for (const b of document.querySelectorAll('button, a[href], input[type="submit"], [role="button"], [data-add]')) {
    const r = b.getBoundingClientRect(); if (!onScreen(r) || r.height < 24 || !isBuy(b) || opac(b) < 0.3) continue;
    const bar = chrome(b);
    const top = document.elementFromPoint(Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), Math.min(vh - 1, Math.max(0, r.top + r.height / 2)));
    // Covered means a bar, a drawer or a dialog sits over the button (a sticky buy bar over the page's own button is the
    // usual case). A decorative layer inside the same block does not count: it does not take the tap away.
    const over = top && !b.contains(top) && !top.contains(b) ? chrome(top) : null;
    buys.push({ text: label(b), top: Math.round(r.top), docY: Math.round(r.top + sy), h: Math.round(r.height), sticky: !!bar,
      covered: !!over && over !== bar });
  }

  // In-flow shop buttons ("Shop all 14", "Explore the range"): a way forward, though not yet a product.
  let shops = 0;
  for (const a of document.querySelectorAll('a[href]')) {
    const r = a.getBoundingClientRect(); if (!onScreen(r) || r.height < 36 || r.width < 100) continue;
    if (!/\/(collections?|products?|shop|all|store|category)(\/|$|\?)/i.test(a.getAttribute('href') || '') || !/shop|buy|explore|view all|see all|browse|discover|order/i.test(label(a))) continue;
    if (opac(a) < 0.3 || chrome(a) || a.closest('nav, header, footer')) continue;
    shops++;
  }
  // Where the site footer starts: the stretch at the very end of a page is navigation, not a failure to sell.
  let footerTop = null;
  for (const f of document.querySelectorAll('footer, #footer-root, [role="contentinfo"], .shopify-section-group-footer-group')) {
    const r = f.getBoundingClientRect(); if (r.height < 120) continue;
    const y = Math.round(r.top + sy); if (footerTop == null || y < footerTop) footerTop = y;
  }

  // A bar at the bottom of the screen with a button (shop or buy).
  let bar = null;
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if ((s.position !== 'fixed' && s.position !== 'sticky') || s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.05) continue;
    const r = el.getBoundingClientRect();
    if (r.width < vw * 0.6 || r.height < 40 || r.height > 200 || r.bottom < vh - 8 || r.bottom > vh + 8) continue;
    const bs = [...el.querySelectorAll('button, a[href], input[type="submit"], [data-add]')].filter((x) => { const b = x.getBoundingClientRect(); return b.height >= 32 && b.width >= 32 && opac(x) > 0.3; });
    // The bar's main control: a buy button if there is one, else the widest labelled control (not the bag icon).
    const buyB = bs.find(isBuy);
    const main = buyB || bs.filter((x) => label(x).length > 3).sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0] || bs[0];
    if (bs.length) { bar = { text: label(main), h: Math.round(r.height), buy: !!buyB }; break; }
  }

  const h1El = [...document.querySelectorAll('h1')].find((el) => onScreen(el.getBoundingClientRect()) && opac(el) > 0.3);
  let price = null;
  for (const el of document.querySelectorAll('[data-price], [itemprop="price"], [class*="price" i]')) {
    const r = el.getBoundingClientRect(); const t = label(el);
    if (onScreen(r) && MONEY.test(t) && t.length < 80 && !OFFER.test(t) && opac(el) > 0.3 && !chrome(el)) { price = { text: t.match(MONEY)[0], top: Math.round(r.top), h: Math.round(r.height) }; break; }
  }
  return { scrollY: sy, vh, pageHeight: document.documentElement.scrollHeight, cards: [...cards.values()], buys, bar, shops, footerTop,
    h1: h1El ? { text: label(h1El), top: Math.round(h1El.getBoundingClientRect().top) } : null, price,
    overflow: document.documentElement.scrollWidth > vw + 1 };
}

// The first seconds, before any scroll: is there a readable headline, a button and a picture yet?
function firstScreen() {
  const vw = innerWidth, vh = innerHeight;
  const opac = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.visibility === 'hidden' || s.display === 'none') return 0; o *= +s.opacity; if (o < 0.02) return 0; } return o; };
  const seen = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.top >= vh || r.bottom <= 0 || r.left >= vw || r.right <= 0 || opac(el) < 0.6) return false;
    const t = document.elementFromPoint(Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), Math.min(vh - 1, Math.max(0, r.top + Math.min(r.height, 48) / 2)));
    return !t || el.contains(t) || t.contains(el) || (!!el.parentElement && el.parentElement.contains(t));
  };
  const txt = (el) => (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const h = [...document.querySelectorAll('h1, h2')].find((el) => txt(el).length > 2 && seen(el));
  const cta = [...document.querySelectorAll('a[href], button')].find((el) => { const r = el.getBoundingClientRect(); return r.height >= 36 && r.width >= 90 && !el.closest('nav') && txt(el).length > 1 && seen(el); });
  const img = [...document.querySelectorAll('img, video')].find((el) => { const r = el.getBoundingClientRect();
    return r.width >= 120 && r.height >= 120 && r.top < vh && r.bottom > 0 && (el.tagName === 'VIDEO' ? el.readyState >= 2 || !!el.poster : el.complete && el.naturalWidth > 0) && opac(el) >= 0.6; });
  return { t: Math.round(performance.now()), headline: h ? txt(h) : null, cta: cta ? txt(cta) : null, image: !!img };
}

// Pin check: mark what sits in the middle of the screen, scroll, and see whether it moved with the page.
function pinMark() {
  const vw = innerWidth, vh = innerHeight;
  const stage = (x, y) => { const el = document.elementFromPoint(x, y);
    for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const r = n.getBoundingClientRect(); if (r.height >= vh * 0.6 && r.width >= vw * 0.9) return n; }
    return el; };
  (window.__sp || (window.__sp = { ids: new WeakMap(), n: 0 })).pin = [stage(vw / 2, vh * 0.35), stage(vw / 2, vh * 0.65)].map((el) => (el ? { el, top: el.getBoundingClientRect().top } : null));
  return Math.round(scrollY);
}
function pinCheck(y0) {
  const vh = innerHeight;
  const res = ((window.__sp || {}).pin || []).map((p) => { if (!p || !p.el.isConnected) return null; const r = p.el.getBoundingClientRect(); return { moved: Math.abs(r.top - p.top), on: r.bottom > 0 && r.top < vh }; });
  return { dy: Math.round(scrollY) - y0, res, atBottom: scrollY + innerHeight >= document.documentElement.scrollHeight - 4 };
}

/* ---------- node side ---------- */

const settle = async (page) => {
  let last = -1, same = 0;
  for (let i = 0; i < 18 && same < 2; i++) { const y = await page.evaluate(() => Math.round(scrollY)); same = y === last ? same + 1 : 0; last = y; await page.waitForTimeout(80); }
  await page.waitForTimeout(250);
};
const shoot = (page) => page.screenshot({ type: 'jpeg', quality: 55, scale: 'css' });
// A picture is painted when the DOM says it has loaded and is not faded out, and the pixels are not one flat colour.
async function paintCheck(cards, shot) {
  for (const c of cards) {
    const m = c.media; c.painted = null;
    if (Math.min(m.w, m.h) < 40 || m.w * m.h < 3600) continue; // only a sliver on screen: judge it at the next stop
    let flat = false;
    if (!m.covered) {
      const left = Math.min(Math.max(0, m.x), PHONE.width - 2), top = Math.min(Math.max(0, m.y), PHONE.height - 2);
      const st = await sharp(shot).extract({ left, top, width: Math.max(2, Math.min(m.w, PHONE.width - left)), height: Math.max(2, Math.min(m.h, PHONE.height - top)) }).stats().catch(() => null);
      if (st) flat = Math.max(...st.channels.map((ch) => ch.stdev)) < 4;
    }
    c.painted = m.domOk && m.opacity >= 0.4 && !flat;
  }
}

async function probe(browser, t, type) {
  // Landing pages: the words on the main button ("Join the waitlist | Get started"). From --action, else the plan.
  const planned = planPage(t) && !/TODO/.test(planPage(t).primaryAction || 'TODO') ? planPage(t).primaryAction : null;
  const action = type === 'landing' ? (flag('action') || planned || 'get started|sign up|start free|join|book a|request a demo|download|try |contact|enquire|whatsapp') : null;
  const ctx = await browser.newContext({ viewport: PHONE, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: UA });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 160)));

  // 1. The first seconds, untouched.
  const intro = { headlineMs: null, ctaMs: null, imageMs: null, headline: null, cta: null };
  const shots = {};
  const t0 = Date.now();
  await page.goto(t.url, { waitUntil: 'commit', timeout: 60000 }).catch((e) => errors.push('goto: ' + e.message.slice(0, 160)));
  while (Date.now() - t0 < 6200) {
    const f = await page.evaluate(firstScreen).catch(() => null);
    const el = Date.now() - t0;
    if (f) {
      if (f.headline && intro.headlineMs == null) { intro.headlineMs = f.t; intro.headline = f.headline; }
      if (f.cta && intro.ctaMs == null) { intro.ctaMs = f.t; intro.cta = f.cta; }
      if (f.image && intro.imageMs == null) intro.imageMs = f.t;
    }
    if (el >= 1000 && !shots.t1) shots.t1 = await shoot(page).catch(() => null);
    if (el >= 3000 && !shots.t3) shots.t3 = await shoot(page).catch(() => null);
    if (shots.t3 && intro.headlineMs != null && intro.ctaMs != null && intro.imageMs != null) break;
    await page.waitForTimeout(200);
  }
  await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(800);
  if (t.mode !== 'preview') await page.keyboard.press('Escape').catch(() => {}); // a live pop-up may be open; never clicked

  // 2. Thumb scroll, half a screen at a time.
  const STEP = Math.round(PHONE.height / 2), maxSteps = MAX_SCREENS * 2;
  const seen = new Map(); // card id -> first sighting
  const railSeen = new Map(); // card id -> its picture was hidden while it waited beside the screen
  const steps = [], tiles = [];
  let pinnedPx = 0, pinnedEarlyPx = 0, stuck = 0, truncated = false, first = null, firstBuy = null, pageHeight = 0, overflow = false;
  for (let i = 0; i <= maxSteps; i++) {
    let s = await page.evaluate(scan, action);
    let shot = await shoot(page);
    await paintCheck(s.cards, shot);
    pageHeight = s.pageHeight; overflow ||= s.overflow;
    if (i === 0) first = s;
    // First sighting fixes where a product sits. Its picture is judged the first time enough of it is on screen.
    const waiting = [];
    // Cards waiting beside the screen in a swipe rail: is their picture already visible, or kept at opacity 0 for a reveal
    // that only runs after the swipe (the visitor swipes onto blank cards)? Lazy loading alone is not counted.
    for (const c of s.cards) if (c.aside && !railSeen.has(c.id)) railSeen.set(c.id, c.media.opacity < 0.4);
    for (const c of s.cards) {
      let rec = seen.get(c.id);
      if (!rec) { rec = { ...c, step: i, scrollY: s.scrollY, state: null }; seen.set(c.id, rec); }
      if (rec.state == null && c.painted !== null) { rec.state = c.painted ? 'on time' : 'never'; if (!c.painted) waiting.push(c); }
    }
    if (waiting.length) {
      await page.waitForTimeout(900);
      const s2 = await page.evaluate(scan, action); const shot2 = await shoot(page); await paintCheck(s2.cards, shot2);
      for (const c of waiting) { const again = s2.cards.find((x) => x.id === c.id); if (again && again.painted) seen.get(c.id).state = 'late'; }
      s = s2; shot = shot2;
    } else {
      // a card that was unpainted at an earlier stop and is painted now arrived late, not never
      for (const c of s.cards) { const rec = seen.get(c.id); if (rec && rec.state === 'never' && c.painted) rec.state = 'late'; }
    }
    const liveBuys = s.buys.filter((b) => !b.sticky && !b.covered);
    for (const b of liveBuys) if (!firstBuy || b.docY < firstBuy.docY) firstBuy = { text: b.text, docY: b.docY, h: b.h };
    const visibleCards = s.cards.filter((c) => !c.aside && (c.media.h >= 60 || c.h >= 120));
    steps.push({ i, scrollY: s.scrollY, cards: visibleCards.length, buys: liveBuys.length, shops: s.shops, bar: s.bar ? s.bar.text : null, barBuy: !!(s.bar && s.bar.buy), sells: visibleCards.length > 0 || liveBuys.length > 0,
      inFooter: s.footerTop != null && s.scrollY + PHONE.height * 0.5 >= s.footerTop });
    if (Math.abs(s.scrollY / PHONE.height - Math.round(s.scrollY / PHONE.height)) < 0.08 && tiles.length < 8 && !tiles.some((x) => x.screen === Math.round(s.scrollY / PHONE.height))) {
      tiles.push({ screen: Math.round(s.scrollY / PHONE.height), shot, sells: steps.at(-1).sells, barBuy: steps.at(-1).barBuy });
    }
    if (i === maxSteps) { truncated = s.scrollY + PHONE.height < s.pageHeight - 4; break; }
    const y0 = await page.evaluate(pinMark);
    await page.mouse.wheel(0, STEP);
    await settle(page);
    let pc = await page.evaluate(pinCheck, y0);
    if (pc.dy < 4 && !pc.atBottom) { // wheel swallowed (scroll lock, virtual scroll): try a plain scroll once
      await page.evaluate((d) => window.scrollBy(0, d), STEP); await settle(page);
      pc = await page.evaluate(pinCheck, y0);
      if (pc.dy < 4) { stuck++; if (stuck > 2) break; }
    }
    if (pc.atBottom && pc.dy < 4) break;
    if (pc.dy >= 40 && pc.res.length === 2 && pc.res.every((r) => r && r.on && r.moved < pc.dy * 0.25)) {
      pinnedPx += pc.dy; steps.at(-1).pinnedNext = true;
      // pinned while the visitor has met at most one product and no buy button: the scroll is held before there is a choice
      if (seen.size < 2 && !firstBuy) pinnedEarlyPx += pc.dy;
    }
  }
  await ctx.close();

  // 3. The numbers.
  const vh = PHONE.height, r1 = (n) => Math.round(n * 10) / 10;
  const all = [...seen.values()].map((c) => ({ ...c, at: (c.scrollY + c.top + Math.min(c.h, 160)) / vh }));
  const byDepth = all.slice().sort((a, b) => a.at - b.at);
  const firstCard = byDepth[0] || null;
  const nth = (n) => (byDepth[n - 1] ? r1(byDepth[n - 1].at) : null);
  // Longest run of stops with nothing to buy on screen. The site footer is left out. Two readings: in the page itself
  // (no product card and no buy button), and the gated one, where a sticky bar that carries a real buy button counts as
  // something to buy (a "Shop" bar does not: it is navigation).
  const body = steps.filter((s) => !s.inFooter);
  const stretch = (sells) => {
    let run = 0, best = { screens: 0, from: 0, to: 0, bar: null, shopButtons: 0 }, start = 0, shopsInRun = 0;
    body.forEach((s) => {
      if (sells(s)) { run = 0; shopsInRun = 0; return; }
      if (!run) start = s.scrollY;
      run++; shopsInRun += s.shops || 0;
      const len = (s.scrollY - start + STEP) / vh;
      if (len > best.screens) best = { screens: r1(len), from: r1(start / vh), to: r1((s.scrollY + STEP) / vh), bar: s.bar, shopButtons: shopsInRun };
    });
    return best;
  };
  const inFlow = stretch((s) => s.sells), best = stretch((s) => s.sells || s.barBuy);
  const readyMs = intro.headlineMs == null || intro.ctaMs == null ? null : Math.max(intro.headlineMs, intro.ctaMs);
  const judged = all.filter((c) => c.state);
  // The buy button of the first screen: the first one that is in the page itself and not under a bar or a dialog.
  const fsBuys = first.buys.filter((b) => !b.sticky && b.top >= 0 && b.top + Math.min(b.h, 48) <= vh);
  const fsBuy = fsBuys.find((b) => !b.covered) || fsBuys[0] || null;
  const m = {
    lengthScreens: r1(pageHeight / vh), truncated, overflow,
    intro,
    firstProduct: firstCard ? { screens: r1(firstCard.at), name: firstCard.name, price: firstCard.price, quickAdd: firstCard.hasBuy } : null,
    firstBuy: firstBuy ? { screens: r1((firstBuy.docY + Math.min(firstBuy.h, 48)) / vh), text: firstBuy.text } : null,
    cards: { first1: all.filter((c) => c.at <= 1).length, first3: all.filter((c) => c.at <= 3).length, first5: all.filter((c) => c.at <= 5).length, total: all.length, withQuickAdd: all.filter((c) => c.hasBuy).length },
    // how far a thumb travels before the visitor has a choice: the 2nd and the 4th different product on screen
    choice: { second: nth(2), fourth: nth(4) },
    images: { judged: judged.length, onTime: judged.filter((c) => c.state === 'on time').length, late: judged.filter((c) => c.state === 'late').length, never: judged.filter((c) => c.state === 'never').length,
      neverList: judged.filter((c) => c.state === 'never').slice(0, 6).map((c) => `${c.name || c.price} at screen ${r1(c.at)}`),
      railSeen: railSeen.size, railHidden: [...railSeen.values()].filter(Boolean).length },
    sellingShare: body.length ? Math.round(100 * body.filter((s) => s.sells).length / body.length) : 0,
    readyMs, pinnedBeforeProductsScreens: r1(pinnedEarlyPx / vh),
    longestNoSell: best, longestNoSellInFlow: inFlow,
    stickyBuyBar: steps.some((s) => s.barBuy),
    pinnedScreens: r1(pinnedPx / vh),
    stickyBar: steps.some((s) => s.bar) ? steps.find((s) => s.bar).bar : null,
    firstScreen: { h1: first.h1, price: first.price && first.price.top + first.price.h <= vh ? first.price : null,
      buy: fsBuy, buyCovered: !!(fsBuy && fsBuy.covered) },
    stuck, errors,
  };

  // 4. Gates for this page type, store type and category (engine/tools/pm-gates.js).
  const g = gatesFor(category, type);
  const checks = judge(m, type, g, action || '');

  // 5. Filmstrip: 1 s, 3 s, then one tile per phone screen with a green or red bar.
  const TW = 195, TH = 422, BAR = 30, GAP = 6;
  const cells = [{ label: '1 s', shot: shots.t1 }, { label: '3 s', shot: shots.t3 }, ...tiles.sort((a, b) => a.screen - b.screen).map((x) => ({ label: `screen ${x.screen + 1}`, shot: x.shot, sells: x.sells, barBuy: x.barBuy }))].filter((c) => c.shot);
  const comps = [];
  for (const [i, c] of cells.entries()) {
    const x = i * (TW + GAP);
    const colour = c.sells === undefined ? '#444' : c.sells ? '#1a7f37' : c.barBuy ? '#9a6700' : '#c62828';
    comps.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${BAR}"><rect width="100%" height="100%" fill="${colour}"/><text x="8" y="20" font-family="Helvetica, Arial, sans-serif" font-size="14" fill="#fff">${c.label}${c.sells === undefined ? '' : c.sells ? ' · sells' : c.barBuy ? ' · buy bar only' : ' · nothing to buy'}</text></svg>`), left: x, top: 0 });
    comps.push({ input: await sharp(c.shot).resize(TW, TH, { fit: 'cover', position: 'top' }).jpeg().toBuffer(), left: x, top: BAR });
  }
  const strip = cells.length ? await sharp({ create: { width: cells.length * (TW + GAP) - GAP, height: TH + BAR, channels: 3, background: '#111' } }).composite(comps).jpeg({ quality: 72 }).toBuffer() : null;
  return { name: t.name, type, url: t.url, mode: t.mode, category: category || 'default', storeType: storeType || null, date: new Date().toISOString(), gates: g, checks, metrics: m, steps, strip };
}

const browser = await launchBrowser();
await fs.mkdir(outDir, { recursive: true });
let failed = 0;
for (const t of targets) {
  const type = typeOf(t);
  let r;
  try { r = await probe(browser, t, type); } catch (e) { console.log(`\n${t.name}: probe failed: ${String(e.message).slice(0, 200)}`); failed++; continue; }
  const { strip, ...json } = r;
  await fs.writeFile(path.join(outDir, `${t.name}.json`), JSON.stringify(json, null, 2));
  if (strip) await fs.writeFile(path.join(outDir, `${t.name}.jpg`), strip);
  const m = r.metrics;
  console.log(`\n${t.name} (${type}, ${t.mode}, gates: ${r.category}${r.storeType ? ' · ' + r.storeType : ''}) ${t.url}`);
  console.log(`  ${m.lengthScreens} screens long${m.truncated ? ' (measured the first ' + MAX_SCREENS + ')' : ''} · something to buy on ${m.sellingShare} % of scroll stops · sticky bar: ${m.stickyBar ? `"${m.stickyBar}"` : 'none'}`);
  for (const c of r.checks) console.log(`  ${c.ok ? '✓' : c.soft ? '~' : '✗'} [${c.id}] ${c.text}`);
  if (m.errors.length) console.log(`  ! page errors: ${m.errors.slice(0, 3).join(' | ')}`);
  if (t.mode === 'preview') failed += r.checks.filter((c) => !c.ok && !c.soft).length;
}
// Chrome sometimes does not answer close() when several probes run side by side: do not wait for it for ever.
await Promise.race([browser.close().catch(() => {}), new Promise((r) => setTimeout(r, 5000))]);
if (server) await server.close();
console.log(`\nJSON and filmstrips: ${path.relative(process.cwd(), outDir) || '.'}/`);
process.exit(failed && !has('no-gate') ? 1 : 0);
