// Shared evidence: one objective record per page state (build, screenshots, sell-probe, cro-probe, motion-parity),
// fingerprinted to the exact sources it measured, so the critic, the CRO reviewer, the fact-checker and the PM can reuse
// the same artefacts instead of each re-running the probes. Evidence holds only what tools produced (exit codes, probe
// JSON, images, logs, hashes), never a judgement: every reviewer still judges on its own.
// Usage (engine root or a brand folder; --root defaults to the folder that holds this engine/):
//   node engine/tools/evidence.js run <slug> <page> [--root DIR] [--json]
//        Runs the five steps one after another in their normal preview mode (each probe builds and serves itself, exactly
//        as when run by hand) and writes clients/<slug>/audit/evidence/<page>.json plus one log per step.
//        exit 0 floor passed · 1 floor failed (the evidence is still valid) · 2 invalid (sources changed during the run, busy)
//   node engine/tools/evidence.js verify <slug> <page> [--expect-sha SHA] [--root DIR] [--json]
//        valid 0 · stale 1 (sources, probe tools or dist changed) · invalid 2 (artefact missing or changed, verdicts disagree,
//        not the manifest named by --expect-sha) · absent 3
//   node engine/tools/evidence.js fingerprint <slug> [--root DIR] [--json]
// Reuse evidence only when verify prints `valid` (with --expect-sha when the loop gave you a sha); otherwise run the probes
// yourself, as before. The floor is the probes' own pass rules: build exit 0, screenshots written, no ✗ in sell-probe,
// cro-probe or motion-parity. It decides nothing a reviewer decides.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const VERSION = 1;
const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const has = (n) => argv.includes(`--${n}`);
const VALUE_FLAGS = ['root', 'expect-sha'];
const positional = argv.filter((a, i) => !a.startsWith('--') && !VALUE_FLAGS.includes((argv[i - 1] || '').replace(/^--/, '')));
const [cmd, slug, page] = positional;
const root = path.resolve(flag('root', path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')));
const NAME = /^[a-z0-9][a-z0-9_-]{0,63}$/i;
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const R = (rel) => path.join(root, rel);
const STEP_TIMEOUT = 15 * 60 * 1000;
const BIG = 8 * 1024 * 1024; // larger files are fingerprinted by size and mtime, not content
const SKIP = new Set(['node_modules', 'dist', '.git', '.DS_Store', '.vite']);
// The probe code itself: evidence measured by different tool code is stale.
const TOOLS = ['evidence.js', 'preview.js', 'snap.js', 'shoot.js', 'sell-probe.js', 'cro-probe.js', 'motion-parity.js', 'launch.js', 'pm-gates.js'];

/* ---------- fingerprints ---------- */

function walk(rel, out, skipRel = new Set()) {
  let ents;
  try { ents = fs.readdirSync(R(rel), { withFileTypes: true }); } catch { return; }
  for (const e of ents.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
    if (SKIP.has(e.name)) continue;
    const r = `${rel}/${e.name}`;
    if (skipRel.has(r)) continue;
    if (e.isDirectory()) walk(r, out, skipRel);
    else if (e.isFile()) out.push(r);
  }
}
function fileHash(rel) {
  const st = fs.statSync(R(rel));
  return st.size > BIG ? `size:${st.size}:mtime:${Math.round(st.mtimeMs)}` : sha(fs.readFileSync(R(rel)));
}
// Everything the build and the probes read for this brand: the preview, the crawled source, client.json, the sell plan
// (sell-probe reads its gates), the category gates and the installed packages. The full-resolution crawl originals are
// left out: the build never reads them (gitignored, hundreds of MB on this machine only).
function fingerprint(s) {
  const files = [];
  walk(`clients/${s}/preview`, files);
  walk(`clients/${s}/source`, files, new Set([`clients/${s}/source/assets/originals`]));
  for (const f of [`clients/${s}/client.json`, `clients/${s}/design/SELL-PLAN.json`, 'library/pm/gates.json', 'package.json', 'package-lock.json']) {
    if (fs.existsSync(R(f))) files.push(f);
  }
  const h = crypto.createHash('sha256');
  for (const f of files) h.update(`${f}\0${fileHash(f)}\n`);
  return { sha256: h.digest('hex'), files: files.length };
}
function toolHashes() {
  return Object.fromEntries(TOOLS.map((t) => { const f = `engine/tools/${t}`; return [t, fs.existsSync(R(f)) ? sha(fs.readFileSync(R(f))) : 'absent']; }));
}
// The build the fact-checker reads. walk() skips dist/, so it has its own walker.
function distHash(s) {
  const files = [];
  const dir = `clients/${s}/preview/dist`;
  const collect = (rel) => {
    let ents;
    try { ents = fs.readdirSync(R(rel), { withFileTypes: true }); } catch { return; }
    for (const e of ents.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
      if (e.name === '.DS_Store') continue;
      const r = `${rel}/${e.name}`;
      if (e.isDirectory()) collect(r); else if (e.isFile()) files.push(r);
    }
  };
  collect(dir);
  const h = crypto.createHash('sha256');
  for (const f of files) h.update(`${f}\0${fileHash(f)}\n`);
  return { sha256: files.length ? h.digest('hex') : 'absent', files: files.length };
}

/* ---------- steps and verdicts ---------- */

const auditDir = (s) => `clients/${s}/audit`;
function steps(s, p) {
  const a = auditDir(s);
  return [
    { id: 'build', tool: 'preview.js', args: ['build', s], artefacts: [] },
    { id: 'snap', tool: 'snap.js', args: [s, p], artefacts: ['desktop', 'mobile', 'mobile-reduced'].map((v) => ({ path: `${a}/preview-shots/${p}-${v}.png` })) },
    { id: 'sell', tool: 'sell-probe.js', args: [s, p], artefacts: [{ path: `${a}/sell-probe/${p}.json`, json: true }, { path: `${a}/sell-probe/${p}.jpg`, optional: true }] },
    { id: 'cro', tool: 'cro-probe.js', args: [s, p], artefacts: [{ path: `${a}/cro-probe/${p}.json`, json: true }] },
    { id: 'motion', tool: 'motion-parity.js', args: [s, p], artefacts: [{ path: `${a}/motion-parity/${p}.json`, json: true }, { path: `${a}/motion-parity/${p}.jpg` }] },
  ];
}
// The probes' own pass rules, read back from their JSON (sell-probe.js:466, cro-probe.js:237, motion-parity.js:186).
function derive(id, json) {
  if (!json) return { pass: false, failures: [`${id}: no report`] };
  if (id === 'sell') {
    const checks = Array.isArray(json.checks) ? json.checks : [];
    const failures = checks.filter((c) => !c.ok && !c.soft).map((c) => `[${c.id}] ${c.text}`);
    const guides = checks.filter((c) => !c.ok && c.soft).map((c) => `[${c.id}] ${c.text}`);
    if (json.mode !== 'preview') failures.unshift(`sell-probe ran in mode "${json.mode}", not preview`);
    return { pass: failures.length === 0 && checks.length > 0, failures, guides };
  }
  if (id === 'cro') {
    const checks = Array.isArray(json.checks) ? json.checks : [];
    const failures = checks.filter((c) => !c.ok).map((c) => `[${c.item}] ${c.text}`);
    if (json.mode !== 'preview') failures.unshift(`cro-probe ran in mode "${json.mode}", not preview`);
    return { pass: failures.length === 0 && checks.length > 0, failures };
  }
  if (id === 'motion') {
    const checks = Array.isArray(json.checks) ? json.checks : [];
    const failures = checks.filter((c) => !c.ok).map((c) => `${c.check}: ${c.detail}`);
    return { pass: json.pass === true && failures.length === 0 && checks.length > 0, failures };
  }
  return { pass: false, failures: [`unknown step ${id}`] };
}
const TAG = { build: 'BUILD', snap: 'SNAP', sell: 'SELL HIGH', cro: 'CRO-PROBE HIGH', motion: 'MOTION HIGH' };
function floorOf(verdicts) {
  const failures = [];
  for (const id of ['build', 'snap', 'sell', 'cro', 'motion']) {
    const v = verdicts[id];
    if (!v) { failures.push(`[${TAG[id]}] not run`); continue; }
    if (!v.pass) failures.push(...(v.failures && v.failures.length ? v.failures : ['failed']).map((f) => `[${TAG[id]}] ${f}`));
  }
  return { pass: failures.length === 0, failures };
}
const readJson = (rel) => { try { return JSON.parse(fs.readFileSync(R(rel), 'utf8')); } catch { return null; } };

/* ---------- run ---------- */

function lock(s) {
  const dir = R(`${auditDir(s)}/evidence`);
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, '.lock');
  try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); }
  catch {
    const pid = +fs.readFileSync(f, 'utf8') || 0;
    let alive = false;
    try { if (pid) { process.kill(pid, 0); alive = true; } } catch {}
    if (alive) return null;
    fs.writeFileSync(f, String(process.pid));
  }
  return () => fs.rmSync(f, { force: true });
}

function run(s, p) {
  const unlock = lock(s);
  if (!unlock) return { status: 'invalid', code: 2, reasons: ['another evidence run is in progress for this brand'] };
  const evDir = `${auditDir(s)}/evidence`;
  const manifestRel = `${evDir}/${p}.json`;
  fs.rmSync(R(manifestRel), { force: true }); // a run in progress means no evidence for this page
  try {
    const startedAt = new Date().toISOString();
    const before = fingerprint(s);
    const tools = toolHashes();
    const recorded = [], artefacts = [], verdicts = {}, reasons = [];
    let buildFailed = false;
    for (const st of steps(s, p)) {
      const command = `node engine/tools/${st.tool} ${st.args.join(' ')}`;
      const logRel = `${evDir}/${p}.${st.id}.log`;
      if (buildFailed) { recorded.push({ id: st.id, command, status: 'skipped', exit: null, ms: 0 }); continue; }
      // Only artefacts this step writes count: the step's outputs are removed first, so an older file from an earlier run
      // can never stand in for this state.
      for (const a of st.artefacts) fs.rmSync(R(a.path), { force: true });
      const t0 = Date.now();
      const r = spawnSync(process.execPath, [R(`engine/tools/${st.tool}`), ...st.args], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: STEP_TIMEOUT, env: process.env });
      const exit = r.status == null ? (r.error ? 127 : 124) : r.status;
      fs.writeFileSync(R(logRel), `$ ${command}\n${r.stdout || ''}${r.stderr ? `\n--- stderr\n${r.stderr}` : ''}${r.error ? `\n--- error\n${r.error.message}` : ''}\n--- exit ${exit}\n`);
      const step = { id: st.id, command, status: exit === 0 ? 'ok' : 'failed', exit, ms: Date.now() - t0, log: logRel };
      recorded.push(step);
      artefacts.push({ step: st.id, path: logRel, kind: 'log' });
      const problems = [];
      let json = null;
      for (const a of st.artefacts) {
        if (!fs.existsSync(R(a.path))) { if (!a.optional) problems.push(`${a.path} not written by this run`); continue; }
        artefacts.push({ step: st.id, path: a.path, kind: a.json ? 'report' : 'image' });
        if (a.json) json = readJson(a.path);
      }
      if (st.id === 'build') { verdicts.build = { pass: exit === 0, failures: exit === 0 ? [] : [`exit ${exit}, see ${logRel}`] }; buildFailed = exit !== 0; continue; }
      if (st.id === 'snap') { verdicts.snap = { pass: exit === 0 && !problems.length, failures: [...(exit === 0 ? [] : [`exit ${exit}, see ${logRel}`]), ...problems] }; continue; }
      const v = problems.some((x) => /\.json /.test(x)) ? { pass: false, failures: problems } : derive(st.id, json);
      if (problems.length && v.pass) { v.pass = false; v.failures = problems; }
      if (v.pass !== (exit === 0)) {
        v.pass = false;
        v.failures = [...(v.failures || []), `exit ${exit} disagrees with the report; see ${logRel}`];
      }
      verdicts[st.id] = v;
    }
    for (const a of artefacts) { const b = fs.readFileSync(R(a.path)); a.sha256 = sha(b); a.bytes = b.length; }
    const after = fingerprint(s);
    if (after.sha256 !== before.sha256) reasons.push('sources changed during the run');
    const manifest = {
      version: VERSION, tool: 'engine/tools/evidence.js', slug: s, page: p, startedAt, finishedAt: new Date().toISOString(),
      fingerprint: before, tools, steps: recorded, artefacts, verdicts, floor: floorOf(verdicts), dist: distHash(s),
      status: reasons.length ? 'invalid' : 'complete', reasons,
    };
    const text = JSON.stringify(manifest, null, 2) + '\n';
    const tmp = R(`${manifestRel}.${process.pid}.tmp`);
    fs.writeFileSync(tmp, text);
    fs.renameSync(tmp, R(manifestRel));
    const code = manifest.status !== 'complete' ? 2 : manifest.floor.pass ? 0 : 1;
    return { status: manifest.status === 'complete' ? (manifest.floor.pass ? 'floor-pass' : 'floor-fail') : 'invalid', code, manifest: manifestRel,
      manifestSha: sha(text), fingerprint: before.sha256, floor: manifest.floor, steps: recorded.map(({ id, status, exit, ms }) => ({ id, status, exit, ms })), reasons };
  } finally { unlock(); }
}

/* ---------- verify ---------- */

function verify(s, p, expect) {
  const manifestRel = `${auditDir(s)}/evidence/${p}.json`;
  if (!fs.existsSync(R(manifestRel))) return { status: 'absent', code: 3, manifest: manifestRel, reasons: ['no evidence for this page'] };
  const raw = fs.readFileSync(R(manifestRel));
  const manifestSha = sha(raw);
  const invalid = [], stale = [];
  if (expect && !(expect.length >= 12 && manifestSha.startsWith(expect.toLowerCase()))) invalid.push('not the manifest the loop accepted (--expect-sha differs)');
  let m = null;
  try { m = JSON.parse(raw.toString('utf8')); } catch { invalid.push('manifest does not parse'); }
  if (m) {
    if (m.version !== VERSION || m.slug !== s || m.page !== p) invalid.push('manifest version, slug or page does not match');
    if (m.status !== 'complete') invalid.push(`manifest status ${m.status}: ${(m.reasons || []).join('; ')}`);
    const now = fingerprint(s);
    if (!m.fingerprint || now.sha256 !== m.fingerprint.sha256) stale.push('sources changed since the evidence run');
    const tools = toolHashes();
    const changed = Object.keys(tools).filter((t) => !m.tools || m.tools[t] !== tools[t]);
    if (changed.length) stale.push(`probe tools changed: ${changed.join(', ')}`);
    for (const a of m.artefacts || []) {
      let b = null;
      try { b = fs.readFileSync(R(a.path)); } catch {}
      if (!b) invalid.push(`artefact missing: ${a.path}`);
      else if (sha(b) !== a.sha256) invalid.push(`artefact changed: ${a.path}`);
    }
    // The verdicts are re-derived from the probe reports, not taken from the manifest.
    for (const st of steps(s, p).filter((x) => ['sell', 'cro', 'motion'].includes(x.id))) {
      const rec = m.verdicts && m.verdicts[st.id];
      const ran = (m.steps || []).find((x) => x.id === st.id);
      if (!rec || !ran || ran.status === 'skipped') continue;
      const rep = st.artefacts.find((a) => a.json);
      if (!(m.artefacts || []).some((a) => a.path === rep.path)) { if (rec.pass) invalid.push(`${st.id}: passed without a report`); continue; }
      const d = derive(st.id, readJson(rep.path));
      if (d.pass !== rec.pass && !(rec.pass === false && ran.exit !== 0 && d.pass)) invalid.push(`${st.id}: the report says ${d.pass ? 'pass' : 'fail'}, the manifest ${rec.pass ? 'pass' : 'fail'}`);
      if (rec.pass && ran.exit !== 0) invalid.push(`${st.id}: recorded as passed with exit ${ran.exit}`);
    }
    const f = floorOf(m.verdicts || {});
    if (!m.floor || f.pass !== m.floor.pass) invalid.push('the floor does not follow from the verdicts');
    const dist = distHash(s);
    if (!m.dist || dist.sha256 !== m.dist.sha256) stale.push('preview/dist differs from the evidence run (rebuilt from other sources?)');
  }
  const status = invalid.length ? 'invalid' : stale.length ? 'stale' : 'valid';
  const out = { status, code: { valid: 0, stale: 1, invalid: 2 }[status], manifest: manifestRel, manifestSha, reasons: [...invalid, ...stale] };
  if (m) Object.assign(out, {
    fingerprint: m.fingerprint && m.fingerprint.sha256, floor: m.floor, finishedAt: m.finishedAt,
    verdicts: Object.fromEntries(Object.entries(m.verdicts || {}).map(([k, v]) => [k, { pass: v.pass, failures: v.failures || [], ...(v.guides ? { guides: v.guides } : {}) }])),
    artefacts: (m.artefacts || []).map((a) => a.path),
  });
  return out;
}

/* ---------- cli ---------- */

function done(r) {
  if (has('json')) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`${r.status}${r.manifest ? `  ${r.manifest}` : ''}${r.manifestSha ? `  sha256 ${r.manifestSha}` : ''}`);
    if (r.floor) console.log(`  floor: ${r.floor.pass ? 'pass' : 'FAIL'}${r.floor.failures.length ? '\n' + r.floor.failures.map((f) => `    ✗ ${f}`).join('\n') : ''}`);
    for (const x of r.reasons || []) console.log(`  ! ${x}`);
  }
  process.exit(r.code);
}

if (cmd === 'fingerprint' && slug && NAME.test(slug)) {
  const f = fingerprint(slug);
  if (has('json')) console.log(JSON.stringify({ slug, ...f, tools: toolHashes() }, null, 2)); else console.log(`${f.sha256}  ${f.files} files`);
  process.exit(0);
}
if (!['run', 'verify'].includes(cmd) || !slug || !page || !NAME.test(slug) || !NAME.test(page)) {
  console.error('Usage: evidence.js run|verify <slug> <page> [--expect-sha SHA] [--root DIR] [--json]   ·   evidence.js fingerprint <slug>');
  process.exit(2);
}
if (!fs.existsSync(R(`clients/${slug}/client.json`))) { console.error(`no clients/${slug}/client.json under ${root}`); process.exit(2); }
done(cmd === 'run' ? run(slug, page) : verify(slug, page, flag('expect-sha', null)));
