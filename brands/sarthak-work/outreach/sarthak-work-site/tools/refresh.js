// Stage 1 of the refresh loop: read the real last-activity date of every project from its repo or files.
// Writes data/activity.json and prints what moved since the last refresh, so /work knows which HANDOFFs to read.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { ROOT, readJson, writeJson, loadProjects } from './lib.js';

const WORKSPACE = process.env.WORK_PROJECTS_ROOT || path.resolve(ROOT, '..');
const dataDir = path.join(ROOT, 'data');
const activityFile = path.join(dataDir, 'activity.json');
const previous = fs.existsSync(activityFile) ? readJson(activityFile) : { projects: {} };
const resolve = (p) => (p.startsWith('~/') ? path.join(os.homedir(), p.slice(2)) : path.join(WORKSPACE, p));

function sourceDate(source) {
  try {
    if (source.repo) return execFileSync('git', ['-C', resolve(source.repo), 'log', '-1', '--format=%cI'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return fs.statSync(resolve(source.file)).mtime.toISOString();
  } catch { console.warn(`  ! source not readable: ${source.repo || source.file}`); return null; }
}

const projects = {};
for (const [id, project] of Object.entries(loadProjects(dataDir))) {
  const dates = (project.sources || []).map(sourceDate).filter(Boolean).map((d) => new Date(d).toISOString()).sort();
  const lastActivity = dates.at(-1) || null;
  projects[id] = { lastActivity };
  const moved = lastActivity && lastActivity !== previous.projects?.[id]?.lastActivity;
  console.log(`${moved ? 'MOVED ' : 'same  '} ${id.padEnd(16)} ${lastActivity ? lastActivity.slice(0, 16) : 'no activity'}`);
}
writeJson(activityFile, { updatedAt: new Date().toISOString(), projects });
