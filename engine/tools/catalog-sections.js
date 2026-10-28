// Rebuild library/patterns/SECTIONS.md from every project next to this engine: new sites (01_Projects/*-site) and
// revamps (01_Projects/*-revamp, built with the sister Revamp Engine), so proven sections from both are reusable.
// Usage: node engine/tools/catalog-sections.js            (run from the Development-Engine root)
// Reads each client's preview/src/sections/*/section.js header comment. Concept names, critic and CRO scores come from
// library/patterns/brands.json (add a line per site when its loop finishes).
import fs from 'node:fs';
import path from 'node:path';
const projects = path.resolve('..');
const brands = JSON.parse(fs.readFileSync('library/patterns/brands.json', 'utf8'));
const rows = [];
for (const proj of fs.readdirSync(projects).filter((d) => /-(site|revamp)$/i.test(d)).sort()) {
  const clients = path.join(projects, proj, 'clients');
  if (!fs.existsSync(clients)) continue;
  for (const slug of fs.readdirSync(clients)) {
    const src = path.join(clients, slug, 'preview/src/sections');
    if (!fs.existsSync(src)) continue;
    const client = { ...JSON.parse(fs.readFileSync(path.join(clients, slug, 'client.json'), 'utf8')), ...brands[slug] };
    rows.push(`## ${client.name}${client.concept ? ` ("${client.concept}")` : ''} · ${/-site$/.test(proj) ? 'new site' : 'revamp'}`, '');
    if (client.scores) rows.push(`Final critic scores: ${Object.entries(client.scores).map(([k, v]) => `${k} ${v}`).join(' · ')} /40.${client.cro ? ` CRO: ${Object.entries(client.cro).map(([k, v]) => `${k} ${v}`).join(' · ')} /20.` : ''}`, '');
    rows.push('| Section | What it is (from its header comment) | JS / CSS lines | Path |', '|---|---|---|---|');
    for (const name of fs.readdirSync(src).sort()) {
      const js = path.join(src, name, 'section.js');
      if (!fs.existsSync(js)) continue;
      const lines = fs.readFileSync(js, 'utf8').split('\n');
      const comment = [];
      for (const l of lines) { if (l.startsWith('//')) comment.push(l.slice(2).trim()); else if (comment.length) break; }
      const css = path.join(src, name, 'section.css');
      const cssLines = fs.existsSync(css) ? fs.readFileSync(css, 'utf8').split('\n').length : 0;
      rows.push(`| \`${name}\` | ${comment.join(' ').replace(/\|/g, '/').slice(0, 300)} | ${lines.length} / ${cssLines} | \`${path.relative(projects, path.join(src, name))}\` |`);
    }
    rows.push('');
  }
}
const head = ['# Section pattern catalogue', '',
  'Every section built so far, across new sites and revamps. Each is `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, with a `Port:` (or `Shopify port:`) comment. Use this to find a proven pattern, then **re-design it for the new brand**: copy structure, motion and conversion logic, never palette, copy or imagery.', '',
  "Paths are relative to `01_Projects/` on Sarthak's Mac (each project repo is separate and private). Regenerate with `node engine/tools/catalog-sections.js`.", ''];
fs.writeFileSync('library/patterns/SECTIONS.md', [...head, ...rows].join('\n'));
console.log(`library/patterns/SECTIONS.md: ${rows.filter((r) => r.startsWith('| `')).length} sections`);
