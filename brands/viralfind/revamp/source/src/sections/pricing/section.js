// Pricing from source/plans.json (the owner's own config): Creator and Growth in ₹ and $, 25 and 60 credits, both not
// open yet; Studio is a future plan and stays off the page. The drafts' cards: name, who it is for, the price, a check
// list, Register interest (nothing is charged). Monthly or yearly (two months free: 10 × the monthly price a year). The
// switches roll the digits. The flagship shows its advantage over the first plan, computed from the config. Tax is never a figure.
import './section.css';
import { plans, planCommon, regions, money, esc } from '../../lib/samples.js';
import { onceInView, prefersReduced } from '../../lib/motion.js';

export const name = 'pricing';
const many = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
const base = plans.find((p) => !p.featured);
const ratio = (a, b) => `${(Math.round((a / b) * 10) / 10).toString()}×`;
const YEAR = 10; // two months free
const yearly = (p, r) => `${regions[r].symbol}${(p[r] * YEAR).toLocaleString('en-IN')}`;
const perMonth = (p, r) => `${regions[r].symbol}${Math.round((p[r] * YEAR) / 12).toLocaleString('en-IN')}`;
const priceLine = (p, r, period) => (period === 'year' ? `<b data-price="${p.name}">${yearly(p, r)}</b><span>/ year</span>` : `<b data-price="${p.name}">${money(p, r)}</b><span>/ month</span>`);
const billLine = (p, r, period) => (period === 'year' ? `About ${perMonth(p, r)} a month · two months free · before applicable taxes · not open yet` : 'Monthly · before applicable taxes · not open yet');
const card = (p) => `
<article class="pl card${p.featured ? ' pl--on' : ''}" aria-labelledby="pl-${p.name}">
  <div class="pl__top"><h3 id="pl-${p.name}">${p.name}</h3>${p.featured ? '<span class="chip chip--dashed">Flagship plan</span>' : ''}</div>
  <p class="pl__for">${esc(p.for)}</p>
  <p class="pl__price" data-priceline="${p.name}">${priceLine(p, 'india', 'month')}</p>
  <p class="pl__bill" data-bill="${p.name}">${billLine(p, 'india', 'month')}</p>
  <button class="btn ${p.featured ? 'btn--solid' : 'btn--ghost'}" type="button" data-signup="${p.name} plan, ${money(p, 'india')} a month" data-plan="${p.name}" data-region-key="india" data-track="cta_plan" data-track-value="${p.name.toLowerCase()}">Register interest →</button>
  ${p.featured && base ? `<p class="pl__more">${ratio(p.credits, base.credits)} the credits · ${ratio(p.creators, base.creators)} the monitored creators</p>` : ''}
  <ul class="check pl__list">
    <li><span><b>${p.credits}</b> intelligence credits / month</span></li>
    <li><span>Up to <b>${p.creators}</b> monitored creators</span></li>
    <li><span>${many(p.brands, 'brand')} · ${many(p.users, 'user')}</span></li>
    ${planCommon.map((c) => `<li><span>${esc(c)}</span></li>`).join('')}
  </ul>
</article>`;
export const render = () => `
<section class="pr" id="pricing" aria-labelledby="pr-title">
  <div class="container">
    <div class="pr__head">
      <p class="eyebrow">Pricing</p>
      <h2 class="h2" id="pr-title">Invest in your <b>creative advantage.</b></h2>
      <p class="lead">Explore the proposed plans and register your interest. No payment is collected when you join early access.</p>
      <div class="pr__switches">
        <div class="seg pr__period" role="group" aria-label="Billing period">
          <button type="button" data-period="month" aria-pressed="true" data-track="pricing_period" data-track-value="month">Monthly</button>
          <button type="button" data-period="year" aria-pressed="false" data-track="pricing_period" data-track-value="year">Yearly <small>2 months free</small></button>
        </div>
        <div class="seg pr__region" role="group" aria-label="Currency">
          ${Object.entries(regions).map(([k, r]) => `<button type="button" data-region="${k}" aria-pressed="${k === 'india'}" data-track="pricing_region" data-track-value="${k}">${esc(r.label)}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="pr__grid">${plans.map(card).join('')}</div>
    <ul class="board" role="list">
      <li><i class="dot"></i><b>Demo</b> works today</li>
      <li><i class="ring"></i><b>Billing</b> not open, nothing charged</li>
      <li><i class="ring"></i><b>Monitoring, profile intelligence, ChatGPT and Claude connection</b> planned</li>
    </ul>
  </div>
</section>`;

export function mount(el) {
  onceInView(el.querySelector('.pr__grid'), () => el.querySelector('.pr__grid').classList.add('is-on'), 0, '0px 0px -10% 0px');
  let region = 'india', period = 'month';
  const apply = () => {
    plans.forEach((p) => {
      const line = el.querySelector(`[data-priceline="${p.name}"]`);
      const swap = () => { line.innerHTML = priceLine(p, region, period); el.querySelector(`[data-bill="${p.name}"]`).textContent = billLine(p, region, period); };
      if (prefersReduced()) swap();
      else {
        const out = line.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' });
        out.finished.then(() => { swap(); out.cancel(); line.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 150, easing: 'ease-out' }); }, () => { swap(); out.cancel(); });
      }
      const btn = el.querySelector(`[data-plan="${p.name}"]`);
      btn.dataset.signup = period === 'year' ? `${p.name} plan, ${yearly(p, region)} a year` : `${p.name} plan, ${money(p, region)} a month`;
      btn.dataset.regionKey = region;
    });
  };
  el.querySelectorAll('[data-region]').forEach((b) => b.addEventListener('click', () => { region = b.dataset.region; el.querySelectorAll('[data-region]').forEach((x) => x.setAttribute('aria-pressed', x === b)); apply(); dispatchEvent(new CustomEvent('region:change', { detail: region })); }));
  el.querySelectorAll('[data-period]').forEach((b) => b.addEventListener('click', () => { period = b.dataset.period; el.querySelectorAll('[data-period]').forEach((x) => x.setAttribute('aria-pressed', x === b)); apply(); }));
}
