# MotionSites reference library

Source: https://motionsites.ai/ · captured 2026-10-26 · for the Revamp Engine (Vite + vanilla JS + GSAP/ScrollTrigger + Lenis → Shopify sections)

| File | What it is |
|---|---|
| `catalog.json` | 122 templates: slug, URL, category, technique, assets, gated flag, best-fit brands, mobile weight |
| `techniques.md` | The distinct motion techniques, how to build each in our stack, mobile cost, brand fit |
| `backgrounds-showcase.json` | 10 AI background-loop MP4 URLs that the public /backgrounds page shows |
| `posters/` | 16 small JPG posters (900 px) for the templates reviewed by eye. Internal reference only, don't publish them |

## 1. What the site is

| Item | Finding |
|---|---|
| Product | Paid library of **text prompts** for AI site builders (Lovable, Bolt, Cursor, Claude, v0). Each prompt describes one hero, section or landing page in detail. |
| Owner | Viktor Odainyi (sole trader), aka "viktoroddy" |
| Stack | TanStack Start (SSR React) built on Lovable; Supabase backend (`prompts`, `featured_prompts`, `motion_videos` tables; `get-prompt` edge function) |
| Visual engine | Mostly **pre-rendered AI video** (Higgsfield `hf_*` files on CloudFront `d8j0ntlcm91z4.cloudfront.net`, some on Mux HLS) set full-bleed behind HTML. CSS/JS handles only the overlay and the loop fade. |
| Other sections | `/backgrounds` (AI video backgrounds library, paid), `/gradients`, `/sections`, `/apps`, `/3d-websites`, `/restyle`, `/mcp` (MotionSites MCP for paid users), `/academy` |
| Pricing | 3 months $129 (3 copies/day), yearly $279, lifetime $399 (was $759), prompt packs of 2, 5 or 10 from $49 |

### How a template is structured
```
?prompt=<slug>  → opens a modal over the gallery
 ├─ preview  : /assets/<name>-preview-<hash>.gif (or Mux animated.webp)   ← public
 ├─ poster   : /assets/<name>-poster-<hash>.png (or Mux thumbnail.webp)   ← public
 ├─ prompt   : supabase get-prompt(prompt_id) → prompt_text + sections[]  ← login + plan (free ones: rate-limited)
 └─ extras   : asset_download_url, Bolt link, Google AI Studio link       ← some public links, assets gated
Prompt text = full build spec: video URL, crop offset, rAF fade-loop rules, liquid-glass CSS, Tailwind layout, fonts, copy
```
The Asme teardown shows what a prompt contains (verbatim copy, captured earlier by Sarthak):
`/Users/sarthakdhama/Desktop/PM-workspace/01_Projects/AiPreneurs-School/Website/theme-playground/motionsites-asme-hero-analysis.md`

### How this catalog was built (and its limits)
| Source | Used? | Notes |
|---|---|---|
| robots.txt | yes | `Allow: /` for all agents |
| sitemap.xml | yes | 16 pages only; no per-template URLs |
| Public JS bundle `assets/prompts-*.js` | yes | Static list of **122 templates** (id, title, category, free flag, preview/poster URLs) |
| Supabase `prompts` table (holds templates added after that list) | **no** | Direct API querying was blocked as access circumvention, so DB-only additions are **not listed**. The live gallery likely has more than 122. |
| `get-prompt` edge function (prompt text) | **no** | Login + plan required, so no prompt text was captured |
| Poster images | 16 sampled | Terms ban bulk automated access, so only a curated sample (brand-relevant ones) was fetched and viewed |
| Videos | none downloaded | URLs are recorded where public (Asme, 10 background showcase loops, 2 Mux streams) |

## 2. Licence and terms: what we can reuse
Source: https://motionsites.ai/terms (updated 2026-09-30)

| Question | Answer |
|---|---|
| Can we reuse their **prompts** to build our own sites? | **Only with a paid plan.** Licensees may "copy prompt text and source code into your own projects, modify them… publish or sell the websites" they build. We have no plan, so we hold no licence to any prompt text. |
| Can we reuse prompt text to **generate our own videos**? | The terms cover text and source code used in your own projects. A licensee can use the techniques. The prompts themselves cannot be redistributed. |
| Can we **put their videos** (CloudFront/Mux files) in client previews? | **No.** "The prompt library, text, video backgrounds, design… is owned by MotionSites AI." Only the in-project use above is licensed, and only for paying users. Hot-linking their CDN in a client preview is not licensed. |
| Can we republish or redistribute the prompt library? | **No.** "Don't resell, redistribute, or share the prompt text… Don't republish the prompt library or its content anywhere on the web." |
| Scraping | **Banned.** "Don't scrape, automate bulk access, or try to bypass paywalls." This catalog only uses the public bundle and a small sample of posters. Don't extend it with crawlers. |
| What is free to take | **Ideas and techniques** (layout patterns, fade-loop logic, glass CSS approach, art direction). Techniques are not copyrightable. Rebuild them in our own code with **our own AI-generated video**. |

**Verdict:** use MotionSites as a mood and technique reference only. Every client preview gets **its own generated loop** (Higgsfield, Kling, Runway, Veo) from **our own prompt**, plus our own overlay code. Don't ship their videos, posters or prompt text. If we ever want their exact prompts, buy a plan; even then they may not be redistributed.

## 3. Templates by category
Access: `free` = free-tier prompt (copied through the site UI with a daily limit) · `paid` = needs a plan or pack credit. "(inferred)" = technique not verified by eye.

### Hero Section (35)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [EMBER.dsgn](https://motionsites.ai/?prompt=ember-dsgn-hero) | paid | ai-video-loop (Mux HLS) | agency, design studio, premium product | local |
| [Aetheris Voyage](https://motionsites.ai/?prompt=aetheris-voyage-hero) | free | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [Digital Epoch](https://motionsites.ai/?prompt=digital-epoch-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [RIVR](https://motionsites.ai/?prompt=rivr-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Shamoni](https://motionsites.ai/?prompt=shamoni-hero) | paid | ai-video-loop | pet, kids, playful D2C | local |
| [Impressive Hero](https://motionsites.ai/?prompt=impressive-hero) | paid | ai-video-loop (inferred) | agency, portfolio, creative studio | url |
| [Slam Dunk](https://motionsites.ai/?prompt=slam-dunk-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Nexus IT Solutions](https://motionsites.ai/?prompt=nexus-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Bloom AI](https://motionsites.ai/?prompt=bloom-ai-hero) | free | ai-video-loop | tech, ai, wellness (green palette) | local |
| [Taskly](https://motionsites.ai/?prompt=taskly-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Railroad.ai](https://motionsites.ai/?prompt=railroad-ai-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [ClubX Investors](https://motionsites.ai/?prompt=clubx-hero) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |
| [EVR Ventures](https://motionsites.ai/?prompt=evr-ventures-hero) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Automation Machines](https://motionsites.ai/?prompt=automation-machines-hero) | paid | ai-video-loop (inferred) | automotive, logistics | url |
| [Power AI](https://motionsites.ai/?prompt=power-ai-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Luminex](https://motionsites.ai/?prompt=luminex-hero) | free | ai-video-loop | tech, saas, fintech | local |
| [Aethera Studio](https://motionsites.ai/?prompt=aethera-hero) | free | ai-video-loop | wellness, beauty, lifestyle | local |
| [Asme](https://motionsites.ai/?prompt=asme-hero) | free | ai-video-loop | tech, education, wellness | local |
| [Transform Data](https://motionsites.ai/?prompt=transform-data-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [WISA Space](https://motionsites.ai/?prompt=wisa-space-hero) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [Dot](https://motionsites.ai/?prompt=dot-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Duolingo Styleguide](https://motionsites.ai/?prompt=duolingo-styleguide-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [xPortfolio Hero](https://motionsites.ai/?prompt=xportfolio-hero) | paid | ai-video-loop (inferred) | agency, portfolio, creative studio | url |
| [DesignPro Academy](https://motionsites.ai/?prompt=designpro-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Prioritize](https://motionsites.ai/?prompt=prioritize-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Stellar AI](https://motionsites.ai/?prompt=stellar-ai-hero) | free | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [Sync AI](https://motionsites.ai/?prompt=stellar-ai-v2-hero) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [VertexAI Hero](https://motionsites.ai/?prompt=vertex-ai-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [VEX Ventures](https://motionsites.ai/?prompt=vex-ventures-hero) | free | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Portal](https://motionsites.ai/?prompt=portal-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Nexar](https://motionsites.ai/?prompt=nexar-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [EcoVolta](https://motionsites.ai/?prompt=ecovolta-hero) | paid | ai-video-loop (inferred) | wellness, beauty, lifestyle | url |
| [EcoVolta V2](https://motionsites.ai/?prompt=ecovolta-v2-hero) | paid | ai-video-loop (inferred) | wellness, beauty, lifestyle | url |
| [Sentinel AI](https://motionsites.ai/?prompt=sentinel-ai-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Crypto Wealth](https://motionsites.ai/?prompt=crypto-wealth-hero) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |

### Landing Page (29)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [RIVR DeFi](https://motionsites.ai/?prompt=rivr-defi-landing) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Zenith Realty](https://motionsites.ai/?prompt=zenith-realty-landing) | paid | css | real estate, architecture, interiors | local |
| [NOVA Space Systems](https://motionsites.ai/?prompt=nova-space-landing) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [AKOR Security](https://motionsites.ai/?prompt=akor-security-landing) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [SkyElite Private Jets](https://motionsites.ai/?prompt=skyelite-hero) | free | ai-video-loop | luxury travel, automotive, premium services | local |
| Weblex Dark Hero (id 11) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| Space Voyage (id 20) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [USD Halo](https://motionsites.ai/?prompt=halo-usd-landing) | free | ai-video-loop (inferred) | fintech, web3, investment | - |
| [CodeNest Coding Platform](https://motionsites.ai/?prompt=codenest-hero) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [Veloce Finance](https://motionsites.ai/?prompt=veloce-finance-landing) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Liquid Glass Agency](https://motionsites.ai/?prompt=liquid-glass-agency) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Guardnet](https://motionsites.ai/?prompt=guardnet-landing) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [NeoVision](https://motionsites.ai/?prompt=neovision-landing) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Orbis NFT](https://motionsites.ai/?prompt=orbis-nft-landing) | free | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Mindloop Landing](https://motionsites.ai/?prompt=mindloop-landing) | free | ai-video-loop (inferred) | tech, saas, general | url |
| [AI Designer Agency](https://motionsites.ai/?prompt=ai-designer-agency) | paid | ai-video-loop (inferred) | agency, portfolio, creative studio | url |
| [Prisma Creative Studio](https://motionsites.ai/?prompt=prisma-landing) | free | ai-video-loop | creative studio, film, agency | local |
| [E-commerce Website](https://motionsites.ai/?prompt=ecommerce-website-landing) | paid | css | beauty, skincare, wellness | local |
| [AI Designer Portfolio](https://motionsites.ai/?prompt=vortex-studio-hero) | free | ai-video-loop (inferred) | agency, portfolio, creative studio | url |
| [Acreage Farming](https://motionsites.ai/?prompt=acreage-farming-hero) | paid | ai-video-loop (inferred) | real estate, agri/food, sustainability | url |
| [Nike Premium Landing](https://motionsites.ai/?prompt=nike-premium-landing) | paid | ai-video-loop | footwear, fashion, sportswear | local |
| [NexaCore](https://motionsites.ai/?prompt=nexacore-hero) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Urban Jungle](https://motionsites.ai/?prompt=urban-jungle-hero) | paid | ai-video-loop (inferred) | real estate, agri/food, sustainability | - |
| [Yacht Club](https://motionsites.ai/?prompt=yacht-club-hero) | paid | ai-video-loop | luxury travel, hospitality, sport | local |
| [Innovation](https://motionsites.ai/?prompt=innovation-landing) | free | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [Focus AI](https://motionsites.ai/?prompt=focus-ai-landing) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Vitara](https://motionsites.ai/?prompt=vitara-hero) | paid | particle-grain-transition | health, wellness, clinic | local |
| [FlowMate](https://motionsites.ai/?prompt=flowmate-landing) | paid | ai-video-loop (inferred) | tech, saas, general | url |
| [Cinematic Landing Page](https://motionsites.ai/?prompt=cinematic-landing-page) | paid | ai-video-loop (Mux HLS) | food & drink, bakery, hospitality | local |

### SaaS (22)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Bionova Biotech](https://motionsites.ai/?prompt=bionova-hero) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [Finlytic AI Agent](https://motionsites.ai/?prompt=finlytic-hero) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Price Calculator](https://motionsites.ai/?prompt=price-calculator) | free | interactive UI (JS) | any (supporting section) | url |
| Taskora SaaS Hero (id 2) | paid | ai-video-loop (inferred) | tech, saas | url |
| ClearInvoice SaaS Hero (id 3) | paid | ai-video-loop (inferred) | tech, saas | url |
| Datacore SaaS Hero (id 4) | paid | ai-video-loop (inferred) | tech, saas | - |
| Synapse Dark Hero (id 7) | paid | ai-video-loop (inferred) | tech, saas | url |
| [Securify Data Security](https://motionsites.ai/?prompt=securify-hero) | free | ai-video-loop (inferred) | tech, saas | url |
| HR SaaS Hero (id 16) | paid | ai-video-loop (inferred) | tech, saas | url |
| [Apex SaaS](https://motionsites.ai/?prompt=apex-saas-hero) | paid | ai-video-loop (inferred) | tech, saas | url |
| [Datacore Booking](https://motionsites.ai/?prompt=datacore-booking-hero) | free | ai-video-loop (inferred) | tech, saas | url |
| [Convix Software](https://motionsites.ai/?prompt=convix-software-hero) | free | ai-video-loop (inferred) | tech, saas | url |
| [Slate](https://motionsites.ai/?prompt=slate-hero) | paid | ai-video-loop (inferred) | tech, saas | url |
| [CoderCrest](https://motionsites.ai/?prompt=codercrest-hero) | paid | ai-video-loop (inferred) | tech, saas | url |
| [Digitwist AI Builder](https://motionsites.ai/?prompt=digitwist-hero) | free | ai-video-loop (inferred) | tech, saas | url |
| [Grow AI Talent Platform](https://motionsites.ai/?prompt=grow-ai-hero) | paid | ai-video-loop (inferred) | tech, saas | url |
| [Planet Orbit](https://motionsites.ai/?prompt=planet-orbit-hero) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| [Neuralyn](https://motionsites.ai/?prompt=neuralyn-hero) | free | ai-video-loop (inferred) | tech, saas | url |
| [Nexora Automation](https://motionsites.ai/?prompt=nexora-hero) | free | ai-video-loop (inferred) | tech, saas | url |
| [Nickel Payments](https://motionsites.ai/?prompt=nickel-hero) | paid | ai-video-loop (inferred) | fintech, web3, investment | url |
| [Mindloop](https://motionsites.ai/?prompt=mindloop-hero) | paid | ai-video-loop (inferred) | tech, saas | url |
| [Terra Geo Map](https://motionsites.ai/?prompt=terra-hero) | paid | ai-video-loop (inferred) | wellness, beauty, lifestyle | url |

### Footer Section (5)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Lumina](https://motionsites.ai/?prompt=lumina-footer) | free | ai-video-loop | wellness, beauty, lifestyle | local |
| [HAUL!](https://motionsites.ai/?prompt=haul-footer) | free | section component (video bg or CSS; inferred) | any (supporting section) | url |
| [Vize Footer](https://motionsites.ai/?prompt=vize-footer) | free | section component (video bg or CSS; inferred) | any (supporting section) | url |
| [Zenith Footer](https://motionsites.ai/?prompt=zenith-footer) | paid | section component (video bg or CSS; inferred) | any (supporting section) | url |
| [Kresna Footer](https://motionsites.ai/?prompt=kresna-footer) | free | section component (video bg or CSS; inferred) | any (supporting section) | url |

### Agency (5)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Orbit Engineers](https://motionsites.ai/?prompt=orbit-engineers) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |
| Glassmorphism Agency Hero (id 5) | paid | ai-video-loop (inferred) | agency, creative studio | url |
| Logoisum Video Agency Hero (id 14) | paid | ai-video-loop (inferred) | agency, creative studio | url |
| Buzzentic Agency (id 21) | paid | ai-video-loop (inferred) | agency, creative studio | url |
| [Velorah](https://motionsites.ai/?prompt=velorah-hero) | free | ai-video-loop | education, wellness, creator | local |

### Portfolio (5)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| Bold Portfolio Hero (id 6) | paid | ai-video-loop (inferred) | portfolio, creative | url |
| Dark Portfolio Hero (id 15) | paid | ai-video-loop (inferred) | portfolio, creative | url |
| Viktor Portfolio (id 19) | paid | ai-video-loop (inferred) | portfolio, creative | url |
| [3D Portfolio](https://motionsites.ai/?prompt=3d-jack-portfolio-hero) | free | ai-video-loop (inferred) | agency, portfolio, creative studio | - |
| [Portfolio Cosmic](https://motionsites.ai/?prompt=portfolio-cosmic-hero) | free | ai-video-loop (inferred) | agency, portfolio, creative studio | url |

### Features Section (4)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Glow Features](https://motionsites.ai/?prompt=glow-features) | free | section component (video bg or CSS; inferred) | any (supporting section) | url |
| [Nexora Features](https://motionsites.ai/?prompt=nexora-features) | paid | section component (video bg or CSS; inferred) | any (supporting section) | url |
| [Keep Ahead Features](https://motionsites.ai/?prompt=keep-ahead-features) | paid | section component (video bg or CSS; inferred) | any (supporting section) | url |
| [Benefits Features](https://motionsites.ai/?prompt=benefits-features) | paid | section component (video bg or CSS; inferred) | any (supporting section) | url |

### Social Media (3)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Digital Reality](https://motionsites.ai/?prompt=digital-reality-hero) | paid | static/animated social graphics | social content | url |
| [Velorah Focus](https://motionsites.ai/?prompt=velorah-focus-hero) | free | static/animated social graphics | wellness, beauty, lifestyle | url |
| [Social Media Posts](https://motionsites.ai/?prompt=social-media-posts-hero) | paid | static/animated social graphics | fashion, footwear, D2C | url |

### Presentation (2)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Investor Deck](https://motionsites.ai/?prompt=deck-investor) | paid | slide deck layout | pitch decks (not a site section) | url |
| [Pro AI Deck](https://motionsites.ai/?prompt=pro-ai-deck) | paid | slide deck layout | pitch decks (not a site section) | url |

### Automotive (2)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| New Era Automotive Hero (id 8) | paid | ai-video-loop (inferred) | automotive | url |
| Targo Logistics Hero (id 12) | paid | ai-video-loop (inferred) | automotive | url |

### Web3 (2)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| Web3 EOS Hero (id 9) | paid | ai-video-loop (inferred) | web3, fintech | url |
| [Orbit Web3](https://motionsites.ai/?prompt=orbit-web3-hero) | paid | ai-video-loop (inferred) | luxury travel, tech, premium lifestyle | url |

### Pricing (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [What Package Fits You](https://motionsites.ai/?prompt=package-fits-pricing) | paid | section component (video bg or CSS; inferred) | any (supporting section) | url |

### CTA Section (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Community CTA](https://motionsites.ai/?prompt=community-cta) | paid | section component (video bg or CSS; inferred) | any (supporting section) | url |

### Fintech (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| Wealth Video Hero (id 0) | paid | ai-video-loop (inferred) | fintech | url |

### Creative (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| New Era Bold Hero (id 1) | paid | ai-video-loop (inferred) | creative, fashion editorial | url |

### AI / SaaS (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| AI Automation Hero (id 10) | paid | ai-video-loop (inferred) | tech, ai | url |

### Creative / 3D (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| Framelix 3D Studios (id 13) | paid | ai-video-loop (inferred) | creative, product | url |

### Animation (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| Loader Animation (id 18) | paid | ai-video-loop (inferred) | any (loader) | - |

### Email Marketing (1)

| Template | Access | Technique | Best fit | Poster |
|---|---|---|---|---|
| [Email Marketing](https://motionsites.ai/?prompt=design-rocket-email-hero) | free | email template | email | url |

### Shortlist for our brand types (from the 16 reviewed posters)
| Brand type | Look at | Why |
|---|---|---|
| Jewellery / luxury | `ember-dsgn-hero`, `yacht-club-hero`, `aethera-hero` | Molten-glass macro, cinematic italic serif display, airy luxury whitespace |
| Fashion / footwear / lingerie | `nike-premium-landing`, `prisma-landing`, `lumina-footer` | Floating product on a textured set, giant wordmark, dreamy figure scene |
| Beauty / wellness | `aethera-hero`, `velorah-hero`, `ecommerce-website-landing`, `vitara-hero` | Two-tone serif headline system, soft nature loops, D2C product grid |
| Food & drink | `cinematic-landing-page`, `shamoni-hero` | Steam and food-styling loop, giant bottom serif headline |
| Tech / SaaS | `asme-hero`, `luminex-hero`, `bloom-ai-hero` | Particle orbit, light ribbons, glass bento cards |

## 4. How to reproduce in our stack: the video-loop hero recipe

```
1 Prompt (ours) ─► 2 AI video (5–8 s, locked camera) ─► 3 ffmpeg: trim, loop-check, encode
        ─► 4 poster frame (peak frame, AVIF/WebP) ─► 5 overlay HTML ─► 6 seam fade JS ─► 7 fallbacks
```

| Step | Rule |
|---|---|
| 1. Prompt | Subject still, only the environment moves (particles, light, fabric, water, steam). Say "locked camera, no zoom, no pan, seamless loop". Use the brand's real product or model image as the start frame (image-to-video). |
| 2. Generate | Higgsfield, Kling, Runway or Veo. Make 4–6 candidates and pick the one whose first and last frames match best. |
| 3. Encode | Desktop: 1080p H.264 at about 2–3 Mbps, ≤ 4 MB. Mobile: 720p (portrait crop if possible) at about 1 Mbps, **≤ 1.5 MB**. `-an -movflags +faststart`. Add a WebM/AV1 alternate if the CDN allows. |
| 4. Poster | Export the "money frame" as AVIF/WebP (≤ 120 KB). It is the **LCP element**: `<img fetchpriority="high">` or the video `poster`. |
| 5. Overlay | Nav + headline + CTA in real HTML (SEO, a11y, Shopify settings). Scrim gradient for contrast. `object-fit: cover` plus a `translateY` crop to keep the subject in frame. |
| 6. Seam | Fade the video out 0.5 s before `duration`, reset, then fade in (rAF, resumes from current opacity). Covers imperfect loops. |
| 7. Fallbacks | `prefers-reduced-motion` or Save-Data on: poster only, no video download. Pause when off-screen (IntersectionObserver). Load the video **after** first paint (`preload="none"`, set `src` on idle). |
| LCP impact | Done right, LCP = poster image (fast). Done wrong (autoplay MP4 as the first paint, no poster), LCP waits for video decode and mobile score drops 20–40 points. |
| Shopify port | Section settings: `video` (Shopify-hosted), `image_picker` poster, headline, CTA. The same JS lives in `assets/video-hero.js`. |

### Snippet (vanilla, ~40 lines)
```html
<section class="vh" data-video-hero>
  <img class="vh__poster" src="/hero-poster.avif" alt="" fetchpriority="high" width="1920" height="1080">
  <video class="vh__video" muted playsinline preload="none"
         data-src-desktop="/hero-1080.mp4" data-src-mobile="/hero-720.mp4"></video>
  <div class="vh__scrim"></div>
  <div class="vh__content"><h1>Built to last</h1><a class="btn" href="/collections/all">Shop now</a></div>
</section>
<style>
.vh{position:relative;min-height:100svh;overflow:hidden;background:#000}
.vh__poster,.vh__video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vh__video{opacity:0}
.vh__scrim{position:absolute;inset:0;background:linear-gradient(to bottom,rgb(0 0 0/.35),transparent 40%,rgb(0 0 0/.45))}
.vh__content{position:relative;z-index:1;display:grid;place-items:center;min-height:100svh;color:#fff;text-align:center}
@media (prefers-reduced-motion:reduce){.vh__video{display:none}}
</style>
<script type="module">
const root = document.querySelector('[data-video-hero]');
const v = root.querySelector('video');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
if (!reduce) {
  let raf, out = false;
  const fade = (to, ms = 500) => { cancelAnimationFrame(raf);
    const from = +getComputedStyle(v).opacity, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / ms); v.style.opacity = from + (to - from) * p; if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); };
  const start = () => { v.src = innerWidth < 768 ? v.dataset.srcMobile : v.dataset.srcDesktop; v.play().catch(() => {}); };
  v.addEventListener('playing', () => fade(1), { once: true });
  v.addEventListener('timeupdate', () => { if (!out && v.duration && v.currentTime > v.duration - 0.55) { out = true; fade(0); } });
  v.addEventListener('ended', () => { setTimeout(() => { v.currentTime = 0; v.play(); out = false; fade(1); }, 100); });
  new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause()).observe(root);
  ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(start);
}
</script>
```
GSAP option: replace `fade()` with `gsap.to(v,{opacity:1,duration:.5,overwrite:true})`, and add a ScrollTrigger scrub (`scale:1.08, yPercent:8`) on the video plus a fade-up stagger on the headline.
