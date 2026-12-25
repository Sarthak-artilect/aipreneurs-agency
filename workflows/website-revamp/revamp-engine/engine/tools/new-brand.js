// Stage 0: create a brand's own project next to this engine: 01_Projects/<slug>-revamp, a copy of the engine, agents,
// workflows and library (text only), brand docs, a git repo, and (with --repo) its own private GitHub repository.
// Usage (from the Revamp-Engine root):
//   node engine/tools/new-brand.js https://brand.com --name "Brand Name" [--slug brand] [--repo] [--owner Sarthak-artilect]
//   node engine/tools/new-brand.js --new --name "Brand Name" [--ref https://competitor.com,https://other.com] [--slug brand] [--repo]
// --new: a site that does not exist yet (an idea, an app, a product, a service). No crawl of the brand's own site: the
// facts come from clients/<slug>/BRIEF.md, and each --ref is a competitor or reference site to learn the structure from
// (never to copy). The folder is 01_Projects/<slug>-site.
// Rules: every brand gets its own folder and repo. Never a branch of another brand's repo, never inside another brand's folder.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const isNew = args.includes('--new');
const refs = isNew ? (flag('ref', '') || '').split(',').map((s) => s.trim()).filter((s) => /^https?:\/\//.test(s)) : [];
const url = isNew ? null : args.find((a) => /^https?:\/\//.test(a));
const name = flag('name');
if ((!url && !isNew) || !name) { console.error('Usage: new-brand <https://brand.com> --name "Brand" [--slug x] [--repo]\n   or: new-brand --new --name "Brand" [--ref https://competitor.com,...] [--slug x] [--repo]'); process.exit(1); }
const origin = isNew ? null : new URL(url).origin;
const kebab = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const slug = flag('slug', isNew ? kebab(name) : new URL(origin).hostname.replace(/^www\./, '').split('.')[0].toLowerCase().replace(/[^a-z0-9-]+/g, '-'));
const owner = flag('owner', 'Sarthak-artilect');
const engine = path.resolve('.');
if (path.basename(engine) !== 'Revamp-Engine') { console.error('Run this from the Revamp-Engine root.'); process.exit(1); }
const folder = isNew ? `${slug}-site` : `${slug}-revamp`;
const target = path.join(path.dirname(engine), folder);
const repo = `${owner}/${folder}`;

// Guards: a fresh sibling folder with its own repo name; never the KK pilot or any existing project.
if (/^(kk|kritika)/i.test(slug) || /kk-revamp/i.test(folder)) { console.error('Refusing: that name belongs to the KK pilot project.'); process.exit(1); }
if (existsSync(target)) { console.error(`Refusing: ${target} already exists. Resume it with /revamp ${slug}.`); process.exit(1); }

const sh = (cmd, a, opts = {}) => execFileSync(cmd, a, { cwd: target, stdio: 'pipe', encoding: 'utf8', ...opts }).trim();
const MEDIA = /\.(png|jpe?g|webp|avif|gif|mp4|webm|mov)$/i;
// Benchmark screenshots are the quality bar the critic and directors read, so they travel with every brand (about 4 MB).
// Engine-session state stays with the engine: its handoff archive and metadata, a half-written handoff and its machine-local
// settings (Chrome site grants for other brands' domains) are not part of a new brand (Phase 4A.2).
const ENGINE_ONLY = ['handoffs', 'handoff-meta.json', 'HANDOFF.next.md', 'settings.local.json', 'worktrees'].map((x) => path.join(engine, '.claude', x));
const engineOnly = (src) => ENGINE_ONLY.some((x) => src === x || src.startsWith(x + path.sep));
const skip = (src) => /node_modules|\/\.git(\/|$)|\/dist(\/|$)|\.DS_Store/.test(src) || (MEDIA.test(src) && !/library\/benchmarks\//.test(src)) || engineOnly(src);

await fs.mkdir(target);
for (const item of ['engine', '.claude', 'library', 'package.json', 'package-lock.json', '.gitignore', 'WORKFLOW.md', 'LEARNINGS.md', 'LEARNINGS-INDEX.md']) {
  const src = path.join(engine, item);
  if (existsSync(src)) await fs.cp(src, path.join(target, item), { recursive: true, filter: (s) => !skip(s) });
}
await fs.rm(path.join(target, '.claude', 'worktrees'), { recursive: true, force: true });
// From the engine's local settings only the generic tool grants travel (a bare MCP tool name: no site, path, command,
// env or hook), so a new brand keeps the safe part of the engine's behaviour and nothing machine- or brand-specific.
try {
  const local = JSON.parse(await fs.readFile(path.join(engine, '.claude', 'settings.local.json'), 'utf8'));
  const allow = ((local.permissions || {}).allow || []).filter((p) => typeof p === 'string' && /^mcp__[A-Za-z0-9_-]+__[A-Za-z0-9_-]+$/.test(p));
  if (allow.length) await fs.writeFile(path.join(target, '.claude', 'settings.local.json'), JSON.stringify({ permissions: { allow } }, null, 2) + '\n');
} catch {}
// The learnings index is generated from LEARNINGS.md (its generator travels inside engine/): regenerate it in the new
// folder so it is never born stale. If that fails, sessions there fall back to reading LEARNINGS.md in full.
try {
  execFileSync(process.execPath, [path.join(target, 'engine/tools/learnings-index.js'), '--write', '--root', target], { stdio: 'pipe' });
} catch (e) { console.warn(`learnings index not generated (${String(e.message).split('\n')[0]}); sessions will read LEARNINGS.md in full`); }

const pkgFile = path.join(target, 'package.json');
const pkg = JSON.parse(await fs.readFile(pkgFile, 'utf8'));
Object.assign(pkg, { name: folder, description: isNew ? `${name} new website: brief -> reference teardown -> sell plan -> working preview.` : `${name} website revamp: URL -> crawl -> brand read -> redesigned working preview.` });
await fs.writeFile(pkgFile, JSON.stringify(pkg, null, 2) + '\n');

let engineCommit = null;
try { engineCommit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: engine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch {}
await fs.writeFile(path.join(target, 'ENGINE.json'), JSON.stringify({ engine: 'Revamp-Engine', commit: engineCommit, mode: isNew ? 'new' : 'revamp', copied: new Date().toISOString() }, null, 2) + '\n');

const vars = { NAME: name, SLUG: slug, URL: origin || 'a new site (no live site yet)', REPO: repo, FOLDER: folder, DATE: new Date().toISOString().slice(0, 10), REFS: refs.length ? refs.map((r) => `| ${r} | competitor / reference | |`).join('\n') : '| | | |' };
const fill = (s) => Object.entries(vars).reduce((t, [k, v]) => t.replaceAll(`{{${k}}}`, v), s);
for (const f of ['CLAUDE.md', 'HANDOFF.md']) {
  const src = isNew && f === 'CLAUDE.md' ? 'CLAUDE-NEW.md' : f;
  await fs.writeFile(path.join(target, f), fill(await fs.readFile(path.join(engine, 'engine/templates/brand', src), 'utf8')));
}
if (isNew) {
  // The brief is the fact source of a new site; reference sites are crawled into clients/<slug>/reference/<name>/.
  await fs.mkdir(path.join(target, 'clients', slug, 'reference'), { recursive: true });
  await fs.mkdir(path.join(target, 'clients', slug, 'intake'), { recursive: true });
  await fs.writeFile(path.join(target, 'clients', slug, 'BRIEF.md'), fill(await fs.readFile(path.join(engine, 'engine/templates/BRIEF.md'), 'utf8')));
  // One folder name per reference (reference/<name>/): the domain's first label, numbered when two share it.
  const names = new Map();
  const refName = (r) => { const base = new URL(r).hostname.replace(/^www\./, '').split('.')[0]; const n = (names.get(base) || 0) + 1; names.set(base, n); return n === 1 ? base : `${base}-${n}`; };
  await fs.writeFile(path.join(target, 'clients', slug, 'reference', 'refs.json'), JSON.stringify(refs.map((r) => ({ url: r, name: refName(r), role: 'competitor' })), null, 2) + '\n');
  await fs.writeFile(path.join(target, 'clients', slug, 'intake', '.gitkeep'), '');
}
await fs.writeFile(path.join(target, 'README.md'), fill(isNew ? `# {{NAME}}

A new website built from a brief: brief → reference teardown → sell plan → design direction → animated working preview. Private repo.
` : `# {{NAME}} Revamp

Concept redesign of {{URL}}: crawl → audit → design direction → animated working preview → pitch. Private repo; the brand owns its images and copy.

Start or resume a session with \`/revamp {{SLUG}}\`. Workflow: \`WORKFLOW.md\`. Current state: \`HANDOFF.md\`.

\`\`\`bash
npm ci && npx playwright install chromium
npm run dev -- {{SLUG}}                 # live preview
npm run build -- {{SLUG}}               # static build
node engine/tools/snap.js {{SLUG}} home # screenshots 1440 / 390 / 390 reduced-motion
\`\`\`
`));

sh('git', ['init', '-q', '-b', 'main']);
sh('git', ['add', '-A']);
sh('git', ['commit', '-q', '-m', `${name} ${isNew ? 'site' : 'revamp'}: project created from Revamp-Engine ${engineCommit || ''}`.trim()]);
console.log(`created ${target}`);

if (args.includes('--repo')) {
  sh('gh', ['repo', 'create', repo, '--private', '--source', '.', '--remote', 'origin', '--push']);
  console.log(`repo https://github.com/${repo} (private), pushed main`);
} else {
  console.log(`no GitHub repo yet: re-run 'gh repo create ${repo} --private --source . --remote origin --push' inside the folder`);
}
console.log(isNew
  ? `next: cd ../${folder} && npm ci, fill clients/${slug}/BRIEF.md (ask only what is missing)${refs.length ? `, then for each reference: node engine/crawl/index.js <ref> --slug ${slug} --out clients/${slug}/reference/<name> --max-pages 25 --no-images` : ''}`
  : `next: cd ../${folder} && npm ci && node engine/crawl/index.js ${origin} --slug ${slug}`);
