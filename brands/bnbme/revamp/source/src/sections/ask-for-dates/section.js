// Shopify port: sections/home-ask-for-dates.liquid. Plan row `ask-for-dates` (capture, 0.6 screen), below every priced Dubai rail (senior, 2026-11-28): for the homes with no price, one block
// "Ask for your dates on WhatsApp" (home or area, check-in, check-out, guests) that opens wa.me/971521792212 with those values in the message, one consent line, and a row of 4 homes
// labelled "Price on request", best reviewed first (Downtown 46d40, 4.83 · 30). No price, rate or availability is shown for them. How they are booked is an open question for the owner.
import { MAX_GUESTS_ANY } from '../../lib/limits.js';
import { needsInput } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { homeCard } from '../../lib/card.js';

const OPTS = { track: 'home_card_open', compact: true, sizes: '96px' };

export function render({ home: h }) {
  return `<section class="ask home-sec" data-section="ask-for-dates" aria-labelledby="ask-h">
  <div class="ask__card">
    <p class="ask__pill">${brand.whatsappLine}</p>
    <h2 class="ask__h" id="ask-h">Ask for your dates on WhatsApp</h2>
    <form class="ask__form" data-ask-form>
      <label class="ask__f ask__f--wide"><span>Home or area</span><input name="where" type="text" autocomplete="off" placeholder="Downtown, or a home you saw"></label>
      <label class="ask__f"><span>Check-in</span><input name="in" type="date"></label>
      <label class="ask__f"><span>Check-out</span><input name="out" type="date"></label>
      <label class="ask__f"><span>Guests</span><select name="guests">${Array.from({ length: MAX_GUESTS_ANY }, (_, i) => `<option value="${i + 1}"${i === 1 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label>
      <a class="btn btn--solid ask__go" href="${brand.whatsappBare}" target="_blank" rel="noopener" data-ask-go data-track="home_ask_whatsapp">Ask on WhatsApp</a>
    </form>
    <p class="ask__hint" data-ask-hint id="ask-hint" hidden>Check-out must be after check-in.</p>
    <p class="ask__consent">The button opens WhatsApp with these details in your message. Nothing is sent from this page.</p>
    <p class="ask__live" role="status" aria-live="polite" data-ask-live></p>
  </div>
  <ul class="asks asks--row" role="list" aria-label="${h.askCount} homes priced on request">${h.askFour.map((r) => `<li class="cards__i">${homeCard(r, OPTS)}</li>`).join('')}</ul>
  <p class="ask__n">${needsInput('How these homes are booked')}</p>
</section>`;
}

const fmt = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
/** The WhatsApp text: the live site's own opening line, then what the visitor typed. */
export function askText(f) {
  const where = f.where.value.trim() || 'not chosen yet';
  const dates = f.in.value && f.out.value && f.out.value > f.in.value ? ` Check-in: ${fmt(f.in.value)}. Check-out: ${fmt(f.out.value)}.` : ' Check-in and check-out: not chosen yet.';
  return `Hello bnbme, I have a question about a stay. I would like to ask for dates. Home or area: ${where}.${dates} Guests: ${f.guests.value}.`;
}

export function mount(el) {
  const f = el.querySelector('[data-ask-form]');
  const go = el.querySelector('[data-ask-go]');
  const today = new Date().toISOString().slice(0, 10);
  f.in.min = today; f.out.min = today;
  const hint = el.querySelector('[data-ask-hint]'), live = el.querySelector('[data-ask-live]');
  const bad = () => !!(f.in.value && f.out.value && f.out.value <= f.in.value);
  const sync = () => {
    if (f.in.value) f.out.min = f.in.value;
    go.href = `${brand.whatsappBare}?text=${encodeURIComponent(askText(f))}`;
    hint.hidden = !bad(); f.out.setAttribute('aria-invalid', String(bad())); f.out.setAttribute('aria-describedby', 'ask-hint');
    if (!bad()) live.textContent = '';
  };
  go.addEventListener('click', (e) => {
    if (bad()) { e.preventDefault(); f.out.focus(); return; } // the hint is already showing
    live.textContent = f.in.value && f.out.value ? 'Opening WhatsApp with your dates' : 'Opening WhatsApp. No dates chosen yet';
  });
  f.addEventListener('input', sync); f.addEventListener('change', sync);
  f.addEventListener('submit', (e) => e.preventDefault());
  sync();
}
