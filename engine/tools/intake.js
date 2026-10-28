// Stage 1: normalise what the owner gave us into clients/<slug>/source/, and list what is still missing.
// Inputs (all optional): clients/<slug>/intake/ (dropped files + products.csv), clients/<slug>/import/ (an existing
// site pulled with `npm run import`), clients/<slug>/BRIEF.md (answers and statuses).
// Usage: node engine/tools/intake.js <slug>
// Writes source/: products.json, collections.json, navigation.json, assets/ (originals local, WebP web copies,
// manifest.json), proof/, docs/, import/content/*.md, intake-summary.json, intake-gaps.md (and missing.md if absent).
// Never writes source/brand.json or source/content/*.md: those belong to the dev-brief-analyst. Safe to re-run.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { optimize } from '../import/optimize.js';

const slug = process.argv[2];
if (!slug) { console.error('Usage: intake.js <slug>'); process.exit(1); }
const dir = path.resolve('clients', slug);
const intake = path.join(dir, 'intake');
const imp = path.join(dir, 'import');
const src = path.join(dir, 'source');
if (!existsSync(dir)) { console.error(`${dir} not found. Create the site with new-site.js first.`); process.exit(1); }
await fs.mkdir(src, { recursive: true });
const write = async (f, data) => { await fs.mkdir(path.dirname(path.join(src, f)), { recursive: true }); await fs.writeFile(path.join(src, f), typeof data === 'string' ? data : JSON.stringify(data, null, 2) + '\n'); };
const readJson = async (f, d) => JSON.parse(await fs.readFile(f, 'utf8').catch(() => JSON.stringify(d)));
const walk = async (d) => (existsSync(d) ? (await fs.readdir(d, { withFileTypes: true, recursive: true })).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => path.join(e.parentPath ?? e.path, e.name)) : []);
const IMG = /\.(jpe?g|png|webp|avif|gif|svg)$/i, VID = /\.(mp4|webm|mov)$/i, DOC = /\.(md|txt|pdf|docx?|pptx?|key|rtf)$/i;
const handleOf = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-');

// 1. Start from the import (an existing site), if there is one: its assets and catalogue are facts unless the brief overrides them.
let manifest = { products: [], brand: [], failed: [] };
let products = [], collections = [], navigation = { source: null, header: [], footer: [] };
const hasImport = existsSync(path.join(imp, 'crawl-summary.json'));
if (hasImport) {
  if (existsSync(path.join(imp, 'assets'))) await fs.cp(path.join(imp, 'assets'), path.join(src, 'assets'), { recursive: true });
  manifest = await readJson(path.join(imp, 'assets/manifest.json'), manifest);
  for (const r of [...manifest.products, ...manifest.brand]) r.origin = 'import';
  products = (await readJson(path.join(imp, 'products.json'), [])).map((p) => ({ ...p, origin: 'import' }));
  collections = (await readJson(path.join(imp, 'collections.json'), [])).map((c) => ({ ...c, origin: 'import' }));
  navigation = await readJson(path.join(imp, 'navigation.json'), navigation);
  if (existsSync(path.join(imp, 'content'))) await fs.cp(path.join(imp, 'content'), path.join(src, 'import/content'), { recursive: true });
  for (const f of ['missing.md', 'crawl-summary.json', 'current-tokens.json', 'pages.csv']) if (existsSync(path.join(imp, f))) await fs.copyFile(path.join(imp, f), path.join(src, 'import', f));
}

// 2. products.csv from the owner overrides imported products with the same handle.
function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  return body.map((r) => Object.fromEntries((head || []).map((h, i) => [h.trim().toLowerCase(), (r[i] ?? '').trim()])));
}
const csvFile = path.join(intake, 'products.csv');
const csvRows = existsSync(csvFile) ? parseCsv(await fs.readFile(csvFile, 'utf8')) : [];
// "4,999" -> 4999; "on request", "from 4,999" and empty -> null (a non-plain price is kept as price_note).
const num = (v) => { const m = String(v ?? '').trim().match(/^(?:₹|rs\.?|inr|\$|usd|€|£)?\s*([\d,]+(?:\.\d+)?)$/i); return m ? Number(m[1].replace(/,/g, '')) : null; };
const list = (v) => (v ? v.split('|').map((s) => s.trim()).filter(Boolean) : []);
for (const r of csvRows) {
  const handle = r.handle ? handleOf(r.handle) : handleOf(r.title || '');
  if (!handle) continue;
  const price = num(r.price);
  const p = {
    handle, title: r.title || handle, source_url: 'intake/products.csv', origin: 'brief',
    collections: list(r.collections).map(handleOf), category: r.category || null,
    price_min: price, price_max: num(r.price_max) ?? price, compare_at_max: num(r.compare_at),
    price_note: price == null && r.price ? r.price : null, // "on request", "from 4,999"
    options: list(r.options).map((o) => { const [n, vals] = o.split(':'); return { name: n.trim(), values: (vals || '').split('/').map((s) => s.trim()).filter(Boolean) }; }),
    description_text: r.description || '', tags: [], images: [], image_files: list(r.images),
  };
  const i = products.findIndex((x) => x.handle === handle);
  if (i >= 0) products[i] = { ...products[i], ...p, images: products[i].images }; else products.push(p);
}

// 3. Dropped files: brand media, product images, proof, docs. Originals stay local; web copies are WebP.
const files = (await walk(intake)).filter((f) => !/README\.md$|products\.csv$/.test(f));
const originals = path.join(src, 'assets/originals');
const fresh = [];
const known = new Set(products.map((p) => p.handle));
const kinds = {};
for (const f of files) {
  const rel = path.relative(intake, f), base = path.basename(f), top = rel.split(path.sep)[0];
  if (top === 'proof') { await fs.mkdir(path.join(src, 'proof'), { recursive: true }); await fs.copyFile(f, path.join(src, 'proof', base)); continue; }
  if (top === 'docs' || (DOC.test(base) && !IMG.test(base))) { await fs.mkdir(path.join(src, 'docs'), { recursive: true }); await fs.copyFile(f, path.join(src, 'docs', base)); continue; }
  if (!IMG.test(base) && !VID.test(base)) continue;
  // Product image: in products/, named <handle>-<n>.ext, or listed in products.csv "images".
  const listed = products.find((p) => (p.image_files || []).includes(base));
  const m = base.match(/^(.+?)-(\d+)\.\w+$/);
  const byName = m && known.has(handleOf(m[1])) ? handleOf(m[1]) : null;
  const handle = listed?.handle || byName || (top === 'products' ? handleOf(m ? m[1] : base.replace(/\.\w+$/, '')) : null);
  if (handle) {
    const p = products.find((x) => x.handle === handle);
    const index = listed ? listed.image_files.indexOf(base) + 1 : m ? Number(m[2]) : 1;
    const out = path.join(originals, 'products', `${handle}-${index}${path.extname(base).toLowerCase()}`);
    await fs.mkdir(path.dirname(out), { recursive: true }); await fs.copyFile(f, out);
    manifest.products = manifest.products.filter((x) => !(x.product === handle && x.index === index));
    const rec = { product: handle, index, file: path.relative(path.join(src, 'assets'), out), bytes: (await fs.stat(f)).size, alt: null, source_url: `intake/${rel}`, origin: 'brief' };
    manifest.products.push(rec); fresh.push(rec);
    if (!p) { products.push({ handle, title: handle, source_url: `intake/${rel}`, origin: 'brief', collections: [], category: null, price_min: null, price_max: null, description_text: '', tags: [], images: [], options: [] }); known.add(handle); }
    continue;
  }
  const kind = /logo/i.test(base) ? 'logo' : /favicon|icon/i.test(base) ? 'favicon' : VID.test(base) ? 'video' : top === 'brand' ? 'brand' : 'photo';
  kinds[kind] = (kinds[kind] || 0) + 1;
  const name = kind === 'photo' || kind === 'brand' ? `${kind}-${handleOf(base.replace(/\.\w+$/, ''))}${path.extname(base).toLowerCase()}` : `${kind}-${kinds[kind]}${path.extname(base).toLowerCase()}`;
  const out = path.join(originals, 'brand', name);
  await fs.mkdir(path.dirname(out), { recursive: true }); await fs.copyFile(f, out);
  manifest.brand = manifest.brand.filter((x) => x.file !== path.relative(path.join(src, 'assets'), out));
  const rec = { kind, file: path.relative(path.join(src, 'assets'), out), bytes: (await fs.stat(f)).size, source_url: `intake/${rel}`, origin: 'brief' };
  manifest.brand.push(rec); fresh.push(rec);
}
if (fresh.length) await optimize({ products: fresh.filter((r) => r.product), brand: fresh.filter((r) => !r.product) }, path.join(src, 'assets'), console.log);
// SVG logos have no WebP copy: keep them usable on the web side as-is.
for (const r of manifest.brand.filter((x) => /\.svg$/i.test(x.file) && !x.web)) {
  const rel = r.file.replace(/^originals\//, 'web/');
  await fs.mkdir(path.dirname(path.join(src, 'assets', rel)), { recursive: true });
  await fs.copyFile(path.join(src, 'assets', r.file), path.join(src, 'assets', rel));
  r.web = rel; r.web_note = 'svg copied as-is';
}
manifest.products.sort((a, b) => a.product.localeCompare(b.product) || a.index - b.index);
for (const p of products) {
  const imgs = manifest.products.filter((m) => m.product === p.handle && m.web);
  if (imgs.length) p.images = imgs.map((m) => ({ src: m.web, width: m.web_width, height: m.web_height, alt: m.alt || null }));
  delete p.image_files;
}

// 4. Collections: imported ones, plus one per category / csv collection for brief products.
const colMap = new Map(collections.map((c) => [c.handle, c]));
for (const p of products.filter((x) => x.origin === 'brief')) {
  const keys = p.collections.length ? p.collections : p.category ? [handleOf(p.category)] : [];
  p.collections = keys;
  for (const k of keys) {
    const c = colMap.get(k) || { handle: k, title: p.category && handleOf(p.category) === k ? p.category : k.replace(/-/g, ' '), source_url: 'intake/products.csv', origin: 'brief', description_text: '', image: null, product_handles: [] };
    if (!c.product_handles.includes(p.handle)) c.product_handles.push(p.handle);
    c.products_count = c.product_handles.length;
    colMap.set(k, c);
  }
}
collections = [...colMap.values()];

await write('products.json', products);
await write('collections.json', collections);
await write('navigation.json', navigation);
await write('assets/manifest.json', manifest);
if (products.some((p) => p.images?.length)) {
  try { execFileSync('node', [path.resolve('engine/tools/contact-sheet.js'), src], { stdio: 'pipe' }); } catch (e) { console.warn('contact sheet skipped:', String(e.message).split('\n')[0]); }
}

// 5. What is still missing: required BRIEF rows without an answer or decision, plus checks on the files.
const brief = await fs.readFile(path.join(dir, 'BRIEF.md'), 'utf8').catch(() => '');
const rows = brief.split('\n').map((l) => l.split('|').map((s) => s.trim())).filter((c) => /^[A-G]\d+$/.test(c[1] || ''))
  .map((c) => ({ id: c[1], required: c[2] === '★', need: c[3], status: (c[5] || 'need').toLowerCase(), answer: c[6] || '' }));
const decided = (s) => ['have', 'placeholder', 'generate', 'later'].includes(s);
const logos = manifest.brand.filter((b) => b.kind === 'logo');
// Files on disk answer some rows by themselves: a logo (E1), photos (E3), an item list (A3), proof (F1), video (E4).
const byFiles = { E1: logos.length > 0, E3: manifest.brand.some((b) => ['photo', 'brand'].includes(b.kind)) || manifest.products.length > 0,
  A3: products.length > 0, F1: existsSync(path.join(src, 'proof')), E4: manifest.brand.some((b) => b.kind === 'video') };
for (const r of rows) if (!decided(r.status) && byFiles[r.id]) { r.status = 'have'; r.byFiles = true; }
const openRequired = rows.filter((r) => r.required && !decided(r.status));
const openOptional = rows.filter((r) => !r.required && !decided(r.status));
const gaps = [];
const g = (sev, area, msg) => gaps.push({ sev, area, msg });
for (const r of openRequired) g('High', `BRIEF ${r.id}`, r.need);
if (!logos.length && !rows.find((r) => r.id === 'E1' && decided(r.status))) g('High', 'Logo', 'No logo file in intake/brand/ (name it logo*.svg or logo*.png), and no decision to generate a wordmark.');
const photos = manifest.brand.filter((b) => ['photo', 'brand'].includes(b.kind)).length + manifest.products.length;
if (!photos && !rows.find((r) => r.id === 'E3' && decided(r.status))) g('High', 'Imagery', 'No photos at all, and no decision to shoot, generate or use placeholders.');
const noPrice = products.filter((p) => p.price_min == null && !p.price_note);
if (noPrice.length) g('High', 'Prices', `${noPrice.length} of ${products.length} items have no price or price note: ${noPrice.slice(0, 12).map((p) => p.handle).join(', ')}`);
const noImg = products.filter((p) => !p.images?.length);
if (noImg.length) g('Medium', 'Item images', `${noImg.length} items have no image: ${noImg.slice(0, 12).map((p) => p.handle).join(', ')}`);
const noDesc = products.filter((p) => (p.description_text || '').length < 40);
if (noDesc.length) g('Medium', 'Item copy', `${noDesc.length} items have little or no description. The copywriter may not invent specs.`);
if (!existsSync(path.join(src, 'proof'))) g('Medium', 'Proof', 'No proof files (reviews, press, certificates). The site will show placeholders where proof is planned.');
for (const r of openOptional) g('Low', `BRIEF ${r.id}`, r.need);
g('Info', 'Never invented', 'Reviews, ratings, numbers, press and results appear only with a source file or a BRIEF answer.');
const gapsMd = `# What the brief and intake could not establish — ${slug}\n\nGenerated by intake.js on ${new Date().toISOString().slice(0, 10)}. Everything here must be supplied by the owner or left as a visible placeholder. The dev-brief-analyst merges this into missing.md.\n\n${gaps.map((x) => `- **${x.sev} · ${x.area}** — ${x.msg}`).join('\n')}\n`;
await write('intake-gaps.md', gapsMd);
if (!existsSync(path.join(src, 'missing.md'))) await write('missing.md', gapsMd.replace('# What the brief and intake could not establish', '# Missing facts'));

const summary = {
  slug, at: new Date().toISOString(), import: hasImport,
  brief: { rows: rows.length, answered_by_files: rows.filter((r) => r.byFiles).map((r) => r.id), required: rows.filter((r) => r.required).length, required_open: openRequired.map((r) => r.id), optional_open: openOptional.length },
  products: products.length, from_brief: products.filter((p) => p.origin === 'brief').length, collections: collections.map((c) => `${c.title} (${c.products_count ?? c.product_handles?.length ?? 0})`),
  assets: { logos: logos.length, brand_media: manifest.brand.length, product_images: manifest.products.length, proof: existsSync(path.join(src, 'proof')) ? (await fs.readdir(path.join(src, 'proof'))).length : 0, docs: existsSync(path.join(src, 'docs')) ? (await fs.readdir(path.join(src, 'docs'))).length : 0 },
  gaps: { high: gaps.filter((x) => x.sev === 'High').length, medium: gaps.filter((x) => x.sev === 'Medium').length, low: gaps.filter((x) => x.sev === 'Low').length },
  ready_for_stage_2: openRequired.length === 0,
};
await write('intake-summary.json', summary);
console.log(JSON.stringify(summary, null, 2));
console.log(openRequired.length ? `\n${openRequired.length} required brief rows still open: ${openRequired.map((r) => r.id).join(' ')}. Ask the owner (short options), record answers in BRIEF.md, re-run.` : '\nRequired brief rows all answered or decided. Next: dev-brief-analyst, then stage 2.');
