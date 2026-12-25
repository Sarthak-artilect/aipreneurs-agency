// Baseline shots + readability metrics of the v1 dashboard (static copy, token-free).
import { chromium } from '<workspace>/01_Projects/sarthak-work-revamp/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const file = path.resolve(dir, '../../source/baseline/baseline.html');
const b = await chromium.launch({ channel: 'chrome' });
const out = {};
for (const [n, w, h, s] of [['desktop', 1440, 900, 'light'], ['phone', 390, 844, 'light'], ['desktop-dark', 1440, 900, 'dark'], ['phone-dark', 390, 844, 'dark']]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1, colorScheme: s });
  await p.goto('file://' + file); await p.waitForTimeout(900);
  await p.screenshot({ path: `${dir}/${n}-fold.png` });
  await p.screenshot({ path: `${dir}/${n}-full.png`, fullPage: true });
  out[n] = await p.evaluate(() => {
    const words = (el) => (el?.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    const secs = [...document.querySelectorAll('main > *')].map((e) => ({ tag: e.tagName, h: e.querySelector('h2')?.innerText || e.className || e.tagName, words: words(e), px: Math.round(e.getBoundingClientRect().height) }));
    return { pageHeight: document.body.scrollHeight, screens: +(document.body.scrollHeight / innerHeight).toFixed(1), scrollWidth: document.documentElement.scrollWidth, wordsVisible: words(document.body), svgIcons: document.querySelectorAll('svg').length, charts: document.querySelectorAll('.bar').length, foldWords: (() => { const r = document.createRange(); let n = 0; const tw = document.createTreeWalker(document.body, 4); while (tw.nextNode()) { const t = tw.currentNode; if (!t.textContent.trim()) continue; r.selectNodeContents(t); const q = r.getBoundingClientRect(); if (q.top < innerHeight && q.height) n += t.textContent.trim().split(/\s+/).length; } return n; })(), secs };
  });
  await p.close();
}
fs.writeFileSync(`${dir}/metrics.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
await b.close();
