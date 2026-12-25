// Scaffold a new client: client.json, design templates (sell plan, direction, rubric, conversion spec, measurement) and a preview from engine/starter/.
// Usage: node engine/tools/new-client.js <slug> --name "Brand Name" --origin https://brand.com --collection <handle> --product <handle>
//    or: node engine/tools/new-client.js <slug> --name "Brand Name" --pages home,pricing,feature=features/inbox [--origin https://brand.com]
// The first form is a store revamp: run it after the crawl, so the collection and product handles can be picked from
// source/collections.json and products.json. The second form is any page set (a new site, an app or a service): each
// page is "key" (route /key/, home is /) or "key=path" (route /path/).
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const slug = args[0]?.startsWith('--') ? null : args[0];
const name = flag('name'), origin = flag('origin'), collection = flag('collection'), product = flag('product'), pagesArg = flag('pages');
if (!slug || !name || (!pagesArg && (!origin || !collection || !product))) {
  console.error('Usage: new-client <slug> --name "Brand" --origin https://brand.com --collection <handle> --product <handle>\n   or: new-client <slug> --name "Brand" --pages home,pricing,feature=features/x [--origin https://brand.com]');
  process.exit(1);
}
const dir = path.resolve('clients', slug);
const preview = path.join(dir, 'preview');
if (await fs.stat(preview).catch(() => null)) { console.error(`${preview} already exists`); process.exit(1); }

// Live paths come from the crawl (non-Shopify stores use other routes, e.g. /shop/all, /product/x); Shopify routes are the fallback.
const livePath = async (file, handle, fallback) => {
  const rows = JSON.parse(await fs.readFile(path.join(dir, 'source', file), 'utf8').catch(() => '[]'));
  const url = rows.find((r) => r.handle === handle)?.source_url;
  return url ? new URL(url).pathname : fallback;
};
const pages = pagesArg
  ? Object.fromEntries(pagesArg.split(',').map((s) => s.trim()).filter(Boolean).map((item) => {
    const [key, p] = item.split('=');
    const route = key === 'home' && !p ? '/' : `/${(p || key).replace(/^\/|\/$/g, '')}/`;
    return [key, { html: route === '/' ? 'index.html' : `${route.slice(1)}index.html`, route, ...(origin ? { live: route === '/' ? '/' : route.replace(/\/$/, '') } : {}) }];
  }))
  : {
    home: { html: 'index.html', route: '/', live: '/' },
    collection: { html: `collections/${collection}/index.html`, route: `/collections/${collection}/`, live: await livePath('collections.json', collection, `/collections/${collection}`) },
    product: { html: `products/${product}/index.html`, route: `/products/${product}/`, live: await livePath('products.json', product, `/products/${product}`) },
  };
// category: the playbook id in library/pm/categories/, set by revamp-pm in its brief (sell-probe and pm-check read it).
// mode "new": a site with no live original; its facts come from BRIEF.md, not from a crawl.
const client = { slug, name, mode: origin ? 'revamp' : 'new', liveOrigin: origin ? new URL(origin).origin : null, currency: 'INR', locale: 'en-IN', category: null, research: null, pages };
await fs.mkdir(dir, { recursive: true });
await fs.writeFile(path.join(dir, 'client.json'), JSON.stringify(client, null, 2) + '\n');

const fill = (s, extra = {}) => Object.entries({ NAME: name, DATE: new Date().toISOString().slice(0, 10), ...extra })
  .reduce((t, [k, v]) => t.replaceAll(`{{${k}}}`, v), s);
const starter = path.resolve('engine/starter/preview');
await fs.cp(starter, preview, { recursive: true, filter: (src) => path.basename(src) !== 'page.html' });
const brandFile = path.join(preview, 'src/lib/brand.js');
// brand.js holds the name in a single-quoted JS string: escape it ("Only What's Needed" broke the build).
await fs.writeFile(brandFile, fill(await fs.readFile(brandFile, 'utf8'), { NAME: name.replace(/\\/g, '\\\\').replace(/'/g, "\\'") }));
const page = await fs.readFile(path.join(starter, 'page.html'), 'utf8');
for (const [key, p] of Object.entries(pages)) {
  const depth = p.html.split('/').length - 1;
  const file = path.join(preview, p.html);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, fill(page, { PAGE: key, ROOT: depth ? '../'.repeat(depth) : './' }));
}
// Page keys the starter has no stub for (pricing, feature, service…) get one, so the build runs before the builder starts.
for (const key of Object.keys(pages)) {
  const stub = path.join(preview, 'src/pages', `${key}.js`);
  if (!(await fs.stat(stub).catch(() => null))) await fs.writeFile(stub, `// ${key} page: sections in order (design/SELL-PLAN.md, DESIGN-DIRECTION §5). The builder replaces this stub.\nexport const sections = [\n  { render: () => '<section class="page-stub"><p class="needs-input">${key} page — not built yet</p></section>' },\n];\n`);
}
// A site with no crawl still needs the files the data loader imports; they start empty and fill from BRIEF.md.
const empty = { 'products.json': '[]', 'collections.json': '[]', 'navigation.json': '{ "header": [], "footer": [] }', 'assets/manifest.json': '{ "products": [], "brand": [], "failed": [] }', 'missing.md': '# Missing facts\n\nFrom BRIEF.md: every row not marked `have`.\n' };
for (const [f, body] of Object.entries(empty)) {
  const out = path.join(dir, 'source', f);
  if (!(await fs.stat(out).catch(() => null))) { await fs.mkdir(path.dirname(out), { recursive: true }); await fs.writeFile(out, body + '\n'); }
}
await fs.mkdir(path.join(dir, 'design'), { recursive: true });
for (const f of ['SELL-PLAN.json', 'DESIGN-DIRECTION.md', 'RUBRIC.md', 'CRO-SPEC.md', 'MEASUREMENT.md']) {
  const out = path.join(dir, 'design', f);
  if (!(await fs.stat(out).catch(() => null))) {
    let text = fill(await fs.readFile(path.resolve('engine/templates', f), 'utf8'));
    if (f === 'SELL-PLAN.json' && client.mode === 'new') text = text.replace('"mode": "revamp"', '"mode": "new"');
    await fs.writeFile(out, text);
  }
}
const brief = path.join(dir, 'CLOUD-BRIEF.md');
if (!(await fs.stat(brief).catch(() => null))) {
  // The brand repo comes from the git remote (owner can differ per brand); Sarthak-artilect is the default owner.
  let repo = `Sarthak-artilect/${path.basename(path.resolve('.'))}`;
  try { repo = execFileSync('git', ['remote', 'get-url', 'origin'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().replace(/^.*github\.com[:\/]/, '').replace(/\.git$/, ''); } catch {}
  await fs.writeFile(brief, fill(await fs.readFile(path.resolve('engine/templates/brand/CLOUD-BRIEF.md'), 'utf8'), { SLUG: slug, REPO: repo }));
}
console.log(`clients/${slug}: client.json, CLOUD-BRIEF.md, design/, preview/ (pages: ${Object.values(pages).map((p) => p.route).join(' ')})`);
