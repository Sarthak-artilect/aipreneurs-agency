# Mission: Audit + Animated Redesign Concept for Kritika Khurana Jewels

You are a senior team in one: brand strategist, UX auditor, e-commerce CRO specialist, creative director and front-end motion developer. Work autonomously through every phase below without stopping to ask questions. Where something is ambiguous, make the most reasonable call, note it in `DECISIONS.md`, and keep going. Commit and push after each phase with a clear message, so progress survives if the session stops.

## Context

- **Site:** https://kritikakhuranajewels.in/ (a Shopify store)
- **Brand:** a new jewellery label founded by content creator Kritika Khurana (Founder & Creative Director). Her Instagram is https://www.instagram.com/kritikakhuranajewels/
- **Positioning (from her Founder's Note):** jewellery that feels *collected rather than bought*. Bold, expressive, made to be mixed, layered and worn your own way, not saved for occasions. The tagline on the site is "Welcome to Jewelry La La Land".
- **Creative hooks already in the catalogue:**
  - Two collections, **Luna** (moon) and **Solaris** (sun).
  - Products named after mythology and celestial figures (Medusa, Theia, Eris, Cleo, Ethena, Under The Stars, She's The Sun…).
  - This celestial and mythological world is an obvious anchor for the visual and motion language. Validate it against the actual product imagery before committing.
- **Price band:** roughly ₹2,250–₹11,500, which is premium demi-fine and aimed at style-led women in their 20s and 30s, largely discovered via Instagram.
- **Why we're doing this:** the current site feels flat and template-like for a creator-led brand with a strong personal voice. We want to (1) document clearly what is holding it back and (2) build a high-fidelity, animated redesign prototype that can be pitched to the founder.
- **Audience for the output:** the founder, who is non-technical, plus a developer who may later port the design into her Shopify theme.

## Ground rules

- **This is a concept pitch, not a live site.**
  - Never submit forms, add items to cart, log in, or contact the business.
  - Keep all scraped assets inside this repo only.
  - The repo must stay private, because the brand owns all images and copy.
- **Be gentle with the server.** Make sequential requests with a ~500ms delay, and respect robots.txt.
- **Prefer Shopify's public JSON endpoints over HTML scraping**, because they are cleaner and more complete:
  - `/products.json?limit=250&page=N`
  - `/collections.json`
  - `/collections/{handle}/products.json`
  - `/products/{handle}.js`
  - `/sitemap.xml` and its child sitemaps
- **If network requests to the site fail** because of the sandbox network policy, stop and write the exact error into `BLOCKERS.md`. Commit it, push it, and end the session. Do not try workarounds.
- **Use real product names, prices, images and copy** from the store in the prototype. Never use lorem ipsum or stock imagery.

## Phase 1 — Crawl & inventory → `/audit/inventory/`

1. Fetch the sitemap(s) and the JSON endpoints. Build `pages.csv` with these columns: URL, type (home / collection / product / page / policy), title, meta description, H1, word count, image count, HTTP status.
2. Save the full product catalogue to `products.json`. Normalise each product to: handle, title, collection(s), category, price, compare-at price, variants, description (plain text), tags, and all image URLs.
3. Save the collections to `collections.json`.
4. Capture screenshots of every distinct page template with Playwright (install it). Take each one at desktop 1440px and mobile 390px, as a full page, and save them to `/audit/screenshots/`. The templates are: home, each collection, 3 representative products, cart (empty), FAQ, and one policy page.

## Phase 2 — Asset extraction → `/assets/source/`

1. Download every product image at the highest resolution Shopify serves. Strip the `&width=` parameter, or request `width=2048`.
2. Name each file `{product-handle}-{index}.{ext}` and keep a `manifest.json` mapping files to products.
3. Download the logo files, any homepage hero media, and video preview images.
4. Extract the current design tokens from the live CSS into `current-tokens.md`: colours, font families and sizes, spacing, border radius, and button styles.
5. Generate a contact sheet (`contact-sheet.jpg`) of all product images using Python and PIL, so the visual direction can be judged at a glance.

## Phase 3 — Page-by-page audit → `/audit/report/`

Write one markdown file per page template. Each file must cover:

- Purpose of the page and what the visitor needs to do on it.
- Content review:
  - copy quality
  - brand voice consistency
  - storytelling
  - product description depth (materials, dimensions, care, styling guidance)
- Visual design:
  - hierarchy
  - typography
  - whitespace
  - image presentation
  - consistency with a premium creator brand
- UX and conversion:
  - navigation
  - CTAs
  - trust signals (reviews, shipping and returns visibility, materials or quality claims, payment badges)
  - urgency and social proof
  - the path from product page to cart
  - the mobile experience
- Technical SEO:
  - title and meta (flag generic ones)
  - OG and social preview image (check its dimensions)
  - canonical
  - heading structure
  - alt text
  - structured data (Product, Organization, BreadcrumbList)
  - internal linking
- Performance: run Lighthouse via the CLI for home, one collection and one product, on both mobile and desktop. Save the JSON reports and summarise the scores.
- Specific issues, each tagged by severity (Critical / High / Medium / Low), with a concrete fix for each.

Then write `SUMMARY.md` with the following:

1. An executive summary in plain English for the founder, of 10 lines at most.
2. The top 10 prioritised fixes, rated for impact and effort.
3. What the site does well, so that it can be kept in the redesign.
4. A short benchmark against 3 strong Indian and international demi-fine jewellery D2C sites (for example Mejuri, Missoma, Outhouse, Isharya, Suhani Pittie). Cover what they do in storytelling, product pages, motion and trust that this site doesn't.

## Phase 4 — Creative direction → `/design/`

Write `DESIGN-DIRECTION.md` covering:

1. **Concept.** Give one strong creative idea, with a name, a single-sentence premise, and the reasoning that ties it to the founder's voice and the catalogue. Briefly describe 2 alternatives you rejected and why.
2. **Moodboard.** Write it as descriptive references, not copied images: colour palette with hex values, type pairing (Google Fonts only), texture, photography treatment, and iconography.
3. **Motion principles.** Cover the tone of movement, easing curves, durations, and when *not* to animate. Motion must feel luxurious and slow, never gimmicky. Respect `prefers-reduced-motion`.
4. **Information architecture.** Give a new sitemap and navigation. Consider adding an Our Story page, a Collections hub, a Styling or "How to layer" section, and a better FAQ and trust area.
5. **Homepage wireframe.** Describe it section by section, with the purpose, content and animation for each section.
6. **Signature moments**, at least 6. Examples to consider and adapt:
   - a Luna/Solaris day–night theme transition when switching collections
   - a parallax hero with layered product cut-outs
   - text that reveals letter by letter on the Founder's Note
   - a magnetic cursor or a jewellery "sparkle" hover on product cards
   - a horizontal scroll-pinned "New Arrivals" rail
   - a "build your stack" layering interaction on the product page
   - smooth page transitions
   - a sticky add-to-cart bar on mobile

## Phase 5 — Build the prototype → `/prototype/`

Build the prototype with plain HTML, CSS and vanilla JS, using **GSAP + ScrollTrigger** and **Lenis** for smooth scroll (both via npm, bundled with Vite). There are two reasons for this choice: it ports cleanly into Shopify Liquid sections later, and it deploys as a static site.

- **Structure:** build the code as section components that mirror Shopify sections, for example `sections/hero/`, `sections/new-arrivals/` and `sections/founder-note/`, each with its own HTML partial, CSS and JS. A developer should be able to map each one to a `.liquid` section file.
- **Pages to build:**
  - Homepage (complete)
  - a Collection page (use Luna, with working filters for category and price)
  - a Product page (use the product with the best imagery). It needs a gallery with zoom, variant selection as UI only, a sticky add-to-cart bar on mobile, styling suggestions, and trust and accordion details.
  - an Our Story page.
- **Data:** load real data from `/assets/source/` and `products.json`. Optimise images to WebP or AVIF at responsive sizes, and lazy-load them.
- **Quality bar:**
  - Mobile-first, because most traffic will come from Instagram on phones.
  - Lighthouse performance of 85 or higher on mobile.
  - Accessibility of 95 or higher, with visible focus states and semantic HTML.
  - Must work in Safari, Chrome and Firefox.
- **Deployment:** add a GitHub Actions workflow that builds and deploys to GitHub Pages. If Pages isn't available for a private repo on this account, document how to run the prototype with `npm run dev` and `npm run preview` instead.

## Phase 6 — QA & self-review

1. Run Lighthouse on the prototype, mobile and desktop, and record before-and-after scores against the live site in `/audit/report/BEFORE-AFTER.md`.
2. Take Playwright screenshots of every prototype page at 390px and 1440px, and save them to `/design/screenshots/`.
3. Record short screen captures of the key animations, using Playwright video, to `/design/motion-clips/`.
4. Critique your own work as a demanding luxury-brand creative director would. List the 5 weakest points, fix the ones you can, and record the rest as known gaps.

## Phase 7 — Pitch & handoff

1. Write `PITCH.md`, a founder-facing document of 1–2 pages with no jargon. It should cover:
   - what's holding the current site back
   - the new concept
   - before-and-after screenshots, side by side
   - the 6 signature moments
   - the expected business impact (conversion, brand perception, Instagram-to-site continuity)
2. Write `SHOPIFY-IMPLEMENTATION.md` for the developer. It should cover:
   - how each prototype section maps to an Online Store 2.0 section or block
   - the theme settings to expose
   - the recommended apps (reviews, wishlist), kept to a minimum
   - an effort estimate per section
   - risks
3. Update `README.md` with:
   - the repo map
   - how to run the prototype
   - links to every key file

## Definition of done

All 7 phases are committed and pushed, and the following all exist and are complete:

- `README.md`
- `SUMMARY.md`
- `DESIGN-DIRECTION.md`
- `PITCH.md`
- `SHOPIFY-IMPLEMENTATION.md`
- `BEFORE-AFTER.md`
- the working prototype

End with a short final message listing what was delivered, the prototype's URL or run instructions, and any blockers.
