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

export function extractPage(html, url) {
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
    header_nav: firstNav(nav, ['[id^="shopify-section"][id$="header"]', 'header:not([class*="drawer"])', '[role="banner"]', 'header']),
    footer_nav: firstNav(nav, ['[id^="shopify-section"][id$="footer"]', 'footer', '[role="contentinfo"]']),
    internal_links: internal,
    text,
  };
}

const firstNav = (nav, sels) => { for (const s of sels) { const l = nav(s); if (l.length) return l; } return []; };
