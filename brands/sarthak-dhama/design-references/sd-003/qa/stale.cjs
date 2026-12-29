// What a browser with the SD-001 assets still cached shows: the old painting + old film under the V3 overlays.
const { chromium } = require('playwright'); const path = require('path');
const OLD = process.argv[2];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.route('**/img/room-v3/room*.webp', (r) => r.fulfill({ path: OLD, contentType: 'image/webp' }));
  await page.route('**/img/room/room*.webp', (r) => r.fulfill({ path: OLD, contentType: 'image/webp' }));
  await page.goto('http://127.0.0.1:4532/', { waitUntil: 'load' }); await page.waitForTimeout(2600);
  await page.screenshot({ path: process.argv[3], quality: 80 });
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})();
