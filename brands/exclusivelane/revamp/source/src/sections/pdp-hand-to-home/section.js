// Shopify port: sections/product-hand-to-home.liquid (image settings: maker photo, closed-box cut-out, styled photo; text
// settings: the two description lines; a collection setting for the maker tag) + assets/hand-to-home.js.
// Product #5, the page's hero moment §4.7 "Hand-made for home-made" (DESIGN-DIRECTION §4.7, §4.10, §4.11).
// One short lane from a workshop to a kitchen, on a static haldi band. Fix round 2: "near stall, far stall", the lane's
// own perspective. The photo you stand at is near and large, the one you walk to is far and small (scale .56, tilted
// back 14°), and scrolling walks you down the lane so they swap: the workshop recedes into its outer corner while the
// kitchen comes forward out of its own, and the payoff frame has the kitchen as the biggest image in the panel. No wipe,
// no curtain, no drift, nothing moves at rest.
// At one end Azaad Ji at work (the azaad-ji collection photo), tagged "In Azaad Ji's collection" (collection membership
// only: collections.json azaad-ji lists EL-005-058; no biography, quote or village). The description's "finished to
// detail by hand, maintaining the natural feel and brown colour of the wood" is its own block with its source under it
// ("From the box's own description"), never in the photo's caption, so it never reads as his words or as proof that he
// made this box (client Q16). At the other end the box styled on jute (…-2, the gallery's own alt). The closed box (…-3,
// cut out of its white ground: lib/pdp.js BOX_CUTOUT, no blend mode) travels the logo's dashed cyan line from the
// workshop photo's edge and comes to rest on the kitchen photo's lower-left corner, where the line ends under the photo
// (one ending in every mode). "hand-made for home-made" (the description's words) inks in one part at a time.
// Wide screens add the description's gift line under the kitchen photo, labelled the same; phones carry it in the FAQ.
// Motion (scroll, a 100svh sticky panel): p 0–.15 the line draws out of the workshop (phones: down, then the short step
// onto the kitchen's corner) · .10–.80 the box travels it (sine in-out; wide: a gentle 18 px arc; phones: down the line
// and along the step at one speed; rotation −4° → 0) · .80–1 it settles (scale .92 → 1) · .55–.95 the five word parts
// go from 55 % to full ink, one step each · 0–.70 the workshop goes from near to far (scale 1 → .56, rotateX 0 → 14°) ·
// .30–1 the kitchen comes from far to near (the same values in reverse), while a soft pool of deeper haldi grows behind
// it (opacity 0 → 1 on its own element; it never reaches text). Transform origins (CSS): wide, both photos stand on one
// ground line and shrink toward their outer corner (workshop 0 100%, kitchen 100% 100%); phones, the far end of the lane
// is up for the workshop (0 0) and down for the kitchen (100% 100%). Phones: the maker tag sits on the workshop photo's
// bottom-left corner and follows it as it recedes (render writes its y), so it is never left behind.
// Phone (< 1024 px wide: CSS --axis y): top → bottom, runway 200svh (1 screen of travel). Wide (≥ 1024): left → right,
// runway 220vh. One render(p) for both, built per branch through gsap.matchMedia (phone < 768 / wide ≥ 768), so a
// resize across 768 rebuilds; geometry is measured on refresh only (layout boxes, never transformed ones).
// The header stays away from the moment the panel pins until the stage has left the top of the screen (holdHeader,
// end 'bottom top'), so it never returns over the panel on the way back up from Details (fix round 2, design B6).
// The panel's bottom padding is the sticky bar's height plus the safe area.
// Reduced motion / no JS: no runway, no pin, the end frame (CSS): both photos upright at their layout size, the line
// drawn and ending under the kitchen photo, the cut-out box resting on its corner, the phrase in full ink.
// The scene mounts after first paint (main.js phase 2); its photos get their files on the first scroll or touch after
// the LCP paint ([data-early-img], main.js), so a pinned panel is not empty jute on a slow line. Mid-runway at mount it
// glides from frame 0 to the scroll, and its own follow covers ScrollTrigger's startup window (scrub: true + quickTo).
import { escapeHtml, img, srcset, linkAttrs, route, collectionPath, getProduct, imageAt } from '../../lib/data.js';
import { MAKER, FINISH, PHRASE, GIFT_LINE, H2H, HANDLE, GALLERY, SRC_DESC, BOX_CUTOUT } from '../../lib/pdp.js';
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, scrub, splitWords, RESTORED, holdHeader } from '../../lib/motion.js';
import { BLANK, promote } from '../pdp-main/section.js'; // files after the LCP paint (the reason is there)

const quote = (text, cls) => `<figure class="h2h__quote ${cls}"><blockquote class="h2h__q"><p>${escapeHtml(text)}</p></blockquote><figcaption class="h2h__src">${escapeHtml(SRC_DESC)}</figcaption></figure>`;

export function render() {
  const p = getProduct(HANDLE);
  const kitchen = imageAt(p, H2H.kitchen), box = BOX_CUTOUT;
  const kitchenAlt = GALLERY.find((g) => g.index === H2H.kitchen)?.alt || ''; // the gallery's own words for …-2 (on jute)
  const live = route(collectionPath(MAKER.handle)) === null;
  return `<section class="h2h" data-section="pdp-hand-to-home" data-early-img aria-labelledby="h2h-h">
  <div class="h2h__stage">
    <div class="container h2h__in">
      <figure class="h2h__from">
        <div class="h2h__frame h2h__frame--from"><img class="h2h__img" src="${BLANK}" data-src="${img(H2H.karigar, 480)}" data-srcset="${srcset(H2H.karigar, 1080, { widths: [480, 720, 960], full: true })}" sizes="(min-width: 1024px) 27vw, (min-width: 768px) 36vw, 62vw" width="1080" height="1080" alt="Azaad Ji at work" loading="lazy" decoding="async"></div>
        <figcaption class="h2h__cap">
          <a class="h2h__tag" ${linkAttrs(collectionPath(MAKER.handle))} data-track="pdp_maker_open" data-track-value="hand-to-home"><span class="h2h__tagin">${escapeHtml(MAKER.label)}${live ? '<span class="live-mark" aria-hidden="true"></span><span class="visually-hidden"> (on the live site)</span>' : ''}</span></a>
        </figcaption>
      </figure>
      ${quote(FINISH, 'h2h__quote--finish')}
      <div class="h2h__lane" aria-hidden="true">
        <span class="h2h__line h2h__line--run"><i></i></span>
        <span class="h2h__line h2h__line--step"><i></i></span>
        <img class="h2h__box" src="${BLANK}" data-src="${img(box.file, 360)}" data-srcset="${srcset(box.file, box.width, { widths: [160, 360, 480] })}" sizes="(min-width: 1024px) 150px, 96px" width="${box.width}" height="${box.height}" alt="" loading="lazy" decoding="async">
      </div>
      <div class="h2h__words">
        <h2 class="h2h__phrase" id="h2h-h">${PHRASE.split(' ').map((w) => `<span class="h2h__nw">${escapeHtml(w)}</span>`).join(' ')}</h2>
      </div>
      <div class="h2h__to">
        <span class="h2h__pool" aria-hidden="true"></span>
        <div class="h2h__frame h2h__frame--to"><img class="h2h__img" src="${BLANK}" data-src="${img(kitchen.file, 480)}" data-srcset="${srcset(kitchen.file, kitchen.width, { widths: [360, 480, 720, 960], full: true })}" sizes="(min-width: 1024px) 34vw, (min-width: 768px) 36vw, 68vw" width="${kitchen.width}" height="${kitchen.height}" alt="${escapeHtml(kitchenAlt)}" loading="lazy" decoding="async"></div>
      </div>
      ${quote(GIFT_LINE, 'h2h__quote--gift')}
    </div>
  </div>
</section>`;
}

const cl = (t) => Math.max(0, Math.min(1, t));
const seg = (p, a, b) => cl((p - a) / (b - a));
const io = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2); // power2.inOut
const sine = (t) => -(Math.cos(Math.PI * t) - 1) / 2; // sine.inOut
const out = (t) => 1 - Math.pow(1 - t, 3); // power3.out ≈ --ease-out
// Near stall, far stall (fix round 2, design B1): the far photo sits at .56 and lies back 14°; the near one is upright at
// its layout size. Origins are in the CSS (they differ per axis). No drift: the photos never leave their own corner.
const TILT = 14, FAR = 0.56, PERSP = 900;
const RAD = Math.PI / 180;

export function mount(runway) {
  promote(runway); // every mode, reduced motion included (main.js may have done it already, on the first scroll)
  const $ = (s) => runway.querySelector(s);
  const from = $('.h2h__frame--from'), to = $('.h2h__frame--to'), lane = $('.h2h__lane'), box = $('.h2h__box');
  const run = $('.h2h__line--run > i'), step = $('.h2h__line--step > i'), cap = $('.h2h__cap');
  const inner = $('.h2h__in'), pool = $('.h2h__pool');
  const phrase = $('.h2h__phrase');
  if (!from || !to || !lane || !run || !step || !box || !phrase || !pool || !inner || !cap || !mm) return;
  /** An element's layout position inside the panel's grid (offsets summed up to it; transforms never count). */
  const rel = (el) => { let x = 0, y = 0; for (let e = el; e && e !== inner; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return { x, y }; };

  mm.add({ phone: PHONE_MQ, wide: WIDE_MQ }, () => {
    // Five ink steps: "hand-" "made" "for" "home-" "made" (splitWords keeps one clean copy for screen readers; its
    // word wrappers carry white-space: nowrap in the CSS, so "hand-made" never breaks at its hyphen).
    const inks = [];
    splitWords(phrase).forEach((w) => {
      const parts = w.textContent.split(/(?<=-)/);
      if (parts.length > 1) { w.innerHTML = parts.map((t) => `<span class="h2h__ink">${t.replace(/</g, '&lt;')}</span>`).join(''); inks.push(...w.children); }
      else { w.classList.add('h2h__ink'); inks.push(w); }
    });
    runway.classList.add('is-live');

    // Geometry (layout boxes only, measured on refresh), in the lane's own coordinates (the box is placed in it).
    // Both ends are taken with the photos at their layout (near) size: the box starts on the near workshop photo's edge
    // and lands on the near kitchen photo's lower-left corner, 40 % of its width over the photo, its centre 35 % of its
    // height above the photo's foot (where the line runs under the photo).
    // Wide (--axis x): the line crosses the middle column level with that centre. Phones (--axis y): the line runs down
    // at --lx and steps right under the kitchen photo at the same height; the box takes the line's path at one speed.
    let G = null;
    const layout = () => {
      const vertical = getComputedStyle(lane).getPropertyValue('--axis').trim() !== 'x';
      const bw = box.offsetWidth, bh = box.offsetHeight || bw * BOX_CUTOUT.height / BOX_CUTOUT.width;
      const L = rel(lane), K = rel(to), F = rel(from);
      const end = { x: K.x - L.x - 0.1 * bw, y: K.y + to.offsetHeight - L.y - 0.35 * bh };
      const start = vertical
        ? { x: run.parentElement.offsetLeft + 1, y: bh / 2 + 4 }
        : { x: F.x + from.offsetWidth - L.x + 0.15 * bw, y: end.y };
      const down = Math.max(0, end.y - start.y), across = Math.max(0, end.x - start.x);
      G = { vertical, bw, bh, start, end, down, across, fh: from.offsetHeight, arc: vertical ? 0 : -18,
        travel: Math.round(vertical ? down + across : Math.hypot(end.x - start.x, end.y - start.y)) };
      runway.dataset.travel = G.travel; // read by the frame check (box travel per width)
    };
    /** Phones: where the receding workshop photo's bottom-left corner is drawn (origin 0 0: scale, then rotateX, then the
     *  perspective), so the tag on it follows the corner instead of being left behind. */
    const cornerY = (s, deg) => { const h = s * G.fh, z = h * Math.sin(deg * RAD); return h * Math.cos(deg * RAD) * PERSP / (PERSP - z); };
    let lastInk = -1;
    const render = (p) => {
      if (!G) return;
      // The line draws out of the workshop photo (phones: down, then the step under the kitchen photo).
      if (G.vertical) {
        run.style.transform = `translate3d(0,${((seg(p, 0, 0.12) - 1) * 100).toFixed(2)}%,0)`;
        step.style.transform = `translate3d(${((seg(p, 0.12, 0.17) - 1) * 100).toFixed(2)}%,0,0)`;
      } else run.style.transform = `translate3d(${((seg(p, 0, 0.15) - 1) * 100).toFixed(2)}%,0,0)`;
      // The box travels it and comes to rest on the kitchen photo's corner (it stays there: one ending in every mode).
      const bt = seg(p, 0.1, 0.8), t = sine(bt);
      let cx, cy;
      if (G.vertical) { // down the line, then along the step, at one speed
        const d = t * (G.down + G.across);
        cx = G.start.x + Math.max(0, d - G.down); cy = G.start.y + Math.min(d, G.down);
      } else {
        cx = G.start.x + (G.end.x - G.start.x) * t;
        cy = G.start.y + (G.end.y - G.start.y) * t + Math.sin(Math.PI * bt) * G.arc;
      }
      const s = 0.92 + 0.08 * out(seg(p, 0.8, 1));
      box.style.transform = `translate3d(${(cx - G.bw / 2).toFixed(1)}px,${(cy - G.bh / 2).toFixed(1)}px,0) rotate(${(-4 * (1 - bt)).toFixed(2)}deg) scale(${s.toFixed(4)})`;
      // Near stall, far stall: the workshop recedes as you leave it; the kitchen comes forward as you reach it.
      const f = io(seg(p, 0, 0.7)), k = 1 - io(seg(p, 0.3, 1));
      const sf = 1 - (1 - FAR) * f, sk = 1 - (1 - FAR) * k;
      from.style.transform = `perspective(${PERSP}px) rotateX(${(TILT * f).toFixed(2)}deg) scale(${sf.toFixed(4)})`;
      to.style.transform = `perspective(${PERSP}px) rotateX(${(TILT * k).toFixed(2)}deg) scale(${sk.toFixed(4)})`;
      if (G.vertical) cap.style.transform = `translate3d(0,${(cornerY(sf, TILT * f) - G.fh).toFixed(1)}px,0)`;
      const po = (1 - k).toFixed(3);
      if (pool.style.opacity !== po) pool.style.opacity = po;
      // "hand-made for home-made" inks in, one part per step (a 240 ms CSS fade softens each step).
      const n = p < 0.55 ? 0 : Math.min(inks.length, 1 + Math.floor((p - 0.55) / 0.08));
      if (n !== lastInk) { lastInk = n; inks.forEach((w, i) => w.classList.toggle('is-ink', i < n)); }
    };

    // Follow. scrub() maps the scroll to proxy.p directly (scrub: true) and a gsap.quickTo draws it on power1.out: half a
    // second on phones (the walk of scrub .5), .35 s on wide screens, so the scene stops within 0.6 s of the wheel
    // (fix round 1, design C9). GSAP's own scrub follows on expo (81 % there 120 ms after a jump). Mounted mid-runway
    // (the visitor scrolled before the motion chunk landed): it glides from frame 0 to the scroll (0.5–1.6 s, power2.out)
    // instead of jumping. A position the browser set (reload, back, #hash: RESTORED) is drawn directly.
    const proxy = { p: 0 }, state = { p: 0 };
    const draw = () => render(state.p);
    let follow = null;
    const makeFollow = () => {
      const dur = G && !G.vertical ? 0.35 : 0.5;
      if (follow?.dur === dur) return;
      follow?.tween?.kill();
      follow = gsap.quickTo(state, 'p', { duration: dur, ease: 'power1.out', onUpdate: draw });
      follow.dur = dur;
    };
    let warm = false, glide = null;
    const warmUp = gsap.delayedCall(0.6, () => { warm = true; });
    const onProgress = () => {
      if (RESTORED && !warm) { follow(proxy.p, proxy.p); state.p = proxy.p; draw(); return; }
      if (glide) return; // it follows the latest scroll when it lands
      const gap = Math.abs(proxy.p - state.p);
      if (!warm && gap > 0.15) {
        glide = gsap.to(state, { p: proxy.p, duration: Math.min(1.6, Math.max(0.5, 2 * gap)), ease: 'power2.out', onUpdate: draw,
          onComplete: () => { glide = null; follow(proxy.p, state.p); } });
        return;
      }
      follow(proxy.p);
    };
    const tl = scrub(runway, { scrub: true, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true, onRefresh: () => { layout(); makeFollow(); draw(); } },
      (t) => t.to(proxy, { p: 1, ease: 'none', duration: 1, onUpdate: onProgress }));
    layout(); makeFollow(); render(0);

    // The header stays away from the moment the panel pins until the stage has left the top of the screen: scrolling
    // back up from Details never brings it over the panel (fix round 1 C3; round 2 B6: end 'bottom top', not 'bottom
    // bottom', so it no longer returns over the unpinned panel and pulls away again when the panel re-pins).
    const pin = ScrollTrigger.create({ trigger: runway, start: 'top top', end: 'bottom top', onToggle: (self) => holdHeader(self.isActive) });

    // will-change only while the panel is within a screen (the 3D budget rule of §3).
    const moving = [from, to, box, run, step, cap, pool];
    const wc = ScrollTrigger.create({ trigger: runway, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => moving.forEach((el) => { el.style.willChange = self.isActive ? (el === pool ? 'opacity' : 'transform') : ''; }) });

    return () => { // branch change (resize across 768): undo what this branch wrote
      glide?.kill(); follow?.tween?.kill(); warmUp.kill();
      tl?.scrollTrigger?.kill(); tl?.kill(); wc.kill(); pin.kill(); holdHeader(false);
      moving.forEach((el) => el.removeAttribute('style'));
      inks.forEach((w) => w.classList.remove('is-ink'));
      runway.classList.remove('is-live');
      delete runway.dataset.travel;
    };
  });
}
