# MotionSites: motion techniques, rebuilt for our stack

Stack: Vite + vanilla JS + GSAP/ScrollTrigger + Lenis → Shopify sections. Seen on MotionSites (16 posters reviewed plus the Asme teardown). Rebuild these with **our own** video and code. See the licence section in README.md.

## Overview
| # | Technique | Seen in | Mobile cost | Best brand fit |
|---|---|---|---|---|
| 1 | AI video loop, locked camera | almost every hero (asme, aethera, velorah, yacht-club, luminex, lumina) | High (1–4 MB) | All, if the subject is real product or model |
| 2 | rAF fade seam (loop hider) | asme (verbatim spec) | ~0 | Use with every loop |
| 3 | Liquid-glass UI | asme, velorah, bloom-ai, lumina, luminex nav | Medium (backdrop-filter) | Tech, wellness, beauty, lingerie (soft) |
| 4 | Two-tone serif headline | aethera, velorah | ~0 | Beauty, wellness, jewellery, luxury |
| 5 | Mixed roman + italic display | yacht-club, nike, bloom-ai | ~0 | Jewellery, fashion, luxury travel |
| 6 | Giant wordmark (edge to edge) | prisma, shamoni, ember, cinematic | ~0 | Fashion, food, studios |
| 7 | Product float on a textured set | nike-premium, skyelite | Video, or a cheap CSS float | Footwear, jewellery, beauty packshots |
| 8 | Split screen, blur to sharp depth | ember-dsgn | Medium | Jewellery, design studio, premium product |
| 9 | Framed inset card over a texture | nike-premium | Low | Fashion, footwear |
| 10 | Top fade mask (white into scene) | aethera | ~0 | Beauty, wellness, light luxury |
| 11 | Particle / grain section transition | vitara | Low–medium (canvas) | Health, skincare, tech |
| 12 | Speed-blur POV | yacht-club | High (video) | Sport, travel, auto |
| 13 | Glass bento feature cards | bloom-ai | Medium | Tech, wellness apps |
| 14 | Ambient micro-motion (steam, fabric, sparkle) | cinematic-landing (bakery) | Medium | Food & drink, jewellery sparkle, lingerie fabric |

---

## 1. AI video loop, locked camera
- **What:** pre-rendered 5–8 s clip in which the subject stays still and only the environment moves (orbits, particles, waves, clouds). Full-bleed `<video muted playsinline loop>` behind HTML.
- **Build:** image-to-video from the brand's real hero shot. Prompt rules: "locked camera, no zoom, no pan, subject still, only <element> moves, seamless loop". Encode 720p ≤ 1.5 MB for mobile and 1080p ≤ 4 MB for desktop. Use `translateY(x%)` or `object-position` to keep the subject clear of the headline (Asme shifts the video down 17 %).
- **GSAP:** `gsap.to('.vh__video',{scale:1.08,yPercent:6,ease:'none',scrollTrigger:{trigger:'.vh',start:'top top',end:'bottom top',scrub:true}})`.
- **Mobile:** the heaviest item on the page. Poster is the LCP; load the video on idle; pause off-screen; skip on Save-Data or reduced motion.
- **Fit:** jewellery (sparkle and light caustics around a ring), lingerie (slow fabric drift), beauty (water ripples, petals), food (steam, pour).

## 2. rAF fade seam
- **What:** hides an imperfect loop. 500 ms fade-out when `currentTime > duration − 0.55`; on `ended`: opacity 0, wait 100 ms, `currentTime = 0`, play, fade in. Each fade cancels the previous one and starts from the current opacity.
- **Build:** see the snippet in README.md §4. GSAP version: `gsap.to(v,{opacity:0,duration:.5,overwrite:true})`.
- **Mobile:** free. **Fit:** every video hero. A black section background makes the dip read as a blink, which is intended.

## 3. Liquid-glass UI
- **What:** near-transparent pills with `backdrop-filter: blur(4px)`, `background-blend-mode: luminosity`, inset 1 px highlight, and a gradient border drawn with `::before` + `mask-composite: exclude` (bright at top and bottom, clear in the middle).
- **Build:** one `.glass` utility class, used on nav, CTA pills, email input and icon buttons. Full CSS in the Asme teardown.
- **Mobile:** backdrop-filter over a playing video costs GPU on low-end Android. Keep blur ≤ 8 px and the number of glass elements small, and fall back to `rgba(255,255,255,.08)` with `@supports not (backdrop-filter: blur(1px))`.
- **Fit:** tech, wellness, beauty, lingerie (soft and modern). Avoid for heritage jewellery, where it reads too "app".

## 4. Two-tone serif headline
- **What:** one sentence, with alternate phrases in ink and in 50 % grey ("Beyond **silence**, we build **the eternal**."). Large high-contrast serif with tight tracking.
- **Build:** `<h1>Beyond <span class="mute">silence</span>, we build <span class="mute">the eternal</span>.</h1>`. GSAP SplitText-style reveal: words `yPercent:100 → 0`, stagger .04, with the grey spans landing last.
- **Mobile:** free. **Fit:** beauty, wellness, jewellery, luxury. Strong match for "quiet luxury" briefs.

## 5. Mixed roman + italic display
- **What:** all-caps or title-case serif where key words switch to italic ("MASTER THE *ELEMENTS*"). Nike-premium mixes a sans line with an italic serif line.
- **Build:** a variable serif with a real italic (Instrument Serif, Cormorant, Playfair). `font-style: italic` on `<em>`. Animate the italic words separately (a slight `skewX` settle).
- **Fit:** jewellery, fashion, luxury travel, editorial.

## 6. Giant wordmark
- **What:** brand name set at 20–30 vw, bleeding to the edges or sitting at the bottom over the video.
- **Build:** `font-size: clamp(4rem, 22vw, 22rem); line-height:.8`. Fit to width with a measured `scale`. ScrollTrigger: wordmark `yPercent` drifts up slower than the content (parallax), or letters stagger in.
- **Mobile:** free; watch CLS (reserve the height). **Fit:** fashion, food, design studios, D2C with a strong name.

## 7. Product float on a textured set
- **What:** a single product hovering above dramatic set dressing (volcanic rock, clouds), with rim light.
- **Build:** (a) AI video from a packshot, or (b) cheap: transparent PNG/AVIF product over a still background, plus a GSAP yoyo float `y:-12, rotation:2, duration:3, repeat:-1, yoyo:true, ease:'sine.inOut'` and a mouse-parallax tilt.
- **Mobile:** option (b) is a few KB. **Fit:** footwear, jewellery (ring or pendant floating over silk or stone), beauty bottles.

## 8. Split screen, blur-to-sharp depth
- **What:** two panels; left shows a defocused version of the object behind the text, right shows it sharp, as if a lens is focusing.
- **Build:** the same video or image in two clipped panels; the left one gets `filter: blur(24px)`. ScrollTrigger scrub moves the split line or reduces the blur to 0.
- **Mobile:** blur filters on video are costly, so use a pre-blurred still on mobile. **Fit:** jewellery (macro gem focus pull), premium product, studios.

## 9. Framed inset card
- **What:** hero content in a rounded black card with a margin, so a textured video or background shows around the frame.
- **Build:** `.frame{margin:4vw;border-radius:24px;overflow:hidden}`. ScrollTrigger: the card expands to full-bleed (`margin → 0`, `radius → 0`) as you scroll.
- **Fit:** fashion, footwear, editorial lookbooks. **Mobile:** low.

## 10. Top fade mask
- **What:** a white or cream page background that dissolves into the video scene, so the hero feels light, not cinematic-dark.
- **Build:** `mask-image: linear-gradient(to bottom, transparent 0, #000 35%)` on the video wrapper.
- **Fit:** beauty, wellness, bridal jewellery. Lets light brands use video heroes.

## 11. Particle / grain transition between sections
- **What:** a band of noise or particles where a light section dissolves into a dark one (Vitara).
- **Build:** a static grain PNG strip with `mask-image`, or a canvas of about 2k particles that drift (pause off-screen). A GSAP scrub can shift the band.
- **Mobile:** use the PNG version. **Fit:** skincare, health, tech.

## 12. Speed-blur POV video
- **What:** fast forward camera move with motion blur (ocean, road). Energy and adventure.
- **Build:** video only, which breaks the locked-camera rule, so loop seams are harder: rely on the fade seam.
- **Fit:** sport, travel, automotive. Rarely right for jewellery or lingerie.

## 13. Glass bento feature cards
- **What:** tall glass panel for the hero copy plus 2–3 small glass cards (icon, title, line) over a space or nature video.
- **Build:** CSS grid, `.glass` cards, GSAP stagger `y:24, opacity:0`.
- **Fit:** apps, wellness tech, "AI" products.

## 14. Ambient micro-motion
- **What:** almost-still photography where only steam, fabric, sparkle or a candle moves (cinemagraph).
- **Build:** AI video with a masked motion area (Runway motion brush / Kling), or a still image plus a small looping overlay video in `mix-blend-mode: screen` (sparkle or steam on black). The overlay can be under 300 KB.
- **Mobile:** low with the overlay method. **Fit:** **jewellery (gem sparkle)**, **lingerie (fabric breeze)**, food (steam), candles and home fragrance.

---

## Pick-by-brand cheat sheet
| Brand | Hero pick | Supporting moves |
|---|---|---|
| Jewellery | 14 (sparkle cinemagraph) or 1 with a macro gem orbit | 4 or 5 headline, 8 focus pull, 10 if light |
| Lingerie | 1 with slow fabric drift, warm skin tones | 4 headline, 3 soft glass nav, 9 inset frame |
| Fashion / footwear | 7 product float or 9 inset card | 6 giant wordmark, 5 italic display |
| Beauty / wellness | 1 + 10 (light, nature loop) | 4 two-tone headline, 11 grain transition |
| Food & drink | 14 (steam or pour) | 6 giant bottom headline |
| Tech / SaaS | 1 (particles or light ribbons) + 2 + 3 | 13 bento |
