// Outreach kit (WORKFLOW stage 8b): one brief per brand -> an upright deck (HTML, PDF, PNG), the detailed audit page it links to,
// a 60 s video script (one opening and one ending for every brand, the brand's own middle) with a storyboard, a short email, and a send check.
// How to think: library/pitch/ (the pitch brain). Fields and mechanics: engine/templates/outreach/README.md.
// The deck is read alone, on a phone, by a founder who is not technical: 1080 x 1350 pages, nothing that matters under 33 px (12 px on the phone).
//   cover · the hook (three problems as consequences, the stake, the way out) · the proof (what we measured, what it means for the business)
//   · one fix page per problem (today beside the preview, on a phone, with its gain and its link) · the ask (one step, one question).
// One thread: every page is drawn from the same `problems` array, so no fix exists without its problem.
// Usage, inside a brand folder (an older brand folder can call the engine's copy by path, ../Revamp-Engine/engine/tools/outreach.js):
//   node engine/tools/outreach.js <slug> init [--force]   write clients/<slug>/outreach/outreach.json from client.json and the audit files
//   node engine/tools/outreach.js <slug>                  build everything, then write outreach/check.json
//   node engine/tools/outreach.js <slug> audit-export --to <dir>   the audit page as a folder to host: index.html + only the files it uses
//   node engine/tools/outreach.js --status                engine root or brand folder: one row per brand's kit
// Flags: --out <dir> (default clients/<slug>/outreach) · --agency <file> (default engine/templates/outreach/agency.json) · --no-pdf
// Nothing here sends anything. The check fails on promised lifts, hedges, technical words, a measurement used as a problem's title,
// a headline that would fit any brand, missing sources, a page over its word budget, and text too small to read on a phone.
import fs from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TPL = path.resolve(HERE, '../templates/outreach');
const args = process.argv.slice(2);
const VALUE_FLAGS = ['--out', '--agency', '--to'];
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const has = (n) => args.includes(`--${n}`);
const [slug, cmd = 'build'] = args.filter((a, i) => !a.startsWith('--') && !VALUE_FLAGS.includes(args[i - 1]));
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const isGap = (v) => typeof v === 'string' && /^\s*\[needs/i.test(v);
const words = (s) => (String(s).replace(/[*_`>#|]/g, ' ').match(/[\p{L}\p{N}₹][\p{L}\p{M}\p{N}₹'’.,:%-]*/gu) || []).length;
const rel = (p) => { const r = path.relative('.', p); return r.startsWith('..') ? p : r || '.'; };

// ---- status: every kit in one table ------------------------------------------------------------------------------------
if (has('status')) {
  const roots = [path.resolve('.'), ...readdirSync(path.resolve('..')).filter((d) => /-revamp$/.test(d)).map((d) => path.resolve('..', d))];
  const rows = [];
  for (const root of new Set(roots)) {
    const clients = path.join(root, 'clients');
    if (!existsSync(clients)) continue;
    for (const s of readdirSync(clients)) {
      const dir = path.join(clients, s, 'outreach');
      const pitch = existsSync(path.join(clients, s, 'PITCH.md'));
      if (!existsSync(path.join(dir, 'outreach.json'))) { if (pitch) rows.push({ brand: s, kit: 'no kit yet (pitch pack ready)' }); continue; }
      const c = existsSync(path.join(dir, 'check.json')) ? json(path.join(dir, 'check.json')) : null;
      const log = json(path.join(dir, 'outreach.json')).log || {};
      rows.push({ brand: s, kit: c ? (c.ready ? 'READY' : 'NOT READY') : 'brief only', gaps: c ? c.gaps.length : '', problems: c ? c.problems.length : '',
        deck: existsSync(path.join(dir, 'deck.pdf')) ? 'yes' : '', film: existsSync(path.join(dir, 'video')) && readdirSync(path.join(dir, 'video')).some((f) => f.endsWith('.mp4')) ? 'yes' : '',
        sent: log.sent || '', reply: log.reply || '', meeting: log.meeting || '' });
    }
  }
  console.table(rows);
  process.exit(0);
}

if (!slug) { console.error('Usage: outreach <slug> [init|build] [--out <dir>] [--agency <file>] | outreach --status'); process.exit(1); }
const dir = path.resolve('clients', slug);
if (!existsSync(path.join(dir, 'client.json'))) { console.error(`clients/${slug}/client.json not found. Run this inside the brand folder.`); process.exit(1); }
const client = json(path.join(dir, 'client.json'));
const out = flag('out') ? path.resolve(flag('out')) : path.join(dir, 'outreach');
const briefFile = path.join(out, 'outreach.json');
const inClient = (p) => (path.isAbsolute(p) ? p : path.join(dir, p));
const firstExisting = (...c) => c.find((p) => existsSync(inClient(p))) || '';

// ---- init --------------------------------------------------------------------------------------------------------------
if (cmd === 'init') {
  if (existsSync(briefFile) && !has('force')) { console.error(`${briefFile} exists. Edit it, or pass --force to start again.`); process.exit(1); }
  const brief = JSON.parse(readFileSync(path.join(TPL, 'outreach.json'), 'utf8').replaceAll('{{NAME}}', client.name).replaceAll('{{ORIGIN}}', client.liveOrigin).replaceAll('{{SLUG}}', slug));
  for (const o of brief.problems) o.shot = firstExisting(`audit/cro-probe/${o.page}-live-first-screen-390.jpg`, `audit/before/live-${o.page}-phone.jpg`, `audit/before/${o.page}-mobile.png`);
  brief.audit.screens = brief.problems.map((o) => ({ shot: o.shot, title: o.page[0].toUpperCase() + o.page.slice(1), note: '' }));
  brief.brand.logo = firstExisting('preview/public/img/logo.svg', 'preview/public/img/logo-1.svg', 'preview/public/img/logo.png');
  await fs.mkdir(out, { recursive: true });
  await fs.writeFile(briefFile, JSON.stringify(brief, null, 2) + '\n');
  const have = (f) => (existsSync(inClient(f)) ? 'found' : 'MISSING');
  console.log(`wrote ${rel(briefFile)}`);
  console.log(`read next: PITCH.md ${have('PITCH.md')} · audit/report/SUMMARY.md ${have('audit/report/SUMMARY.md')} · audit/report/BEFORE-AFTER.md ${have('audit/report/BEFORE-AFTER.md')} · audit/after/ ${have('audit/after')}`);
  process.exit(0);
}
// ---- audit-export: the audit page as a small folder, ready to sit next to the preview on its host (for example at /audit/) ----
if (cmd === 'audit-export') {
  const to = flag('to');
  const page = path.join(out, 'audit.html');
  if (!to || !existsSync(page)) { console.error(`Usage: outreach ${slug} audit-export --to <dir>   (build the kit first: ${rel(page)} must exist)`); process.exit(1); }
  const html = readFileSync(page, 'utf8');
  const refs = [...new Set([...html.matchAll(/(?:src|href)="((?:img|assets)\/[^"]+)"|url\(((?:img|assets)\/[^)]+)\)/g)].map((m) => m[1] || m[2]))];
  const dest = path.resolve(to);
  await fs.mkdir(dest, { recursive: true });
  await fs.writeFile(path.join(dest, 'index.html'), html);
  let bytes = html.length;
  for (const r of refs) { await fs.mkdir(path.dirname(path.join(dest, r)), { recursive: true }); await fs.copyFile(path.join(out, r), path.join(dest, r)); bytes += (await fs.stat(path.join(dest, r))).size; }
  // Ready for a static host: never indexed, and /audit resolves with its trailing slash so the relative pictures load.
  if (!existsSync(path.join(dest, 'vercel.json'))) await fs.writeFile(path.join(dest, 'vercel.json'), JSON.stringify({ headers: [{ source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }], trailingSlash: true }, null, 2) + '\n');
  console.log(`audit page -> ${rel(dest)}: index.html + ${refs.length} files, ${(bytes / 1024).toFixed(0)} KB. Hosting it is a publish step: it needs Sarthak's yes.`);
  process.exit(0);
}
if (cmd !== 'build') { console.error(`Unknown command "${cmd}". Use init, build or audit-export.`); process.exit(1); }

// ---- build -------------------------------------------------------------------------------------------------------------
if (!existsSync(briefFile)) { console.error(`${briefFile} not found. Run: node engine/tools/outreach.js ${slug} init`); process.exit(1); }
const b = json(briefFile);
const a = json(flag('agency') ? path.resolve(flag('agency')) : path.join(TPL, 'agency.json'));
const problems = [];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nb = (s) => s.replace(/(\d)\s(s|px|MB|KB|GB|ms|mm|cm|kg|g)\b/g, '$1\u00a0$2'); // a number never loses its unit at a line break
const show = (v) => (isGap(v) ? `<span class="ph">${esc(v)}</span>` : nb(esc(v))); // gaps stay visible
const pretty = (u) => String(u).replace(/^https?:\/\//, '').replace(/\/$/, '');
const person = (name) => { const p = (a.people || []).find((x) => x.name === name); return p?.link && !isGap(p.link) ? `<a class="pl" href="${esc(p.link)}">${esc(name)}</a>` : esc(name); }; // a person's name links to their public profile (agency.json, people[].link)
const link = (u, text) => (isGap(u) || !u ? `<span class="ph">${esc(u || '[needs: link]')}</span>` : `<a href="${esc(u)}">${esc(text || pretty(u))}</a>`);
const previewUrl = b.preview?.url || '';
const pageUrl = (p) => (isGap(previewUrl) || !previewUrl || !client.pages[p] ? previewUrl : previewUrl.replace(/\/$/, '') + client.pages[p].route);
const sharp = (await import('sharp')).default;
await fs.mkdir(path.join(out, 'img'), { recursive: true });
await fs.cp(path.join(TPL, 'assets'), path.join(out, 'assets'), { recursive: true }); // house fonts and logos travel with the kit

// Images: everything the deck and the audit page show is copied into outreach/img, so the folder can be hosted or zipped as it is.
async function image(src, name, { width, aspect, bg = '#ffffff' } = {}) {
  if (!src) return null;
  const file = inClient(src);
  if (!existsSync(file)) { problems.push(`image not found: ${src}`); return null; }
  if (/\.svg$/i.test(file)) { await fs.copyFile(file, path.join(out, 'img', `${name}.svg`)); return `img/${name}.svg`; }
  let s = sharp(file);
  const m = await s.metadata();
  if (m.hasAlpha && !aspect && name === 'logo') { await s.resize({ width, withoutEnlargement: true }).png().toFile(path.join(out, 'img', `${name}.png`)); return `img/${name}.png`; } // a logo keeps its transparent ground
  if (aspect) s = s.extract({ left: 0, top: 0, width: m.width, height: Math.min(m.height, Math.round(m.width / aspect)) }); // the first screen of a full-page shot
  await s.resize({ width, withoutEnlargement: true }).flatten({ background: bg }).jpeg({ quality: 86 }).toFile(path.join(out, 'img', `${name}.jpg`));
  return `img/${name}.jpg`;
}
// The redesign slides prefer the sharp shots from `outreach-film.js shots`; without them they crop the first screen from audit/after*/.
async function after(page, form) {
  const name = `after-${page}-${form}`;
  if (existsSync(path.join(out, 'img', `${name}.jpg`))) return `img/${name}.jpg`;
  const f = `${page}-${form === 'phone' ? 'mobile' : 'desktop'}.png`;
  const src = firstExisting(`audit/after/${f}`, `audit/after-v2/${f}`);
  if (!src) { problems.push(`no picture of the new ${page} page (${form}): run outreach-film.js ${slug} shots`); return null; }
  return image(src, name, form === 'phone' ? { width: 780, aspect: 390 / 844 } : { width: 1440, aspect: 1440 / 900 });
}

// The thread (library/pitch, L7): three problems on the live store. Every page of the deck is drawn from this one array.
const probs = b.problems || [];
const obs = probs; // the audit page, the video and the storyboard read the same items
const pages = b.pages || [];
const audit = b.audit || {};
const auditProblems = (audit.problems || []).filter((x) => x.problem);
const auditScreens = (audit.screens || []).filter((x) => x.shot);
const panel = b.brand.panel || '#F0F2EC';
const covers = (b.brand.coverImages || []).slice(0, 2);
const kitOrClient = (p) => (p && existsSync(path.join(out, p)) ? path.join(out, p) : p); // a picture may already sit in the kit (img/…)
const im = {
  logo: await image(b.brand.logo, 'logo', { width: 680 }),
  cover: (await Promise.all(covers.map((c, i) => image(c, `cover-${i + 1}`, { width: 1000, bg: panel })))).filter(Boolean),
  obs: await Promise.all(probs.map((o, i) => image(kitOrClient(o.shot), `observed-${i + 1}`, { width: 780, aspect: 390 / 844 }))),
  desk: await Promise.all(pages.map((s) => after(s.page, 'desktop'))),
  phone: await Promise.all(pages.map((s) => after(s.page, 'phone'))),
  screens: await Promise.all(auditScreens.map((s, i) => image(kitOrClient(s.shot), `audit-${i + 1}`, { width: 520, aspect: 390 / 844 }))),
};
// The shots are taken large (2880 px); the deck and the audit page each get a copy sized for where it is shown,
// so the PDF stays light enough to send and the audit page stays light enough to open on a phone.
const sized = (list, prefix, width) => Promise.all(list.map((d, i) => (d ? image(path.join(out, d), `${prefix}-${pages[i].page}`, { width }) : null)));
im.card = await sized(im.desk, 'card', 960);
im.phoneD = await sized(im.phone, 'deck-phone', 760);
// "Today" on a fix page is the problem's own picture, washed to grey so the eye goes to the preview. Done here, not with a CSS filter:
// a filter makes Chrome store the photo uncompressed in the PDF.
im.was = await Promise.all(im.obs.map(async (f, i) => { if (!f) return null; const to = `img/today-${i + 1}.jpg`; await sharp(path.join(out, f)).greyscale().linear(0.72, 56).jpeg({ quality: 84 }).toFile(path.join(out, to)); return to; }));
// "Your preview" is the first screen of the fix's page, or the fix's own picture when the proof sits lower on the page.
im.fix = await Promise.all(probs.map(async (o, i) => (o.fix?.shot ? image(kitOrClient(o.fix.shot), `deck-fix-${i + 1}`, { width: 760, aspect: 390 / 844 }) : im.phoneD[pages.findIndex((p) => p.page === o.fix?.page)] || null)));

// A fix made of words (a rating, a policy line, a price) cannot be read on a whole screen at phone size. `zoom` cuts the same place
// out of both pictures, { y, h } in px of the 390 px wide screen as photographed, and the fix page shows the two strips large (L5).
const region = async (src, name, z, { width = 1404, grey = false } = {}) => {
  if (!src || !z) return null;
  const file = existsSync(path.join(out, src)) ? path.join(out, src) : inClient(src);
  if (!existsSync(file)) { problems.push(`zoom: picture not found (${src})`); return null; }
  const m = await sharp(file).metadata(); const k = m.width / 390; const top = Math.max(0, Math.round(z.y * k));
  let img = sharp(file).extract({ left: 0, top, width: m.width, height: Math.max(1, Math.min(m.height - top, Math.round(z.h * k))) }).resize({ width });
  if (grey) img = img.greyscale().linear(0.72, 56);
  await img.jpeg({ quality: 86 }).toFile(path.join(out, 'img', `${name}.jpg`));
  return `img/${name}.jpg`;
};
const fixSource = (o) => o.fix?.shot || (pages.some((p) => p.page === o.fix?.page) ? `img/after-${o.fix.page}-phone.jpg` : null);
im.zHook = await Promise.all(probs.map((o, i) => region(o.shot, `zoom-hook-${i + 1}`, o.zoom, { width: 600 })));
im.zWas = await Promise.all(probs.map((o, i) => (o.fix?.zoom ? region(o.shot, `zoom-today-${i + 1}`, o.zoom, { width: 1160, grey: true }) : null)));
im.zNow = await Promise.all(probs.map((o, i) => (o.zoom ? region(fixSource(o), `zoom-preview-${i + 1}`, o.fix?.zoom) : null)));

const brand = b.brand.name;
const hasFounder = b.to?.founder && !isGap(b.to.founder);
const first = b.to?.firstName || (hasFounder ? b.to.founder.trim().split(/\s+/)[0] : '');
const when = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const n2 = (i) => String(i).padStart(2, '0');
const numWord = (n) => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n] || String(n);
const cap = (x) => String(x).charAt(0).toUpperCase() + String(x).slice(1);
const listAnd = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')}${xs.length > 2 && xs.some((x) => / and /.test(x)) ? ',' : ''} and ${xs.at(-1)}` : xs[0] || ''); // a serial comma when an item itself holds "and"
const story = Array.isArray(b.story) && b.story.length ? b.story : null; // story mode: the owner writes each page; pictures still come from `problems`
const TOTAL = story ? story.length : 4 + probs.length; // cover, hook, proof, one fix page per problem, the ask
const foot = (i) => `<div class="foot"><span>${esc(a.name)} × ${esc(brand)}</span><span>${i} / ${TOTAL}</span></div>`;
const phoneFrame = (src, cls = '') => `<div class="phone ${cls}">${src ? `<img src="${src}" alt="">` : ''}</div>`;
const pageOf = (key) => pages.find((p) => p.page === key);
const pageLinks = (p) => { // plain words for a founder ("Open Medusa →"); the address sits in the link
  const u = pageUrl(p.page);
  if (isGap(u) || !u) return link(u);
  const base = previewUrl.replace(/\/$/, '');
  return [{ label: p.label, href: u }, ...(p.also || []).map((x) => ({ label: x.label, href: base + x.path }))].map((x) => `<a href="${esc(x.href)}">Open ${esc(x.label)}\u00a0→</a>`).join('');
};
const obsLabel = (o) => o.label || pageOf(o.page)?.label || o.page;
const host = new URL(b.brand.site).hostname;
const dk = b.deck || {};
const needs = (b.preview?.needs || []).filter(Boolean);
const also = (b.preview?.also || []).filter((x) => x.label && x.path); // pages we rebuilt that answer none of the three problems: links, not columns (L7)
const askPage = pageOf(b.ask?.page) || pageOf('product') || pages.at(-1) || { page: 'home', label: 'home' };
// Headlines are claims about this brand, built from its own name and page names (library/pitch, L2). A brief may replace any of them.
const D = {
  cover: b.cover?.headline || `Your ${listAnd(pages.map((p) => p.label))} pages, rebuilt for mobile.`,
  hook: dk.hook || `${probs.length} things costing ${brand} sales on mobile`,
  stake: dk.stake || '[needs: one line that ties the problems to lost sales, no figure]',
  wayOut: dk.wayOut || `All ${numWord(probs.length)} are already fixed in your preview.`,
  proof: dk.proof || '[needs: one line only true of this brand: what the three have in common]',
  ask: dk.ask || `Open your new ${askPage.label} page on your phone.`,
  question: dk.question || `Which of the ${numWord(probs.length)} would you want live first?`,
};
const measuredOn = b.measuredOn || '';
const whereOf = (c, at) => { const v = c ? (c.wait !== undefined ? 0 : c.scroll ?? 0) : at ?? 0; const n = typeof v === 'object' ? v.phone ?? 0 : v; if (typeof n !== 'number') return ''; const sc = n <= 20 ? n : n / 844; return sc < 0.3 ? 'First screen' : `${Math.round(sc)} screen${Math.round(sc) === 1 ? '' : 's'} down`; };
const gainRow = (g) => (g && (g.was || g.now) ? `<span class="lab">${show(g.label || '')}</span><span class="w">${show(g.was || '')}</span><span class="n">${show(g.now || '')}</span>` : `<span class="ph">[needs: the measured gain]</span>`);

const storyPage = (pg, i) => { // one page of the owner's story; `n` is 1-based. Look: generous space, one idea per block, eyebrow + display headline + short body.
  const n = i + 1, para = (xs, cls = 'st-p') => (xs || []).map((x) => `<p class="${cls}">${show(x)}</p>`).join('');
  const eyebrow = pg.eyebrow ? `<p class="st-eye">${show(pg.eyebrow)}</p>` : '';
  const bg = pg.background ? (pages.some((x) => x.page === pg.background) ? im.desk[pages.findIndex((x) => x.page === pg.background)] : pg.background) : null; // the new look, washed, behind the page: a built page's name, or a picture path
  const wash = bg ? `<img class="st-bg" src="${bg}" alt=""><div class="st-wash"></div>` : '';
  switch (pg.type) {
    case 'cover': return `<section class="slide st cover${bg ? ' has-bg' : ''}">${wash}<div class="in">
    <div class="top">${im.logo ? `<img class="brand-logo" src="${im.logo}" alt="${esc(brand)}">` : `<span class="st-brand">${esc(brand)}</span>`}<span class="st-eye">${esc(pg.eyebrow || 'A concept for ' + brand)}</span></div>
    <div class="st-cover-body"><h1 class="st-h1">${show(pg.headline)}</h1>${para(pg.copy, 'st-lede')}
    <p class="st-link">${isGap(previewUrl) || !previewUrl ? link(previewUrl) : `<a href="${esc(previewUrl)}">${esc(pg.linkLabel || 'See the new look')} →</a>`}</p></div>
    <p class="by">${esc(a.name)} · led by ${person(a.lead)} · ${esc(when)}</p></div>${pg.phone !== false && im.phoneD[0] ? `<div class="st-cover-phone">${phoneFrame(im.phoneD[pages.findIndex((x) => x.page === (pg.phone || 'home'))] || im.phoneD[0])}</div>` : ''}</section>`; // the phone sits outside .in so its bleed is not counted as overflow
    case 'index': return `<section class="slide st centre${bg ? ' has-bg' : ''}">${wash}<div class="in">${eyebrow}<h2 class="st-h2">${show(pg.headline)}</h2>
    <ol class="st-index">${(pg.lines || []).map((l, k) => `<li><span>${String(k + 3).padStart(2, '0')}</span><b>${show(l)}</b></li>`).join('')}</ol></div>${foot(n)}</section>`;
    case 'findings': return `<section class="slide st${bg ? ' has-bg' : ''}">${wash}<div class="in">${eyebrow}<h2 class="st-h2">${show(pg.headline)}</h2>${pg.intro ? `<p class="st-lede">${show(pg.intro)}</p>` : ''}
    <div class="st-cards">${(pg.items || []).map((it, k) => `<div class="st-card${probs[k] && im.obs[k] ? ' pic' : ''}">${probs[k] && im.obs[k] ? `<div class="crop"><img src="${im.obs[k]}" alt="" style="object-position:50% ${Number(probs[k].focus ?? 0)}%"></div>` : ''}<div><span class="st-num">${String(k + 1).padStart(2, '0')}</span><b>${show(it.bold)}</b><span class="st-line">${show(it.line)}</span></div></div>`).join('')}</div>
    ${pg.note ? `<p class="how">${show(pg.note)}</p>` : ''}</div>${foot(n)}</section>`;
    case 'built': return `<section class="slide st${bg ? ' has-bg' : ''}">${wash}<div class="in">${eyebrow}<h2 class="st-h2">${show(pg.headline)}</h2>${para(pg.copy, 'st-lede')}
    <div class="st-phones">${pages.map((pp, k) => `<div><span class="cap">${esc(pp.label)}</span>${phoneFrame(im.phoneD[k])}<span class="go">${pageLinks(pp)}</span></div>`).join('')}</div>
    ${pg.closing ? `<p class="st-close">${show(pg.closing)}</p>` : ''}</div>${foot(n)}</section>`;
    case 'impact': return `<section class="slide st${bg ? ' has-bg' : ''}">${wash}<div class="in">${eyebrow}<h2 class="st-h2">${show(pg.headline)}</h2>${para(pg.copy, 'st-lede')}
    <div class="st-gains">${(pg.items || []).map((it, k) => `<div><span class="st-num">${String(k + 1).padStart(2, '0')}</span><b>${show(it.label)}</b><span class="st-line">${show(it.line)}</span></div>`).join('')}</div></div>${foot(n)}</section>`;
    case 'offer': return `<section class="slide st${bg ? ' has-bg' : ''}">${wash}<div class="in">${eyebrow}<h2 class="st-h2">${show(pg.headline)}</h2>${para(pg.copy, 'st-lede')}
    <div class="st-offer">${(pg.items || []).map((it) => `<div><b>${show(it.label)}</b><span class="st-line">${show(it.line)}</span></div>`).join('')}</div>
    ${pg.closing ? `<p class="st-close">${show(pg.closing)}</p>` : ''}</div>${foot(n)}</section>`;
    case 'pairs': return `<section class="slide st"><div class="in">${eyebrow}<h2 class="st-h2">${show(pg.headline)}</h2>${para(pg.copy, 'st-lede')}
    <div class="st-pairs">${(pg.rows || []).map((r, k) => `<div class="st-pair${im.zWas[k] && im.zNow[k] ? ' strips' : ''}"><div class="st-cap"><b>${show(r.label)}</b><span class="w">${show(r.today)}</span><span class="n">${show(r.now)}</span></div><div class="was"><span class="cap">Today</span>${im.zWas[k] ? `<div class="strip"><img src="${im.zWas[k]}" alt=""></div>` : phoneFrame(im.was[k])}</div><div class="now"><span class="cap">New</span>${im.zNow[k] ? `<div class="strip"><img src="${im.zNow[k]}" alt=""></div>` : phoneFrame(im.fix[k])}</div></div>`).join('')}</div>
    ${pg.closing ? `<p class="st-close">${show(pg.closing)}</p>` : ''}</div>${foot(n)}</section>`;
    case 'ask': return `<section class="slide st dark ask${bg ? ' has-bg' : ''}">${wash}<div class="in">${eyebrow}<h2>${show(pg.headline)}</h2>${(pg.copy || []).map((x) => `<p class="then">${show(x)}</p>`).join('')}
    <p class="st-cta">${show(pg.cta)}</p>${pg.ctaLine ? `<p class="then">${show(pg.ctaLine)}</p>` : ''}
    <p class="biglink">${esc(pg.linkLabel || 'See the new look')} → ${link(previewUrl)}</p>
    <div class="who">${a.people.map((pp) => `<b>${person(pp.name)}</b><span>${esc(pp.role)}</span>`).join('')}<span class="contact">${[a.phone, a.email].map(show).join(' · ')}</span></div></div>${foot(n)}</section>`;
    default: problems.push(`story page ${n}: unknown type "${pg.type}" (cover, index, findings, built, impact, offer, pairs, ask)`); return '';
  }
};
const slides = story ? story.map(storyPage) : [
  // 1 cover: it is about them, and something is built (L2, L9)
  `<section class="slide cover"><div class="in">
    <div class="top"><img class="logo" src="assets/logo-primary-horizontal-green.svg" alt="${esc(a.name)}">${im.logo ? `<img class="brand-logo" src="${im.logo}" alt="${esc(brand)}">` : ''}</div>
    <h1>${show(D.cover)}</h1>
    <p class="lede">Prepared for ${hasFounder ? esc(b.to.founder) : `the ${esc(brand)} team`}. A working concept, built from your public store.</p>
    <p class="open">${isGap(previewUrl) || !previewUrl ? link(previewUrl) : `<a href="${esc(previewUrl)}">Open it on your phone → ${esc(pretty(previewUrl))}</a>`}</p>
    <div class="pics" style="--panel:${esc(panel)}">${im.cover.length ? im.cover.map((c) => `<img src="${c}" alt="">`).join('') : `<div class="mono">${esc(brand)}</div>`}</div>
    <p class="by">${esc(a.name)}, led by ${person(a.lead)} · ${esc(when)}</p>
  </div></section>`,
  // 2 the hook: the count, their name, the stake; each problem as what a shopper meets, the figure small under it; the way out (L1, L2, L3)
  `<section class="slide"><div class="in">
    <h2 class="hk-h">${show(D.hook)}</h2>
    <p class="stake">${show(D.stake)}</p>
    <div class="hook">${probs.map((o, i) => `<div class="hk"><div class="crop${im.zHook[i] ? ' wide' : ''}">${im.zHook[i] ? `<img src="${im.zHook[i]}" alt="">` : im.obs[i] ? `<img src="${im.obs[i]}" alt="" style="object-position:50% ${Number(o.focus ?? 0)}%">` : ''}</div><div><h3>${show(o.title)}</h3><p class="proof">${show(o.proof)}</p></div></div>`).join('')}</div>
    <p class="wayout">${show(D.wayOut)}</p>
  </div>${foot(2)}</section>`,
  // 3 the proof: the same three, what we measured, what it means for the business; the audit behind one link
  `<section class="slide"><div class="in">
    <h2 class="pf-h">${show(D.proof)}</h2>
    <div class="proofs">${probs.map((o, i) => `<div class="pf"><span class="n">${i + 1}</span><div><h3>${show(o.title)}</h3><p class="meas">${show(o.measured || '[needs: what we measured]')}</p><p class="means">${show(o.means || '[needs: what it means for the business]')}</p></div></div>`).join('')}</div>
    <p class="how">Measured on ${esc(host)}, on a phone-size screen, ${measuredOn ? esc(measuredOn) : '<span class="ph">[needs: the date it was measured]</span>'}.</p>
    ${b.links?.audit ? `<p class="more">${link(b.links.audit, 'Read the full audit of your store →')}</p>` : ''}
  </div>${foot(3)}</section>`,
  // 4… one fix page per problem: today beside the preview, on a phone, with its gain and its link (L5, L6)
  ...probs.map((o, i) => { const pg = pageOf(o.fix?.page) || { page: o.fix?.page, label: o.fix?.page || '' }; const g = o.fix?.gain || {};
    const strips = im.zWas[i] && im.zNow[i]; // the same place on both, zoomed: for a fix made of words
    const posA = whereOf(o.capture), posB = whereOf(o.fix?.capture, pg.at); // when the two phones show different places, say where each one sits
    return `<section class="slide fix"><div class="in">
    <p class="step">${i + 1} of ${probs.length} · ${esc(pg.label)}</p>
    <h2>${show(o.fix?.line || '[needs: what a shopper meets now]')}</h2>
    ${strips ? `<div class="strips">
      <div class="was"><span class="cap">Today</span><div class="strip"><img src="${im.zWas[i]}" alt=""></div><span class="tag">${show(o.fix?.was || o.title)}</span></div>
      <div class="now"><span class="cap">Your preview</span><div class="strip"><img src="${im.zNow[i]}" alt=""></div></div>
      <div class="gainrow">${g.was || g.now ? `<span class="lab">${show(g.label || '')}</span><span class="w">${show(g.was || '')}</span><span class="arr">→</span><span class="n">${show(g.now || '')}</span>` : '<span class="ph">[needs: the measured gain]</span>'}<span class="go">${pageLinks(pg)}</span></div>
    </div>` : `<div class="pair">
      <div class="was"><span class="cap">Today${posA && posA !== posB ? `<small>${esc(posA)}</small>` : ''}</span>${phoneFrame(im.was[i])}<span class="tag">${show(o.fix?.was || o.title)}</span></div>
      <div class="arrow"></div>
      <div class="now"><span class="cap">Your preview${posA && posA !== posB ? `<small>${esc(posB)}</small>` : ''}</span>${phoneFrame(im.fix[i])}</div>
      <div class="gain">${gainRow(o.fix?.gain)}<div class="go">${pageLinks(pg)}</div></div>
    </div>`}
  </div>${foot(4 + i)}</section>`; }),
  // the ask: one step, one question, what the preview is, who to talk to (L9, L11)
  `<section class="slide dark ask"><div class="in">
    <h2>${show(D.ask)}</h2>
    <p class="biglink">${link(pageUrl(askPage.page))}</p>
    <p class="q">${show(D.question)}</p>
    <p class="then">${esc((a.next || []).join(' '))}</p>
    <p class="needs">This is a concept, built from your public store.${needs.length ? ` ${cap(numWord(needs.length))} ${needs.length > 1 ? 'things need' : 'thing needs'} you: ${esc(listAnd(needs))}.` : ''}</p>
    ${also.length && previewUrl && !isGap(previewUrl) ? `<p class="also">Also rebuilt: ${also.map((x) => `<a href="${esc(previewUrl.replace(/\/$/, '') + x.path)}">${esc(x.label)}</a>`).join(' · ')}</p>` : ''}
    <div class="who">${a.people.map((p) => `<b>${person(p.name)}</b><span>${esc(p.role)}</span>`).join('')}<span class="contact">${[a.phone, a.email].map(show).join(' · ')}</span></div>
    <p class="honest">No promised numbers. Every figure here was measured on a phone-size screen${measuredOn ? `, ${esc(measuredOn)}` : ''}.</p>
  </div>${foot(TOTAL)}</section>`,
];
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
// The deck is read by a founder, not a developer: no technical terms anywhere.
const JARGON = /\b\d[\d,.]*\s?(px|kb|mb|gb|ms)\b|\b(px|lcp|cls|inp|fcp|ttfb|lighthouse|pagespeed|core web vitals|cro|cta|seo|ux|ui|pdp|plp|aov|roas|bounce rate|conversion rate|above the fold|below the fold|alt text|meta description|viewport|hero|sticky|page weight|load time)\b/i;
slides.forEach((s, i) => { const m = text(s).match(JARGON); if (m) problems.push(`page ${i + 1}: "${m[0]}" is a technical term; say it the way a founder would (the detail belongs on the audit page)`); });
// Word budgets (library/pitch/SLIDE-PLAYBOOK.md): the headline and the picture carry the glance, and a page that runs over is not read.
const STORY_BUDGET = { cover: 70, index: 50, findings: 120, built: 90, impact: 110, offer: 110, pairs: 110, ask: 80 };
const BUDGET = story ? story.map((pg) => STORY_BUDGET[pg.type] || 90) : [40, 75, 120, ...probs.map(() => 40), 88];
const slideWords = slides.map((s) => words(text(s.replace(/<div class="foot">[\s\S]*?<\/div>/, '').replace(/<p class="how">[\s\S]*?<\/p>/, '').replace(/<span class="n">\d+<\/span>/g, ''))));
slideWords.forEach((n, i) => { if (n > BUDGET[i]) problems.push(`page ${i + 1}: ${n} words (${BUDGET[i]} at most): cut, or move it to the audit page`); });

const css = await fs.readFile(path.join(TPL, 'deck.css'), 'utf8');
const fitTo = (w) => `<script>addEventListener('resize',fit);function fit(){document.body.style.zoom=Math.min(1,innerWidth/${w})}fit()</script>`;
const doc = (title, style, body, viewport = 'width=1080') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="${viewport}"><meta name="robots" content="noindex,nofollow">
<title>${esc(title)}</title><style>${style}</style></head><body>${body}</body></html>\n`;
await fs.writeFile(path.join(out, 'deck.html'), doc(`${brand} · your pages, rebuilt for mobile · ${a.name}`, css, slides.join('\n') + fitTo(1080)));

// ---- the detailed audit page -------------------------------------------------------------------------------------------
const cols = audit.measured?.columns || [];
const rows = (audit.measured?.rows || []).filter((r) => r.measure);
const arrow = (v) => { const [was, now] = String(v).split(/\s*→\s*/); return now === undefined ? esc(v) : `<span class="was">${esc(was)}</span> → <span class="now">${esc(now)}</span>`; };
const auditHtml = `<div class="wrap">
  <div class="top"><img src="assets/logo-primary-horizontal-green.svg" alt="${esc(a.name)}"><span>Website audit · ${esc(when)}</span></div>
  <div class="hero"><div class="eyebrow">${esc(brand)} · ${esc(new URL(b.brand.site).hostname)}</div><h1>${show(audit.headline || '[needs: audit headline]')}</h1><p class="lede">${show(audit.intro || '[needs: audit intro]')}</p>
    <div class="nums">${obs.map((o, i) => `<div class="numc"><small>${esc(obsLabel(o))}</small>${o.number ? `<b>${show(o.number)}</b>` : ''}<h3>${show(o.title)}</h3><p>${show(o.measured || o.proof || '')}</p></div>`).join('')}</div></div>
  <section><div class="eyebrow">On a phone</div><h2>What a shopper sees today</h2>
    <div class="screens">${auditScreens.map((s, i) => `<div class="screen"><div class="phone">${im.screens[i] ? `<img src="${im.screens[i]}" alt="">` : ''}</div><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p></div>`).join('')}</div></section>
  <section><div class="eyebrow">The problems</div><h2>The ${auditProblems.length} problems that cost the most orders</h2>
    <div class="probs">${auditProblems.map((x, i) => `<div class="prob"><div class="n">${n2(i + 1)}</div><h3>${esc(x.problem)}</h3><p class="why">${esc(x.why)}</p>${x.fix ? `<p class="fix"><b>In the new store</b>${esc(x.fix)}</p>` : ''}</div>`).join('')}</div></section>
  ${rows.length ? `<section><div class="eyebrow">Measured the same way</div><h2>Today → the new store</h2>
    <div class="tablewrap"><table><tr><th>On a phone</th>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows.map((r) => `<tr><td>${esc(r.measure)}</td>${r.values.map((v, k) => `<td data-col="${esc(cols[k] || '')}">${arrow(v)}</td>`).join('')}</tr>`).join('')}</table></div></section>` : ''}
  <section><div class="eyebrow">Already built</div><h2>See the new store, page by page</h2>
    <div class="pages">${pages.map((p, i) => `<a class="pagec" href="${isGap(pageUrl(p.page)) ? '#' : esc(pageUrl(p.page))}">${im.card[i] ? `<img src="${im.card[i]}" alt="">` : ''}<div><h3>${esc(p.label)}</h3><small>${show(pretty(pageUrl(p.page)))}</small></div></a>`).join('')}</div></section>
  <div class="cta"><h2>Let’s build this together.</h2><p>${esc((a.next || [])[0] || '')}</p>
    <div class="who"><span>${a.people.map((p) => person(p.name)).join(' · ')}, ${esc(a.name)}</span><span>${show(a.phone)} · ${isGap(a.email) ? show(a.email) : `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>`}</span></div></div>
  <footer>${show(audit.method || '[needs: how and when it was measured]')} We won’t quote a sales uplift before a test runs. This page is private and not indexed.</footer>
</div>`;
await fs.writeFile(path.join(out, 'audit.html'), doc(`${brand} · website audit · ${a.name}`, await fs.readFile(path.join(TPL, 'audit.css'), 'utf8'), auditHtml, 'width=device-width, initial-scale=1'));

// ---- video script (60 s, four beats) and storyboard -------------------------------------------------------------------
// Beats 1 and 4 are the same words for every brand (agency.json, video.intro / video.outro): recorded or generated once, reused.
// Beats 2 and 3 are this brand's own situation and its new store (outreach.json, video.situation / video.newStore).
const say = (x) => x?.say || '';
const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')}, and ${xs.at(-1)}` : xs[0] || '');
const av = a.video || {};
const beats = [
  { t: '0–19 s', sec: 19, all: true, name: 'Opening', on: `${a.speaker}, to camera`, line: av.intro || '[needs: the opening in agency.json, video.intro]' },
  { t: '19–32 s', sec: 13, name: 'Their store today', on: `Their live store on a phone: ${obs.map(obsLabel).join(' → ')} (the three screens of the deck's second page)`, line: b.video?.situation || `${first ? `${first}, ` : ''}I really liked ${b.hook?.say || b.hook?.line}. On a phone, three things stood out: ${list(obs.map(say).filter(Boolean)) || '[needs: three observations in spoken form]'}.` },
  { t: '32–50 s', sec: 18, name: 'The new store', on: `The walkthrough film: ${(b.film || []).map((f) => pageOf(f.page)?.label || f.page).join(' → ')} of the working preview`, line: b.video?.newStore || `Here is the working preview${b.concept?.say ? `: ${b.concept.say}` : ''}. This is the home page, the collection, and the product page.` },
  { t: '50–60 s', sec: 10, all: true, name: 'Ending', on: `${a.speaker}, to camera; end card with the preview link`, line: av.outro || '[needs: the ending in agency.json, video.outro]' },
];
const scriptWords = beats.reduce((n, x) => n + words(x.line), 0);
const v = a.voice || {};
const whose = (x) => (x.all ? 'Same for every brand' : `Written for ${brand}`);
const chars = (xs) => xs.reduce((n, x) => n + x.line.length, 0);
const voiceBlock = (xs) => `\`\`\`\n${xs.map((x) => (x.line.match(/\S+(\s+\S+){0,2}/g) || []).join('\n')).join('\n\n')}\n\`\`\``;
const own = beats.filter((x) => !x.all), shared = beats.filter((x) => x.all);
const script = `# ${brand}: video pitch script

60 seconds · speaker: ${a.speaker} · ${scriptWords} words (about 160 fit at a calm pace)${v.language ? ` · language: ${v.language}` : ''}

The opening and the ending are the same for every brand: made once, reused. Only the middle is written for ${brand}.

| Beat | Time | Part | Written | On screen | Words |
|---|---|---|---|---|---|
${beats.map((x, i) => `| ${i + 1} | ${x.t} | ${x.name} | ${whose(x)} | ${x.on} | ${words(x.line)} |`).join('\n')}

${beats.map((x, i) => `## Beat ${i + 1} · ${x.t} · ${x.name} · ${whose(x)}\n\n> ${x.line}`).join('\n\n')}

${v.tool ? `## Voice blocks (paste into ${v.tool})\n\n${v.settings ? `${v.name ? `Voice "${v.name}" · ` : ''}${v.settings}\n\n` : ''}### ${brand}: beats 2 and 3 · ${chars(own)} characters\n\n${voiceBlock(own)}\n\n### Every brand: beats 1 and 4 · ${chars(shared)} characters · made once\n\n${voiceBlock(shared)}\n\n` : ''}## Production

| Part | How | Per brand? | Cost |
|---|---|---|---|
| Beats 1 and 4, ${a.speaker} to camera | ${v.avatar || 'A real take, or his avatar'}. He approves the words | No: made once, the same clip opens and closes every brand's video | Paid if the avatar is used: price it and get a yes first |
| Beats 2 and 3, voice over | ${v.tool ? `${a.speaker}'s voice in ${v.tool}${v.name ? ` ("${v.name}")` : ''}${v.settings ? `, ${v.settings}` : ''}` : `${a.speaker} records it, or his cloned voice`} | Yes: ${chars(own)} characters for ${brand} | ${v.tool ? 'Paid generation: price it and get a yes first' : 'none if recorded'} |
| Beat 2 picture, their store today | The three phone screens of the deck's second page (\`img/observed-*.jpg\`) | Yes | none |
| Beat 3 picture, the new store | \`node engine/tools/outreach-film.js ${slug} film\` (add \`--phone\` for 9:16) | Yes | none |
| End card | Preview link ${previewUrl}${b.links?.audit ? ` · full audit ${b.links.audit}` : ''} | Yes | none |

It should feel like one person talking to one founder. No logo sting, no service list.
`;
await fs.writeFile(path.join(out, 'video-script.md'), script);

const face = (label) => `<div class="sb-face"><b>${esc(a.speaker.split(' ').map((w) => w[0]).join(''))}</b><span>${esc(label)}</span></div>`;
const sbPic = [
  face(`${a.speaker}, to camera`),
  `<div class="sb-row">${im.obs.map((s) => (s ? `<div class="phone"><img src="${s}" alt=""></div>` : '')).join('')}</div>`,
  `<div class="sb-stack">${im.card.map((s) => (s ? `<div class="browser"><img src="${s}" alt=""></div>` : '')).join('')}</div>`,
  face(`${a.speaker}, then the end card`),
];
const sbCss = `.sb{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:30px;flex:1}.sb>div{display:flex;flex-direction:column;border:1.5px solid var(--line);background:#fff}
.sb-pic{height:280px;background:var(--paper-2);display:grid;place-items:center;overflow:hidden;border-bottom:1.5px solid var(--line)}
.sb-face{width:100%;height:100%;background:var(--ink);color:var(--paper);display:grid;place-content:center;justify-items:center;gap:14px}.sb-face b{width:120px;height:120px;border-radius:50%;background:var(--mint);color:var(--ink);display:grid;place-items:center;font-family:var(--display);font-size:44px}.sb-face span{font-size:19px;color:#C9D1CB}
.sb-row{display:flex;gap:14px}.sb-row .phone{width:112px;border-width:4px;border-radius:16px}.sb-stack{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:16px;width:100%}.sb-stack .browser{border-radius:8px}.sb-stack .browser::before{height:12px;background:var(--paper-2)}.sb-stack .browser:first-child{grid-column:1/3;width:62%;justify-self:center}
.sb-t{padding:18px 22px 0;display:flex;justify-content:space-between;align-items:baseline;font-family:var(--display);font-weight:600;font-size:26px}.sb-t small{font-family:var(--body);font-size:18px;color:var(--mute);font-weight:600}
.sb-tag{align-self:flex-start;margin:16px 22px 0;padding:4px 10px 3px;font-size:18px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:var(--mint-2);color:var(--green)}.sb-tag.all{background:var(--ink);color:var(--paper)}.sb-t{padding-top:12px;flex-direction:column;gap:4px}
.sb-on{padding:6px 22px 0;font-size:18px;line-height:1.35;color:var(--green);font-weight:600}.sb-say{padding:14px 22px 22px;font-size:21px;line-height:1.4;color:var(--ink)}`;
const storyboard = `<section class="slide"><div class="in"><div class="eyebrow"><b>Video</b>${esc(brand)} · 60 seconds · ${scriptWords} words${v.language ? ` · ${esc(v.language)}` : ''}</div><h2>One opening, one ending, your store in the middle.</h2>
  <div class="sb">${beats.map((x, i) => `<div><div class="sb-pic">${sbPic[i]}</div><div class="sb-tag${x.all ? ' all' : ''}">${x.all ? 'Same for every brand' : 'Written for this brand'}</div><div class="sb-t"><span>${i + 1} · ${esc(x.name)}</span><small>${x.t} · ${words(x.line)} words</small></div><div class="sb-on">${esc(x.on)}</div><div class="sb-say">“${show(x.line)}”</div></div>`).join('')}</div>
</div><div class="foot"><span>${esc(a.name)} × ${esc(brand)} · video plan${v.tool ? ` · voice: ${esc(v.tool)}${v.name ? ` “${esc(v.name)}”` : ''}` : ''}</span><span><img src="assets/logo-icon-green.svg" alt=""></span></div></section>`;
await fs.writeFile(path.join(out, 'storyboard.html'), doc(`${brand} · video plan`, (await fs.readFile(path.join(TPL, 'storyboard.css'), 'utf8')) + sbCss, storyboard + fitTo(1920), 'width=1920')); // the storyboard is a working sheet for the video, wide, never sent

// ---- email ------------------------------------------------------------------------------------------------------------
// A cold email does not pitch (library/pitch, P30, P31): one thing we liked, one finding, one link that opens on a phone, one question.
// 50 to 100 words. The deck and the audit follow a reply.
const eo = obs[b.email?.observation ?? 1] || obs[0];
const finding = b.email?.finding || (eo ? `${String(eo.title).replace(/[.?!]+$/, '')}.` : '[needs: one finding, one sentence]');
const greeting = `Hi ${first || '[needs: first name]'},`;
const core = `I was on the ${brand} store on my phone and really liked ${b.hook?.line}.

One thing stood out. ${finding}

We rebuilt ${numWord(pages.length)} of your pages as a working concept, made for ${brand} only. It opens on your phone:
${previewUrl}

${b.email?.question || 'Worth a look?'}`;
const body = `${greeting}

${core}

Regards,
${a.sender.name}
${a.sender.title} | ${a.name}
${isGap(a.phone) ? '' : a.phone}`;
const subjects = [`Your ${askPage.label.split(' ')[0]} page, rebuilt`, `${brand} on a phone`];
const emailWords = words(core.replace(/https?:\/\/\S+/g, ''));
await fs.writeFile(path.join(out, 'email.md'), `# ${brand}: outreach email\n\nTo: ${b.to?.founder || ''}${b.to?.email ? ` <${b.to.email}>` : ''} · from: ${a.sender.name} · ${emailWords} words (50 to 100)\n\n## Subject (pick one)\n\n${subjects.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\n## Body\n\n\`\`\`\n${body}\n\`\`\`\n\nOne link, one question, no pitch. The deck and the audit go after a reply. Not sent: sending is ${a.sender.name.split(' ')[0]}'s action.\n`);

// ---- checks -----------------------------------------------------------------------------------------------------------
const gaps = [];
(function walk(x, at) {
  if (isGap(x)) gaps.push({ field: at, value: x });
  else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) if (!k.startsWith('_')) walk(y, at ? `${at}.${k}` : k);
})({ brief: b, agency: a }, '');
if (!first) gaps.push({ field: 'brief.to.firstName', value: 'no first name for the greeting' });
if (!b.links?.audit) gaps.push({ field: 'brief.links.audit', value: 'no audit link: the proof page shows none until the audit page is hosted' });

const three = ['home', 'collection', 'product'];
const wc = (x) => words(String(x || ''));
const HEDGE = /\b(may|might|could|possibly|perhaps|probably|maybe|tends? to|we (believe|think|feel))\b/i;
const UNIT = /\d|\b(seconds?|secs?|screens?|percent|pixels?)\b/i;
const LABEL = /^(the\s+)?(problems?|solutions?|benefits?|impact|overview|observations?|what we (observed|found)|the redesign|business impact)\.?$/i;
if (probs.length !== 3) problems.push(`problems: ${probs.length} (exactly three: the deck is one thread of three)`);
probs.forEach((o, i) => {
  const at = `problem ${i + 1} (${obsLabel(o)})`;
  for (const k of story ? ['title', 'shot'] : ['title', 'proof', 'measured', 'means', 'shot']) if (!o[k]) problems.push(`${at}: "${k}" is empty`);
  if (!story && o.title && UNIT.test(o.title)) problems.push(`${at}: the title "${o.title}" is a measurement. Name what a shopper meets; the figure goes in "proof" (library/pitch, L1)`);
  for (const [k, max] of [['title', 9], ['proof', 8], ['measured', 18], ['means', 13]]) if (wc(o[k]) > max) problems.push(`${at}: "${k}" has ${wc(o[k])} words (${max} at most)`);
  for (const k of ['title', 'means']) { const h = String(o[k] || '').match(HEDGE); if (h) problems.push(`${at}: "${h[0]}" in "${k}" is a hedge. Say what we can show, or cut it (L12)`); }
  if (!o.say && !b.video?.situation) problems.push(`${at}: "say" is empty and video.situation has no line of its own`);
  if (wc(o.say) > 8) problems.push(`${at}: "say" has ${wc(o.say)} words (8 at most)`);
  const f = o.fix || {};
  if (!pageOf(f.page)) problems.push(`${at}: fix.page "${f.page || ''}" is not one of the built pages (${pages.map((p) => p.page).join(', ')}): no problem without its fix (L7)`);
  if (!story && !f.line) problems.push(`${at}: fix.line is empty (what a shopper meets now)`);
  if (wc(f.line) > 9) problems.push(`${at}: fix.line has ${wc(f.line)} words (9 at most)`);
  if (wc(f.was || '') > 6) problems.push(`${at}: fix.was has ${wc(f.was)} words (6 at most: the problem in the same words, shorter)`);
  if (!story && (!f.gain?.was || !f.gain?.now)) problems.push(`${at}: fix.gain needs "was" and "now" (the same measure, today and in the preview)`);
  if (!im.fix[i]) problems.push(`${at}: no picture of the preview for its fix (run outreach-film.js ${slug} shots, or set fix.shot)`);
});
if (story || isGap(D.stake)) { /* story mode has no stake line; a gap is shown as a gap */ } else {
  if (/\d|%/.test(D.stake)) problems.push(`deck.stake has a figure in it: a stake is a direction, never an amount (library/pitch, claim ladder)`);
  const h = D.stake.match(HEDGE); if (h) problems.push(`deck.stake: "${h[0]}" is a hedge (L12)`);
  if (!/\b(sale|sales|order|orders|buy|buys|buying|shopper|shoppers|customer|customers|money|revenue|leave|leaves|gives? up|drop)\b/i.test(D.stake)) problems.push('deck.stake does not name sales, orders or a shopper leaving: tie the problems to money (L3)');
}
// A headline must only be true of this brand (the swap test, L2), and must not be a section label.
const names = [brand, first, ...pages.map((p) => p.label), ...probs.map((o) => o.label)].filter((n) => n && !isGap(n)).map((n) => String(n).toLowerCase());
for (const [k, v] of story ? [['story cover', `${story[0]?.headline || ''} ${(story[0]?.copy || []).join(' ')}`]] : [['cover.headline', D.cover], ['deck.hook', D.hook], ['deck.proof', D.proof], ['deck.ask', D.ask]]) {
  if (isGap(v)) continue;
  if (LABEL.test(v.trim())) problems.push(`${k}: "${v}" is a section label, not a claim (L2)`);
  else if (!names.some((n) => v.toLowerCase().includes(n))) problems.push(`${k}: "${v}" would fit any brand. Name the brand, or one of its pages or products (the swap test, L2)`);
}
for (const [k, v] of [['deck.proof', D.proof], ...probs.map((o, i) => [`problem ${i + 1} fix.line`, o.fix?.line || ''])]) if (LABEL.test(String(v).trim())) problems.push(`${k}: "${v}" is a section label, not a claim (L2)`);
if (pages.length !== 3 || (!story && three.some((p, i) => pages[i]?.page !== p))) problems.push('pages: exactly three, in the order home, collection, product (story mode: any order)');
probs.forEach((o, i) => { if (!!o.zoom !== !!o.fix?.zoom && o.fix?.zoom) problems.push(`problem ${i + 1}: fix.zoom is set without zoom: a zoomed pair needs the same place on both pictures`); for (const [k, z] of [['zoom', o.zoom], ['fix.zoom', o.fix?.zoom]]) if (z && (z.h > 200 || z.h < 60)) problems.push(`problem ${i + 1}: ${k}.h is ${z.h} px (60 to 200: taller and the type inside cannot be read on a phone)`); });
// A pitch is only as true as its last measurement: stores change in days (library/pitch, "Measure on the day").
if (!measuredOn) gaps.push({ field: 'brief.measuredOn', value: 'the date the live store and the preview were measured' });
else { const age = (Date.now() - new Date(measuredOn).getTime()) / 864e5; if (Number.isFinite(age) && age > 3.5) problems.push(`the store was measured on ${measuredOn}, ${Math.floor(age)} days ago: measure again and rebuild before this goes anywhere`); }
pages.forEach((p) => { if (!p.label) problems.push(`page ${p.page}: "label" is empty (the name a founder would say)`); });
if (auditProblems.length < 5 || auditProblems.length > 10) problems.push(`audit: ${auditProblems.length} problems (five to ten)`);
auditProblems.forEach((x, i) => { if (!x.why) problems.push(`audit problem ${i + 1}: "why" is empty`); });
if (auditScreens.length < 3) problems.push(`audit: ${auditScreens.length} screens (three at least)`);
if (!audit.headline || !audit.intro || !audit.method) problems.push('audit: headline, intro and method are needed');
if (!im.cover.length) problems.push('brand.coverImages: the cover has no picture of their product');
// Every claim carries a source file inside the brand folder.
const sourced = [['hook', b.hook], ...probs.map((o, i) => [`problem ${i + 1}`, o]), ...probs.map((o, i) => [`problem ${i + 1} fix`, o.fix || {}]), ['audit', audit], ...(hasFounder ? [['to.founder', b.to]] : [])];
for (const [name, x] of sourced) {
  if (isGap(x?.line)) continue;
  if (!x?.source) { problems.push(`${name}: no source`); continue; }
  if (/^https?:\/\//.test(x.source)) continue;
  const file = x.source.split(/[\s#§,;]/)[0];
  if (!existsSync(inClient(file)) && !existsSync(path.join(out, file))) problems.push(`${name}: source file not found (${file})`); // a file in the brand folder, or a measurement kept in the kit
}
// No promised lifts, in the brief or in anything generated from it.
const PROMISE = [/\b\d+(\.\d+)?\s?(%|x)\s+(more|higher|better|increase|lift|uplift|growth|boost)\b/i, /\b(increase|boost|lift|grow|double|triple|skyrocket|maximi[sz]e)\w*\s+(your\s+|the\s+)?(sales|revenue|conversions?|conversion rate|orders|roas|aov)\b/i, /\bguarantee/i];
const claims = [];
(function walk(x) { if (typeof x === 'string') claims.push(x); else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) if (!k.startsWith('_')) walk(y); })(b);
for (const text of [...claims, script.split('## Production')[0], body]) for (const re of PROMISE) { const m = text.match(re); if (m && !/do not promise|never promise|won.t quote/i.test(text)) problems.push(`promised lift: "${m[0]}" in "${text.slice(0, 70).replace(/\n/g, ' ')}…"`); }
if (scriptWords > 162) problems.push(`video script: ${scriptWords} words, over 162 (longer than 60 s)`);
if (scriptWords < 125) problems.push(`video script: ${scriptWords} words, under 125 (well short of 60 s)`);
if (b.video?.lines) problems.push('video.lines is the old shape: the opening and the ending now live in agency.json; move the middle two lines to video.situation and video.newStore');
// The opening and the ending must work for every brand: no brand, no founder, no figure in them.
beats.filter((x) => x.all).forEach((x) => { const named = [brand, b.to?.founder, first].filter((n) => n && !isGap(n)).find((n) => x.line.toLowerCase().includes(String(n).toLowerCase())); if (named) problems.push(`video ${x.name.toLowerCase()} names "${named}": it is the same clip for every brand (agency.json, video)`); });
beats.forEach((x, i) => { if (words(x.line) > Math.round(x.sec * 2.7)) problems.push(`video beat ${i + 1}: ${words(x.line)} words for ${x.sec} s (about ${Math.round(x.sec * 2.7)} fit)`); });
if (v.tool) beats.forEach((x, i) => { // the cloned voice reads what it is given: numbers as words, no contractions
  if (/\d/.test(x.line)) problems.push(`video beat ${i + 1}: write numbers as words for the voice ("${x.line.match(/\S*\d\S*/)[0]}")`);
  const c = x.line.match(/\b\w+['’](re|ve|d|ll|m|t)\b/i); if (c) problems.push(`video beat ${i + 1}: no contractions in the voice-over ("${c[0]}")`);
  const long = x.line.split(/(?<=[.?!])\s+/).find((s) => words(s) > 15); if (long) problems.push(`video beat ${i + 1}: a sentence over 15 words ("${long.slice(0, 50)}…")`);
});
if (emailWords > 100 || emailWords < 50) problems.push(`email: ${emailWords} words (50 to 100: one finding, one link, one question)`);
subjects.forEach((x) => { if (/\d/.test(x)) problems.push(`email subject "${x}" has a figure in it (numbers in a subject line cut opens)`); });
if (b.observations || b.impact) problems.push('observations / impact is the old shape: the deck is now drawn from "problems" (each with its proof, what it means, and its fix). See engine/templates/outreach/outreach.json');

// ---- render: PDF, one PNG per slide, the storyboard, the audit page on a phone; and a check that no slide overflows --------
const files = { deck: 'deck.html', audit: 'audit.html', script: 'video-script.md', storyboard: 'storyboard.html', email: 'email.md' };
if (!has('no-pdf')) {
  const { launchBrowser } = await import('./launch.js');
  const browser = await launchBrowser();
  const page = await (await browser.newContext({ viewport: { width: 1080, height: 1350 } })).newPage();
  const open = async (f) => { await page.goto(pathToFileURL(path.join(out, f)).href, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); };
  await open('deck.html');
  const spill = (strict, minPx = 33, what = 'page') => page.evaluate(({ strict, minPx, what }) => [...document.querySelectorAll('.slide')].flatMap((s, i) => {
    const r = s.getBoundingClientRect(), box = s.querySelector('.in');
    const tall = box && box.scrollHeight > box.clientHeight + 2 ? [`${what} ${i + 1}: content is ${box.scrollHeight - box.clientHeight} px too tall`] : [];
    const wide = [...s.querySelectorAll('.in *')].filter((e) => !e.closest('.st-cover-phone')).some((e) => e.getBoundingClientRect().right > r.right - 40) ? [`${what} ${i + 1}: something runs past the right edge`] : [];
    // Nothing that matters under 33 px on the 1080 page: that is 12 px on a phone held upright (library/pitch, L10). No block of running text over four lines.
    const texts = [...s.querySelectorAll('.in *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
    const tiny = texts.filter((e) => parseFloat(getComputedStyle(e).fontSize) < minPx);
    const small = tiny.length ? [`${what} ${i + 1}: text under ${minPx} px ("${tiny[0].textContent.trim().slice(0, 30)}")`] : [];
    const lines = (e) => { const range = document.createRange(), tops = new Set(); for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { range.selectNodeContents(n); for (const q of range.getClientRects()) tops.add(Math.round(q.top)); } return tops.size; }; // lines of the element's own text
    const long = !strict ? [] : texts.filter((e) => !/^H[12]$/.test(e.tagName) && !e.classList.contains('st-lede')).map(lines).filter((n) => n > 4).map((n) => `${what} ${i + 1}: a text block runs to ${n} lines (4 at most)`);
    return [...tall, ...wide, ...small, ...long];
  }), { strict, minPx, what });
  problems.push(...await spill(true));
  await fs.mkdir(path.join(out, 'slides'), { recursive: true });
  // One capture of the whole document, cut into pages: a page-by-page element screenshot sometimes came back with its lower part unpainted.
  const rects = await page.evaluate(() => [...document.querySelectorAll('.slide')].map((e) => { const q = e.getBoundingClientRect(); return { left: Math.round(q.left + scrollX), top: Math.round(q.top + scrollY), width: Math.round(q.width), height: Math.round(q.height) }; }));
  const count = rects.length;
  const whole = await page.screenshot({ fullPage: true, type: 'png' });
  for (let i = 0; i < count; i++) await sharp(whole).extract(rects[i]).png().toFile(path.join(out, 'slides', `slide-${i + 1}.png`));
  for (let i = 0; i < count; i++) { const { data } = await sharp(path.join(out, 'slides', `slide-${i + 1}.png`)).extract({ left: 4, top: rects[i].height - 6, width: 2, height: 2 }).raw().toBuffer({ resolveWithObject: true }); if (Math.abs(data[0] - 220) < 4 && Math.abs(data[1] - 224) < 4 && Math.abs(data[2] - 218) < 4) problems.push(`page ${i + 1}: its picture came out with an unpainted foot: build again`); }
  await page.pdf({ path: path.join(out, 'deck.pdf'), width: '1080px', height: '1350px', printBackground: true });
  // What the founder's phone shows: every page at 390 px wide, for the review (library/pitch, the phone test).
  await fs.mkdir(path.join(out, 'slides', 'phone'), { recursive: true });
  for (let i = 0; i < count; i++) await sharp(path.join(out, 'slides', `slide-${i + 1}.png`)).resize(390).png().toFile(path.join(out, 'slides', 'phone', `slide-${i + 1}.png`));
  await page.setViewportSize({ width: 1920, height: 1080 });
  await open('storyboard.html');
  problems.push(...(await spill(false, 18, 'storyboard')).map((s) => s.replace('storyboard 1', 'storyboard')));
  await page.locator('.slide').screenshot({ path: path.join(out, 'storyboard.png') });
  // The audit page is read on a phone first: keep a picture of it at 390 px for review, and check it does not scroll sideways.
  const ph = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true })).newPage();
  await ph.goto(pathToFileURL(path.join(out, 'audit.html')).href, { waitUntil: 'load' });
  await ph.evaluate(() => document.fonts.ready);
  if (await ph.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) problems.push('audit page: scrolls sideways at 390 px');
  await ph.screenshot({ path: path.join(out, 'audit-phone.png'), fullPage: true });
  await browser.close();
  Object.assign(files, { pdf: 'deck.pdf', slides: `slides/slide-1.png … slide-${count}.png`, phoneSize: 'slides/phone/', storyboardImage: 'storyboard.png', auditPhone: 'audit-phone.png' });
}
const videoDir = path.join(out, 'video');
const film = existsSync(videoDir) ? readdirSync(videoDir).filter((f) => f.endsWith('.mp4')) : [];
if (film.length) files.film = film.map((f) => `video/${f}`).join(', ');

const get = (o, p) => p.split('.').reduce((x, k) => x?.[k], o);
const confirm = (a._confirm || []).map((p) => `agency ${p}: "${get(a, p)}"`);
const ready = !gaps.length && !problems.length && film.length > 0;
const check = { slug, brand, date: new Date().toISOString(), ready, gaps, problems, confirm, counts: { pages: slides.length, words: slideWords, wordsTotal: slideWords.reduce((x, y) => x + y, 0), auditProblems: auditProblems.length, scriptWords, emailWords }, channel: b.to?.channel || 'not known', files, log: b.log || {} };
await fs.writeFile(path.join(out, 'check.json'), JSON.stringify(check, null, 2) + '\n');

console.log(`\n${brand}: outreach kit -> ${rel(out)}`);
console.log(`  deck ${slides.length} pages, ${slideWords.reduce((x, y) => x + y, 0)} words (${slideWords.join(' · ')})${files.pdf ? ' (html, pdf, png)' : ' (html)'} · audit page ${auditProblems.length} problems · script ${scriptWords} words · email ${emailWords} words · film ${film.length ? film.join(', ') : 'not recorded yet'}`);
for (const g of gaps) console.log(`  GAP      ${g.field}: ${g.value}`);
for (const p of problems) console.log(`  PROBLEM  ${p}`);
for (const c of confirm) console.log(`  CONFIRM  ${c}`);
console.log(`  ${ready ? 'READY to show Sarthak' : `NOT READY: ${gaps.length} gap(s), ${problems.length} problem(s)${film.length ? '' : ', no walkthrough film'}`}`);
