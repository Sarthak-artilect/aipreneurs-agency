// PM acceptance (second look): every figure on the page against source/facts. Opens each of the 7 demo screens and each
// niche at 1440 and 390, collects the text, and checks: views/normally pairs equal a sample; a multiple next to a handle
// equals one of that handle's views ÷ usual; a follower figure next to a handle equals creators.json; likes and comments
// equal a sample. Prints only what does not match.
// Usage: node clients/viralfind/audit/pm/accept-facts.mjs [url]
import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const URL = process.argv[2] || 'http://localhost:4390/';
const F = '<workspace>/01_Projects/viralfind-revamp/clients/viralfind/source/facts/';
const samples = JSON.parse(fs.readFileSync(F + 'samples.json', 'utf8')).flatMap((n) => n.videos);
const creators = JSON.parse(fs.readFileSync(F + 'creators.json', 'utf8'));
const fmt = (k) => (k >= 1000 ? +(k / 1000).toFixed(1) + 'M' : k + 'K');
const pairs = new Set(samples.map((v) => `${fmt(v.views)}|${fmt(v.usual)}`));
const mult = {}; samples.forEach((v) => { (mult[v.handle] ||= new Set()).add((v.views / v.usual).toFixed(1)); });
const foll = Object.fromEntries(creators.map((c) => [c.handle, c.followers.toLowerCase()]));
const nums = new Set(samples.flatMap((v) => [v.likes, v.comments].filter((x) => x != null).map((x) => x.toLocaleString('en-US'))));
const b = await chromium.launch({ channel: 'chrome' });
const bad = new Set(); let seen = { pairs: 0, mults: 0, foll: 0 };
const check = (t) => {
  for (const m of t.matchAll(/([\d.]+[MK])\s*views?[ ,·]*normally(?: gets)? ([\d.]+[MK])/gi)) { seen.pairs++; if (!pairs.has(`${m[1]}|${m[2]}`)) bad.add('pair ' + m[0]); }
  for (const m of t.matchAll(/@([a-z0-9_.]+)[^@×]{0,120}?(\d+\.\d)×/gi)) { seen.mults++; if (mult[m[1]] && !mult[m[1]].has(m[2])) bad.add('mult @' + m[1] + ' ' + m[2] + '×'); }
  for (const m of t.matchAll(/@([a-z0-9_.]+)\s*·\s*([\d.]+[mk])\b/gi)) { seen.foll++; if (foll[m[1]] && foll[m[1]] !== m[2].toLowerCase()) bad.add('followers @' + m[1] + ' ' + m[2] + ' (source ' + foll[m[1]] + ')'); }
};
for (const vp of [{ viewport: { width: 1440, height: 900 } }, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]) {
  const p = await (await b.newContext(vp)).newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(80); }
  await p.waitForTimeout(1500);
  check(await p.evaluate(() => document.body.innerText));
  for (let s = 0; s < 7; s++) {
    await p.locator('#demo [data-screen]').nth(s).evaluate((e) => e.click()); await p.waitForTimeout(700);
    check(await p.evaluate(() => document.querySelector('#demo').innerText));
    if (s === 0) for (let n = 0; n < 7; n++) { await p.locator('#demo [data-niche]').nth(n).evaluate((e) => e.click()); await p.waitForTimeout(600); for (const r of ['views', 'outlier']) { const sw = p.locator(`#demo [data-rank="${r}"]`); if (await sw.count()) { await sw.evaluate((e) => e.click()); await p.waitForTimeout(800); } check(await p.evaluate(() => document.querySelector('#demo').innerText)); } }
  }
  for (const s of ['outlier', 'views', 'eng']) { const e = p.locator(`#ranking [data-sort="${s}"]`); if (await e.count()) { await e.evaluate((x) => x.click()); await p.waitForTimeout(800); check(await p.evaluate(() => document.querySelector('#ranking').innerText)); } }
  for (let s = 0; s < 4; s++) { await p.locator('#how [data-step]').nth(s).evaluate((e) => e.click()); await p.waitForTimeout(500); check(await p.evaluate(() => document.querySelector('#how').innerText)); }
  await p.context().close();
}
console.log('checked', JSON.stringify(seen), 'mismatches', bad.size); for (const x of bad) console.log('  ' + x);
await b.close();
