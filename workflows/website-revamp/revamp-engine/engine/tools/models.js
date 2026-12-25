// Model profile: pin every revamp agent to a model tier, so the engine gives the same result whichever model the session
// runs on, and the expensive model is used only where a decision is made.
// Usage (engine root or a brand folder):
//   node engine/tools/models.js              show the current profile and each agent's model
//   node engine/tools/models.js <profile>    max | quality | balanced | lean: rewrite the `model:` line of every agent
// Profiles and tiers are in engine/models.json. Agents not listed there are left alone.
import fs from 'node:fs';
import path from 'node:path';

const cfgFile = path.resolve('engine/models.json');
const cfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8'));
const want = process.argv[2];
const dir = path.resolve('.claude/agents');
const tierOf = (name) => Object.keys(cfg.tiers).find((t) => cfg.tiers[t].includes(name));
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const current = (text) => (/^model:\s*(\S+)/m.exec(text.split('\n---')[0]) || [])[1] || 'inherit';

if (want) {
  const profile = cfg.profiles[want];
  if (!profile) { console.error(`Unknown profile "${want}". Use one of: ${Object.keys(cfg.profiles).join(', ')}`); process.exit(2); }
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const name = f.replace(/\.md$/, ''); const tier = tierOf(name); if (!tier) continue;
    let text = read(f);
    const end = text.indexOf('\n---', 3); if (!text.startsWith('---') || end < 0) { console.warn(`skip ${f}: no frontmatter`); continue; }
    let head = text.slice(0, end); const body = text.slice(end);
    head = /^model:.*$/m.test(head) ? head.replace(/^model:.*$/m, `model: ${profile[tier]}`) : `${head}\nmodel: ${profile[tier]}`;
    fs.writeFileSync(path.join(dir, f), head + body);
  }
  cfg.profile = want;
  fs.writeFileSync(cfgFile, JSON.stringify(cfg, null, 2) + '\n');
}

console.log(`profile: ${cfg.profile}  (${cfg.profiles[cfg.profile]._use})`);
for (const [tier, names] of Object.entries(cfg.tiers)) {
  console.log(`\n${tier}`);
  for (const n of names) {
    const f = `${n}.md`;
    console.log(`  ${n.padEnd(26)} ${fs.existsSync(path.join(dir, f)) ? current(read(f)) : '(agent file missing)'}`);
  }
}
