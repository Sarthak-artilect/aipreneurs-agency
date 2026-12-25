// Manage who sees what. Every view is its own page holding only its own projects; the link is the key.
//   node tools/view.js list
//   node tools/view.js add "Priya Shah" --id priya --projects bootcamp,ai-content
//   node tools/view.js set <id> --projects a,b
//   node tools/view.js rotate <id>      new link, the old one dies on the next ship
import crypto from 'node:crypto';
import path from 'node:path';
import { ROOT, readJson, writeJson, loadProjects, viewSlug } from './lib.js';

const dataDir = path.join(ROOT, 'data');
const file = path.join(dataDir, 'viewers.json');
const viewers = readJson(file);
const { url } = readJson(path.join(dataDir, 'site.json'));
const argv = process.argv.slice(2);
const opt = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : null; };
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const token = () => Array.from(crypto.randomBytes(12), (b) => ALPHABET[b % ALPHABET.length]).join('');
const projectList = () => {
  const ids = (opt('projects') || '').split(',').map((s) => s.trim()).filter(Boolean);
  const known = loadProjects(dataDir);
  const bad = ids.filter((p) => !known[p]);
  if (bad.length || !ids.length) { console.error(`Bad --projects. Known: ${Object.keys(known).join(', ')}`); process.exit(1); }
  return ids;
};
const show = (id) => console.log(`${id.padEnd(12)} ${url}/${viewSlug(id, viewers[id])}  [${viewers[id].projects.join(', ')}]`);

const [cmd, arg] = argv;
if (cmd === 'add') {
  const id = opt('id') || arg.toLowerCase().split(/\s+/)[0].replace(/[^a-z0-9]/g, '');
  if (viewers[id]) { console.error(`View "${id}" exists.`); process.exit(1); }
  viewers[id] = { name: arg, token: token(), headline: opt('headline') || '', projects: projectList() };
  writeJson(file, viewers); show(id);
} else if (cmd === 'set') {
  viewers[arg].projects = projectList(); writeJson(file, viewers); show(arg);
} else if (cmd === 'rotate') {
  viewers[arg].token = token(); writeJson(file, viewers); show(arg);
} else {
  Object.keys(viewers).forEach(show);
}
