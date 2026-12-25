// Audiences: "Find your creative advantage." The three audiences of facts/launch.json, one line each from Rohit's V13.5.1
// use-case cards, each as a card with a real mini visual (top covers, creator faces, the multiples) and the screen it starts in.
// Shopify port: sections/audiences.liquid.
import './section.css';
import { launch, topBy, coverImg, creators, avatar, fmtX, esc } from '../../lib/samples.js';

export const name = 'audiences';
const LINES = { Creators: 'Find your next breakout idea.', 'Personal brands': 'Become known for something.', 'Content strategists': 'Bring evidence to creative decisions.' }; // Rohit's V13.5.1 use-case cards
const START = { Creators: 'Explore', 'Personal brands': 'Creator Intelligence', 'Content strategists': 'Ranked by outlier' };
const top = topBy('outlier', 3);
const faces = ['thevarunmayya', 'hudabeauty', 'hormozi'].map((h) => creators.find((c) => c.handle === h)).filter(Boolean);
const VIS = {
  Creators: `<span class="aud__vis aud__vis--covers" aria-hidden="true">${top.map((v) => coverImg(v, { sizes: '30px' })).join('')}</span>`,
  'Personal brands': `<span class="aud__vis aud__vis--faces" aria-hidden="true">${faces.map((c) => avatar(c, 36)).join('')}</span>`,
  'Content strategists': `<span class="aud__vis aud__vis--x" aria-hidden="true">${top.map((v) => `<i class="x">${fmtX(v)}</i>`).join('')}</span>`,
};
export const render = () => `
<section class="aud" data-ground="light" aria-labelledby="aud-title">
  <div class="container">
    <p class="chapter"><span class="lean">06</span>Who it’s for</p>
    <h3 class="aud__t" id="aud-title">Find your creative advantage.</h3>
    <ul class="pane aud__list" role="list">${launch.audiences.map((a) => `<li class="card aud__item">${VIS[a] || ''}<span class="aud__txt"><b>${esc(a)}</b><span>${LINES[a]}</span></span><span class="aud__chip">${START[a]}</span></li>`).join('')}</ul>
  </div>
</section>`;
