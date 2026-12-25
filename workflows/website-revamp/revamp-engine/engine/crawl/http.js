// Polite sequential HTTP client: one request at a time, fixed delay, robots.txt aware.
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 SiteCrawler/1.0';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class Http {
  constructor({ origin, delayMs = 500, log = () => {} }) {
    this.origin = origin;
    this.delayMs = delayMs;
    this.log = log;
    this.last = 0;
    this.disallow = [];
    this.requests = 0;
  }

  async loadRobots() {
    const res = await this.raw(`${this.origin}/robots.txt`);
    if (!res.ok) return { found: false };
    const text = await res.text();
    let applies = false;
    for (const line of text.split('\n')) {
      const l = line.replace(/#.*/, '').trim();
      if (!l) continue;
      const [k, ...rest] = l.split(':');
      const v = rest.join(':').trim();
      if (/^user-agent$/i.test(k)) applies = v === '*';
      else if (applies && /^disallow$/i.test(k) && v) this.disallow.push(v);
    }
    const sitemaps = [...text.matchAll(/^sitemap:\s*(\S+)/gim)].map((m) => m[1]);
    return { found: true, disallow: this.disallow.length, sitemaps };
  }

  allowed(url) {
    const u = new URL(url);
    if (u.origin !== this.origin) return true; // CDN assets are not governed by this robots.txt
    const path = u.pathname + u.search;
    return !this.disallow.some((rule) => {
      const re = new RegExp('^' + rule.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '\\?'));
      return re.test(path);
    });
  }

  async raw(url, opts = {}) {
    const wait = this.last + this.delayMs - Date.now();
    if (wait > 0) await sleep(wait);
    this.last = Date.now();
    this.requests++;
    try {
      return await fetch(url, { redirect: 'follow', ...opts, headers: { 'User-Agent': UA, Accept: '*/*', ...(opts.headers || {}) } });
    } catch (e) {
      return { ok: false, status: 0, error: String(e.cause?.code || e.message), url };
    }
  }

  async get(url, { as = 'text' } = {}) {
    if (!this.allowed(url)) return { ok: false, status: 'robots-disallowed', url };
    let res = await this.raw(url);
    // Shopify rate-limits its JSON feeds per IP (429 "local_rate_limited"). Back off and retry, or a blocked feed reads as an empty collection.
    for (let wait = 4000; res.status === 429 && wait <= 16000; wait *= 2) {
      const after = Number(res.headers?.get('retry-after')) * 1000 || wait;
      this.log(`  429 ${url}: retry in ${Math.round(after / 1000)} s`);
      await sleep(after);
      res = await this.raw(url);
    }
    if (!res.ok) { this.log(`  ✗ ${res.status} ${url}`); return { ok: false, status: res.status, error: res.error, url }; }
    const body = as === 'json' ? await res.json().catch(() => null) : as === 'buffer' ? Buffer.from(await res.arrayBuffer()) : await res.text();
    return { ok: body !== null, status: res.status, url: res.url || url, body, type: res.headers.get('content-type') || '' };
  }
}
