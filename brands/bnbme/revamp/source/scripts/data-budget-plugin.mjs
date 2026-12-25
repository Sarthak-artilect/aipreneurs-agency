// Vite plugin (build only): the page-data budget as a gate (DESIGN-DIRECTION §4.12: ≤ 15 KB gz of data per page).
// Per page, it walks what the page loads before any tap: the entry chunk (src/main.js) + its static imports (the first
// paint's JS) + the page module chunk (src/pages/<key>.js, imported on idle after load or on the first scroll / tap,
// with the motion chunk) + its static imports. In those chunks it gzips the code of every
// DATA module (source/*.json, src/lib/*.json) and the JS as a whole, prints a table, and fails the build if a page's
// data is over the budget. Catches a section that pulls the catalogue into the browser by accident.
// Generic: no brand knowledge. ExclusiveLane foundation, 2026-11-23.
import { gzipSync } from 'node:zlib';

const isData = (id) => /\/source\/.+\.json$/.test(id) || /\/src\/lib\/[\w-]+\.json$/.test(id);
const kb = (n) => (n / 1024).toFixed(1);

export default function dataBudget({ pages = [], limitKB = 15 } = {}) {
  return {
    name: 'data-budget',
    apply: 'build',
    generateBundle(_, bundle) {
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
      const byName = new Map(chunks.map((c) => [c.fileName, c]));
      const closure = (start) => {
        const seen = new Set();
        const walk = (c) => { if (!c || seen.has(c)) return; seen.add(c); c.imports.forEach((f) => walk(byName.get(f))); };
        start.forEach(walk);
        return [...seen];
      };
      // The chunk holding src/main.js (with HTML inputs its facade is the page's HTML, so look at its modules).
      const entry = chunks.filter((c) => Object.keys(c.modules).some((id) => /\/src\/main\.js$/.test(id)));
      const rows = [];
      let over = [];
      const culprits = new Map();
      for (const key of pages) {
        const page = chunks.find((c) => (c.facadeModuleId || '').endsWith(`/src/pages/${key}.js`));
        const list = closure([...entry, page].filter(Boolean));
        const js = gzipSync(list.map((c) => c.code).join('\n')).length;
        const firstList = closure(entry);
        const first = gzipSync(firstList.map((c) => c.code).join('\n')).length;
        const later = gzipSync(list.filter((c) => !firstList.includes(c)).map((c) => c.code).join('\n')).length;
        const dataCode = list.flatMap((c) => Object.entries(c.modules).filter(([id]) => isData(id)).map(([, m]) => m.code || '')).join('\n');
        const data = dataCode.trim() ? gzipSync(dataCode).length : 0;
        rows.push(`  ${key.padEnd(12)} JS ${kb(js).padStart(6)} KB gz (first paint ${kb(first)} + on idle ${kb(later)})   data ${kb(data).padStart(5)} KB gz`);
        if (data > limitKB * 1024) {
          over.push(`${key} ${kb(data)} KB`);
          for (const c of list) for (const [id, m] of Object.entries(c.modules)) if (isData(id) && m.code) culprits.set(id.replace(/^.*\/clients\//, 'clients/'), `${kb(m.code.length)} KB raw in ${c.fileName}`);
        }
      }
      console.log(`\n[data-budget] JS before any tap and page data per page (budget ${limitKB} KB gz data)\n${rows.join('\n')}`);
      if (culprits.size) console.log(`[data-budget] data modules in first-load chunks:\n${[...culprits].map(([id, v]) => `  ${id}: ${v}`).join('\n')}`);
      if (over.length) this.error(`[data-budget] page data over ${limitKB} KB gz: ${over.join(', ')}. A browser module imports source data: keep catalogue lookups inside render() (sections) or in lib/catalog.js.`);
    },
  };
}
