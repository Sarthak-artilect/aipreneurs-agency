# MidNight Angels by PC: before / after

Live site `midnightangelsbypc.com` (2026-11-15) vs the Sleep to Slay preview (2026-11-16). Same tools, same machine, same settings.
Sources: `audit/lighthouse/live-summary.md`, `audit/lighthouse/preview-summary.md`, `audit/cro-probe/<page>-live.json` vs `<page>.json`, `design/CRO-SPEC.md` §3. Screens: `audit/before/` vs `audit/after/`.

## 1. Speed (Lighthouse 12.8.2)

| Page | Form | Perf live → preview | LCP live → preview | TBT live → preview | CLS live → preview | Weight live → preview |
|---|---|---|---|---|---|---|
| Home | mobile | 31 → **95** | 27.7 s → **2.8 s** | 1,300 → 30 ms | 0.001 → 0 | 7.1 → 1.1 MB |
| Home | desktop | 72 → **100** | 2.7 s → **0.7 s** | 20 → 0 ms | 0.078 → 0 | 7.5 → 0.8 MB |
| Collection | mobile | 31 → **86** | 31.1 s → **4.0 s** | 1,150 → 10 ms | 0.067 → 0 | 7.1 → 1.1 MB |
| Collection | desktop | 82 → **100** | 2.1 s → **0.7 s** | 10 → 0 ms | 0.08 → 0.003 | 6.4 → 1.1 MB |
| Product | mobile | 32 → **90** | 18.6 s → **3.4 s** | 1,190 → 10 ms | 0.001 → 0 | 7.2 → 0.6 MB |
| Product | desktop | 59 → **100** | 3.9 s → **0.8 s** | 20 → 0 ms | 0.079 → 0 | 7.1 → 0.7 MB |

| Other scores | Live | Preview |
|---|---|---|
| Accessibility | 87–96 | 96–100 |
| Best practices | 71–75 | 100 |
| SEO | 85–92 | 58 (preview is `noindex` on purpose; every other SEO audit passes) |

**The mobile gap, honestly.** Phone LCP is 2.8–4.0 s; "good" is under 2.5 s. Mobile Perf (86–95) clears the ship bar of 85, but LCP does not reach "good" yet.
- The photo itself is quick: it loads in under 10 ms and paints 60–140 ms after start, unthrottled. The gap is Lighthouse's simulated slow 4G splitting bandwidth between the photo and the page's JavaScript.
- Client-side rendering is the main cause. The collection grid and the product gallery are built by JavaScript after a shared catalogue file (77 kB gzip) runs. Home was fixed by prerendering its first screen into the HTML at build time, and the same fix is open for collection and product.
- These runs were served uncompressed (`vite preview`). Earlier runs with brotli, as a real host serves it, scored 97 / 88 / 92 (LCP 2.7 / 3.7 / 3.2 s).
- Fonts: two variable families instead of the live site's nine weights. Only Anybody is preloaded. They share the bandwidth but do not block the photo.
- On Shopify, Liquid renders the first screen on the server, so this JavaScript wait goes away (see `SHOPIFY-IMPLEMENTATION.md`).

## 2. Conversion (phone 390 × 844, CRO checklist /20)

| Page | CRO /20 live → preview | Headline y live → preview | Price y live → preview | Buy button y live → preview | Sticky bar live → preview |
|---|---|---|---|---|---|
| Home | **8.5 → 20** | empty `<h1>` (logo) at 55 px → H1 at **464 px** | 712 → **399 px** | none (first CTA "VIEW ALL" at 1,536 px) → "Pretty Gangsta · ₹1,799 · Add +" at **386 px** | none → "Shop women's PJs · 77" |
| Collection | **10.5 → 19.5** | H1 at 155 → **124 px** | 596 → 761 px | none (no quick add) → "+" quick add at **658 px** | none → bag + "Filter & sort" |
| Product | **10 → 19.5** | no `<h1>`, name ≈ 680 px under a video tile → H1 "Pretty Gangsta" at **406 px** | 782 → **406 px** | "Add to cart" at **1,093 px** (1.3 screens) → "Add to bag · ₹1,799" at **562 px** (0.7 screens) | none → "Add to bag · ₹1,799" |

| Also measured | Live | Preview |
|---|---|---|
| Headline, price and buy button all inside the first phone screen | 0 of 3 pages | **3 of 3** |
| Page length (phone screens): home · collection · product | 11.6 · 6.3 · 10.4 | 9.8 · 9.9 · 7.6 |
| Console errors | "Failed to fetch" on every page; product "Cannot set properties of null" ×12 | none |
| Tracked buttons (`data-track`) | 0 | 54 · 63 · 39 |
| Add opens a working bag (line, qty, subtotal, checkout) | not tested (live, read-only) | yes, every page |
| Horizontal overflow at 390 px | none | none |

Notes:
- **Collection price at 761 px** sits lower than live (596 px) because the first screen now carries the line chips, the filter bar and the trust line. A buy action (quick add at 658 px) sits above it. Live has no buy action on the collection at all.
- **Home is 9.8 screens**, shorter than live (11.6) but over the direction's target of 7. **Collection is longer** (9.9 vs 6.3) because it adds the Make it a Match band, next-step tiles and recently viewed below the grid.
- CRO scores: live from `design/CRO-SPEC.md` §3. Preview scores are from the build loop's final `revamp-cro-reviewer` pass. The measured positions come from `node engine/tools/cro-probe.js midnightangelsbypc` (2026-11-16).
