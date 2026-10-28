# The AiPreneurs: SEO + AEO + GEO plan

Researched 2026-10-28. Sources are cited inline as [S#] and listed in section 8.
Labels: **[Google]** = Google's own docs. **[3P]** = third-party study or blog. **[est]** = my estimate.

---

## 0. The plan on one screen

| Decision | Pick |
|---|---|
| Biggest risk | Service×city pages that only swap the city name. Google calls these **doorway abuse** [S1]. |
| Phase-1 pages | **22 indexable pages** (1 hub, 8 services, 9 service×city, 4 answer pages) |
| City rule | A city page ships only if it has **at least 3 true, city-specific facts**. Otherwise it is not built. |
| Global markets | **Country pages** (UAE/US/UK), not city pages. Countries differ in real ways: currency, payments, law, time zone. |
| Framework | **Astro (static output)** for the SEO pages. Keep the Vite/GSAP landing page as `/`. |
| Host | **Cloudflare** (Pages, or Workers static assets). Vercel is a close second. |
| Google Business Profile | **Do not create one** until there is a real staffed office or in-person service [S3]. |
| AEO/GEO lever #1 | Third-party listings and mentions (Clutch, GoodFirms, DesignRush, LinkedIn, Reddit) plus Bing indexing |
| Skip | llms.txt as a ranking tactic (Google doesn't use it [S2][S9]), AggregateRating/Review schema (there are no reviews) |

---

## 1. Policy risk first

### 1a. What Google's current rules say [S1]

| Policy | Google's wording (short) | What it means for us |
|---|---|---|
| **Doorway abuse** | "pages targeted at specific regions or cities that funnel users to one page"; "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy" | 50 city pages with one template = textbook doorway |
| **Scaled content abuse** | "many pages generated for the primary purpose of manipulating search rankings… using generative AI… without adding value" | AI-written pages are allowed. AI-written pages **at scale with no added value** are not. |
| **Site reputation abuse** | third-party content published to ride the host's ranking signals | Don't host guest/partner pages for ranking. Don't put agency pages on theaipreneurs.school to borrow its authority. |
| Enforcement | Spam updates continued in Aug 2025, Jun 2026 and Sep 2026. Doorway and scaled content stayed in scope [3P, S10]. | Penalties come as manual actions or algorithmic drops, and they can hit the whole site |

### 1b. Legitimate city page vs. doorway page

| Doorway (block it) | Legitimate (ship it) |
|---|---|
| Same body, `{city}` swapped | At least 40% of the body is unique to the page **[3P rule of thumb, not a Google number]** |
| Implies an office or team in the city | States plainly: "We work with {city} brands remotely from {real base}" |
| Exists only to rank, CTA funnels to `/` | Answers a real city or market question, and the page is useful on its own |
| Not linked from anywhere a person would browse | Sits in a browsable hierarchy: hub → service → city |
| Fake proof ("100+ Delhi clients") | No proof yet, so the page shows process, scope and pricing ranges, and says so honestly |

### 1c. True content a city page can carry with no local office

| Block | Example (verify every fact; cite the source in `source/`) |
|---|---|
| Market context | City D2C/startup-ecosystem facts from public reports, **cited** (e.g. a NASSCOM or Inc42 report) |
| Local stack | India: Razorpay/Cashfree, Shiprocket/Delhivery, COD/RTO handling, GST invoices, UPI. UAE: Tabby/Tamara, Arabic/RTL, AED, VAT. |
| Compliance | India DPDP Act 2023 (data/consent), TRAI DLT for SMS, WhatsApp template rules. UAE PDPL. UK GDPR. US CAN-SPAM/TCPA for calls and SMS. |
| Working model | Time-zone overlap, meeting mode (video, or an in-person visit only if that is actually offered), language (Hindi/English/Arabic only if actually spoken) |
| Pricing | Ranges in INR/AED/USD/GBP, **only if the owner gives real ranges**. Otherwise show `[needs client input]`. |
| City FAQ | 4–6 questions that differ by city or market (see 3c) |
| Local proof | Leave empty until a real case study exists. Never invent it. |

**Hard rule:** if a service×city pair can't fill **3 of these 7 blocks** with true facts, don't build that page. Rank the service page for the city instead, using an "Areas we serve" list.

### 1d. Google Business Profile for a no-office agency [S3]

| Situation | Eligible? |
|---|---|
| Online-only, remote service | **No**. Eligibility needs a location customers can visit, or a business that travels to customers. |
| Virtual office / co-working mailbox | **No** ("a virtual office… isn't eligible"). Suspension risk. |
| Owner genuinely meets clients in person (e.g. Delhi) | Yes, as a service-area business from the real address, with the address hidden |
| One profile per city with no office | **No** (one profile per real location) |
| Keywords in the business name ("AiPreneurs AI Agency Delhi") | **No** (the name must be the real-world name) |

→ For now: no GBP. Local-pack ranking won't happen. Target **organic and AI answers**, which don't require GBP.

---

## 2. Page architecture

### 2a. URL tree

```
/                                   ← single landing page (Vite+GSAP, in nav)
/services/                          ← HUB: all services, no nav link, footer link
  /services/shopify-development/            ← SERVICE (8 in phase 1)
     /services/shopify-development/delhi/   ← SERVICE×CITY (gated, see 1c)
     /services/shopify-development/mumbai/
  /services/ai-automation/
     /services/ai-automation/bengaluru/
  ...
/markets/                           ← COUNTRY layer (phase 2)
  /markets/uae/  /markets/uk/  /markets/us/
/industries/                        ← phase 2–3: d2c-beauty, d2c-fashion, clinics, coaching…
/compare/                           ← phase 2: "shopify-vs-woocommerce-india", "agency-vs-freelancer"
/answers/                           ← AEO pages: one question per page
  /answers/cost-of-shopify-store-india/
  /answers/whatsapp-business-api-cost-india/
/glossary/                          ← phase 3: rto, roas, mmm, dlt…
/sitemap/                           ← HTML sitemap (human index)
/sitemap.xml  /robots.txt
```

Rules: lowercase, hyphens, no trailing query strings, one canonical per page. The city sits **under** its service, which shows the browsable hierarchy Google's doorway rule asks for.

### 2b. Demand × competition (all **[est]**: no public volume data found [S11])

Validate with Google Keyword Planner (India), Google Trends and the GSC queries from month 1 before phase 2.

| Service | IN demand [est] | Competition [est] | City intent? | Phase |
|---|---|---|---|---|
| Shopify / website development | High | Very high | Yes | 1 |
| Performance marketing (Meta/Google) | High | Very high | Yes | 1 |
| App development | High | Very high | Yes | 1 (service), 2 (city) |
| AI automation / workflow automation | Medium, rising fast | **Medium** (new category) | Some | **1 (best gap)** |
| WhatsApp / chatbot / AI calling agents | Medium, rising | Medium | Low | 1 |
| SEO + AI-search visibility (GEO) | Medium, rising | Medium | Some | 1 |
| Amazon / marketplace ads | Medium | Medium | Low | 1 |
| Klaviyo / email-SMS flows | Low-Med (IN), Med (US/UK) | Low-Med | No | 1 |
| Analytics & attribution dashboards | Low-Med | Low | No | 2 |
| Support ops / helpdesk | Low | Low | No | 2 |
| Video ads / AI content production | Medium | High | Low | 2 |
| AI tools for teams / fractional product-tech | Low | Low | No | 3 (fold into hub) |

### 2c. Phase plan

| Phase | When | Pages | What |
|---|---|---|---|
| **1** | Launch | **22** | 1 hub · 8 services (Phase-1 rows above) · 9 service×city (Shopify, Performance, AI automation × Delhi NCR, Mumbai, Bengaluru: only pairs that pass gate 1c) · 4 answer pages |
| 2 | Day 45–90 | +15–20 | 3 country pages, 4 more services, 4–6 more city pairs (Pune, Hyderabad, Gurugram) chosen **from GSC impressions**, 3 compare pages |
| 3 | Month 4–6 | +20–30 | industries, glossary, more answers. Only pages with a real case study or original data. |
| Never | – | – | 15 services × 20 cities = 300 template pages |

### 2d. Internal linking (out of the nav, still discoverable)

| Mechanism | Detail |
|---|---|
| Footer index on `/` | A small "Services · Areas we serve" link list. Plain `<a href>`, server-rendered, no JS. |
| Hub `/services/` | Links to every service. Each service links to its city children and back up. |
| Breadcrumbs | `Home › Services › Shopify development › Mumbai` on every child page |
| Siblings | A city page links to the same service in 2–3 other cities and to 2 related services in the same city |
| `/sitemap/` (HTML) | Full human index, linked from the footer |
| `sitemap.xml` | All indexable URLs with `lastmod`. Submit to GSC and Bing. |
| Not allowed | Orphan pages that only appear in the XML sitemap. Those are the doorway signature. |

---

## 3. On-page templates

### 3a. Service page `/services/{service}/`

| # | Section | Job |
|---|---|---|
| 1 | H1 + 1-line value prop + **Book a free 30-min call** | Above the fold: say what it is and show the action |
| 2 | "Short answer" box (40–60 words) | The block answer engines quote |
| 3 | Who it's for / not for | Qualifies the visitor |
| 4 | Scope: deliverables table | Concrete and easy to extract |
| 5 | Process: 4–6 steps with timelines (real ones) | Shows how the work runs |
| 6 | Stack/tools we use | Entity signals (Shopify, Klaviyo, n8n, Meta CAPI…) |
| 7 | Pricing model / ranges, or `[needs client input]` | High-intent query |
| 8 | Proof: real case study, or "We're new: here's our first-project offer" | Honest, with no invented proof |
| 9 | FAQ (6–8 Qs) | AEO |
| 10 | City and related-service links + CTA repeat | Hierarchy and conversion |

### 3b. Service×city page `/services/{service}/{city}/`
Same skeleton as 3a, plus these city blocks. **Sections 2, 7 and 9 must be rewritten per city, not templated.**

| Add | Content |
|---|---|
| City intro | Why brands in {city} need this, with cited market context (1c) |
| Local stack & compliance | The 1c blocks that apply |
| How we work with {city} brands | Remote model, time zone, meeting mode. Must be true. |
| City FAQ | See 3c |

### 3c. FAQ written for answer engines

| Rule | Example |
|---|---|
| Phrase the question the way people ask it | "How much does a Shopify store cost in Mumbai?" |
| Put the answer in the first sentence, then the detail | "Most D2C Shopify builds in India fall in ₹X–₹Y [owner's real range]; it depends on…" |
| 40–80 words, self-contained, no "as mentioned above" | Answers get lifted out of context |
| Name entities | Shopify Plus, Razorpay, Shiprocket, DPDP Act |
| No answer without a source | Missing facts → `[needs client input]`, and the gate blocks publish |

### 3d. Title / meta patterns

| Page | Title (≤60 chars) | Meta (≤155) |
|---|---|---|
| Service | `Shopify Development for D2C Brands · The AiPreneurs` | Outcome + scope + "Book a free 30-min call." |
| City | `Shopify Development Agency in Mumbai · The AiPreneurs` | Unique per city. Name a city-specific item (COD/RTO, GST). |
| Answer | `How much does a Shopify store cost in India (2026)?` | The answer in one line |

Don't use "Best…" in titles unless a third party actually said it. That's a facts-law issue, not an SEO one.

### 3e. JSON-LD (2026 status)

| Type | Use? | Notes |
|---|---|---|
| `Organization` (on `/` and in the hub) | **Yes** | name, url, logo, `sameAs` (LinkedIn, YouTube, Clutch, GoodFirms once live), founder (`Person`). Link the sister brand only if the relationship is real (`parentOrganization`/`subOrganization`). |
| `WebSite` | Yes | Site name |
| `Service` | **Yes** on service and city pages | `serviceType`, `provider` → Organization `@id`, `areaServed` → `City`/`Country`. `offers` only with real prices. |
| `ProfessionalService` / `LocalBusiness` | **Caution** | Google's LocalBusiness rich result needs a real `address`. With no office, use `Organization` + `Service.areaServed`. Never fake an address. |
| `FAQPage` | Optional | FAQ rich results ended for all sites in May 2026 [S5 3P]. The markup is still valid and harmless. Keep the **visible** Q&A for AEO. |
| `BreadcrumbList` | **Yes** | Every child page |
| `Review` / `AggregateRating` | **No** | There are no reviews. Self-serving reviews aren't eligible anyway. |
| "AI-specific" schema | No | Google: no special markup is needed for AI features [S2] |

```json
{"@context":"https://schema.org","@graph":[
 {"@type":"Organization","@id":"https://<domain>/#org","name":"The AiPreneurs","url":"https://<domain>/","logo":"https://<domain>/logo.png","sameAs":["<linkedin>","<youtube>"]},
 {"@type":"Service","name":"Shopify development","serviceType":"Shopify store development","provider":{"@id":"https://<domain>/#org"},"areaServed":{"@type":"City","name":"Mumbai","containedInPlace":{"@type":"Country","name":"India"}}},
 {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Services","item":"https://<domain>/services/"},{"@type":"ListItem","position":2,"name":"Shopify development","item":"https://<domain>/services/shopify-development/"},{"@type":"ListItem","position":3,"name":"Mumbai"}]}
]}
```

---

## 4. AEO / GEO: what gets cited

### 4a. Engine by engine

| Engine | Where it retrieves from | What moves it |
|---|---|---|
| Google AI Overviews / AI Mode | The Google index. The page must be indexed and snippet-eligible. "No additional requirements" [S2]. | Normal SEO, text content, internal links, page experience. Counted in GSC as "Web". |
| ChatGPT search | Mostly Bing plus partner providers. 3P studies show high overlap with Bing's top results (one cites 87%) [S6 3P] | **Bing indexing** (Bing WMT, IndexNow), allow `OAI-SearchBot` |
| Perplexity | Its own crawler plus web search. Cites Reddit, Clutch and LinkedIn heavily [S7 3P] | Allow `PerplexityBot`. Directory and community presence. |
| Gemini | Google Search grounding | Same as Google |
| Copilot | Bing | Bing WMT **AI Performance** report (public preview since Feb 2026) [S8] |

### 4b. Signal checklist

| Signal | Do | Status/evidence |
|---|---|---|
| Entity consistency | The same name, one-line description, founder, logo and URL on site, LinkedIn, Clutch, GoodFirms, DesignRush, YouTube, Crunchbase | High value, low cost |
| Crawl access | robots.txt allows Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot. **Check Cloudflare's AI-crawler blocking setting** (it can be on by default for new zones). | Must do |
| Static HTML | All copy in the initial HTML, not injected by JS or GSAP | Must do |
| Short-answer blocks | 40–60-word answer under each H2 question | 3P consensus |
| Original data | One small, honest study per quarter, e.g. "We audited 50 Indian D2C Shopify stores' Core Web Vitals" (public data, real method) | The strongest citation magnet for a new brand |
| Third-party mentions | AI engines cite directories and Reddit more than agency sites for "best agency" queries [S7 3P] | Off-site plan, 4c |
| llms.txt | Optional, 10 minutes, zero expected impact | Google doesn't use it [S2][S9] |
| Freshness | Visible "Updated {date}" and real updates | 3P |

### 4c. 90-day off-site plan

| Days | Action | Done when |
|---|---|---|
| 1–7 | GSC + Bing WMT verified, sitemaps submitted, IndexNow on | Both consoles show URLs discovered |
| 1–14 | Profiles: LinkedIn company page, Clutch, GoodFirms, DesignRush, Sortlist, Crunchbase, YouTube channel. Same NAP-less entity text everywhere. | 7 profiles live, `sameAs` updated |
| 7–30 | Founder posts on LinkedIn 3×/week about real build lessons | 12 posts |
| 15–45 | First 2–3 projects (pilot pricing allowed): ask for **verified** Clutch/GoodFirms reviews | ≥2 real reviews |
| 15–90 | Reddit: answer questions in r/shopify, r/IndianStartups, r/ecommerce, r/n8n as the founder, with disclosure and no link spam | 20 helpful answers |
| 30–60 | Publish original-data study #1. Pitch it to Inc42, YourStory, e27 and newsletters. | 1 study live, ≥3 pitches |
| 30–90 | YouTube: 6 short walkthroughs (e.g. "WhatsApp API setup for D2C"), each embedded on its answer page | 6 videos |
| 45–90 | Partner directories where real: Shopify Partners, Klaviyo partners, Meta/Google partner programmes (only on meeting their criteria) | Listed or applied |
| 60–90 | Cross-link from theaipreneurs.school as a real "sister agency" mention, not bulk pages (site reputation rule) | 1–2 contextual links |
| 90 | Prompt audit: run 30 target prompts in ChatGPT, Perplexity, Gemini and AI Mode, and log any brand mentions | Baseline sheet |

---

## 5. Hosting and rendering

### 5a. Rendering

| Option | Crawlability | CWV | Fit |
|---|---|---|---|
| Vite SPA (current) | Fine for one page. Bad for 50 pages if the content is JS-rendered. | Good | Keep for `/` only |
| **Astro static (SSG)** | Full HTML per URL, sitemap integration, content collections from Markdown/JSON | Best: no JS by default, GSAP island only where needed | **Pick** |
| Next.js SSG/ISR | Excellent | Good, but heavier JS | Overkill, and it ties you to Vercel |
| SSR | Not needed. The content changes rarely. | Adds TTFB | No |

→ Use one Astro project that serves `/services/**`, `/answers/**` etc. The Vite landing page either becomes the Astro `index` page (GSAP still works) or is copied in as a static build. One domain, one deploy.

### 5b. Host

| | Cloudflare (Pages / Workers static) | Vercel | Netlify |
|---|---|---|---|
| India edge | Many Indian PoPs. Blogs report low single-digit-to-15 ms latency to the Mumbai PoP **[3P, unverified]** | Mumbai `bom1` region and PoPs. Static assets are served at the edge [S12]. | Mumbai edge node [3P] |
| Static cost | Free, unlimited bandwidth | Hobby is non-commercial. Commercial use needs Pro ($20/mo). | Free tier with credit/bandwidth limits |
| IndexNow | **Crawler Hints sends IndexNow automatically** | Manual or script | Plugin |
| AI-bot analytics | **AI Crawl Control** shows which AI bots crawled | No | No |
| Risk | The AI-bot blocking default must be turned off for search bots | Hobby ToS for a commercial agency | — |

**Pick: Cloudflare + Astro static.** Reasons: free commercial hosting, strong India edge, built-in IndexNow (Bing → ChatGPT/Copilot) and visibility into AI crawlers. The Vercel equivalent works too if you're already on Pro. Measure real TTFB from Jio/Airtel using WebPageTest Mumbai before deciding.

---

## 6. Measurement

| Tool | Setup | Watch |
|---|---|---|
| GSC | Domain property, sitemap | Impressions per city page (prune pages with 0 impressions after 90 days), queries for phase 2 |
| Bing WMT | Import from GSC, IndexNow | Indexed count, **AI Performance** citations [S8] |
| GA4 channel | GA4 reportedly added a native "AI Assistant" channel in May 2026 [3P S13]. Still add a custom channel group **above Referral**, with this source regex: `(^\|\.)(chatgpt\.com\|chat\.openai\.com\|perplexity\.ai\|gemini\.google\.com\|copilot\.microsoft\.com\|claude\.ai\|meta\.ai)$` | Sessions + conversions by AI source. This is a floor: some AI clicks arrive as Direct. |
| GA4 events | `cta_click` (param: location, page_type), `booking_started`, `booking_completed` (from the Cal.com/Calendly embed postMessage), `whatsapp_click`, `scroll_75` | Mark `booking_completed` as the key event |
| Booking source | Pass `utm_*` and `page_path` into the booking form's hidden fields | Which SEO page booked the call |
| Self-report | Booking form question: "How did you hear about us?" with the options Google / ChatGPT / Perplexity / LinkedIn / Referral | Catches AI influence that the referrer misses |
| AI crawl | Cloudflare AI Crawl Control logs | Is OAI-SearchBot or PerplexityBot fetching pages? |
| Prompt panel | Monthly: 30 fixed prompts × 4 engines | Mentions / citations |

---

## 7. Reusable engine side track: **SEO-PAGES** (drop into WORKFLOW.md)

Runs after stage 1 (facts) and in parallel with design. It ships before or with go-live.

| Stage | Inputs | Output | Quality gate | Done when |
|---|---|---|---|---|
| **S0 Fit** | Brief, `source/` | `seo/fit.md`: markets, services, is local intent real? Does a GBP qualify? | Owner confirms base location and in-person truth | Fit approved |
| **S1 Demand map** | Service and market lists, Keyword Planner/Trends/GSC export (if any) | `seo/demand.csv`: query, page, demand, competition, intent. Estimates labelled `est`. | Every row has a data source or the `est` label | ≤40 candidate pages ranked |
| **S2 Fact budget** | `source/`, public cited sources | `seo/facts/{page}.json`: unique true facts per page, each with a source | **≥3 page-specific facts per city/market page.** Pages that fail are cut. | Each surviving page has a fact budget |
| **S3 Architecture** | S1 + S2 | `seo/sitemap.md`: URL tree, phase tags, link map (parent/children/siblings), footer and HTML-sitemap entries | No orphans. Max 3 clicks from `/`. Phase 1 capped at **~25 pages**. | Owner approves the tree |
| **S4 Templates** | Design tokens, conversion plan | Astro layouts per page type, JSON-LD builders, title/meta rules | Schema validates. No LocalBusiness without an address. No rating schema without real reviews. | Template renders with a sample page |
| **S5 Draft** | Templates + fact budgets | Page content (Markdown/JSON) with short answers, FAQ, CTA | Copywriter cites the fact ID for every claim | All phase-1 pages drafted |
| **S6 Gate: thin / doorway / facts** | Drafts | `seo/gate-report.md` | **Blocks publish if:** (a) body similarity to any sibling is >60% (shingle/Jaccard); (b) <3 page-specific facts; (c) any claim lacks a source ID; (d) it implies an office, team, rating, client count or award that `source/` doesn't hold; (e) it has no primary CTA above the fold; (f) the body is <300 words of unique text; (g) the page isn't reachable via HTML links | 0 blocking issues |
| **S7 Ship & index** | Built pages | Deploy, sitemap.xml, robots.txt (search and AI bots allowed), GSC + Bing submitted, IndexNow ping | Lighthouse SEO ≥95, LCP <2.5 s on mobile (India throttle), all text in initial HTML | URLs show as "Discovered" in both consoles |
| **S8 Off-site** | Entity sheet | Profiles, sameAs, 90-day plan (4c) | The same entity text everywhere. Reviews must be real and verified. | Day-30 checklist done |
| **S9 Measure & prune** | GSC, Bing, GA4, prompt panel | `seo/report-{month}.md` | Pages with 0 impressions at 90 days get improved, merged or `noindex`ed | Phase-2 list chosen from data |

Gate S6 should be a script (`engine/tools/seo-gate.js`) and a fact-checker agent run, not a manual read.

---

## 8. Top 10 sources

| # | Source | Used for |
|---|---|---|
| S1 | Google: Spam policies for web search. https://developers.google.com/search/docs/essentials/spam-policies | Doorway, scaled content, site reputation wording |
| S2 | Google: AI features and your website (updated 2025-12-10). https://developers.google.com/search/docs/appearance/ai-features | No special AI requirements or markup |
| S3 | Google: Guidelines for representing your business on Google. https://support.google.com/business/answer/3038177?hl=en | GBP eligibility, virtual offices |
| S4 | Google: March 2024 core update & new spam policies. https://developers.google.com/search/blog/2024/03/core-update-spam-policies | Origin of the scaled-content and site-reputation policies |
| S5 | Search Engine Journal: Google drops FAQ rich results (2026). https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/ | FAQ rich result end, May 2026 |
| S6 | Parse: Bing rankings drive ChatGPT (cites Seer data). https://www.parse.gl/blog/bing-rankings-chatgpt-visibility | ChatGPT ↔ Bing overlap |
| S7 | Temso: Where AI gets its answers about marketing agencies (Q2 2026). https://www.temso.ai/data/AI-Source-Citation-Patterns-in-Marketing-and-Advertising-Agencies | Clutch/Sortlist/Reddit citation share |
| S8 | Search Influence: Inside Bing's AI Performance report. https://www.searchinfluence.com/blog/bing-ai-performance-report-copilot-citations/ | Bing WMT AI Performance |
| S9 | Search Engine Land: Google says normal SEO works for AI Overviews; llms.txt won't be used. https://searchengineland.com/google-says-normal-seo-works-for-ranking-in-ai-overviews-and-llms-txt-wont-be-used-459422 | llms.txt status |
| S10 | Digital Shift Media: Google June 2026 spam update. https://digitalshiftmedia.com/search-intelligence/google-june-2026-spam-update-home-services/ | 2026 enforcement scope |

Also used: S11 BrightLocal service-area pages https://brightlocal.com/learn/service-area-pages/ · S12 Vercel regions https://vercel.com/docs/regions · S13 GA4 AI channel write-up https://madx.digital/learn/ga4-launches-ai-assistant-channel · Whitespark: ranking in cities with no address https://whitespark.ca/blog/rank-in-cities-with-no-physical-addres

**Caveats:** keyword demand in 2b is estimated, because I found no public volume data. Third-party AI-citation percentages vary by study. Check the Cloudflare AI-crawler default and the GA4 native AI channel in the live dashboards.
