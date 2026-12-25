// Builds one self-contained page per viewer. A page only ever receives that viewer's projects, so nothing
// private sits in shared JSON or client-side filters. The root page lists nothing.
//   node tools/build.js   (DATA_DIR and OUT_DIR override the folders, used by the isolation test)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, loadProjects, viewSlug } from './lib.js';
import { esc } from './sections/shared.js';
import { computeFacts } from './sections/facts.js';
import { TOKENS, BASE } from './sections/tokens.js';
import { FONT_FACE } from './sections/font.js';
import { renderSymbols } from './sections/symbols.js';
import { renderHead } from './sections/head.js';
import { renderMasthead, MASTHEAD_CSS } from './sections/masthead.js';
import { renderFooter, FOOTER_CSS } from './sections/footer.js';
import { script } from './sections/script.js';
import { renderVerdict, VERDICT_CSS, VERDICT_SCRIPT } from './sections/verdict.js';
import { renderRail, RAIL_CSS, RAIL_SCRIPT } from './sections/rail.js';
import { renderHeadline, HEADLINE_CSS, HEADLINE_SCRIPT } from './sections/headline.js';
import { renderBoard, BOARD_CSS, BOARD_SCRIPT } from './sections/board.js';
import { renderLanding, LANDING_CSS, LANDING_SCRIPT } from './sections/landing.js';
import { RECORD_CSS, RECORD_SCRIPT } from './sections/record.js';
import { renderBrands, SEQUENCER_CSS } from './sections/sequencer.js';

const dataDir = process.env.DATA_DIR || path.join(ROOT, 'data');
const outDir = process.env.OUT_DIR || path.join(ROOT, 'dist');
const site = readJson(path.join(dataDir, 'site.json'));
const viewers = readJson(path.join(dataDir, 'viewers.json'));
const projects = loadProjects(dataDir);
const activity = readJson(path.join(dataDir, 'activity.json'));

const CSS = [TOKENS, FONT_FACE, BASE, MASTHEAD_CSS, VERDICT_CSS, RAIL_CSS, HEADLINE_CSS, BOARD_CSS, RECORD_CSS, LANDING_CSS, SEQUENCER_CSS, FOOTER_CSS].join('\n');
const SCRIPT = script([BOARD_SCRIPT, VERDICT_SCRIPT, RAIL_SCRIPT, HEADLINE_SCRIPT, RECORD_SCRIPT, LANDING_SCRIPT]);

function page(id, viewer) {
  const list = viewer.projects.map((pid) => {
    if (!projects[pid]) throw new Error(`View "${id}" lists unknown project "${pid}"`);
    return { id: pid, ...projects[pid] };
  });
  const facts = computeFacts(list, activity, undefined, viewer);
  return `<!doctype html>
<html lang="en">${renderHead(site, viewer, CSS)}
<body data-page="home">${renderSymbols()}<div class="page">
${renderMasthead(site, viewer, activity, site.identity)}
<main><div class="lead-col">${renderVerdict(facts)}${renderRail(facts.axis)}${renderHeadline(viewer, activity.updatedAt)}</div>
${renderBoard(facts)}
${renderLanding(facts)}
${renderBrands(facts)}</main>
${renderFooter(viewer, site.identity)}
</div><script>${SCRIPT}</script><i id="page-end"></i></body></html>`;
}

const ROOT_PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>${esc(site.name)}</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:6px;text-align:center;background:#EEEFEA;color:#0D1013;font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}b{font-size:22px}span{color:#474C52}@media (prefers-color-scheme:dark){body{background:#0B0D10;color:#ECEEEA}span{color:#A9AEB3}}</style></head>
<body><b>${esc(site.name)}</b><span>Project views are private. Use the link Sarthak shared with you.</span></body></html>`;

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), ROOT_PAGE);
fs.writeFileSync(path.join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
for (const [id, viewer] of Object.entries(viewers)) {
  fs.writeFileSync(path.join(outDir, `${viewSlug(id, viewer)}.html`), page(id, viewer));
  console.log(`built ${viewSlug(id, viewer)}  (${viewer.projects.length} projects)`);
}
