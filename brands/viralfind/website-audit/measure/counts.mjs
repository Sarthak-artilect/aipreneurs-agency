import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
import fs from 'fs';
const comp = new RegExp(['Sand', 'castles'].join(''), 'gi');
const tax = [/\bGST\b/gi, /\bIGST\b|\bCGST\b|\bSGST\b/gi, /\b(tax|taxes|VAT)\b[^.]{0,30}(\d+\s?%|₹\s?\d|\$\s?\d)/gi, /(\d+\s?%|₹\s?[\d,]+)[^.]{0,20}\b(tax|GST|VAT)\b/gi];
const capt = /captured on|capture date|illustrative|fictional sample|sample data|not real|mock/gi;
const taxWord = /\btax(es)?\b|applicable taxes/gi;
const b = await chromium.launch({ channel: 'chrome' });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const scripts = [];
p.on('response', async (r) => { const u = r.url(); if (/\.js(\?|$)/.test(u) && u.includes('viralfind')) { try { scripts.push([u, await r.text()]); } catch (e) {} } });
await p.goto('https://viralfind-preview.vercel.app/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
const vis = await p.evaluate(() => document.body.innerText);
const all = await p.evaluate(() => document.documentElement.textContent);
const html = await p.evaluate(() => document.documentElement.outerHTML);
const head = await p.evaluate(() => ({ title: document.title, desc: (document.querySelector('meta[name=description]') || {}).content, robots: (document.querySelector('meta[name=robots]') || {}).content, og: [...document.querySelectorAll('meta[property^="og:"]')].map((m) => m.getAttribute('property') + '=' + m.content.slice(0, 60)), canonical: (document.querySelector('link[rel=canonical]') || {}).href, ld: document.querySelectorAll('script[type="application/ld+json"]').length, h1: document.querySelectorAll('h1').length, imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length, imgsEmptyAlt: [...document.images].filter((i) => i.getAttribute('alt') === '').length, imgs: document.images.length, lang: document.documentElement.lang }));
const n = (re, s) => (s.match(re) || []).length;
const show = (re, s) => [...s.matchAll(re)].slice(0, 6).map((m) => s.slice(Math.max(0, m.index - 30), m.index + m[0].length + 40).replace(/\s+/g, ' '));
const js = scripts.map((s) => s[1]).join('\n');
const r = {
  competitor: { visible: n(comp, vis), allText: n(comp, all), html: n(comp, html), bundle: n(comp, js) },
  taxAmount: { visible: tax.map((t) => n(t, vis)).reduce((a, c) => a + c, 0), all: tax.map((t) => n(t, all)).reduce((a, c) => a + c, 0), bundle: tax.map((t) => n(t, js)).reduce((a, c) => a + c, 0) },
  taxWordNoAmount: { visible: n(taxWord, vis), examples: show(taxWord, vis) },
  captured: { visible: n(capt, vis), all: n(capt, all), bundle: n(capt, js), examplesVisible: show(capt, vis), examplesBundle: show(capt, js).slice(0, 6) },
  capturedOnOnly: { visible: n(/captured on/gi, vis), bundle: n(/captured on/gi, js) },
  illustrativeOnly: { visible: n(/illustrative/gi, vis), all: n(/illustrative/gi, all), bundle: n(/illustrative/gi, js), ex: show(/illustrative/gi, all) },
  bundles: scripts.map((s) => [s[0].slice(-40), s[1].length]),
  head,
  words: vis.split(/\s+/).filter(Boolean).length,
  placeholders: show(/needs client input/gi, vis).length,
};
console.log(JSON.stringify(r, null, 1));
fs.writeFileSync('counts.json', JSON.stringify(r, null, 1));
await b.close();
