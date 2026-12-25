// Rebuild library/patterns/SECTIONS.md from every brand project next to this engine (01_Projects/*-revamp).
// Usage: node engine/tools/catalog-sections.js            (run from the Revamp-Engine root)
// Reads each brand's clients/<slug>/preview/src/sections/*/section.js header comment. Concept names and final scores
// come from library/patterns/brands.json (add a line per brand when its loop finishes).
import fs from 'node:fs';
import path from 'node:path';
const projects = path.resolve('..');
const brands = JSON.parse(fs.readFileSync('library/patterns/brands.json', 'utf8'));
const rows = [];
for (const proj of fs.readdirSync(projects).filter((d) => /-revamp$/i.test(d)).sort()) {
  const clients = path.join(projects, proj, 'clients');
  if (!fs.existsSync(clients)) continue;
  for (const slug of fs.readdirSync(clients)) {
    const src = path.join(clients, slug, 'preview/src/sections');
    if (!fs.existsSync(src)) continue;
    const client = { ...JSON.parse(fs.readFileSync(path.join(clients, slug, 'client.json'), 'utf8')), ...brands[slug] };
    rows.push(`## ${client.name}${client.concept ? ` ("${client.concept}")` : ''}`, '');
    if (client.scores) rows.push(`Final critic scores: ${Object.entries(client.scores).map(([k, v]) => `${k} ${v}`).join(' · ')} /40.`, '');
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
  'Every section built so far, across brands. Each is `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, with a `Shopify port:` comment. Use this to find a proven pattern, then **re-design it for the new brand**: copy structure and motion logic, never palette, copy or imagery.', '',
  "Paths are relative to `01_Projects/` on Sarthak's Mac (each brand repo is separate and private). Regenerate with `node engine/tools/catalog-sections.js`.", ''];
fs.writeFileSync('library/patterns/SECTIONS.md', [...head, ...rows].join('\n'));
console.log(`library/patterns/SECTIONS.md: ${rows.filter((r) => r.startsWith('| `')).length} sections`);
