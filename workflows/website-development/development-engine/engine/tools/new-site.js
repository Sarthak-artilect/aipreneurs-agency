// Stage 0: create a site's own project next to this engine: 01_Projects/<slug>-site, a copy of the engine, agents,
// workflows and library (text + benchmark screenshots), site docs, the brief and an intake drop folder, a git repo,
// and (with --repo) its own private GitHub repository. Agents keep their `model:` pins (engine/models.json, models.js).
// Usage (from the Development-Engine root):
//   node engine/tools/new-site.js "Brand Name" [--slug brand] [--url https://existing.com] [--repo] [--owner Sarthak-artilect] [--parent <dir>]
// Rules: every site gets its own folder and repo. Never a branch of another site's repo, never inside another project.
// --parent is for tests only (defaults to the folder that holds this engine).
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const valueFlags = ['slug', 'url', 'owner', 'parent'];
const name = args.find((a, i) => !a.startsWith('--') && !valueFlags.includes(args[i - 1]?.replace(/^--/, '')));
if (!name) { console.error('Usage: new-site "Brand Name" [--slug x] [--url https://existing.com] [--repo] [--owner Sarthak-artilect]'); process.exit(1); }
const url = flag('url') ? new URL(flag('url')).origin : null;
const slug = flag('slug', name.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-'));
if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) { console.error(`Bad slug "${slug}". Pass --slug.`); process.exit(1); }
const owner = flag('owner', 'Sarthak-artilect');
const engine = path.resolve('.');
if (path.basename(engine) !== 'Development-Engine') { console.error('Run this from the Development-Engine root.'); process.exit(1); }
const folder = `${slug}-site`;
const target = path.join(path.resolve(flag('parent', path.dirname(engine))), folder);
const repo = `${owner}/${folder}`;

// Guards: a fresh sibling folder with its own repo name; never an existing project or one of the engines.
if (/^(development-engine|revamp-engine)$/i.test(slug)) { console.error('Refusing: that name belongs to an engine.'); process.exit(1); }
if (existsSync(target)) { console.error(`Refusing: ${target} already exists. Resume it with /develop ${slug}.`); process.exit(1); }

const sh = (cmd, a) => execFileSync(cmd, a, { cwd: target, stdio: 'pipe', encoding: 'utf8' }).trim();
const MEDIA = /\.(png|jpe?g|webp|avif|gif|mp4|webm|mov)$/i;
// Benchmark screenshots are the quality bar the critic and directors read, so they travel with every site.
// Engine-session state stays with the engine: its handoff archive and metadata, a half-written handoff and its machine-local
// settings (site grants for other clients' domains) are not part of a new site (same rule as Revamp-Engine's new-brand.js).
const ENGINE_ONLY = ['handoffs', 'handoff-meta.json', 'HANDOFF.next.md', 'settings.local.json', 'worktrees'].map((x) => path.join(engine, '.claude', x));
const engineOnly = (src) => ENGINE_ONLY.some((x) => src === x || src.startsWith(x + path.sep));
const skip = (src) => /node_modules|\/\.git(\/|$)|\/dist(\/|$)|\.DS_Store/.test(src) || (MEDIA.test(src) && !/library\/benchmarks\//.test(src)) || engineOnly(src);

await fs.mkdir(target, { recursive: true });
for (const item of ['engine', '.claude', 'library', 'package.json', 'package-lock.json', '.gitignore', 'WORKFLOW.md', 'LEARNINGS.md']) {
  const src = path.join(engine, item);
  if (existsSync(src)) await fs.cp(src, path.join(target, item), { recursive: true, filter: (s) => !skip(s) });
}
await fs.rm(path.join(target, '.claude', 'worktrees'), { recursive: true, force: true });
// From the engine's local settings only the generic tool grants travel (a bare MCP tool name: no site, path, command,
// env or hook), so a new site keeps the safe part of the engine's behaviour and nothing machine- or client-specific.
try {
  const local = JSON.parse(await fs.readFile(path.join(engine, '.claude', 'settings.local.json'), 'utf8'));
  const allow = ((local.permissions || {}).allow || []).filter((p) => typeof p === 'string' && /^mcp__[A-Za-z0-9_-]+__[A-Za-z0-9_-]+$/.test(p));
  if (allow.length) await fs.writeFile(path.join(target, '.claude', 'settings.local.json'), JSON.stringify({ permissions: { allow } }, null, 2) + '\n');
} catch {}

const pkgFile = path.join(target, 'package.json');
const pkg = JSON.parse(await fs.readFile(pkgFile, 'utf8'));
Object.assign(pkg, { name: folder, description: `${name} website: brief -> conversion plan -> direction + copy -> working site -> launch.` });
await fs.writeFile(pkgFile, JSON.stringify(pkg, null, 2) + '\n');

let engineCommit = null;
try { engineCommit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: engine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch {}
await fs.writeFile(path.join(target, 'ENGINE.json'), JSON.stringify({ engine: 'Development-Engine', commit: engineCommit, copied: new Date().toISOString() }, null, 2) + '\n');

const vars = { NAME: name, SLUG: slug, URL: url || 'none (new site)', REPO: repo, FOLDER: folder, DATE: new Date().toISOString().slice(0, 10) };
const fill = (s) => Object.entries(vars).reduce((t, [k, v]) => t.replaceAll(`{{${k}}}`, v), s);
for (const f of ['CLAUDE.md', 'HANDOFF.md']) {
  await fs.writeFile(path.join(target, f), fill(await fs.readFile(path.join(engine, 'engine/templates/brand', f), 'utf8')));
}
const client = path.join(target, 'clients', slug);
await fs.mkdir(client, { recursive: true });
await fs.writeFile(path.join(client, 'BRIEF.md'), fill(await fs.readFile(path.join(engine, 'engine/templates/BRIEF.md'), 'utf8')));
for (const sub of ['brand', 'photos', 'products', 'proof', 'docs']) await fs.mkdir(path.join(client, 'intake', sub), { recursive: true });
await fs.writeFile(path.join(client, 'intake', 'README.md'), `# Drop folder — ${name}

Put whatever exists here, then run \`node engine/tools/intake.js ${slug}\`. Nothing here is required; intake lists what is still missing.

| Folder | Put here | Becomes |
|---|---|---|
| \`brand/\` | logo files (name them \`logo*.svg\` / \`logo*.png\`), brand kit PDF, fonts you own | \`source/assets/web/brand/\`, tokens |
| \`photos/\` | hero, people, place, lifestyle photos | \`source/assets/web/brand/\` |
| \`products/\` | product or service images; name them \`<handle>-1.jpg\`, \`<handle>-2.jpg\` | product galleries |
| \`products.csv\` (here, at the top) | \`handle,title,category,price,price_max,compare_at,description,images,collections,options\` — \`images\` and \`collections\` are \`|\`-separated | \`source/products.json\`, \`collections.json\` |
| \`proof/\` | review screenshots, press, certificates, client logos (evidence for every claim) | \`source/proof/\` |
| \`docs/\` | about text, policies, decks, notes (md, txt, pdf, docx) | \`source/docs/\`, read by the brief analyst |

Videos stay local (git-ignored). Never put anything here the brand does not own.
`);
for (const sub of ['brand', 'photos', 'products', 'proof', 'docs']) await fs.writeFile(path.join(client, 'intake', sub, '.gitkeep'), '');

await fs.writeFile(path.join(target, 'README.md'), fill(`# {{NAME}} Site

New website for {{NAME}}: brief → conversion plan → research → direction + copy → working animated site → launch. Private repo; the brand owns its images and copy.

Start or resume a session with \`/develop {{SLUG}}\`. Workflow: \`WORKFLOW.md\`. Current state: \`HANDOFF.md\`. Brief: \`clients/{{SLUG}}/BRIEF.md\`.

\`\`\`bash
npm ci && npx playwright install chromium
node engine/tools/intake.js {{SLUG}}    # after dropping files into clients/{{SLUG}}/intake/
npm run dev -- {{SLUG}}                 # live preview
npm run build -- {{SLUG}}               # static build
node engine/tools/snap.js {{SLUG}} home # screenshots 1440 / 390 / 390 reduced-motion
\`\`\`
`));

sh('git', ['init', '-q', '-b', 'main']);
sh('git', ['add', '-A']);
sh('git', ['commit', '-q', '-m', `${name} site: project created from Development-Engine ${engineCommit || ''}`.trim()]);
console.log(`created ${target}`);

if (args.includes('--repo')) {
  sh('gh', ['repo', 'create', repo, '--private', '--source', '.', '--remote', 'origin', '--push']);
  console.log(`repo https://github.com/${repo} (private), pushed main`);
} else {
  console.log(`no GitHub repo yet: re-run 'gh repo create ${repo} --private --source . --remote origin --push' inside the folder`);
}
console.log(`next: cd ${path.relative(engine, target)} && npm ci${url ? ` && npm run import -- ${url} --slug ${slug}` : ''} && drop files into clients/${slug}/intake/ && node engine/tools/intake.js ${slug}`);
