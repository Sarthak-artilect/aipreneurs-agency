// Extract current design tokens from inline <style> blocks and linked theme CSS.
import { parse } from 'node-html-parser';
import { normalizeHtml } from './page.js';

const count = (arr) => Object.entries(arr.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);

export async function extractTokens(http, homeUrl, homeHtml) {
  const root = parse(normalizeHtml(homeHtml));
  let css = root.querySelectorAll('style').map((s) => s.text).join('\n');
  const sheets = root.querySelectorAll('link[rel="stylesheet"]').map((l) => new URL(l.getAttribute('href'), homeUrl).href).filter((h) => !/fonts\.googleapis/.test(h)).slice(0, 12);
  for (const s of sheets) { const r = await http.get(s); if (r.ok) css += '\n' + r.body; }
  const vars = {};
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;}{]+)/g)) if (!(m[1] in vars)) vars[m[1]] = m[2].trim();
  const pick = (re) => Object.fromEntries(Object.entries(vars).filter(([k]) => re.test(k)));
  const fontFaces = [...css.matchAll(/@font-face\s*{[^}]*font-family:\s*["']?([^;"']+)/g)].map((m) => m[1].trim());
  return {
    stylesheets: sheets,
    css_bytes: css.length,
    color_vars: pick(/color|colour|background|accent|foreground/i),
    font_vars: pick(/font/i),
    spacing_vars: pick(/spacing|gap|padding|margin|page-width/i),
    radius_vars: pick(/radius/i),
    button_vars: pick(/button|btn/i),
    font_faces: [...new Set(fontFaces)],
    font_families_used: count([...css.matchAll(/font-family\s*:\s*([^;}{]+)/g)].map((m) => m[1].trim())).slice(0, 15),
    hex_colors_used: count([...css.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)].map((m) => m[0].toLowerCase())).slice(0, 25),
    font_sizes_used: count([...css.matchAll(/font-size\s*:\s*([^;}{]+)/g)].map((m) => m[1].trim())).slice(0, 20),
  };
}
