// The illustrated Rohit: inline SVG rig, hero pose (CHARACTER.md §2–§4). Original art, drawn from the traits in
// CHARACTER.md §1 (source/assets/owner/*.png as identity reference); nothing traced, nothing from the reference site.
// Pure module (no DOM at import): the build prerenders rigSVG() into index.html for the hero (LCP), and sections
// clone it at runtime. Astro port: src/components/RkRig.astro + src/lib/rig.ts.
//
// Structure (viewBox 0 0 400 900, feet centre 200 880, figure 1 : 4.5):
//   <g id="{id}-pencil-layer">  construction lines (pencil), behind everything
//   <g id="{id}">               root, then parts back → front: legs, torso, arm-r, arm-l, head
//     each part = <g class="f" clip-path="url(#{id}-wipe)"> flat fills </g> + <g class="i"> ink, pathLength=1 </g>
//   The "layers" of CHARACTER.md §3 are therefore classes, not single groups, so a part's fill and ink move
//   together when the part rotates:  ink layer = `.i path` · fill layer = `.f` (one shared clip, #{id}-wipe,
//   driven by the CSS var --rk-fill 0..1 on the <svg>) · pencil layer = #{id}-pencil-layer.
//   rigLayers(svg) returns all three (ink sorted top → bottom, hair wave first) for the scene timelines.
// Character's right = viewer's left: #{id}-arm-r is on the left of the drawing.
// Skin, hair, beard, brows and eyes use fixed colours; only tee, trousers, shades and rim mix with --bg (§4).

export const RIG_VIEWBOX = '0 0 400 900';
export const RIG_SIZE = { width: 400, height: 900 };

/** Pivots (viewBox units) for gsap `svgOrigin` (CHARACTER.md §3, adjusted to this drawing). */
export const PIVOTS = {
  root: '200 880', torso: '200 552', head: '200 330', hairWave: '182 228', glasses: '200 232',
  browL: '209 219', browR: '191 219', beard: '200 322', armR: '122 348', armL: '278 348',
};

/* ---------- path helpers: numbers in absolute M/L/C/Q/Z paths are (x, y) pairs ---------- */
const mapPath = (d, fn) => {
  let i = 0, x = 0;
  return d.replace(/[MLCQZ]|-?\d*\.?\d+/gi, (t) => {
    if (/[a-z]/i.test(t)) { i = 0; return t; }
    const n = +t;
    if (i++ % 2 === 0) { x = n; return '\u0000'; } // hold x until y is known
    const [nx, ny] = fn(x, n);
    return `${+nx.toFixed(1)} ${+ny.toFixed(1)}`;
  }).replace(/\u0000\s*/g, '');
};
/** Mirror around x = 200 (the drawing's centre line). */
const flip = (d) => mapPath(d, (x, y) => [400 - x, y]);
/** The head is drawn large for detail, then scaled about the chin so the figure is 4.5 heads tall. */
const HK = 0.75, HX = 200, HY = 322;
const hp = (x, y) => [HX + (x - HX) * HK, HY + (y - HY) * HK];
const S = (d) => mapPath(d, hp);
/** The body is drawn on a simple grid, then fitted: shorter torso, longer legs, 5 % slimmer below the shoulders. */
const by = (y) => (y <= 330 ? y : y <= 570 ? 330 + (y - 330) * (222 / 240) : 552 + (y - 570) * (333 / 315));
const bx = (x, y) => 200 + (x - 200) * (1 - 0.05 * Math.max(0, Math.min(1, (y - 320) / 30)));
const B = (d) => mapPath(d, (x, y) => [bx(x, y), by(y)]);
const P = (d, cls = '') => `<path${cls ? ` class="${cls}"` : ''} d="${d}"/>`;
const I = (d, cls = '') => `<path${cls ? ` class="${cls}"` : ''} pathLength="1" d="${d}"/>`;

/* ---------- part geometry (hand-drawn: control points carry a slight wobble on purpose) ---------- */

// Legs: charcoal trousers, dark shoes. Weight sits on the drawing's right leg (contrapposto).
const LEG_L = B('M124 566 L201 566 L200 640 C197 716 193 786 190 848 L146 849 C141 776 132 690 125 622 Z');
const LEG_R = B('M276 566 L199 566 L200 640 C204 716 209 786 212 848 L255 848 C259 776 268 690 275 622 Z');
const LEG_SHADE = B('M262 600 C266 690 258 780 255 848 L246 848 C252 770 258 690 262 600 Z M200 640 C203 700 206 760 209 820 C206 760 204 700 200 640 Z');
const SHOE_L = B('M146 845 C138 856 126 866 124 875 C126 884 150 886 170 885 C184 884 192 880 192 872 C192 862 191 853 190 845 Z');
const SHOE_R = flip(SHOE_L);

// Torso: tee (trapezoid; the straight sleeves live on the arms), neck.
const NECK = B('M180 300 L180 334 C190 342 210 342 220 334 L220 300 Z');
const NECK_SHADE = B('M180 304 C190 320 210 320 220 304 L220 328 C210 336 190 336 180 328 Z');
const TEE = B('M178 329 C160 333 140 337 122 345 C110 351 104 362 103 376 L108 432 C112 482 118 528 122 570 C172 578 228 578 278 570 C282 528 288 482 292 432 L297 376 C296 362 290 351 278 345 C260 337 240 333 222 329 C213 339 187 339 178 329 Z');
const TEE_SHADE = B('M266 342 C284 349 295 360 297 376 L292 432 C288 482 282 528 278 570 C270 572 262 573 254 574 C266 520 272 440 266 342 Z');
const TEE_HEM = B('M122 570 C172 578 228 578 278 570');
const COLLAR = B('M182 332 C191 345 209 345 218 332');
const CREASES = B('M138 522 C149 532 161 536 173 538 M240 542 C251 537 259 530 265 521 M150 396 C160 404 170 408 180 410');

// Arms (down pose), drawn for the character's right (drawing's left); the left arm is the mirror.
const SLEEVE = B('M124 343 C106 347 93 358 88 377 L78 436 C92 444 109 446 120 441 L113 386 Z');
const ARM = B('M82 436 C76 458 76 480 80 498 C83 520 87 544 90 566 L111 566 C111 544 109 520 109 502 C110 484 113 462 116 443 Z');
const ARM_SHADE = B('M104 448 C104 470 102 494 103 512 C104 534 107 552 109 566 L111 566 C111 544 109 520 109 502 C110 484 113 462 116 443 Z');
const ARM_OUT = B('M82 436 C76 458 76 480 80 498 C83 520 87 544 90 566');
const ARM_IN = B('M111 566 C111 544 109 520 109 502 C110 484 113 462 116 443');
const HAND = B('M89 563 C82 580 83 603 91 616 C97 626 109 625 113 614 C118 600 117 582 112 563 Z');
const HAND_INK = B('M89 563 C82 580 83 603 91 616 C97 626 109 625 113 614 C118 600 117 582 112 563');
const THUMB = B('M111 576 C120 581 122 592 115 601');

// Arm-r "thumb-tap" pose: elbow tucked in by the ribs, forearm rises across the chest, index finger pushes the
// glasses up at the top of the right lens. Upper arm sits behind the head; forearm + hand are drawn in front of it.
const TAP_SLEEVE = 'M124 343 C108 346 98 356 95 372 L92 400 C104 406 118 406 126 400 L128 376 Z';
const TAP_UPPER = 'M94 398 C92 410 94 424 100 432 C110 440 124 434 126 422 L126 400 Z';
const TAP_FORE = 'M98 424 C110 386 124 342 139 298 L163 306 C149 350 135 394 122 434 C116 442 100 438 98 424 Z';
const [gx, gy] = hp(160, 196); // top of the right lens, after the head scale
const TAP_HAND = 'M136 304 C129 289 133 271 146 264 C158 258 171 264 173 277 C175 291 168 303 160 309 Z';
const TAP_FINGER = `M151 268 C154 254 ${gx - 6} ${gy + 14} ${gx - 3} ${gy + 3} C${gx - 1} ${gy - 3} ${gx + 6} ${gy - 2} ${gx + 5} ${gy + 4} C${gx + 3} ${gy + 18} 166 256 164 270 Z`;
const TAP_KNUCKLES = 'M139 286 C145 282 152 282 158 286 M140 296 C146 292 153 292 159 296';
// Arm-l "offer" pose (06 REPEAT): elbow out, forearm forward, a pencil held out to the visitor, tip down-right.
const OFFER_SLEEVE = 'M276 343 C292 346 304 356 308 372 L318 408 C306 414 292 414 284 408 L274 376 Z';
const OFFER_UPPER = 'M286 406 L316 404 C320 418 324 432 326 444 C326 458 306 462 302 450 C298 436 292 420 286 406 Z';
const OFFER_FORE = 'M302 446 C320 434 340 420 358 408 L370 426 C352 440 334 452 318 462 C308 466 300 456 302 446 Z';
const OFFER_HAND = 'M352 404 C360 394 376 394 382 404 C388 414 382 428 372 432 C362 436 352 428 350 418 Z';
const PENCIL = 'M362 388 L373 382 L396 432 L385 438 Z';
const PENCIL_TIP = 'M385 438 L396 432 L395 452 Z';
const PENCIL_LEAD = 'M392 446 L395 444 L395 452 Z';
/** Crop views (viewBox) for docks and chapter slots. */
export const RIG_VIEWS = { full: [0, 0, 400, 900], bust: [56, 96, 288, 336], half: [30, 96, 360, 500] };

// Head (drawn at full size; S() scales it).
const FACE = 'M150 126 C176 118 225 118 250 126 C264 136 270 152 270 172 L271 214 C271 248 258 282 228 300 C214 308 186 308 172 300 C142 282 129 248 129 214 L130 172 C130 152 136 136 150 126 Z';
// Flat shade: the hair's shadow on the forehead + the cheek away from the light.
// Flat shade: the hair's shadow just under the hairline + the cheek away from the light.
const FACE_SHADE = 'M136 192 C138 180 142 170 146 164 C154 156 162 152 168 160 C174 156 180 152 184 146 C196 144 210 146 220 150 C230 148 240 150 248 156 C256 162 262 172 266 184 C262 176 256 168 248 164 C238 158 228 156 218 158 C206 154 194 152 188 152 C182 160 176 166 168 168 C160 162 152 166 146 172 C142 178 138 184 136 192 Z M262 212 C268 218 271 222 271 228 C271 240 268 250 263 258 C263 242 264 226 262 212 Z';
const EAR_L = 'M132 194 C119 188 112 202 115 219 C118 234 125 243 133 240 Z';
const EAR_IN_L = 'M124 205 C121 214 123 225 128 230';
// Hair r3 (2026-11-06, owner ref: Desktop hf_20260910 podcast photo + newlook-indoor-selfie): medium-length, thick,
// tousled waves; moderate lift, sides full over the ear tops and flicking out at the nape, a wavy fringe with one lock
// on the forehead. Beard r3: clean diagonal cheek line, short on the cheeks, longer rounded chin. Previous r2 notes:
// r2 redraw: thick, swept up and back in 3–4 large SMOOTH S-wave masses (no scallops,
// no ringlets). Front-crown lift ≈ 11 % of head height above r1 (top y≈56), peaking left of centre and sweeping back
// toward his left (viewer's right). Sides fall softly and end mid-ear (y≈214). Hairline is an M: centre y≈128,
// temple corners at (150,150)/(250,150). Mass separations are ink; sheen is a near-black band (#2A2624), never grey.
const HAIR_BACK = 'M126 226 C116 226 110 216 112 204 C106 194 106 180 112 170 C106 154 110 134 122 122 C126 104 142 90 162 88 C174 78 194 74 212 78 C232 74 254 82 264 96 C280 100 292 116 292 132 C300 146 298 164 290 174 C294 190 288 206 276 212 C276 222 272 228 270 226 L270 172 C266 140 236 124 200 124 C164 124 134 140 130 172 Z';
// Outer outline (the face hides the inner edge).
const HAIR_BACK_INK = 'M126 226 C116 226 110 216 112 204 C106 194 106 180 112 170 C106 154 110 134 122 122 C126 104 142 90 162 88 C174 78 194 74 212 78 C232 74 254 82 264 96 C280 100 292 116 292 132 C300 146 298 164 290 174 C294 190 288 206 276 212 C276 222 272 228 270 226';
// Front mass: a slim dark rim of the back shows around it; its lower edge is the M hairline.
const WAVE = 'M132 200 C122 192 118 180 120 168 C114 154 118 136 130 126 C134 110 148 98 166 96 C178 86 196 82 212 86 C230 82 250 90 258 102 C272 106 284 120 284 134 C290 148 288 162 280 170 C282 184 278 196 270 202 C268 188 266 176 262 166 C256 154 244 146 230 142 C222 146 214 146 208 142 C200 138 192 138 184 140 C180 148 176 156 168 160 C170 152 168 146 164 144 C156 148 148 154 144 160 C138 170 136 184 132 200 Z';
const HAIRLINE = 'M270 202 C268 188 266 176 262 166 C256 154 244 146 230 142 C222 146 214 146 208 142 C200 138 192 138 184 140 C180 148 176 156 168 160 C170 152 168 146 164 144 C156 148 148 154 144 160 C138 170 136 184 132 200';
// Mass separations: long S-curves rising off the hairline and sweeping back to his left.
const WAVE_LOCKS = 'M170 98 C162 112 162 128 172 138 M210 86 C218 100 218 116 208 128 C200 134 192 138 184 140 M252 100 C242 112 240 126 250 140 M130 128 C140 136 144 148 140 160 M282 132 C272 140 268 152 272 164 M122 172 C130 180 132 192 128 200 M112 206 C116 216 122 222 128 222';
const WAVE_HI = 'M180 104 C192 94 206 92 214 98 C202 100 192 106 184 114 Z M234 98 C248 100 258 108 262 118 C252 112 242 108 234 106 Z M126 150 C128 140 132 134 140 130 C136 138 132 146 130 156 Z';
const FLYAWAYS = 'M200 80 C208 72 220 72 228 78 M262 96 C270 92 278 96 280 102';
const BEARD = 'M130 206 C130 238 138 262 154 282 C170 306 186 334 200 338 C214 334 230 306 246 282 C262 262 270 238 270 206 L262 206 C260 232 250 248 236 254 C228 258 222 258 216 257 C208 255 192 255 184 257 C178 258 172 258 164 254 C150 248 140 232 138 206 Z';
// Outer beard edge with short hair flicks at the jaw (ink only).
const BEARD_EDGE = 'M130 208 C130 238 138 262 153 280 L149 285 L157 287 C172 308 186 334 200 338 C214 334 228 308 243 287 L251 285 L247 280 C262 262 270 238 270 208';
const BEARD_IN = 'M138 206 C140 232 150 248 164 254 C172 258 178 258 184 257 M262 206 C260 232 250 248 236 254 C228 258 222 258 216 257';
const BEARD_TEX = 'M156 270 L152 278 M168 292 L165 300 M232 292 L235 300 M244 270 L248 278 M200 320 L200 330 M188 312 L186 322 M212 312 L214 322';
const STACHE = 'M164 272 C170 254 188 247 200 255 C212 247 230 254 236 272 C230 266 216 262 200 265 C184 262 170 266 164 272 Z';
const LIP = 'M186 270 C194 267 206 267 214 270 C209 279 191 279 186 270 Z';
const NOSE = 'M201 213 C200 226 197 234 192 240 C196 246 204 246 210 241';
const NOSE_SHADE = 'M203 218 C206 228 211 236 210 241 C205 239 203 228 203 218 Z';
const EYE_L = 'M155 209 C162 201 179 199 190 207 C182 214 166 216 155 209 Z';
const HEAVY_L = 'M153 208 C161 199 180 196 192 206 C182 204 166 204 153 210 Z';
const CREASE_L = 'M158 199 C166 194 180 194 188 199';
const LID_LINE_L = 'M153 209 C161 199 180 196 192 206';
const LASH_L = 'M156 210 C166 215 181 214 189 208';
const BROW_L = 'M150 183 C162 178 177 177 191 181';
const LENS_L = 'M146 204 L155 194 L190 194 L196 203 L190 219 L156 220 Z';
const FRAME = `${LENS_L} ${flip(LENS_L)} M196 201 L204 201 M146 203 L131 199 M254 203 L269 199`;
const GLINT = 'M151 210 L158 199';

// Mouth swaps: [lip / opening fill, line]. The beard hides the corners, so each shape reads through the lower lip.
const MOUTHS = {
  closed: ['M186 266 C194 264 206 264 214 266 C209 276 191 276 186 266 Z', 'M186 266 C194 268 206 268 214 266'],
  smile: ['M181 263 C192 270 208 270 219 263 C213 280 187 280 181 263 Z', 'M181 263 C192 270 208 270 219 263'],
  'talk-a': ['M185 263 C194 261 206 261 215 263 C212 281 188 281 185 263 Z', 'M185 263 C194 261 206 261 215 263 C212 281 188 281 185 263 Z'],
  'talk-o': ['M192 262 C196 259 204 259 208 262 C211 270 207 279 200 279 C193 279 189 270 192 262 Z', 'M192 262 C196 259 204 259 208 262 C211 270 207 279 200 279 C193 279 189 270 192 262 Z'],
};

// Pencil: construction (proportion ticks are 1 : 4.5, one head per tick) + a loose pencil copy of the outlines.
const HEAD_GUIDE = S('M200 109 C253 109 296 152 296 205 C296 258 253 301 200 301 C147 301 104 258 104 205 C104 152 147 109 200 109 Z');
const [, eyeY] = hp(0, 208);
const TICKS = [106, 279, 452, 625, 798, 885].map((y, i) => `M${i === 5 ? 30 : 26} ${y} L42 ${y}`).join(' ');
const CONSTRUCTION = [
  'M200 22 L200 894', HEAD_GUIDE,
  `M120 ${eyeY} L280 ${eyeY}`,
  B('M66 346 L334 346 M104 346 L122 568 L278 568 L296 346'),
  B('M108 568 L292 568 M120 742 L280 742'),
  B('M98 360 L88 470 L100 566 M302 360 L312 470 L300 566'),
  `M34 106 L34 885 ${TICKS}`,
  'M110 882 C110 870 290 870 290 882 C290 894 110 894 110 882 Z',
];
const SKETCH = [S(WAVE), S(FACE), S(BEARD_EDGE), S(FRAME), TEE, SLEEVE, flip(SLEEVE), ARM, flip(ARM), HAND_INK, flip(HAND_INK), LEG_L, LEG_R, SHOE_L, SHOE_R];

const vis = (on) => (on ? '' : ' display="none"');

/**
 * Hero pose markup. Options:
 *  id       – id prefix (default 'rk' → #rk-root, #rk-head, #rk-glasses …). Use a unique id per instance on a page.
 *  state    – 'final' (inked, coloured, awake: the reduced-motion / no-JS frame) or 'sketch' (pencil only, eyes
 *             closed; applied by CSS only when JS runs and motion is allowed).
 *  mouth    – closed | smile | talk-a | talk-o
 *  armR     – down | tap
 *  title    – accessible name (role="img"); `decorative: true` hides it from assistive tech instead.
 */
export function rigSVG({ id = 'rk', state = 'final', mouth = 'smile', armR = 'down', armL = 'down', view = 'full', title = 'Illustrated Rohit Khatri: thick wavy black hair, groomed full beard, thin hexagon glasses, dark tee', decorative = false, className = '', glasses = true } = {}) {
  const f = `<g class="f" clip-path="url(#${id}-wipe)">`;
  const ids = (n) => `id="${id}-${n}"`;
  const a11y = decorative ? 'aria-hidden="true" focusable="false"' : `role="img" aria-labelledby="${id}-title"`;
  const [p1x, p1y] = hp(172.5, 208), [p2x] = hp(227.5, 208);
  const pupil = (cx) => `<circle class="pupil" cx="${+cx.toFixed(1)}" cy="${+p1y.toFixed(1)}" r="3.6"/>`;
  const eye = (side, eyeD, lidD, lashD, heavyD, creaseD) => `<g ${ids(`eye-${side}`)}>${f}${P(S(eyeD), 'wh')}${pupil(side === 'r' ? p1x : p2x)}${P(S(heavyD), 'sk')}</g><g class="lid">${f}${P(S(eyeD), 'sk')}</g>${I(S(lashD), 'i-lash')}</g><g class="i">${I(S(lidD), 'lidl')}</g></g>`;
  const vb = RIG_VIEWS[view] || RIG_VIEWS.full;
  return `<svg class="rk rk--${state} rk--${view}${className ? ` ${className}` : ''}" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}" ${a11y} data-rig="${id}">${decorative ? '' : `<title id="${id}-title">${title}</title>`}
<defs><clipPath id="${id}-wipe" clipPathUnits="userSpaceOnUse"><rect class="rk-wipe" x="-30" y="0" width="460" height="900"/></clipPath><clipPath id="${id}-lens"><path d="${S(LENS_L)} ${S(flip(LENS_L))}"/></clipPath></defs>
<g ${ids('pencil-layer')} class="p">${CONSTRUCTION.map((d) => I(d)).join('')}<g class="p-fig" transform="translate(2.5 1.5)">${SKETCH.map((d) => I(d)).join('')}</g></g>
<g ${ids('root')}>
<ellipse class="f-shadow" cx="200" cy="883" rx="94" ry="7"/>
<g ${ids('legs')}>${f}${P(LEG_L, 'tr')}${P(LEG_R, 'tr')}${P(LEG_SHADE, 'tr-s')}${P(SHOE_L, 'sho')}${P(SHOE_R, 'sho')}${P(B('M134 871 C148 867 166 866 180 868 M220 868 C234 866 252 867 266 871'), 'rim')}</g><g class="i">${I(LEG_L)}${I(LEG_R)}${I(B('M124 579 L276 579 M200 582 L200 628'), 't')}${I(B('M164 612 C165 700 166 780 167 846 M236 612 C235 700 234 780 233 846'), 't c')}${I(SHOE_L)}${I(SHOE_R)}</g></g>
<g ${ids('torso')}>${f}${P(NECK, 'sk')}${P(NECK_SHADE, 'sh')}${P(TEE, 'te')}${P(TEE_SHADE, 'cs')}${P(B('M110 384 C113 446 118 512 123 560'), 'rim')}</g><g class="i">${I(TEE)}${I(COLLAR, 't')}${I(B('M180 302 L180 330 M220 302 L220 330'), 't')}${I(CREASES, 't c')}</g></g>
<g ${ids('arm-r')} data-pose="${armR}">
<g data-arm="down"${vis(armR === 'down')}>${f}${P(ARM, 'sk')}${P(ARM_SHADE, 'sh')}${P(HAND, 'sk')}${P(SLEEVE, 'te')}${P(B('M90 382 L81 432'), 'rim')}</g><g class="i">${I(SLEEVE)}${I(ARM_OUT)}${I(ARM_IN)}${I(HAND_INK)}${I(THUMB, 't')}</g></g>
<g data-arm="tap"${vis(armR === 'tap')}>${f}${P(TAP_UPPER, 'sk')}${P(TAP_SLEEVE, 'te')}</g><g class="i">${I(TAP_SLEEVE)}${I(TAP_UPPER)}</g></g></g>
</g>
<g ${ids('arm-l')} data-pose-l="${armL}">
<g data-arm-l="down"${vis(armL === 'down')}>${f}${P(flip(ARM), 'sk')}${P(flip(HAND), 'sk')}${P(flip(ARM_SHADE), 'sh')}${P(flip(SLEEVE), 'te')}${P(B('M309 384 C312 400 316 418 318 432'), 'cs-line')}</g><g class="i">${I(flip(SLEEVE))}${I(flip(ARM_OUT))}${I(flip(ARM_IN))}${I(flip(HAND_INK))}${I(flip(THUMB), 't')}</g></g>
<g data-arm-l="offer"${vis(armL === 'offer')}>${f}${P(OFFER_UPPER, 'sk')}${P(OFFER_FORE, 'sk')}${P(OFFER_SLEEVE, 'te')}${P(PENCIL, 'pen')}${P(PENCIL_TIP, 'pen-tip')}${P(PENCIL_LEAD, 'sho')}${P(OFFER_HAND, 'sk')}</g><g class="i">${I(OFFER_SLEEVE)}${I(OFFER_UPPER)}${I(OFFER_FORE)}${I(PENCIL)}${I(PENCIL_TIP, 't')}${I(OFFER_HAND)}${I('M358 412 C364 408 372 408 378 412', 't')}</g></g>
</g>
<g ${ids('head')}>
<g ${ids('hair-back')}>${f}${P(S(HAIR_BACK), 'hr')}</g><g class="i">${I(S(HAIR_BACK_INK))}</g></g>
<g ${ids('face')}>${f}${P(S(EAR_L), 'sk')}${P(S(flip(EAR_L)), 'sh')}${P(S(FACE), 'sk')}${P(S(FACE_SHADE), 'sh')}</g><g class="i">${I(S(EAR_L))}${I(S(flip(EAR_L)))}${I(S(EAR_IN_L), 't')}${I(S(flip(EAR_IN_L)), 't')}${I(S('M131 174 C130 152 136 136 150 126 M250 126 C264 136 270 152 270 174'), 't')}</g></g>
<g ${ids('beard')}>${f}${P(S(BEARD), 'bd')}${P(S(STACHE), 'hr')}</g><g class="i">${I(S(BEARD_EDGE))}${I(S(BEARD_IN), 't')}${I(S(BEARD_TEX), 't tex')}${I(S(STACHE), 't')}</g>
<g ${ids('mouth')}>${Object.entries(MOUTHS).map(([k, [fill, ink]]) => `<g data-mouth="${k}"${vis(k === mouth)}>${f}${P(S(fill), k.startsWith('talk') ? 'mo' : 'lip')}</g>${I(S(ink), 'i-m')}</g>`).join('')}</g></g>
<g ${ids('nose')}>${f}${P(S(NOSE_SHADE), 'sh')}</g><g class="i">${I(S(NOSE), 't')}</g></g>
${eye('r', EYE_L, LID_LINE_L, LASH_L, HEAVY_L, CREASE_L)}
${eye('l', flip(EYE_L), flip(LID_LINE_L), flip(LASH_L), flip(HEAVY_L), flip(CREASE_L))}
<g ${ids('brow-r')} class="i brow">${I(S(BROW_L))}</g>
<g ${ids('brow-l')} class="i brow">${I(S(flip(BROW_L)))}</g>
<g ${ids('hair-wave')}>${f}${P(S(WAVE), 'hf')}${P(S(WAVE_HI), 'hl')}</g><g class="i">${I(S(HAIRLINE))}${I(S(WAVE_LOCKS), 't')}${I(S(FLYAWAYS), 't')}</g></g>
<g ${ids('glasses')}${glasses ? '' : ' display="none"'}><g class="f-lens">${P(S(LENS_L), 'lens')}${P(S(flip(LENS_L)), 'lens')}</g><g class="i">${I(S(FRAME), 'frame')}</g><g clip-path="url(#${id}-lens)"><path class="glint" d="${S(GLINT)}"/></g></g>
<g ${ids('tap-hand')} data-arm="tap"${vis(armR === 'tap')}>${f}${P(TAP_FORE, 'sk')}${P(TAP_HAND, 'sk')}${P(TAP_FINGER, 'sk')}</g><g class="i">${I(TAP_FORE)}${I(TAP_HAND)}${I(TAP_FINGER)}${I(TAP_KNUCKLES, 't')}</g></g>
</g>
</g>
</svg>`;
}

/** Elements the scene timelines need, from a mounted rig <svg>. Ink paths are sorted top → bottom. */
export function rigLayers(svg) {
  const id = svg.dataset.rig;
  const q = (s) => svg.querySelector(s);
  const ink = [...svg.querySelectorAll('.i path, .i-lash')].filter((p) => !p.closest('[display="none"]'));
  const top = (p) => { try { return p.getBBox().y; } catch { return 0; } };
  ink.sort((a, b) => top(a) - top(b));
  return {
    svg, id,
    root: q(`#${id}-root`), armL: q(`#${id}-arm-l`), tapHand: q(`#${id}-tap-hand`), head: q(`#${id}-head`), torso: q(`#${id}-torso`), glasses: q(`#${id}-glasses`),
    pencil: svg.querySelectorAll(`#${id}-pencil-layer path`), ink,
    fills: svg.querySelectorAll('.f'),
    lids: svg.querySelectorAll('.lid'), // animate the CSS var --lid (0 open, 1 closed) pupils: svg.querySelectorAll('.pupil'),
    pupils: svg.querySelectorAll('.pupil'), glint: q('.glint'), browL: q(`#${id}-brow-l`), browR: q(`#${id}-brow-r`),
  };
}

/** Visibility swaps (never morphs): mouth shape and arm-r pose. */
export function setMouth(svg, mouth) {
  svg.querySelectorAll('[data-mouth]').forEach((g) => g.setAttribute('display', g.dataset.mouth === mouth ? 'inline' : 'none'));
}
export function setArmL(svg, pose) {
  svg.querySelectorAll('[data-arm-l]').forEach((g) => g.setAttribute('display', g.dataset.armL === pose ? 'inline' : 'none'));
}
export function setArmR(svg, pose) {
  svg.querySelectorAll('[data-arm]').forEach((g) => g.setAttribute('display', g.dataset.arm === pose ? 'inline' : 'none'));
  const arm = svg.querySelector('[data-pose]'); if (arm) arm.dataset.pose = pose;
}
