# Sarkar: video pitch script

60 seconds · speaker: Rohit Khatri · 148 words (about 160 fit at a calm pace) · language: English, no Hinglish

The opening and the ending are the same for every brand: made once, reused. Only the middle is written for Sarkar.

| Beat | Time | Part | Written | On screen | Words |
|---|---|---|---|---|---|
| 1 | 0–19 s | Opening | Same for every brand | Rohit Khatri, to camera | 46 |
| 2 | 19–32 s | Their store today | Written for Sarkar | Their live store on a phone: Home → Orion → Orion (the three screens of the deck's second page) | 35 |
| 3 | 32–50 s | The new store | Written for Sarkar | The walkthrough film: Home → Shop All → Orion of the working preview | 41 |
| 4 | 50–60 s | Ending | Same for every brand | Rohit Khatri, to camera; end card with the preview link | 26 |

## Beat 1 · 0–19 s · Opening · Same for every brand

> Hi, I am Rohit Khatri, founder of The AiPreneurs. We help brands grow in this AI era. I have worked at Microsoft and with multiple brands. I have built two startups. We came across your brand and rebuilt part of your store. Let me show you.

## Beat 2 · 19–32 s · Their store today · Written for Sarkar

> I really liked your Orion line: citrus, lavender and early wins. On Home, your four parfums show no price. On Orion, the reviews sit far below the price. And it never says when it arrives.

## Beat 3 · 32–50 s · The new store · Written for Sarkar

> Here is the working preview. This is the new home page. All four parfums are on the first screen, each with its price. And this is Orion. The rating sits beside the price, and dispatch time is on the first screen.

## Beat 4 · 50–60 s · Ending · Same for every brand

> The preview is live, and the link is below. I would love to walk you through it. If it feels right, we can build it together.

## Voice blocks (paste into ElevenLabs)

Voice "Rohit PVC" · Eleven Multilingual v2 · stability 40 · similarity 75 · style 30 · speaker boost on

### Sarkar: beats 2 and 3 · 401 characters

```
I really liked
your Orion line:
citrus, lavender and
early wins. On
Home, your four
parfums show no
price. On Orion,
the reviews sit
far below the
price. And it
never says when
it arrives.

Here is the
working preview. This
is the new
home page. All
four parfums are
on the first
screen, each with
its price. And
this is Orion.
The rating sits
beside the price,
and dispatch time
is on the
first screen.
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
| Beats 2 and 3, voice over | Rohit Khatri's voice in ElevenLabs ("Rohit PVC"), Eleven Multilingual v2 · stability 40 · similarity 75 · style 30 · speaker boost on | Yes: 401 characters for Sarkar | Paid generation: price it and get a yes first |
| Beat 2 picture, their store today | The three phone screens of the deck's second page (`img/observed-*.jpg`) | Yes | none |
| Beat 3 picture, the new store | `node engine/tools/outreach-film.js sarkar film` (add `--phone` for 9:16) | Yes | none |
| End card | Preview link https://sarkar-revamp-preview.vercel.app | Yes | none |

It should feel like one person talking to one founder. No logo sting, no service list.
