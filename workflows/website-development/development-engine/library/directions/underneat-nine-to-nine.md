# Underneat — Design Direction: **Nine to Nine**

> Status: approved, 2026-10-26 (Sarthak). Every agent building this site reads this file first. It is locked once the owner approves it.
>
> **Owner decisions (2026-10-26):**
> 1. Concept **Nine to Nine** approved, including the cream → cocoa shift on scroll.
> 2. Founder band: **yes**, verbatim founder text plus the `[Founder photo — needs client input]` slot (home §5 row 9).
> 3. Fit finder: **size first**. Show the recommended size with no phone/WhatsApp gate; any phone opt-in comes after the result and is optional.
> Facts come only from `../source/`. Research: `/research/lingerie-shapewear-references.md` (patterns cited as R#). Audit: `../audit/report/` (issues cited as H-, C-, P-).

## 1. Concept

**Nine to Nine.** The site follows an Indian woman's day: it opens in warm morning cream on the everyday pieces that have to survive heat, a commute and a ten-hour workday, and moves into evening cocoa for the bodysuits, saree shapewear and dresses she wears for the plan after. Throughout, the question is "what do you need it to do?", not "what is it?".

**Why it fits this brand, from evidence.**
- **The brand's own line.** "From outfit-friendly designs to sweat-proof perforation, we're thinking of your 9 AM commute and your 9 PM plan" (`content/pages__about-us.md`). The concept is named after it.
- **Catalogue: the range already splits into day and evening.** Everyday staples carry the words in their names: 8 titles say "All Day", 8 more say "Every Day"/"Everyday" (`products.json`), and "All day bra" is an 18-product collection (`collections.json`). The occasion side is equally explicit in the Shapewear collection copy: "Saree shapewear keeps drapes polished, while the Front Zip Thong Bodysuit and Open Bust Butt Lifting Bodysuit handle low backs and deep necklines", "carries you from workdays to weddings" (`content/collections__shapewear.md`).
- **Catalogue: need-led navigation already exists.** Solution-area collections Bust (23), Waist (16), Tummy (12), HIP (11), Butt (10) (`collections.json`), presented on the live home page as "Shop by Solution Area" (`content/home.md`). Compression is stated as tags on 13 of the 23 Shapewear listings: "Light compression" (2) and "Medium compression" (11, including the two colour-split duplicates) (`products.json`), and explained on the PDP as "LOW MID HIGH" (`content/products__strapless-butt-lifting-bodysuit.md`).
- **Imagery.** The contact sheet (`source/contact-sheet.jpg`) shows real Indian women across a wide range of body sizes and skin tones, in daylight homes, gardens, a doorway and next to an auto-rickshaw (`skin-fit-bodycon-dress`), plus a saree-blouse shot (`saree-shapewear`) and a festive look (`minimizer-bra`). Day and evening are already in the photos. Product colours are mostly Beige (51 products) and Black (45) (`products.json`), the two ends of the palette.
- **Climate as the reason to exist.** "They hold up through a full day in Indian heat and humidity… Fits are tested against Indian body proportions, and sizing runs from XS to plus size" (`content/home.md`).
- **Founder and brand voice.** "Our pieces are not designed to 'fix' you but to flow with you. We don't sell control." (`content/pages__about-us.md`). Kusha Kapila: "Struggling to find shapewear that truly fit the Indian woman's lifestyle, climate, and body diversity, she realized the gap in the market and set out to fill it" (`content/pages__our-founders.md`). The tone is warm and plain, never "flawless" or "snatched".
- **Existing brand graphics.** The cocoa/coral wordmark (`assets/web/brand/logo-1.webp`), the "Under Club" lock-up (`home-image-7.webp`) and the soft swirl line (`home-image-6.webp`) all come from the live site and are reused as they are.

**Where the "ahead of the market" feel comes from.** Clarity, not spectacle (research verdict).
- **R1 Shop by need** becomes the home page's centre and the first menu column (Bust, Tummy, Waist, Hip, Butt), not a side rail. Indian peers (Nykd, Zivame, Clovia) have the same structure buried in category trees.
- **R2 Compression as a label and filter**: a three-step scale on cards, filters and the PDP, using only the levels tagged in `products.json`.
- **R3 + R5 Fit finder and plain size advice**: a size sheet on every card and PDP with the verbatim chart and the "choose the bigger size" tip, and a link to the live fit quiz.
- **R10 What to wear under**: "shop by outfit" chips on the collection (Saree · Bodycon & dresses · Low back & deep neck · Everyday) taken from the collection's own copy.
- **R11 Named fabric**: Airflow+ as a named technology with one verbatim line, not a 9 px chip.
- **R6 Swatch → image**, **R8 sticky add-to-bag** and **R9 scroll-snap rails** as table stakes.
- The day-to-evening shift is the one move no reference uses, and it's cheap: a colour-scheme swap, no video or WebGL.

**Rejected.**
- **"Every Shade" (skin-tone spectrum as the organising idea).** The catalogue doesn't support it: 51 Beige and 45 Black products, only 3 Brown and 5 Caramel (`products.json`). It would promise an inclusivity of shades the range doesn't have yet.
- **"Body Map" (an interactive figure you tap by body area).** It turns solution areas into a diagram of a body, which risks clinical or exploitative crops (brief: the critic fails those) and needs illustration the brand doesn't own. Solution areas stay as photo cards.
- **"Kusha's World" (founder-led editorial site).** The only founder facts in `source/` are her name, NIFT background and one paragraph; no supplied portrait. It would also make the store depend on one person's personal brand. She gets one honest band, and the products stay the hero.

## 2. Tokens

```css
:root {
  /* palette — every value sampled from source/current-tokens.json (hex_colors_used, count in brackets) unless marked derived */
  --cream:   #fff9ee; /* live-site warm background (9) — day surface */
  --blush:   #fff4f2; /* live-site soft panel (6) */
  --petal:   #f7d7cc; /* live-site pink panel behind "Shop by Solution Area" (5) */
  --sand:    #dab49d; /* live-site sand (5) — lines on dark */
  --taupe:   #c8b0a1; /* live-site taupe (8) — lines on light */
  --coral:   #ef6f4d; /* logo "neat" + live accent (6) — fills, large display on cocoa only */
  --clay:    #b4533f; /* DERIVED: coral darkened to 4.71:1 on cream, for small accent text and focus */
  --cocoa:   #5e3023; /* logo "under" + most-used live colour (59) — day ink */
  --night:   #4a2419; /* live-site deep cocoa (5) — evening surface */

  /* starter surface names: DAY scheme (default) */
  --bg: var(--cream);
  --ink: var(--cocoa);          /* 10.42:1 on cream */
  --metal: var(--coral);        /* brand accent: buttons' fill, compression meter, swirl */
  --haze: var(--blush);         /* cards, sheets */
  --accent-line: var(--taupe);  /* hairlines, needs-input tags */
  --focus: var(--clay);         /* 4.71:1 on cream */

  /* type — Google Fonts only */
  --display: "Fraunces", Georgia, serif;     /* soft optical serif; SOFT axis echoes the logo's round terminals */
  --body: "DM Sans", system-ui, sans-serif;  /* geometric like the wordmark, calmer than the live Montserrat */
  --mono: "DM Mono", ui-monospace, monospace;/* sizes, measurements, compression labels */

  /* motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  --radius-card: 14px;   /* soft, like the logo; starter default 2px is too sharp for this brand */
  --radius-pill: 999px;
}

/* EVENING scheme: set on <html data-scheme="evening"> by the scroll trigger in §4.1 */
:root[data-scheme="evening"] {
  --bg: var(--night);
  --ink: var(--cream);          /* 12.86:1 on night */
  --metal: var(--coral);        /* 4.53:1 on night: allowed for text here */
  --haze: var(--cocoa);
  --accent-line: var(--sand);
  --focus: var(--coral);
}
```

Rules: coral never carries small text on cream (2.84:1). Body text is cocoa, never grey (audit H-V2). Buttons: cocoa fill with cream text by day, coral fill with night text in the evening. Display face only for H1/H2 and the "9 AM / 9 PM" markers, weight 400–500, `font-variation-settings: "SOFT" 100, "opsz" 96`.

Google Fonts URL for the page `<head>`:
`https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Fraunces:opsz,wght,SOFT@9..144,400..600,100&display=swap`

**Logo:** use `source/assets/web/brand/logo-1.webp` (2000×286) as it is; never redraw or recolour it. On evening sections, place it on a cream pill rather than inverting it. The "Under Club" lock-up (`home-image-7.webp`, 921×168) and swirl (`home-image-6.webp`, 2000×917) are used as images, not traced.

## 3. Motion principles

- **Tone:** like fabric settling: slow ease-out, small distances (≤ 24 px), no bounce. Entrances `--t-base` (600 ms); the day→evening shift `--t-slow` (1100 ms); hovers and sheets `--t-fast`.
- **One hero moment per page** (home: the day→evening shift; collection: outfit chips reflowing the grid; PDP: the compression meter + colour gallery). Everything else is a quiet `[data-reveal]` fade-up.
- **Phones:** no pinned horizontal travel below 768 px; rails use CSS scroll-snap with a visible "see all". The sticky bag bar and bottom sheets are the main phone patterns.
- **`prefers-reduced-motion`:** no scrub, no reflow animation, no swirl wipe. The scheme still changes (it carries meaning), but instantly. Reveals are shown at full opacity from the start. The gallery is a plain swipe.
- **Weight:** no video, no WebGL, no carousel library. GSAP core + ScrollTrigger (+ Flip, which ships inside the existing `gsap` package) only. Lenis on desktop only.
- **Stack:** GSAP + ScrollTrigger, Lenis on desktop only, View Transitions for page changes (≤ 400 ms).

## 4. Signature moments (7)

1. **Nine to Nine** (home). The page opens in the day scheme with a "9 AM" marker. When the "Your 9 PM plan" section reaches the top third of the viewport, `<html data-scheme>` switches to `evening`: background eases from cream to night, ink flips to cream, a "9 PM" marker appears. Scrolling back reverses it. Content: the about-us line "your 9 AM commute and your 9 PM plan" (`pages__about-us.md`), verbatim, as the hinge.
2. **Shop by need** (home + menu). Five photo cards: Bust (23), Tummy (12), Waist (16), Hip (11), Butt (10), with real counts from `collections.json` and one on-body image each from `assets/web/products/` (cropped at the shoulder or showing the full figure, never through the face). Desktop: the hovered card widens (flex-grow) and the others narrow. Phone: a snap rail.
3. **The swirl** (home hero). The brand's own swirl line (`home-image-6.webp`) is revealed left to right with a `clip-path` wipe behind the hero headline, once. It's the only decorative graphic on the site.
4. **9 AM / 9 PM picks** (home). A two-state toggle above a product rail: *9 AM* shows everyday pieces, *9 PM* shows occasion pieces (lists in §5). The cards crossfade in place (`--t-base`). Product names, prices and ratings verbatim from `products.json` and `content/home.md` / `collections__shapewear.md`.
5. **Shop by outfit** (collection). Chips above the grid: Everyday · Saree · Bodycon & dresses · Low back & deep neck. Each chip filters to the products the collection copy names for that outfit (§5), and the grid reflows with GSAP Flip (≤ 600 ms).
6. **Compression scale** (collection cards + PDP). A three-segment meter (Low · Mid · High) fills to the tagged level with a short coral sweep when it enters the viewport. Shown only for products tagged "Light compression" / "Medium compression" in `products.json`; untagged products show nothing on cards and a `[Compression level — needs client input]` tag on their PDP. "High" is never filled: no product is tagged high.
7. **Colour-true gallery + bag bar** (PDP). Choosing a swatch (Beige, Deep Red, Candy, Black) crossfades the gallery to that colour's photos. The builder makes the colour→image index by looking at the 41 images (there's no variant image mapping in `products.json`), and the fact-checker verifies it. On phones, once the buy panel scrolls away, a bag bar slides up: price, selected size, "Add to bag" (UI only).

## 5. Pages

Page routes and live paths are in `../client.json`. The pre-chosen pages stay: Shapewear is the brand's core category with the most-reviewed product, and the Strapless Butt Lifting Bodysuit has the richest content (41 photos, 4 colours, 6 sizes, care, FAQ, size chart).

Card data everywhere: short name (title before " - "), price `price_min` as "₹2,199", rating and count verbatim as on the live site (e.g. "4.7 (2708)" from `content/home.md` / `content/collections__shapewear.md`), colour swatches from `options`, size range first–last from `options` (e.g. "S–3XL"). No rating is shown for a product whose rating isn't in `source/`.

### Home
| # | Section | Content (source file) | Motion |
|---|---|---|---|
| 1 | Announcement | "Loved by 1 Million+ Happy Customers" (`content/home.md`, live announcement bar in `audit/before/home-desktop.png`) as the brand's words | — |
| 2 | Header | logo `assets/web/brand/logo-1.webp`; menu rebuilt from `navigation.json` with real collection links only: **Shop by need** (Bust, Tummy, Waist, Hip, Butt → `collections.json` handles `bust`, `tummy`, `waist`, `hip`, `butt`), **Shop by type** (Body Shaper `/collections/bodysuit`, Bras `/collections/bra`, Jelly Bra, Shaper Shorts `/collections/shorts`, Underwear `/collections/underwear-shorts`, Accessories, Saree Shapewear), Bestsellers, Kusha's Top Picks, New Arrivals, Find Your Fit | header hides on scroll down, shows on up |
| 3 | Hero (9 AM) | H1: "Shapewear for your 9 AM commute and your 9 PM plan." (adapted from the `pages__about-us.md` line; the full sentence is quoted verbatim in section 7). Sub: "Fits are tested against Indian body proportions, and sizing runs from XS to plus size" (`content/home.md`). Image: `assets/web/brand/home-image-8.webp` (the "In my pink era" campaign photo, 330×440) or `products/strapless-butt-lifting-bodysuit-*.webp` on-body. CTAs: Shop by need · Find your fit (`/pages/find-your-fit`) | swirl wipe (§4.3); headline fade-up |
| 4 | Trust strip | "Free shipping on all orders above ₹999" · "COD is available for eligible orders as per pin-code serviceability" (`pages__shipping-policy.md`) · "Same-day dispatch" · "24/7 Support" (`content/home.md`, brand's words) | — |
| 5 | Shop by need | 5 cards: titles + counts from `collections.json`; one image each from `assets/web/products/` (builder picks, critic checks crops); line "Looking for something specific? We're here for you" (`content/home.md`) | §4.2 |
| 6 | 9 AM picks | Rail. Everyday products named in `collections__shapewear.md` "For everyday smoothing" + bestsellers from `content/home.md`: `high-waist-brief`, `high-waist-tummy-tucker-shorts`, `mid-waist-butt-lifting-shorts`, `all-day-cycling-shorts`, `wireless-shaping-bra`, `all-day-push-up-bra`. Toggle to 9 PM in place. | §4.4, snap rail |
| 7 | Built for here (Airflow+) | "Airflow+ keeps you cool, fresh, and comfortable from morning to evening" (`collections__shapewear.md`); "They hold up through a full day in Indian heat and humidity" (`content/home.md`); link to `/collections/airflow` (11 products). Fibre composition: `[Airflow+ composition — needs client input]` | reveal |
| 8 | Your 9 PM plan (evening starts) | Hinge line verbatim: "we're thinking of your 9 AM commute and your 9 PM plan" (`pages__about-us.md`). Rail of occasion pieces from `collections__shapewear.md`: `strapless-butt-lifting-bodysuit`, `backless-butt-lifting-bodysuit`, `open-bust-lifting-bodysuit`, `front-zip-thong-bodysuit`, `saree-shapewear`, `skin-fit-bodycon-dress` | §4.1 scheme switch |
| 9 | Founder | "Struggling to find shapewear that truly fit the Indian woman's lifestyle, climate, and body diversity…" (`pages__our-founders.md`), name Kusha Kapila, link to `/pages/our-founders` and `/collections/kusha-s-top-picks`. Portrait: `[Founder photo — needs client input]` | reveal |
| 10 | Brand promise | "Our pieces are not designed to 'fix' you but to flow with you. We don't sell control." (`pages__about-us.md`) set large in the display face | reveal |
| 11 | Footer (evening) | Columns from `pages.json` `footer_nav`: Customer service (Raise Return/Exchange, Size Guide, Track Order, FAQ's, Rewards, Refer & Earn, Contact Us), Policies (6 links), Brand (The UnderClub Story, Our Founders); WhatsApp +91 7428 626 444 and customercare@underneat.in (`pages__contact-us.md`); Instagram, YouTube, LinkedIn links (`footer_nav`) | — |

### Collection (`shapewear`)
| # | Section | Content (source file) | Motion |
|---|---|---|---|
| 1 | Header | as home | — |
| 2 | Title | Breadcrumb Home / Shapewear; H1 "Shapewear for Women"; count "21 pieces" (23 in `collections.json` minus the two colour-split duplicates `strapless-butt-lifting-bodysuit-beige` and `high-waist-tummy-tucker-shorts-black`, audit C-C3); intro "Our shapewear for women is designed to blend into real routines, giving you smooth lines without compromising comfort or making you feel restricted." (`collections__shapewear.md`) | reveal |
| 3 | Honest note | "Shapewear can't be returned or exchanged for hygiene reasons" summarised from `pages__returns-and-exchanges.md` ("All Shapewears · Bodysuits & brief bodysuits · Underwears/ shorts"), with links to the size sheet and WhatsApp | — |
| 4 | Shop by outfit chips | **Everyday:** `high-waist-brief`, `high-waist-tummy-tucker-shorts`, `mid-waist-butt-lifting-shorts`, `brief-bodysuit`, `mid-thigh-bodysuit` · **Saree:** `saree-shapewear`, `brief-bodysuit`, `mid-thigh-bodysuit` · **Bodycon & dresses:** `strapless-butt-lifting-bodysuit`, `front-zip-thong-bodysuit`, `skin-fit-bodycon-dress`, `high-waist-tummy-tucker-shorts` · **Low back & deep neck:** `open-bust-lifting-bodysuit`, `front-zip-thong-bodysuit`, `backless-butt-lifting-bodysuit`. Every list is taken from sentences in `collections__shapewear.md` (the builder cites the sentence in a code comment) | §4.5 |
| 5 | Filters (bottom sheet on phone) | **Need:** Tummy, Waist, Hip, Butt, Thigh (from product `tags`) · **Style:** Bodysuit, Shorts, Brief, Saree shapewear, Dress (from `category` / titles) · **Compression:** Light, Medium (tags) · **Size** (from `options`) · **Colour:** Beige, Black, Brown, Petal Pink, Deep Red (`collections__shapewear.md` filter list) · **Price** ₹899–₹3,475 · **Fabric:** Airflow+ (tag `Airflow plus`) | sheet slides up `--t-fast` |
| 6 | Grid | 21 cards (data as above), compression meter where tagged, Airflow+ badge where tagged, first image studio/on-body from `assets/web/products/<handle>-1.webp`, hover shows `-2`. Sold-out state is live data: not shown in the preview | §4.6 meters; reveal per row |
| 7 | Compression legend | Verbatim from the PDP modal: "Light pressure for gentle shaping & all-day comfort." / "Moderate pressure for balanced shaping with flexibility." / "Firm pressure for strong shaping & targeted control." (`products__strapless-butt-lifting-bodysuit.md`) | — |
| 8 | Fabric note | "Airflow +" and "Nylon Spandex Mix" sections of `collections__shapewear.md`, verbatim, collapsed | — |
| 9 | FAQ | The six FAQ questions and answers of `collections__shapewear.md`, verbatim (keeps FAQPage structured data) | accordion |
| 10 | Footer CTA + footer | "Not sure of your size?" → Find your fit (`/pages/find-your-fit`), WhatsApp; footer as home | — |

### Product (`strapless-butt-lifting-bodysuit`)
| # | Section | Content (source file) | Motion |
|---|---|---|---|
| 1 | Header | as home | — |
| 2 | Gallery | 41 images `assets/web/products/strapless-butt-lifting-bodysuit-1…41.webp` (1500×2000), grouped by colour (index made by the builder, §4.7). Desktop: two-column scroll; phone: full-bleed swipe with counter | §4.7 |
| 3 | Buy panel | H1 "Strapless Butt Lifting Bodysuit"; "Rs. 2,199.00 · Inclusive of all taxes"; "4.7 · 2708 Reviews" (`products__strapless-butt-lifting-bodysuit.md`); Colour: Beige, Deep Red, Candy, Black; Size S, M, L, XL, XXL, 3XL (`products.json` options); "Add to bag" primary, "Buy now" secondary (UI only) | — |
| 4 | Compression | Meter at **Mid** + "Great for: Daily use and special events with flexible shaping." (PDP text) | §4.6 |
| 5 | Size sheet | Chart in inches and cm verbatim from the PDP (S 32–34 / 25–27 / 36–38 … 3XL 42–44 / 35–37 / 47.5–50), labelled XXL not 2XL (audit P-C7); tip "If your measurements fall between two sizes, we recommend choosing the bigger size for a more comfortable, natural fit."; link to Find your fit | sheet `--t-fast` |
| 6 | How it works | Four points from the FAQ answers, verbatim excerpts: detachable straps ("Switch between strapless, regular, criss-cross, or halter styles"), crotch opening for restroom use, anti-slip silicone grip, "you don't need to wear a bra inside, just nipple covers" | reveal |
| 7 | Details accordions | **Highlights:** "Seamless, strapless, and made to move with you, not against you…" + "Why you will love it" list · **Fabric:** both brand statements as written ("made with Sensil® yarn", "Airflow+ yarn powers…") + `[Fabric composition — needs client input]` · **Care:** the 5 care steps · **Shipping:** policy-page wording only (`pages__shipping-policy.md`) until the client resolves P-C2 · **Returns:** "Bodysuits & brief bodysuits" are non-returnable; defective/damaged items resolved on priority (`pages__returns-and-exchanges.md`) · **Manufacturing:** "Country of Origin: PRC · Imported and Marketed By: Underneat Clothing Pvt Ltd…" verbatim | accordion |
| 8 | Wear it with | `adhesive-nipple-covers`, `reusable-lift-nipple-cover-bunny-ups` (justified by the FAQ line "just nipple covers"); alternatives `strapless-brief-bodysuit`, `backless-butt-lifting-bodysuit` | snap rail |
| 9 | Reviews | Rating summary "4.7 · 2708 Reviews" only; the widget itself is `[Reviews app (Nector) — embeds here on Shopify]`. No review text, names or photos in the preview (not in `source/`) | — |
| 10 | Bag bar (phone) | price, selected size, Add to bag | §4.7 |
| 11 | Footer | as home | — |

## 6. Facts and gaps

**Rules.** Use only `source/` facts. Unknowns become visible placeholders such as `[Founder photo — needs client input]`. Ratings appear only verbatim with their count. Brand claims ("Loved by 1 Million+ Happy Customers", "Same-day dispatch", "Certified quality", "24/7 Support") are quoted as the brand's words, never restated as independent facts.

**Verified outside the crawl.** Nothing. The cloud session could not fetch any live page (DNS and proxy blocks). Every fact in this direction comes from `source/`.

**Data notes found in this run.**
- The real price floor is **₹399**, not ₹499: `fashion-tape`, `petal-pasties-tape`, `round-pasties-tape` are ₹399 (`products.json`). The range is ₹399–₹3,475 excluding the three ₹0 items. Shapewear collection range is ₹899–₹3,475.
- No product is tagged "High compression". The High step of the meter is never filled.
- Rating for the hero product is "2708 Reviews" in the crawl text; the review widget in the screenshot says "Based on 2709 Reviews". Use 2708 (crawl text) and let the reviews app supply the live number on Shopify.
- `products.json` has no variant→image mapping; the colour gallery index is a visual curation step (§4.7).
- **Count rule (one rule everywhere a count is shown: need cards, header mega menu, menu drawer, Airflow+ facts, collection title).** Counts are `curation.styleCount()`: the collection's `product_handles` in `collections.json` minus the two colour-split duplicates and the ₹0 items. So the preview shows Bust 21, Tummy 10, Waist 14, Hip 9, Butt 8 and Airflow+ 9, not the raw 23/12/16/11/10 and 11 quoted in §4.2 and §5 row 7. The Shopify port uses the same rule (products not tagged `hide-from-counts` and above ₹0) until client question 9 is answered; if the duplicates are merged it becomes plain `collection.products_count`. State this in the pitch notes.
- **Concept copy awaiting owner approval (list in the pitch notes):** home hero H1 "Shapewear for your 9 AM commute and your 9 PM plan." is our line built on the brand's own clause; the verbatim sentence is quoted in the day-to-night section. Fallback: the verbatim about-us clause.
- "Same-day dispatch" is held out of the home trust strip until the owner confirms it (client question 12). The Airflow+ eyebrow reads "Airflow+" only (no "Built for here" label presented as brand wording).

**The site must NOT say:**
- "Made in India" (the PDP says "Country of Origin: PRC").
- Any fibre composition, GSM, certification body or test method (not in `source/`).
- Any review text, reviewer name or customer photo (not in `source/`).
- That shapewear or bodysuits can be returned or exchanged.
- "Flawless", "fix", "snatched", "slimmer" or any weight-loss or medical claim. The brand line is "not designed to 'fix' you".
- "Free shipping over ₹1000" or "2–4 day delivery" (PDP wording that conflicts with the policy page) until the client confirms.

**Open client questions** (from `source/missing.md`, plus this run):
1. Materials: 65 products state no material; what is the composition of Airflow+ and of Sensil, and how do the two relate? (P-C3)
2. Sizes: 64 products state no dimensions or size details; can we get size charts for all shapewear?
3. Three products have little or no description (two free-gift pasty variants and the club membership).
4. Reviews, ratings, stock, Instagram content and analytics aren't in public data; testimonials must come from the client (or stay in the reviews app).
5. ₹0 items (free-gift pasties, `undernear-club-membership`) stay out of grids and counts. Confirm.
6. **New:** free shipping threshold — ₹999 (policy page) or ₹1000 (PDP)? Delivery time — 7–8 business days from dispatch (policy) or 2–4 days (PDP)?
7. **New:** what is "Certified quality" certified by?
8. **New:** why is "Butt Padded Shorts" ₹3,475 and "Butt Padded Shorts 2.0" ₹1,699?
9. **New:** should the colour-split listings (`strapless-butt-lifting-bodysuit-beige`, `high-waist-tummy-tucker-shorts-black`) be merged into their parents?
10. **New:** a founder portrait we may use, and approval of the founder band.
11. **New:** compression level for the 10 untagged shapewear products (e.g. `strapless-brief-bodysuit`, `backless-butt-lifting-bodysuit`, `saree-shapewear`).
12. **New:** "Same-day dispatch" (home "Why People Choose") vs the shipping policy "Dispatch timelines may vary during high-volume periods, sale events, or holidays" and the PDP "Standard processing takes 1-4 business days". Which is true? Held out of the trust strip until confirmed.
13. **New:** Long Sleeve Bodysuit (`long-sleeve-shapewear`) and Short Sleeve Bodysuit (`short-sleeve-shapwear`) carry the `Returnable-Items` tag in `products.json`, but the returns policy says "Bodysuits & brief bodysuits" can't be returned. Which is right? The preview follows the written policy (`source/missing.md`).
14. **New:** the Mid Thigh Bodysuit size chart (PDP modal) uses XS/S, M/L, XL/2XL, 3XL/4XL, 5XL, but its size options are S, M/L, XL, XXL, 3XL, 4XL, 5XL. Which chart matches which size? The size sheet shows a needs-input tag until confirmed.

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

- The evening scheme is a `data-scheme` attribute on `<html>`, set by one ScrollTrigger in the home `day-to-night` section; every section uses only the surface tokens, so it flips for free. On Shopify this becomes a section setting ("colour scheme: day / evening") plus a small JS snippet.
- Data: products and collections through `src/lib/data.js`; brand facts and policies in `src/lib/brand.js`, each with its `source/` file in a comment. The need/outfit/9 AM/9 PM product lists live in one file (`src/lib/curation.js`) with the source sentence for each list.
- Images: copy only the used files from `source/assets/web/` to `preview/public/img/`; `srcset` at 480/960/1500; first hero image preloaded with `fetchpriority="high"`; everything else lazy.
- No new npm dependencies (GSAP Flip ships inside `gsap`).

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95 (live: 71/74/71 and 86/82/89).
- Mobile LCP < 2.5 s (live: 5.3–6.3 s). No console errors. Zoom allowed.
- No horizontal overflow at 390 px. Tap targets ≥ 44 px.
- Works in Safari, Chrome and Firefox.
