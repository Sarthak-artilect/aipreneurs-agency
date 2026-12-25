// Measures the display lines in em for Inter at a weight (v6.2): the service names (desktop one line, phone longest line) and the
// enquiry plate's widest line, from the real page DOM at font-size 100 px. node clients/artilect/audit/measure-v62.mjs [weights...]
import { chromium } from 'playwright';
const ws = process.argv.slice(2).length ? process.argv.slice(2) : ['200', '300', '400'];
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:4380/', { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
for (const w of ws) {
  const r = await p.evaluate((w) => {
    document.getElementById('m')?.remove();
    const st = document.createElement('style'); st.id = 'm';
    st.textContent = `:root{--dw:${w} !important} .svc__name,.eplate{font-size:100px !important} .svc__nm{transform:none !important} .eline__in{transform:none !important} .svc__nm{width:max-content}`;
    document.head.append(st);
    const out = {};
    const rect = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width / 100; };
    document.querySelectorAll('.svc__name').forEach((n) => {
      const key = n.closest('.svc').classList.contains('svc--id') ? 'id' : n.closest('.svc').classList.contains('svc--pm') ? 'pm' : 'sus';
      const lines = [...n.querySelectorAll('.nl')];
      out[key] = { fp: +Math.max(...lines.map((l) => rect(l))).toFixed(3), fd: +rect(n.querySelector('.svc__nm')).toFixed(3), lines: lines.map((l) => +rect(l).toFixed(3)) };
    });
    out.ep = +Math.max(...[...document.querySelectorAll('.eline__in')].map((l) => rect(l))).toFixed(3);
    return out;
  }, w);
  console.log(w, JSON.stringify(r));
}
await b.close();
