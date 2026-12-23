// Checks the v3 navigation: desktop hover and click open the right group inside the pill, Esc closes and returns focus,
// Tab out closes, the keyboard alone can open and walk a group; the phone sheet opens, its groups expand, Close shuts it.
// Shoots each state. node tools/nav-check.mjs [url=http://127.0.0.1:4520/] [outDir=shots/qa-v3]
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [url = 'http://127.0.0.1:4520/', out = 'shots/qa-v3'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const res = { desk: {}, phone: {} }, errs = [];
const shot = (pg, name) => pg.screenshot({ path: path.join(out, `nav-${name}.jpg`), type: 'jpeg', quality: 84 });

// ---- desktop
{
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } }); pg.on('pageerror', (e) => errs.push('desk ' + e));
  await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(2800);
  const state = () => pg.evaluate(() => ({ open: document.querySelector('.nav').dataset.open || null, hidden: document.querySelector('.nav__panel').hidden, h: document.querySelector('.nav__panel').getBoundingClientRect().height, expanded: [...document.querySelectorAll('.nav__item')].map((b) => b.getAttribute('aria-expanded')).join(','), focus: document.activeElement?.textContent?.trim().slice(0, 20) }));
  // hover Services
  await pg.hover('.nav__item[data-group="services"]'); await pg.waitForTimeout(700); res.desk.hoverServices = await state(); await shot(pg, 'desk-services');
  // move across to Our Work: the panel swaps, never closes
  await pg.hover('.nav__item[data-group="work"]'); await pg.waitForTimeout(700); res.desk.hoverWork = await state(); await shot(pg, 'desk-work');
  await pg.hover('.nav__item[data-group="company"]'); await pg.waitForTimeout(700); res.desk.hoverCompany = await state(); await shot(pg, 'desk-company');
  // hover a row
  await pg.hover('.nav__group[data-group="company"] .nav__row:nth-child(2) , .nav__group[data-group="company"] li:nth-child(2) .nav__row'); await pg.waitForTimeout(400); await shot(pg, 'desk-company-row');
  // leave the pill: closes after the grace
  await pg.mouse.move(720, 600); await pg.waitForTimeout(900); res.desk.afterLeave = await state();
  // click toggles
  await pg.click('.nav__item[data-group="services"]'); await pg.waitForTimeout(600); res.desk.clickOpen = await state();
  await pg.click('.nav__item[data-group="services"]'); await pg.waitForTimeout(700); res.desk.clickClose = await state();
  // keyboard: focus the first item, Enter opens, ArrowDown into the list, Esc closes and returns focus
  await pg.focus('.nav__item[data-group="services"]'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(600); res.desk.kbOpen = await state();
  await pg.keyboard.press('ArrowDown'); await pg.waitForTimeout(200); res.desk.kbArrow = await state(); await shot(pg, 'desk-keyboard');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(700); res.desk.kbEsc = await state();
  // tab out closes
  await pg.focus('.nav__item[data-group="company"]'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  for (let i = 0; i < 12; i++) await pg.keyboard.press('Tab');
  await pg.waitForTimeout(700); res.desk.tabOut = await state();
  // scheme over the dark sections: the pill goes dark
  await pg.evaluate(() => document.querySelector('#work').scrollIntoView()); await pg.waitForTimeout(900);
  res.desk.schemeOnCases = await pg.evaluate(() => document.querySelector('.site-header').dataset.scheme); await shot(pg, 'desk-night');
  await pg.hover('.nav__item[data-group="services"]'); await pg.waitForTimeout(700); await shot(pg, 'desk-night-open');
  await pg.close();
}
// ---- phone
{
  const pg = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); pg.on('pageerror', (e) => errs.push('phone ' + e));
  await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(2800);
  await shot(pg, 'phone-rest');
  await pg.tap('.nav__burger'); await pg.waitForTimeout(800); await shot(pg, 'phone-menu');
  res.phone.open = await pg.evaluate(() => ({ expanded: document.querySelector('.nav__burger').getAttribute('aria-expanded'), inert: document.getElementById('app').inert, groups: [...document.querySelectorAll('.site-menu__group')].map((d) => d.open) }));
  await pg.tap('.site-menu__group:nth-child(2) .site-menu__sum'); await pg.waitForTimeout(500); await shot(pg, 'phone-menu-work');
  res.phone.work = await pg.evaluate(() => [...document.querySelectorAll('.site-menu__group')].map((d) => d.open));
  await pg.tap('.nav__burger'); await pg.waitForTimeout(700);
  res.phone.closed = await pg.evaluate(() => ({ expanded: document.querySelector('.nav__burger').getAttribute('aria-expanded'), hidden: document.getElementById('site-menu').hidden, inert: document.getElementById('app').inert }));
  await pg.close();
}
res.errs = errs;
fs.writeFileSync(path.join(out, 'nav-report.json'), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
