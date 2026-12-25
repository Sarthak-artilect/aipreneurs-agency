// Proves a viewer's page cannot contain another viewer's work. Builds a throwaway copy of the data with a second,
// private viewer and project, then checks every output file. Run before every ship.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, readJson, writeJson, loadProjects, viewSlug } from './lib.js';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sarthak-work-'));
const data = path.join(tmp, 'data'), out = path.join(tmp, 'dist');
fs.cpSync(path.join(ROOT, 'data'), data, { recursive: true });
if (!fs.existsSync(path.join(data, 'activity.json'))) writeJson(path.join(data, 'activity.json'), { updatedAt: new Date().toISOString(), projects: {} });

const SECRET = 'ZZ-Private-Client-Work';
writeJson(path.join(data, 'projects', 'zz-secret.json'), {
  name: SECRET, kind: 'Website', status: 'active', summary: `${SECRET} summary`, eta: '2030-01-01', etaNote: `${SECRET} note`,
  steps: [{ label: `${SECRET} step`, state: 'now' }], lastDone: [`${SECRET} done`], pending: [`${SECRET} pending`], sources: [{ repo: 'zz-secret-folder' }],
});
const viewers = readJson(path.join(data, 'viewers.json'));
const realIds = Object.keys(viewers);
viewers.zz = { name: 'ZZ Person', token: 'zztesttoken1', headline: 'ZZ headline', projects: ['zz-secret'] };
writeJson(path.join(data, 'viewers.json'), viewers);

execFileSync('node', [path.join(ROOT, 'tools/build.js')], { env: { ...process.env, DATA_DIR: data, OUT_DIR: out }, stdio: 'ignore' });

const projects = loadProjects(data);
const read = (f) => fs.readFileSync(path.join(out, f), 'utf8').replace(/&#39;/g, "'");
const page = (id) => read(`${viewSlug(id, viewers[id])}.html`);
const problems = [];
const mustLack = (label, html, needle) => { if (html.includes(needle)) problems.push(`${label} leaks "${needle}"`); };

for (const [id, viewer] of Object.entries(viewers)) {
  const html = page(id);
  for (const [pid, project] of Object.entries(projects)) {
    if (viewer.projects.includes(pid)) { if (!html.includes(project.name)) problems.push(`${id} is missing own project ${pid}`); continue; }
    mustLack(id, html, project.name); mustLack(id, html, project.summary); mustLack(id, html, `id="${pid}"`);
  }
  for (const [other, v] of Object.entries(viewers)) if (other !== id) { mustLack(id, html, v.token); mustLack(id, html, v.name); }
  mustLack(id, html, '/Users/'); mustLack(id, html, 'sources');
}
const root = read('index.html');
for (const v of Object.values(viewers)) { mustLack('root', root, v.token); mustLack('root', root, v.name); }
for (const p of Object.values(projects)) mustLack('root', root, p.name);
const files = fs.readdirSync(out).sort();
const expected = ['index.html', 'robots.txt', ...Object.keys(viewers).map((id) => `${viewSlug(id, viewers[id])}.html`)].sort();
if (files.join() !== expected.join()) problems.push(`unexpected output files: ${files.join(', ')}`);

fs.rmSync(tmp, { recursive: true, force: true });
if (problems.length) { console.error('ISOLATION FAIL\n' + problems.join('\n')); process.exit(1); }
console.log(`Isolation PASS: ${realIds.length} real view(s) + 1 test view, ${Object.keys(projects).length} projects, ${expected.length} files`);
