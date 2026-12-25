// Extract the facts we need from one HTML page. Pure function over the HTML string.
import { parse } from 'node-html-parser';

export function classify(url) {
  const p = new URL(url).pathname;
  if (p === '/' || p === '') return 'home';
  if (/\/products?\//.test(p)) return 'product';
  if (/\/collections\/?$/.test(p)) return 'collection-index';
  if (/\/collections\//.test(p)) return 'collection';
  if (/\/policies\//.test(p)) return 'policy';
  if (/\/blogs\/[^/]+\/[^/]+/.test(p)) return 'article';
  if (/\/blogs\//.test(p)) return 'blog';
  if (/\/pages\//.test(p)) return 'page';
  return 'other';
}

// node-html-parser closes raw-text elements case-sensitively: a theme's `<Style>…</style>` swallows the rest of the
// page as CSS (no headings, no main, no nav). Lower-case those tag names before any parse.
export const normalizeHtml = (html) => html.replace(/<(\/?)(style|script|noscript|template|textarea|title)\b/gi, (m, s, t) => `<${s}${t.toLowerCase()}`);

export function extractPage(html, url) {
  html = normalizeHtml(html);
  const root = parse(html, { comment: false });
  const meta = (sel) => root.querySelector(sel)?.getAttribute('content')?.trim() || null;
  ['script', 'style', 'noscript', 'svg', 'template'].forEach((t) => root.querySelectorAll(t).forEach((n) => n.remove()));
  const main = root.querySelector('main') || root.querySelector('body') || root;
  const text = main.text.replace(/\s+/g, ' ').trim();
  const headings = ['h1', 'h2', 'h3'].flatMap((h) => root.querySelectorAll(h).map((n) => ({ level: h, text: n.text.replace(/\s+/g, ' ').trim() }))).filter((h) => h.text);
  const imgs = main.querySelectorAll('img');
  const links = root.querySelectorAll('a[href]').map((a) => a.getAttribute('href')).filter(Boolean);
  const origin = new URL(url).origin;
  const internal = [...new Set(links.map((h) => { try { const u = new URL(h, url); return u.origin === origin ? u.origin + u.pathname : null; } catch { return null; } }).filter(Boolean))];
  const nav = (sel) => root.querySelectorAll(sel).flatMap((n) => n.querySelectorAll('a[href]').map((a) => ({ label: a.text.replace(/\s+/g, ' ').trim(), href: a.getAttribute('href') }))).filter((l, i, a) => l.label && a.findIndex((x) => x.label === l.label && x.href === l.href) === i);
  const jsonLd = [];
  parse(html).querySelectorAll('script[type="application/ld+json"]').forEach((s) => { try { const j = JSON.parse(s.text); (Array.isArray(j) ? j : [j]).forEach((x) => jsonLd.push(x['@type'] || 'unknown')); } catch {} });
  const buttons = main.querySelectorAll('a.button, .button, button, a[class*="btn"]').map((b) => b.text.replace(/\s+/g, ' ').trim()).filter((t) => t && t.length < 40);
  return {
    url,
    type: classify(url),
    title: root.querySelector('title')?.text.trim() || null,
    meta_description: meta('meta[name="description"]'),
    canonical: root.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
    og_title: meta('meta[property="og:title"]'),
    og_image: meta('meta[property="og:image"]'),
    h1: headings.filter((h) => h.level === 'h1').map((h) => h.text),
    headings,
    word_count: text ? text.split(' ').length : 0,
    image_count: imgs.length,
    images_missing_alt: imgs.filter((i) => !(i.getAttribute('alt') || '').trim()).length,
    structured_data: [...new Set(jsonLd)],
    ctas: [...new Set(buttons)].slice(0, 25),
    // Themes differ: some wrap the menu in <header>, others only in a Shopify section (id "...__header") and use
    // <header> for drawers. Take the first selector that yields links.
    // Some themes keep the menu only in a custom element (<header-drawer>) inside an unnamed section, so <nav> is the last resort.
    header_nav: firstNav(nav, ['[id^="shopify-section"][id$="header"]', 'header:not([class*="drawer"])', '[role="banner"]', 'header', 'header-drawer', 'nav']).length
      ? firstNav(nav, ['[id^="shopify-section"][id$="header"]', 'header:not([class*="drawer"])', '[role="banner"]', 'header', 'header-drawer', 'nav'])
      : rawSectionNav(html, 'shopify-section-header"').length ? rawSectionNav(html, 'shopify-section-header"') : rawSectionNav(html, '__header"'),
    // Malformed theme markup can make the parser drop the header or footer section; then read the raw section slice instead.
    footer_nav: firstNav(nav, ['[id^="shopify-section"][id$="footer"]', 'footer', '[role="contentinfo"]']).length
      ? firstNav(nav, ['[id^="shopify-section"][id$="footer"]', 'footer', '[role="contentinfo"]'])
      : rawSectionNav(html, '__footer"'),
    internal_links: internal,
    text,
  };
}

const firstNav = (nav, sels) => { for (const s of sels) { const l = nav(s); if (l.length) return l; } return []; };

// Product handles linked from a Shopify page's own content sections (not the header, footer, menus or drawers), in page order.
// A collection the menu links to can be empty in Shopify while a custom section fills its page: then the JSON feed is empty.
export const templateProductHandles = (html) => {
  const marks = [...html.matchAll(/id="shopify-section-([^"]*)"/g)].map((m) => ({ id: m[1], at: m.index }));
  const content = marks.map((m, i) => (/header|footer|announcement|menu|drawer|cart|popup|app-/i.test(m.id) ? '' : html.slice(m.at, marks[i + 1]?.at))).join('');
  return [...new Set([...content.matchAll(/href="(?:https?:\/\/[^"/]+)?(?:\/collections\/[^"/]+)?\/products\/([^"?#/]+)/g)].map((m) => decodeURIComponent(m[1])))];
};

const rawSectionNav = (html, marker) => {
  const i = html.indexOf(marker);
  if (i < 0) return [];
  const end = html.indexOf('id="shopify-section', i + marker.length);
  const slice = parse(html.slice(html.lastIndexOf('<', i), end < 0 ? undefined : end), { comment: false });
  return slice.querySelectorAll('a[href]').map((a) => ({ label: a.text.replace(/\s+/g, ' ').trim(), href: a.getAttribute('href') }))
    .filter((l, k, a) => l.label && a.findIndex((x) => x.label === l.label && x.href === l.href) === k);
};
