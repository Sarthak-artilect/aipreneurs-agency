// Walk sitemap.xml and child sitemaps. Returns [{url, lastmod, sitemap}].
export async function walkSitemaps(http, roots, { max = 2000 } = {}) {
  const seen = new Set(); const out = []; const queue = [...roots];
  while (queue.length && out.length < max) {
    const sm = queue.shift();
    if (seen.has(sm)) continue; seen.add(sm);
    const r = await http.get(sm);
    if (!r.ok) continue;
    const xml = r.body;
    if (/<sitemapindex/i.test(xml)) {
      for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) queue.push(decode(m[1]));
    } else {
      for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)) {
        const loc = /<loc>\s*([^<\s]+)\s*<\/loc>/i.exec(m[1]);
        const lm = /<lastmod>\s*([^<\s]+)\s*<\/lastmod>/i.exec(m[1]);
        if (loc) out.push({ url: decode(loc[1]), lastmod: lm?.[1] || null, sitemap: sm });
      }
    }
  }
  return out;
}
const decode = (s) => s.replace(/&amp;/g, '&');
