// Section A checks (data), no browser. Run: node clients/bnbme/audit/pm/r4-checks/a-checks.mjs   (reads dist + source)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const R = fileURLToPath(new URL('../../../', import.meta.url)); // clients/bnbme/
const J = (p) => JSON.parse(readFileSync(R + p, 'utf8'));
const H = (p) => readFileSync(R + 'preview/dist/' + p, 'utf8');
const S = J('source/stay-prices.json'), P = J('source/products.json');
const idx = J('preview/dist/dubai-index.json');
const out = [];
const ok = (id, pass, note) => { out.push(`${pass ? 'PASS' : 'FAIL'} ${id} ${note}`); };
globalThis.__CRAWLED__ = JSON.parse(readFileSync(R + 'source/stay-prices.json', 'utf8')).crawled; // what vite.config.js defines at build
const { startIso, addDays } = await import(fileURLToPath(new URL('../../../preview/src/lib/dates.js', import.meta.url)));
// A1
const a1 = [['11 Jan', '2027-01-11'], ['30 Dec', '2026-12-30'], ['29 Nov', '2026-11-29']].map(([f, w]) => [startIso(f, S.crawled), w]);
ok('A1', a1.every(([a, b]) => a === b) && addDays('2027-01-11', 3) === '2027-01-14' && addDays('2026-12-30', 3) === '2027-01-02', JSON.stringify(a1) + ` 8ccfa out ${addDays('2027-01-11', 3)}, 9e899 out ${addDays('2026-12-30', 3)}`);
const hp = (h) => H(`properties/${h}/index.html`);
const p8ccfa = null;
// A2
const rows = idx.rows;
let bad = [];
for (const r of rows) { const pr = S.homes[r.h]; const want = pr.kind === 'nightly' ? `from ${pr.label}` : pr.kind === 'request' ? 'Price on request' : pr.label; if (r.p !== want) bad.push(r.h.slice(-5) + ':' + r.p + '|' + want); }
const priced = rows.filter((r) => r.k !== 'request').length;
const dub = H('stays/dubai/index.html');
ok('A2', rows.length === 73 && priced === 56 && rows.length - priced === 17 && !bad.length && /Show 32 more priced homes/.test(dub), `rows ${rows.length} priced ${priced} request ${rows.length - priced}; mismatches ${bad.length} ${bad.slice(0, 3)}; "Show 32 more priced homes" ${/Show 32 more priced homes/.test(dub)}; 8f022 = ${rows.find((r) => r.h.endsWith('8f022')).p}`);
// A3
const built = J('preview/src/lib/built-homes.json');
const cards = [...dub.matchAll(/<article class="card[^"]*" data-card data-handle="([^"]+)"[\s\S]*?<a class="card__link" ([^>]*?) data-track/g)].map((m) => [m[1], m[2]]);
const gridHtml = dub.split('data-section="grid-a"')[1].split('data-section="ask-for-dates"')[0];
const gridCards = [...gridHtml.matchAll(/<article class="card[^"]*" data-card data-handle="([^"]+)"[\s\S]*?<a class="card__link" ([^>]*?) data-track/g)].map((m) => [m[1], m[2]]);
const unb = gridCards.filter(([, a]) => /data-unbuilt/.test(a));
const homeHtml = H('index.html');
const l57 = (homeHtml.match(/href="[^"]*57dfc[^"]*"/g) || []), lb9 = (homeHtml.match(/href="[^"]*b999b[^"]*"/g) || []);
const dirs = readdirSync(R + 'preview/dist/properties');
ok('A3', built.length === 27 && dirs.length === 27 && gridCards.length === 24 && !unb.length && l57.length >= 1 && lb9.length >= 1 && ![...l57, ...lb9].some((x) => x.includes('bnbmehomes')) && existsSync(R + 'preview/dist/properties/studio-downtown-dubai-7c2b8/index.html') && existsSync(R + 'preview/dist/properties/1-bedroom-apartment-dubai-2c1ec/index.html'),
  `built-homes ${built.length}, dist pages ${dirs.length}, first-load grid cards ${gridCards.length} (unbuilt ${unb.length}), home links to 57dfc ${l57.length} (local ${l57.every((x) => !x.includes('http'))}), b999b ${lb9.length}; 7c2b8 + 2c1ec pages exist`);
// A4
const all = [];
const walk = (d) => { for (const f of readdirSync(R + 'preview/dist/' + d, { withFileTypes: true })) { const p = d ? d + '/' + f.name : f.name; if (f.isDirectory()) { if (f.name !== 'img' && f.name !== 'fonts') walk(p); } else if (/\.(html|js|json)$/.test(f.name)) all.push(p); } };
walk('');
const has1270 = all.filter((f) => /1,270/.test(H(f)));
ok('A4', !has1270.length, `files with "1,270": ${has1270.length} of ${all.length} ${has1270.slice(0, 3)}; "1,272" in home: ${/1,272/.test(homeHtml)}`);
// A5
const rail = (html) => html;
const homeHtml0 = 0;
const f937 = rows.find((r) => r.h.endsWith('f937f'));
const rails = [...homeHtml.matchAll(/<article class="card[^"]*" data-card data-handle="([^"]+)"/g)].map((m) => m[1]).join(' ');
const marina = rows.filter((r) => /marina/i.test(r.a) && r.a === 'Dubai Marina' && r.k !== 'request');
ok('A5', f937.k === 'request' && !/8f022|f937f/.test(rails) && rows.find((r) => r.h.endsWith('8f022')).p === 'from AED 495 a night', `f937f kind ${f937.k}; 8f022/f937f as home cards: ${/8f022|f937f/.test(rails)} (${rails.split(' ').length} cards); Marina priced ${marina.length} (8f022 last in view() tail: see browser check)`);
// A6
const want = { '46d40': '4.83', d0c1c: '4.83', ea034: '4.79', '8f32f': '4.63', e33a4: '4.83', b6606: '4.63' };
const got = Object.entries(want).map(([k, v]) => [k, rows.find((r) => r.h.endsWith(k)).r, v]);
ok('A6', got.every(([, a, b]) => a === b), JSON.stringify(got));
// A8
const c = (h) => hp(h).match(/Rated [^<]*/g);
ok('A8', /Rated 5 from 1 review</.test(hp('1-bedroom-apartment-downtown-dubai-5f300')) && /Rated 5 from 1 review</.test(hp('2-bedroom-apartment-downtown-dubai-d7231')) && !/\b1 reviews/.test(dub) && !/1 rating from 1 review/.test(dub), `5f300 page ${c('1-bedroom-apartment-downtown-dubai-5f300')?.[0]}; d7231 ${c('2-bedroom-apartment-downtown-dubai-d7231')?.[0]}; "1 reviews" in collection ${/\b1 reviews/.test(dub)}`);
// A9
ok('A9', /Which rate the shown 3-night price is for/.test(dub) && /whether the site may name Laya|Whether the site may name Laya/.test(dub), 'both questions in the collection footer list');
console.log(out.join('\n'));
