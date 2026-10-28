// Stage 2: scaffold a site's client.json, strategy/design templates, measurement + launch docs, and a preview from engine/starter/.
// Usage: node engine/tools/new-client.js <slug> --pages home,about,services,contact[,product=products/<handle>] [--primary-action lead]
//        [--name "Brand"] [--currency INR] [--locale en-IN] [--whatsapp 919999999999] [--form-endpoint https://...]
// A page is "key" (route /key/, home is /) or "key=path" (route /path/). Run after intake, so the brand name and
// item handles come from source/.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const slug = args[0]?.startsWith('--') ? null : args[0];
const pagesArg = flag('pages');
if (!slug || !pagesArg) {
  console.error('Usage: new-client <slug> --pages home,about,contact[,product=products/<handle>] [--primary-action lead|buy|book|whatsapp|call] [--name "Brand"]');
  process.exit(1);
}
const dir = path.resolve('clients', slug);
const preview = path.join(dir, 'preview');
if (existsSync(preview)) { console.error(`${preview} already exists`); process.exit(1); }
const brandJson = JSON.parse(await fs.readFile(path.join(dir, 'source/brand.json'), 'utf8').catch(() => '{}'));
const val = (k) => (brandJson[k] && typeof brandJson[k] === 'object' && 'value' in brandJson[k] ? brandJson[k].value : brandJson[k]) ?? null;
const briefName = (await fs.readFile(path.join(dir, 'BRIEF.md'), 'utf8').catch(() => '')).match(/^# (.+?) — Brief/m)?.[1];
const name = flag('name', val('name') || briefName);
if (!name) { console.error('No brand name: pass --name "Brand".'); process.exit(1); }

// Every source file the starter's data loader imports must exist, even before intake has run.
for (const [f, empty] of [['products.json', '[]'], ['collections.json', '[]'], ['navigation.json', '{"source":null,"header":[],"footer":[]}'], ['assets/manifest.json', '{"products":[],"brand":[],"failed":[]}']]) {
  const p = path.join(dir, 'source', f);
  if (!existsSync(p)) { await fs.mkdir(path.dirname(p), { recursive: true }); await fs.writeFile(p, empty + '\n'); }
}

const pages = {};
for (const spec of pagesArg.split(',').map((s) => s.trim()).filter(Boolean)) {
  const [key, p] = spec.split('=');
  const clean = (p ?? (key === 'home' ? '' : key)).replace(/^\/|\/$/g, '');
  pages[key] = { html: clean ? `${clean}/index.html` : 'index.html', route: clean ? `/${clean}/` : '/', live: clean ? `/${clean}` : '/' };
}
if (!pages.home) console.warn('No "home" page listed: is that intended?');
const client = {
  slug, name, currency: flag('currency', 'INR'), locale: flag('locale', 'en-IN'), research: null,
  primaryAction: flag('primary-action', val('primary_action') || 'lead'),
  whatsapp: flag('whatsapp', (val('contact') || {}).whatsapp || null),
  formEndpoint: flag('form-endpoint', null),
  liveOrigin: val('domain') || null,
  pages,
};
await fs.mkdir(dir, { recursive: true });
await fs.writeFile(path.join(dir, 'client.json'), JSON.stringify(client, null, 2) + '\n');

const fill = (s, extra = {}) => Object.entries({ NAME: name, SLUG: slug, DATE: new Date().toISOString().slice(0, 10), ...extra })
  .reduce((t, [k, v]) => t.replaceAll(`{{${k}}}`, v), s);
const starter = path.resolve('engine/starter/preview');
await fs.cp(starter, preview, { recursive: true, filter: (src) => path.basename(src) !== 'page.html' });
const brandFile = path.join(preview, 'src/lib/brand.js');
// brand.js holds the name in a single-quoted JS string: escape it.
await fs.writeFile(brandFile, fill(await fs.readFile(brandFile, 'utf8'), { NAME: name.replace(/\\/g, '\\\\').replace(/'/g, "\\'") }));
const page = await fs.readFile(path.join(starter, 'page.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
for (const [key, p] of Object.entries(pages)) {
  const depth = p.html.split('/').length - 1;
  const file = path.join(preview, p.html);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, fill(page, { NAME: esc(name), PAGE: key, ROOT: depth ? '../'.repeat(depth) : './' }));
  const stub = path.join(preview, 'src/pages', `${key}.js`);
  if (!existsSync(stub)) await fs.writeFile(stub, `// ${key} page: sections in order (DESIGN-DIRECTION §5). Each entry is a section module or { section, data },\n// mirroring a platform template. The builder replaces this stub.\nexport const sections = [\n  { render: () => '<section class="page-stub"><p class="needs-input">${key} page — not built yet</p></section>' },\n];\n`);
}

const put = async (rel, tpl) => {
  const out = path.join(dir, rel);
  if (existsSync(out)) return;
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, fill(await fs.readFile(path.resolve('engine/templates', tpl), 'utf8')));
};
await put('strategy/CONVERSION-PLAN.md', 'CONVERSION-PLAN.md');
await put('design/DESIGN-DIRECTION.md', 'DESIGN-DIRECTION.md');
await put('design/COPY.md', 'COPY.md');
await put('design/RUBRIC.md', 'RUBRIC.md');
await put('MEASUREMENT.md', 'MEASUREMENT.md');
await put('LAUNCH-CHECKLIST.md', 'LAUNCH-CHECKLIST.md');
const brief = path.join(dir, 'CLOUD-BRIEF.md');
if (!existsSync(brief)) {
  let repo = `Sarthak-artilect/${path.basename(path.resolve('.'))}`;
  try { repo = execFileSync('git', ['remote', 'get-url', 'origin'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().replace(/^.*github\.com[:\/]/, '').replace(/\.git$/, ''); } catch {}
  await fs.writeFile(brief, fill(await fs.readFile(path.resolve('engine/templates/brand/CLOUD-BRIEF.md'), 'utf8'), { REPO: repo }));
}
console.log(`clients/${slug}: client.json (primary action: ${client.primaryAction}), CLOUD-BRIEF.md, strategy/, design/, MEASUREMENT.md, LAUNCH-CHECKLIST.md, preview/ (pages: ${Object.values(pages).map((p) => p.route).join(' ')})`);
