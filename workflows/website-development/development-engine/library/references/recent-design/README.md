# Recent.design reference library

Source: https://recent.design/websites · captured 2026-10-26 · for the Revamp Engine

| File | What it is |
|---|---|
| `catalog.json` | 97 websites: name, live URL, recent.design URL, category, notable moves (23 reviewed), poster + screen-recording URLs |

## What the site is
| Item | Finding |
|---|---|
| Product | Free, curated design-inspiration feed: websites, OG images, app screenshots, app icons, launch videos, tools, jobs. Successor to **Godly** (godly.website). |
| Access | Fully public, no login needed to browse. Each item has a screen recording (`cdn.recent.design/items/<id>/website/recording/recording.mp4`) and WebP posters (360–1280 px). |
| robots.txt | `Allow: /` for general agents. Content-Signal: `search=yes, ai-train=no, use=reference`. AI *training* crawlers (ClaudeBot, GPTBot…) are disallowed. |
| Our use | Reference only (allowed by `use=reference`). Not used for training. We store no media, only URLs. The sites themselves belong to their owners: take ideas, never copy code or assets. |

## How this catalog was built (limits)
| Step | Detail |
|---|---|
| Pages fetched | `/websites` plus 21 category filters (`/websites?category=<slug>`): 22 sequential requests at about 700 ms |
| Data | Taken from the server-rendered state on each page (title, category, source URL, media) |
| Coverage | Only the **first page of each category** renders server-side, so we have **97 unique sites**. The full feed is larger (the sitemap lists 1,234 items across all formats). Deeper pages need the site's infinite-scroll API, which was not called. |
| Not in listing | Tags, descriptions and credits beyond the source. "Notable moves" come from viewing **23 posters** (Ecommerce, Product, Health, Editorial, Photography); the rest are blank. |

## Shortlist for our brand types
| Brand | Study | Move to steal |
|---|---|---|
| Fashion / lingerie | Becane Paris, Snog, Gregor Collienne | Tiny full-length model cutouts in a row; scattered photo collage around a bold wordmark |
| Jewellery / objects | Basic Geometry, Vitra Chair Finder, Stripe Press | Object grid with giant type overlay; floating cutouts with a filter that morphs the set; 3D object stack browsing |
| Beauty / wellness | Augen, Superpower, Lovi, Him & Hers | White-fog ethereal portrait; warm full-bleed silhouette; face-scan phone hero |
| Footwear / outdoor | Icebug | Full-bleed lifestyle video with a bold bottom-left headline |
| Campaign / D2C | Shopify Editions (Winter '26) | Painterly art direction mixed with a framed index list |
| Interiors / design | Resident | Narrow editorial B&W column with a big serif wordmark |

## Sites by category

### Agency (20)

| Site | Notable moves | Fit |
|---|---|---|
| [ALT STUDIOS](https://alt-studios.com/) | - | - |
| [ARTWORLD](https://artworld.agency/) | - | - |
| [Area Technology](https://www.area.tech/) | - | - |
| [Atlason](https://atlason.com/) | - | - |
| [Bigpicture Company](https://www.bpco.kr/) | - | - |
| [Displace](https://displace.agency/) | - | - |
| [Fora](https://www.fora-concept.com/) | - | - |
| [Little Troop](https://littletroop.com/) | - | - |
| [MAD](https://mad.ac/) | - | - |
| [NewTab](https://www.newtab-studio.com/) | - | - |
| [OPX Studio](https://opx.studio/) | - | - |
| [PORTO ROCHA](https://www.portorocha.com/) | - | - |
| [Podium](https://podium.global/) | - | - |
| [Ragged Edge](https://raggededge.com/) | - | - |
| [Spring/Summer](https://springsummer.dk/) | - | - |
| [TWOMUCH](https://www.twomuch.studio/) | - | - |
| [UNVEIL®](https://unveil.fr/) | - | - |
| [Unknown, Untitled](https://unknown-untitled.com/en) | - | - |
| [dirt](https://dirtverse.co/) | - | - |
| [reboot](https://reboot.studio/) | - | - |

### Portfolio (17)

| Site | Notable moves | Fit |
|---|---|---|
| [Belen Jones](https://www.belenjones.com/) | - | - |
| [Cathy Dolle](https://www.cathydolle.com/) | - | - |
| [Claudio Guglieri](https://guglieri.com/) | - | - |
| [Daniel Triendl](https://www.danieltriendl.com/) | - | - |
| [David Heckhoff](https://david-hckh.com/) | - | - |
| [Dries Bos](https://www.driesbos.com/) | - | - |
| [Eduardo del Fraile](https://eduardodelfraile.com/) | - | - |
| [George Thomas Hatton](https://georgehatton.com/) | - | - |
| [Harry Atkins](https://harryjatkins.com/) | - | - |
| [JP](https://www.jp.works/) | - | - |
| [Jonnie Hallman](https://destroytoday.com/) | - | - |
| [Meech213](https://www.meech213.com/) | - | - |
| [Mike Matas](https://mikematas.com/) | - | - |
| [Miranda](https://www.niccolomiranda.com/) | - | - |
| [Pacôme Pertant](https://pacomepertant.com/) | - | - |
| [Shivam Sinha](https://www.helloshivam.com/) | - | - |
| [Simon Rogers](https://www.simonrogers.info/) | - | - |

### Ecommerce (10)

| Site | Notable moves | Fit |
|---|---|---|
| [Basic Geometry](https://basic.site/password) | Grid of 3D ceramic objects with giant black grotesk "BASIC GEOMETRY" over them | homeware, ceramics, product D2C, jewellery (object grid) |
| [Becane Paris](https://www.becaneparis.com/) | Line-up of tiny full-length model cutouts in a row on white ("COLLECTION 01/21"), micro-type UI, huge whitespace | fashion, lingerie, apparel |
| [Fidèle](https://fidele-editions.com/) | - | - |
| [Icebug](https://www.icebug.com/en-GB?ref=minimal.gallery) | Full-bleed lifestyle video (shoe on rock by the sea), big bold sans headline bottom-left, small boxed CTAs | footwear, outdoor, fashion D2C |
| [Resident](https://resident.co.nz/en/) | Editorial B&W portraits in a narrow centred column, big serif wordmark bottom-left | furniture/design brand, interiors, fashion |
| [Shopify Design](https://shopify.design/) | Kinetic type with pixel/glitch masks over a bold black grotesk headline | tech, commerce platform |
| [Shopify Editions](https://www.shopify.com/editions/winter2026) | Renaissance-painting art direction (figures with shopping bags, skateboard) with a framed index list | ecommerce, fashion campaign, bold D2C |
| [Shopify Editions Spring ’26](https://www.shopify.com/editions/spring2026) | Black canvas with drifting green particle field (WebGL) behind minimal nav | tech, events |
| [Silo](https://www.silosilosilo.com/) | - | - |
| [Vitra: Office Chair Finder](https://findmy.vitra.com/en-en/questionnaire/chairs) | Product finder quiz: dozens of chair cutouts floating on grey, filter controls morph the set | furniture, home, any catalogue finder |

### Health (6)

| Site | Notable moves | Fit |
|---|---|---|
| [Augen](https://augen.pro/?ref=godly) | Soft white-fog profile head fading into white, tiny UI and pill nav; ethereal minimalism | wellness, beauty, health tech |
| [Endel Manifesto](https://manifesto.endel.io/) | Manifesto: big centred sans statement on black with animated white line-art illustration below | wellness, brand story page |
| [Him & Hers](https://app.forhims.com/) | Pastel gradient card, bold purple two-line headline, phone in hand | health D2C, wellness, beauty |
| [Lovi](https://lovi.care/) | Light app landing: headline over a model face with a phone frame doing a "face scan" | beauty, skincare, wellness apps |
| [Squadeasy](https://www.squadeasy.com/) | Full-screen flat neon-green colour state (loader/intro frame captured) | sport, team apps |
| [Superpower](https://superpower.com/) | Full-bleed warm orange silhouette portrait with small left-aligned headline and mono button | health, wellness, beauty |

### AI (4)

| Site | Notable moves | Fit |
|---|---|---|
| [Aside](https://aside.com/) | - | - |
| [Genius](https://genius.design/) | - | - |
| [Mintlify](https://www.mintlify.com/) | - | - |
| [Orior AI](https://www.oriorai.com/) | - | - |

### Finance (4)

| Site | Notable moves | Fit |
|---|---|---|
| [Aave](https://aave.com/) | - | - |
| [Increase](https://increase.com/) | - | - |
| [No.10](https://y-n10.com/) | - | - |
| [Topology](https://www.topology.vc/) | - | - |

### Product (4)

| Site | Notable moves | Fit |
|---|---|---|
| [Amie](https://amie.so/) | Big soft 3D app icon over grey, faded headline, product screenshot below | apps, saas |
| [Honk](https://www.honk.me/) | Flat bright blue, chunky yellow/white headline, playful phone with stickers | apps, youth brands |
| [MacBook Air: M2](https://www.apple.com/macbook-air/) | Apple product-page scroll choreography: giant gradient "AIR" type with the laptop sliding through it | tech product, premium hardware |
| [Paste](https://pasteapp.io/) | Dense tilted grid of app UI cards (bento wall) | saas, apps |

### SaaS (4)

| Site | Notable moves | Fit |
|---|---|---|
| [AuthKit](https://www.authkit.com/) | - | - |
| [Interfere](https://interfere.com/) | - | - |
| [Mixpanel](https://mixpanel.com/home/) | - | - |
| [X Advertising](https://business.x.com/en/advertising) | - | - |

### Art (3)

| Site | Notable moves | Fit |
|---|---|---|
| [Astro Dither](https://astrodither.robertborghesi.is/) | - | - |
| [Ezekiel Aquino](https://ezekielaquino.com/) | - | - |
| [ZiKD](https://www.zikd.space/en) | - | - |

### Editorial (3)

| Site | Notable moves | Fit |
|---|---|---|
| [Schemas of Uncertainty](https://schemasofuncertainty.com/) | Multi-column typewriter-style text wall; pure typographic editorial | editorial, publishing |
| [Stripe Press](https://press.stripe.com/) | 3D stack of book objects in perspective on dark, side index; physical-object browsing | publishing, premium product catalogue |
| [UNLIRICE](https://unlirice.ooo/) | 3D cloud of floating ellipse-masked photos around a heavy black wordmark | editorial, fashion campaign |

### Entertainment (3)

| Site | Notable moves | Fit |
|---|---|---|
| [Jeen-Yuhs](https://jeen-yuhs.com/) | - | - |
| [No Ideas](https://www.noideas.website/) | - | - |
| [Nothing to Watch](https://nothing-to-watch.port80.ch/) | - | - |

### Personal (3)

| Site | Notable moves | Fit |
|---|---|---|
| [Logan Liffick](https://loganliffick.com/) | - | - |
| [Nev Flynn](https://nevflynn.com/) | - | - |
| [Seksy Planety](https://www.seksyplanety.com/) | - | - |

### Photography (3)

| Site | Notable moves | Fit |
|---|---|---|
| [Gregor Collienne](https://gregorcollienne.com/) | Scattered photo grid around a bold centred name, plus-cursor, images drift | photography, fashion, portfolio |
| [Julia Johnson](https://www.juliajohnson.com/) | - | - |
| [Snog](https://www.snogproductions.com/) | Scattered photo collage on white, tilted/offset images at mixed sizes around a bold red condensed logo | fashion, photography, lingerie lookbook |

### Technology (3)

| Site | Notable moves | Fit |
|---|---|---|
| [1Password: A Vision of the Future](https://www.future.1password.com/) | - | - |
| [Block](https://block.xyz/) | - | - |
| [Next.js Conf](https://nextjs.org/conf) | - | - |

### Music (2)

| Site | Notable moves | Fit |
|---|---|---|
| [Desktop.fm](https://desktop.fm/) | - | - |
| [Friends of the New](https://www.friendsofthenew.com/) | - | - |

### Startup (2)

| Site | Notable moves | Fit |
|---|---|---|
| [Heart Aerospace](https://www.heartaerospace.com/) | - | - |
| [The Browser Company](https://www.thebrowser.company/) | - | - |

### Web3 (2)

| Site | Notable moves | Fit |
|---|---|---|
| [Avara](https://avara.xyz/) | - | - |
| [RainbowKit](https://rainbowkit.com/) | - | - |

### Architecture (1)

| Site | Notable moves | Fit |
|---|---|---|
| [CLOU Architects](https://www.clouarchitects.com/) | - | - |

### Crypto (1)

| Site | Notable moves | Fit |
|---|---|---|
| [Family](https://family.co/) | - | - |

### Education (1)

| Site | Notable moves | Fit |
|---|---|---|
| [How to Talk to White Kids about Racism](https://howtotalktowhitekidsaboutracism.com/) | - | - |

### Food & Drink (1)

| Site | Notable moves | Fit |
|---|---|---|
| [Postevand](https://postevand.com/) | - | - |
