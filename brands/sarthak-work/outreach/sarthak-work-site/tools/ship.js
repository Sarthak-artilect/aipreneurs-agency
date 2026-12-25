// The end of the refresh loop: refresh -> isolation test -> build -> commit + push -> deploy -> check the live pages.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, readJson, viewSlug } from './lib.js';

const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
const out = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8' }).trim();

run('node', ['tools/refresh.js']);
run('node', ['tools/test-isolation.js']);
run('node', ['tools/build.js']);

if (fs.existsSync(path.join(ROOT, '.git'))) {
  run('git', ['add', '-A']);
  if (out('git', ['status', '--porcelain'])) {
    run('git', ['commit', '-q', '-m', `Refresh ${new Date().toISOString().slice(0, 16)}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`]);
    run('git', ['push', '-q', 'origin', 'main']);
  }
}
run('vercel', ['deploy', '--prod', '--yes', '--scope', 'articlect']);

const { url } = readJson(path.join(ROOT, 'data/site.json'));
const viewers = readJson(path.join(ROOT, 'data/viewers.json'));
const { updatedAt } = readJson(path.join(ROOT, 'data/activity.json'));
let failed = false;
for (const [id, viewer] of Object.entries(viewers)) {
  const link = `${url}/${viewSlug(id, viewer)}`;
  const res = await fetch(link);
  const fresh = res.ok && (await res.text()).includes(updatedAt);
  console.log(`${fresh ? 'LIVE ' : 'STALE'} ${link}`);
  failed ||= !fresh;
}
process.exit(failed ? 1 : 0);
