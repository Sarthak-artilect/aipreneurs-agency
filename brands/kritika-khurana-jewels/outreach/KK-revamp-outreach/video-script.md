# Kritika Khurana Jewels: video pitch script

60 seconds · speaker: Rohit Khatri · 154 words (about 160 fit at a calm pace) · language: English, no Hinglish

The opening and the ending are the same for every brand: made once, reused. Only the middle is written for Kritika Khurana Jewels.

| Beat | Time | Part | Written | On screen | Words |
|---|---|---|---|---|---|
| 1 | 0–19 s | Opening | Same for every brand | Rohit Khatri, to camera | 46 |
| 2 | 19–32 s | Their store today | Written for Kritika Khurana Jewels | Their live store on a phone: Home → Medusa → Medusa (the three screens of the deck's second page) | 35 |
| 3 | 32–50 s | The new store | Written for Kritika Khurana Jewels | The walkthrough film: Home → Medusa of the working preview | 47 |
| 4 | 50–60 s | Ending | Same for every brand | Rohit Khatri, to camera; end card with the preview link | 26 |

## Beat 1 · 0–19 s · Opening · Same for every brand

> Hi, I am Rohit Khatri, founder of The AiPreneurs. We help brands grow in this AI era. I have worked at Microsoft and with multiple brands. I have built two startups. We came across your brand and rebuilt part of your store. Let me show you.

## Beat 2 · 19–32 s · Their store today · Written for Kritika Khurana Jewels

> Kritika, your pieces look like a fashion label. On a phone, home opens on a video with no shop button. On Medusa, Add to cart is almost two screens down. Free repairs sit lower still.

## Beat 3 · 32–50 s · The new store · Written for Kritika Khurana Jewels

> Here is the working preview. Your home page now opens on your tagline. Shop Solaris and Shop Luna are on the first screen. And this is Medusa, with price and Add to bag on the first screen. Free shipping and free repairs sit right under the button.

## Beat 4 · 50–60 s · Ending · Same for every brand

> The preview is live, and the link is below. I would love to walk you through it. If it feels right, we can build it together.

## Voice blocks (paste into ElevenLabs)

Voice "Rohit PVC" · Eleven Multilingual v2 · stability 40 · similarity 75 · style 30 · speaker boost on

### Kritika Khurana Jewels: beats 2 and 3 · 431 characters

```
Kritika, your pieces
look like a
fashion label. On
a phone, home
opens on a
video with no
shop button. On
Medusa, Add to
cart is almost
two screens down.
Free repairs sit
lower still.

Here is the
working preview. Your
home page now
opens on your
tagline. Shop Solaris
and Shop Luna
are on the
first screen. And
this is Medusa,
with price and
Add to bag
on the first
screen. Free shipping
and free repairs
sit right under
the button.
```

### Every brand: beats 1 and 4 · 365 characters · made once

```
Hi, I am
Rohit Khatri, founder
of The AiPreneurs.
We help brands
grow in this
AI era. I
have worked at
Microsoft and with
multiple brands. I
have built two
startups. We came
across your brand
and rebuilt part
of your store.
Let me show
you.

The preview is
live, and the
link is below.
I would love
to walk you
through it. If
it feels right,
we can build
it together.
```

## Production

| Part | How | Per brand? | Cost |
|---|---|---|---|
| Beats 1 and 4, Rohit Khatri to camera | His HeyGen photo avatar at the podcast desk, driven by the voice track. He approves the words | No: made once, the same clip opens and closes every brand's video | Paid if the avatar is used: price it and get a yes first |
| Beats 2 and 3, voice over | Rohit Khatri's voice in ElevenLabs ("Rohit PVC"), Eleven Multilingual v2 · stability 40 · similarity 75 · style 30 · speaker boost on | Yes: 431 characters for Kritika Khurana Jewels | Paid generation: price it and get a yes first |
| Beat 2 picture, their store today | The three phone screens of the deck's second page (`img/observed-*.jpg`) | Yes | none |
| Beat 3 picture, the new store | `node engine/tools/outreach-film.js kritika-khurana-jewels film` (add `--phone` for 9:16) | Yes | none |
| End card | Preview link https://kk-revamp-preview.vercel.app | Yes | none |

It should feel like one person talking to one founder. No logo sting, no service list.
