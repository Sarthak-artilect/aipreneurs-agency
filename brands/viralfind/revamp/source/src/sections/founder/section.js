// The founder, as the drafts' "creator playbook" section: white, the playbook's title, his lead and three lessons (open in
// place) on the left; a navy gradient card on the right with the playbook line, Rohit's portrait, name, role, handle, his
// background from his own site and one playbook line (a step, not a recorded quote). Every line is his own from the
// 2026-11-30 drafts; no numbers.
import './section.css';
import { launch, esc } from '../../lib/samples.js';
import { ROOT } from '../../lib/data.js';
import { onceInView } from '../../lib/motion.js';
const f = launch.founder, pb = launch.playbook;
const QUOTE = pb.lessons[2][1][0];
export const name = 'founder';
export const render = () => `
<section class="fo" id="founder" aria-labelledby="fo-title">
  <div class="container fo__in">
    <div class="fo__copy">
      <p class="eyebrow">The Viralfind creator playbook</p>
      <h2 class="h2 h2--quiet" id="fo-title">${esc(pb.title)}</h2>
      <p class="lead">${esc(pb.lead)}</p>
      <ol class="pb__index" role="list">
        ${pb.lessons.map(([t, steps], i) => `<li><details name="playbook"><summary data-track="founder_lesson" data-track-value="${i + 1}"><span class="pb__n">0${i + 1}</span><span>${esc(t)}</span><i aria-hidden="true"></i></summary><ol>${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details></li>`).join('')}
      </ol>
      <p class="pb__status">${esc(pb.status)} ${esc(pb.disclaimer)}</p>
    </div>
    <div class="desk" data-ground="stage">
      <div class="glow" aria-hidden="true"></div>
      <div class="desk__in">
        <p class="eyebrow">${esc(pb.name)}</p>
        <p class="desk__h">From research to your <b>next great idea.</b></p>
        <p class="desk__with">${esc(pb.with)}</p>
        <div class="desk__who">
          <img class="desk__cover" src="${ROOT}img/founder/rohit-portrait.webp" srcset="${ROOT}img/founder/rohit-portrait-s.webp 240w, ${ROOT}img/founder/rohit-portrait.webp 480w" sizes="(min-width: 900px) 110px, 84px" width="480" height="480" alt="${esc(f.name)}" loading="lazy" decoding="async">
          <div>
            <p class="desk__name">${esc(f.name)}</p>
            <p class="desk__role">${esc(f.role)} · ${esc(f.handle)}</p>
            <p class="desk__bio">${esc(f.background)}</p>
          </div>
        </div>
        <p class="desk__quote"><span>From his playbook</span>${esc(QUOTE)}</p>
        <div class="desk__act"><button class="btn btn--solid" type="button" data-signup="The Creator Playbook (planned)" data-solid data-track="cta_playbook">Register interest in the playbook →</button></div>
      </div>
    </div>
  </div>
</section>`;

export function mount(el) {
  onceInView(el.querySelector('.desk'), () => el.querySelector('.desk').classList.add('is-on'), 0.15);
}
