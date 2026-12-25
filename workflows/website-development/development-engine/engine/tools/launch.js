// Launch Chromium for the screenshot tools. Order: installed Google Chrome, Playwright's bundled browser,
// then a preinstalled Chromium (cloud containers ship one at /opt/pw-browsers when the download is blocked).
// Override with PW_CHROMIUM_PATH=/path/to/chrome.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

function findPreinstalled() {
  if (process.env.PW_CHROMIUM_PATH) return process.env.PW_CHROMIUM_PATH;
  const root = '/opt/pw-browsers';
  if (!fs.existsSync(root)) return null;
  const candidates = [];
  for (const dir of fs.readdirSync(root).filter((d) => d.startsWith('chromium')).sort().reverse()) {
    for (const rel of ['chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome']) candidates.push(path.join(root, dir, rel));
  }
  return candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile()) || null;
}

export async function launchBrowser() {
  if (process.env.PW_CHROMIUM_PATH) return chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH });
  try { return await chromium.launch({ channel: 'chrome' }); } catch {}
  try { return await chromium.launch(); } catch (err) {
    const exe = findPreinstalled();
    if (!exe) throw err;
    console.warn(`Bundled Chromium unavailable; using ${exe}`);
    return chromium.launch({ executablePath: exe });
  }
}
