// MCP (planned), as the drafts' navy band: the connector graphic (Viralfind — MCP — ChatGPT, Claude, the marks from the
// owner's V11 draft) over the chat card, inside one translucent panel. The chat card
// plays once in view: his ask shows at once, Viralfind answers with three real outliers 400 ms apart, then his reply is typed
// word for word. One action under the copy, as his draft. The card has its finished height from the first paint (ghost text sizes the bubbles), so nothing below it
// moves while it types. Parity with the competitor: never "first" or "only". No button, no link. Reduced motion shows it finished.
import './section.css';
import { launch, videos, times, fmtX, esc, appmarks, insights, CTA } from '../../lib/samples.js';
import { onceInView, prefersReduced } from '../../lib/motion.js';
import { spark } from '../header/section.js';
const m = launch.mcp;
const ai = [...videos.filter((v) => v.niche === 'AI & Tech')].sort((a, b) => times(b) - times(a));
export const name = 'mcp';
export const render = () => `
<section class="mc" id="mcp" data-ground="stage" aria-labelledby="mc-title">
  <div class="glow" aria-hidden="true"></div>
  <div class="container mc__in">
    <div class="mc__copy">
      <p class="eyebrow">${esc(m.kicker)}</p>
      <h2 class="h2 h2--quiet" id="mc-title">${esc(m.title)}</h2>
      <p class="lead">${esc(m.lead)}</p>
      <div class="mc__act"><button class="btn btn--solid" type="button" data-signup="ChatGPT and Claude connection (planned)" data-solid data-track="cta_mcp">${CTA}</button></div>
      <p class="mc__status">${esc(m.status)} ${esc(m.marks_note)}</p>
    </div>
    <div class="mc__vis">
      <div class="cx" aria-hidden="true">
        <div class="cx__vf">${spark('cx__spark')}<b>Viralfind</b><span>Content intelligence</span></div>
        <div class="cx__link"><i></i><span class="chip">MCP</span><i></i></div>
        <div class="cx__apps"><span class="cx__app"><span class="appmark">${appmarks.openai}</span>ChatGPT</span><span class="cx__app"><span class="appmark appmark--claude">${appmarks.claude}</span>Claude</span></div>
      </div>
    <div class="win card" data-win>
      <div class="chrome"><span class="appmark appmark--sm">${appmarks.openai}</span><span class="win__label">ChatGPT · ${esc(m.example.label)}</span><span class="win__dot" aria-hidden="true"></span></div>
      <div class="win__body">
        <p class="win__ask" data-type="${esc(m.example.ask)}"><em class="ghost" aria-hidden="true">${esc(m.example.ask)}</em><span><b></b><i class="caret"></i></span></p>
        <div class="win__tool is-wait" data-tool>
          <p class="win__ctx">${spark()}${esc(m.example.context)}</p>
          <ol class="win__res" role="list">${ai.map((v) => `<li><b>${esc(v.title)}</b><span>@${esc(v.handle)}</span><i class="x">${fmtX(v)}</i><em>${esc(insights.videos[v.id].hooks[0])}</em></li>`).join('')}</ol>
        </div>
        <p class="win__reply is-wait" data-type="${esc(m.example.reply)}"><em class="ghost" aria-hidden="true">${esc(m.example.reply)}</em><span><b></b><i class="caret"></i></span></p>
      </div>
    </div>
    </div>
  </div>
</section>`;

export function mount(el) {
  const win = el.querySelector('[data-win]');
  const type = (p, done) => {
    const text = p.dataset.type, span = p.querySelector('span > b');
    p.classList.remove('is-wait');
    if (prefersReduced()) { span.textContent = text; p.classList.add('is-done'); return done(); }
    let i = 0;
    const tick = () => { span.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 22 + Math.random() * 30); else { p.classList.add('is-done'); done(); } };
    tick();
  };
  onceInView(win, () => {
    const ask = el.querySelector('.win__ask'), tool = el.querySelector('[data-tool]');
    ask.querySelector('span > b').textContent = ask.dataset.type; ask.classList.remove('is-wait'); ask.classList.add('is-done');
    const show = () => { tool.classList.remove('is-wait'); tool.classList.add('is-on'); setTimeout(() => type(el.querySelector('.win__reply'), () => {}), prefersReduced() ? 0 : 1300); };
    if (prefersReduced()) show(); else setTimeout(show, 300);
  }, 0.25);
}
