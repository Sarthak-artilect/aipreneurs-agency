// Owner approval page: one self-contained HTML file with resized images inlined.
//   node clients/sarthak-work/design/gate/build-gate.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = path.dirname(new URL(import.meta.url).pathname);
const client = path.resolve(dir, '../..');
const img = async (file, width, crop) => {
  let s = sharp(path.join(client, file));
  if (crop) s = s.extract(crop);
  const buf = await s.resize({ width, withoutEnlargement: true }).jpeg({ quality: 76, mozjpeg: true }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
};
const v1 = await img('audit/before/phone-fold.png', 340);
const v1Full = await img('audit/before/desktop-full.png', 520);
const frames = await img('design/sketches/landing-choreography-390.jpg', 1400);
const after = await img('design/sketches/landing-phone-390.jpg', 1300);

const tile = (s, size = 14) => `<i class="t ${s}" style="--s:${size}px"></i>`;
const row = (str, size) => [...str].map((c) => tile({ d: 'done', n: 'now', x: 'next' }[c], size)).join('');

const metrics = [
  ['Words before a tap, desktop', 600, 205, '600', '≤ 205'],
  ['Words before a tap, phone', 297, 205, '297', '≤ 205'],
  ['Screens of scroll, desktop', 4, 2.4, '4', '≤ 2.4'],
  ['Screens of scroll, phone', 3.5, 2.6, '3.5', '≤ 2.6'],
];
const bars = metrics.map(([label, a, b, la, lb]) => `<div class="m"><p>${label}</p>
  <div class="b"><span class="old" style="width:${(a / Math.max(a, b)) * 100}%"></span><em>${la}</em></div>
  <div class="b"><span class="new" style="width:${(b / Math.max(a, b)) * 100}%"></span><em>${lb}</em></div></div>`).join('');

const refs = [
  ['Flighty', 'Apple Design Award 2023', 'One line per flight, taken from airport boards', 'One line per project'],
  ['Linear updates', 'Named product', 'Small fixed status words, staleness shown in the icon', 'State shown by shape'],
  ['Vercel reports', 'Published standard', 'Monochrome. Colour only ever means state', 'Near-mono palette'],
  ['Teenage Engineering', 'Design S, Good Design', 'Step sequencer: a grid of states', 'Brand × stage grid'],
  ['Shift 5', 'Awwwards SOTD, Mar 2026', 'Numbered status list, 3 colours, no gradients', 'Flat numbered index'],
  ['Basecamp hill charts', 'Named product', 'Show position, not counts', 'Tiles, not "9 of 27"'],
];

const map = [
  ['Steps per project', '12 px bar, dots', row('dddnnx', 13), 'Tile row'],
  ['ETAs', '3 text lists', `<span class="rail"><b></b><b style="left:18%"></b><u></u></span>`, 'Time rail + calendar'],
  ['Brand × stage', 'Icon table', `<span class="grid">${row('nxdxxx', 9)}<br>${row('nxdxxx', 9)}<br>${row('xxdxdx', 9)}</span>`, 'Sequencer grid'],
  ['Remaining work', 'Not shown', `<span class="stack">${[...Array(5)].map(() => tile('next', 8)).join('')}</span><span class="stack">${[...Array(3)].map(() => tile('next', 8)).join('')}</span><span class="stack">${[...Array(7)].map(() => tile('next', 8)).join('')}</span>`, 'Towers on a calendar'],
  ['Long text', 'Always open', '<span class="tap">Tap to read ▾</span>', 'Same words, in a drawer'],
];

const loop = ['Foundation', 'First screen', 'The Landing', 'Records'];

const concepts = [
  ['A', 'What Lands When', 'Recommended', row('dddnnx', 12) + '<span class="arrow">→</span><span class="stack">' + [...Array(6)].map((_, i) => tile(i > 3 ? 'now' : 'done', 9)).join('') + '</span><span class="stack">' + [...Array(9)].map(() => tile('next', 9)).join('') + '</span>', 'Each step is a tile. Scroll, and all 27 land on a calendar on their due date.', 'Only one that fixes the top audit issue. Works today.', 'Makes 1 Nov look heavy: 10 steps'],
  ['B', 'The Docket', 'Rejected', '<span class="docket"><i></i><i></i><i></i><i></i><i></i></span>', 'A private file addressed to the client. Scroll peels off one project at a time.', 'Feels personal and authored.', 'Weak without your photo and title. No timeline. One project at a time'],
  ['C', 'The Line', 'Rejected', `<span class="line">${row('dddxxx', 10)}<br><span style="margin-left:13px;display:inline-block">${row('ddxxxx', 10)}</span><br><span style="margin-left:26px;display:inline-block">${row('dxxxxx', 10)}</span></span>`, 'Rows slide until all done work aligns. Page splits: behind and ahead.', 'Very clean idea.', 'Movement is tiny today, about 94 px. No timeline'],
];

const decisions = [
  ['Concept', 'A What Lands When', 'B · C'],
  ['Due dates of 1 Nov', 'Confirm before Rohit sees it', 'Reset ETAs · Launch as is'],
  ['Your identity on the page', 'Send name, title, photo, contact', 'Wordmark only for now'],
  ['Status fields you set: health, waiting on, late reason', 'All three, optional', 'Late reason only · None'],
  ['Display font', 'B612 Mono, +9.3 KB', 'System mono'],
  ['Headline on phone', 'Visible on its day', 'One line, tap to read'],
  ['Where to build', 'Here, in this session', 'claude.ai/code, on credits'],
];

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sarthak.Work revamp: approval</title>
<style>
:root{color-scheme:light dark;--bg:#EEEFEA;--ink:#0D1013;--ink2:#474C52;--rule:#7C8187;--line:#C9CBC6;--haze:#E3E5DF;--now:#3A5BFF;--late:#C8310A}
@media(prefers-color-scheme:dark){:root{--bg:#0B0D10;--ink:#ECEEEA;--ink2:#A9AEB3;--rule:#7A8087;--line:#262A2F;--haze:#15181C;--now:#4F6BFF;--late:#D9481F}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
main{max-width:1040px;margin:0 auto;padding:40px 24px 72px;display:grid;gap:64px}
h1,h2,h3,p,ul,ol,figure{margin:0;padding:0}ul,ol{list-style:none}img{display:block;width:100%;height:auto}
.mono{font-family:ui-monospace,"SF Mono",Menlo,monospace}.eyebrow{font:13px ui-monospace,"SF Mono",Menlo,monospace;color:var(--ink2)}
h1{font:700 clamp(32px,6vw,56px)/1.05 ui-monospace,"SF Mono",Menlo,monospace;letter-spacing:-.03em;margin:10px 0 14px}
h2{font:700 24px/1.2 ui-monospace,"SF Mono",Menlo,monospace;letter-spacing:-.02em;margin-bottom:6px}
.sub{color:var(--ink2);margin-bottom:20px;max-width:44em}
.t{display:inline-block;width:var(--s);height:var(--s);margin:0 2px 2px 0;border:1.5px solid var(--rule);vertical-align:middle}
.t.done{background:var(--ink);border-color:var(--ink)}.t.now{background:linear-gradient(90deg,var(--now) 55%,transparent 55%);border-color:var(--now)}
.state{display:flex;gap:6px;flex-wrap:wrap;margin-top:18px}.state li{font-size:13px;padding:6px 10px;border:1px solid var(--line)}.state li b{display:block;font:700 12px ui-monospace,monospace}
.state .on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:32px;align-items:start}
.m{margin-bottom:16px}.m p{font-size:14px;margin-bottom:4px}.b{display:flex;align-items:center;gap:8px;height:18px;margin-bottom:2px}.b span{display:block;height:12px;min-width:2px}.old{background:var(--rule)}.new{background:var(--ink)}.b em{font:12px ui-monospace,monospace;color:var(--ink2);white-space:nowrap}
.key{display:flex;gap:14px;font-size:13px;color:var(--ink2);margin-bottom:14px}.key i{display:inline-block;width:12px;height:12px;margin-right:6px;vertical-align:-1px}
.facts li{padding:10px 0;border-top:1px solid var(--line);font-size:15px}.facts b{font-family:ui-monospace,monospace}
table{border-collapse:collapse;width:100%;font-size:14px}th{font-weight:600;text-align:left;color:var(--ink2);font-size:13px;padding:6px 10px 6px 0}td{padding:9px 10px 9px 0;border-top:1px solid var(--line);vertical-align:middle}td:first-child{font-weight:600}
.rail{display:inline-block;position:relative;width:96px;height:12px;border-bottom:2px solid var(--ink)}.rail b{position:absolute;bottom:-2px;left:2%;width:3px;height:10px;background:var(--ink)}.rail u{position:absolute;bottom:0;right:0;width:50%;height:6px;background:repeating-linear-gradient(135deg,var(--rule) 0 2px,transparent 2px 4px)}
.grid{line-height:0;display:inline-block}.stack{display:inline-flex;flex-direction:column-reverse;vertical-align:bottom;margin-right:3px}.stack .t{margin:0 0 1px}.tap{font-size:13px;color:var(--now)}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.card{border:1px solid var(--line);padding:16px;display:flex;flex-direction:column;gap:10px}.card.pick{border:2px solid var(--ink)}
.art{min-height:112px;display:flex;align-items:flex-end;gap:2px;flex-wrap:wrap}.card h3{font:700 18px ui-monospace,monospace}.card p{font-size:14px}.card .plus{color:var(--ink2)}.card .risk{color:var(--late)}.arrow{margin:0 8px;font-family:monospace}
.docket{width:130px;display:block}.docket i{display:block;height:13px;border:1.5px solid var(--rule);margin-top:-1.5px;background:var(--haze)}.docket i:nth-child(1){width:100%}.docket i:nth-child(2){width:96%}.docket i:nth-child(3){width:92%}.docket i:nth-child(4){width:88%}.docket i:nth-child(5){width:84%}
.line{line-height:0}.frames{border:1px solid var(--line)}
.flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:0;margin-bottom:18px}.flow li{display:flex;align-items:center;font:600 13px ui-monospace,monospace}.flow span{padding:12px 12px;border:1.5px solid var(--ink)}.flow li+li::before{content:"→";padding:0 7px}.flow .hl span{background:var(--ink);color:var(--bg)}.flow .stop span{border-color:var(--late);color:var(--late)}
.gates{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.gates li{background:var(--haze);padding:10px;font-size:13px}.gates b{display:block;font:700 12px ui-monospace,monospace;margin-bottom:3px}
.pair{display:grid;grid-template-columns:200px minmax(0,1fr);gap:20px;margin-top:24px;align-items:start}.rec{font-weight:600}.note{font-size:13px;color:var(--ink2);margin-top:12px;max-width:50em}
.words li{padding:8px 0;border-top:1px solid var(--line);font-size:14px}
@media(max-width:800px){.pair{grid-template-columns:minmax(0,1fr)}.pair figure:first-child{max-width:200px}main{padding:24px 16px 48px;gap:48px}.two,.cards{grid-template-columns:minmax(0,1fr)}.gates{grid-template-columns:repeat(2,minmax(0,1fr))}.hide{display:none}.art{min-height:0}td,th{padding-right:6px}table{font-size:13px}}
</style></head><body><main>

<header>
  <p class="eyebrow">Sarthak.Work · owner gate · 31 Oct 2026</p>
  <h1>From a status list to a picture of the work.</h1>
  <p class="sub">Stages 0–5 are done and the build loop is ready. Nothing has changed on the live dashboard. Your 7 answers are at the bottom.</p>
  <ol class="state">
    <li class="on"><b>0–2</b>Intake, baseline</li><li class="on"><b>3</b>Audit</li><li class="on"><b>4</b>Research</li><li class="on"><b>5</b>Direction, motion</li><li><b>Gate</b>You are here</li><li><b>6</b>Build loop</li><li><b>7</b>Pack</li><li><b>Port</b>Live, on your OK</li>
  </ol>
</header>

<section>
  <h2>Why v1 feels basic</h2>
  <p class="sub">It is fast, private and honest: Lighthouse 100 on performance and accessibility. It reports like a to-do list, with no picture of the work.</p>
  <div class="two">
    <div>
      <p class="key"><span><i class="old"></i>v1 today</span><span><i class="new"></i>Revamp target</span></p>
      ${bars}
      <ul class="facts">
        <li><b>1 → 4</b> charts before a tap, 10 with drawers open</li>
        <li><b>12 px → 380 px+</b> tallest chart</li>
        <li><b>70 → about 104</b> first-screen words on phone: up, because it now shows all 5 projects</li>
      </ul>
    </div>
    <figure><img src="${v1Full}" alt="The full v1 dashboard page on desktop, mostly text cards"></figure>
  </div>
</section>

<section>
  <h2>Top problems</h2>
  <table><thead><tr><th>Issue</th><th>What the reader sees</th><th>Fix</th></tr></thead><tbody>
    <tr><td>Headline goes stale</td><td>On 3 Nov it still says "lands today"</td><td>Tied to its date</td></tr>
    <tr><td>No 30-second answer</td><td>"9 of 27 done" says nothing about what is next or late</td><td>Next delivery + timeline first</td></tr>
    <tr><td>Past dates unfinished</td><td>"Next delivery: Past ETA" with no project, from 1 Nov</td><td>Late group, date always kept</td></tr>
    <tr><td>No time view</td><td>All the work is date-driven, yet no timeline exists</td><td>Calendar chart</td></tr>
    <tr><td>Nobody behind it</td><td>No name, photo, title or contact</td><td>Needs your input</td></tr>
  </tbody></table>
</section>

<section>
  <h2>How the best dashboards do it</h2>
  <p class="sub">13 references live-checked, 4 measured. No award exists for client dashboards, so 7 hold awards from neighbouring fields and 6 are named products, each labelled.</p>
  <table><thead><tr><th>Reference</th><th class="hide">Credibility</th><th>Move</th><th>We take</th></tr></thead><tbody>
    ${refs.map(([a, b, c, d]) => `<tr><td>${a}</td><td class="hide">${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
  </tbody></table>
  <p class="note">Rule from the research: motion must carry data. Pro dashboards avoid KPI card rows, gauges, gradients and glow.</p>
</section>

<section>
  <h2>Text becomes diagrams</h2>
  <p class="sub">Every word stays, unchanged, one tap away. Every mark is computed from your real data.</p>
  <table><thead><tr><th>Your data</th><th class="hide">v1</th><th>Becomes</th><th>Diagram</th></tr></thead><tbody>
    ${map.map(([a, b, c, d]) => `<tr><td>${a}</td><td class="hide">${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
  </tbody></table>
</section>

<section>
  <h2>3 concepts</h2>
  <p class="sub">Each comes from your own data, not from another brand.</p>
  <div class="cards">${concepts.map(([k, n, tag, art, what, plus, risk]) => `<article class="card ${k === 'A' ? 'pick' : ''}">
    <p class="eyebrow">${k} · ${tag}</p><h3>${n}</h3><div class="art">${art}</div><p>${what}</p><p class="plus">+ ${plus}</p><p class="risk">− ${risk}</p></article>`).join('')}</div>
</section>

<section>
  <h2>Concept A in motion: The Landing</h2>
  <p class="sub">First screen answers where each project stands. One scroll turns the same 27 tiles into when the rest lands. Scratch prototype on your real data, not the final design.</p>
  <figure class="frames"><img src="${frames}" alt="Five phone frames: tiles leave the project rows one project at a time and stack on a calendar"></figure>
  <p class="note">Any stopping point reads as a chart, and a fast flick lands on the finished page. No JS or reduced motion gets the same two charts, finished. Text never moves.</p>
  <div class="pair">
    <figure><img src="${v1}" alt="v1 first screen on a phone: headline and a count"><p class="note">v1 phone, first screen</p></figure>
    <figure><img src="${after}" alt="Concept sketch on a phone: rows of tiles, then a calendar of stacked tiles, light and dark"><p class="note">Concept sketch: first screen, an early messy transit frame (since fixed by the rail path above), calendar, dark mode</p></figure>
  </div>
</section>

<section>
  <h2>The loop is ready</h2>
  <p class="sub">Up to 2 fix rounds. It stops before the live site. The live dashboard changes only on your separate OK.</p>
  <ol class="flow">${loop.map((s) => `<li><span>${s}</span></li>`).join('')}<li class="hl"><span>Critic + facts + gates</span></li><li><span>Fix</span></li><li class="stop"><span>Stop: your OK</span></li></ol>
  <ul class="gates">
    <li><b>Trust</b>No client sees another's work</li><li><b>Words</b>All 101 strings verbatim</li><li><b>Numbers</b>Computed, no stray %</li><li><b>Time</b>6 reading dates</li><li><b>Scale</b>11 data fixtures</li><li><b>Feel</b>Same motion on phone</li><li><b>Speed</b>Holds Lighthouse 100</li>
  </ul>
  <p class="note">Tested on v1: 24 of 34 gates pass. 8 failures are its real bugs. The other 2 are the impact gate, which needs the new tiles. Pass mark: 32/40, no dimension below 3, every gate green.</p>
</section>

<section>
  <h2>Needs your eye</h2>
  <p class="sub">Content stays frozen unless you say so. A chart makes these louder.</p>
  <div class="two">
    <div><h3 class="eyebrow">Lines that read like internal notes</h3><ul class="words">
      <li>"V2 plan: no client work yet, so we win on these"</li>
      <li>"V1 is built, output is not up to the mark."</li>
      <li>"V1 tested. Output was below the bar."</li>
      <li>"V1 reviewed and dropped on 31 Oct. The concept did not land."</li>
    </ul></div>
    <div><h3 class="eyebrow">Real risks</h3><ul class="words">
      <li>Brand revamps is 1/7 and AIpreneurs.com 2/6, both due 1 Nov. The calendar shows a 10-tile tower one day away.</li>
      <li>Project data goes to anyone given that project. Decide before adding a second client.</li>
      <li>Not tested on a real iPhone or Safari yet.</li>
      <li>A quick wheel flick on desktop can run the whole moment.</li>
    </ul></div>
  </div>
</section>

<section>
  <h2>Your 7 answers</h2>
  <table><thead><tr><th>Decision</th><th>Recommended</th><th>Or</th></tr></thead><tbody>
    ${decisions.map(([a, b, c]) => `<tr><td>${a}</td><td class="rec">${b}</td><td>${c}</td></tr>`).join('')}
  </tbody></table>
</section>
</main></body></html>`;
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log(`index.html ${Math.round(html.length / 1024)} KB`);
