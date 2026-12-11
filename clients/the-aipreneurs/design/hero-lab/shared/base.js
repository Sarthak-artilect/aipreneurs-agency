/* Hero lab: shared pieces for prototypes A, B and C. Classic script (no modules), so the pages open from a file,
   a local server or a hosted folder alike. Needs shared/logo.js first. */
(function () {
  var L = window.AIP_LOGO;
  // The one verified booking route (green site: client.json whatsapp + lib/brand.js cta.prefillAudit). No calendar link exists yet.
  var WA = '919667752043';
  var PREFILL = "Hi AiPreneurs, I'd like the free AI growth audit (30-min call). Brand / website: ";
  var chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  var LINKS = ['Services', 'Process', 'Work', 'Team', 'FAQ', 'Contact'];

  function bookHref(extra) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(PREFILL + (extra || '')); }
  function wordmark(cls) { return '<svg class="' + (cls || '') + '" viewBox="' + L.wordmarkViewBox + '" role="img" aria-label="The AiPreneurs" fill="currentColor">' + L.wordmarkInner + '</svg>'; }
  /* The mark: one <polygon> per chevron, left to right, so each can be styled on its own. */
  function mark(cls) {
    return '<svg class="' + (cls || '') + '" viewBox="' + L.markViewBox + '" aria-hidden="true" focusable="false">' +
      L.markPolygons.map(function (p, i) { return '<polygon class="mk mk--' + (i + 1) + '" points="' + p + '"/>'; }).join('') + '</svg>';
  }
  function links(cls) { return LINKS.map(function (l) { return '<li><a class="' + cls + '" href="#" data-inert>' + l + '</a></li>'; }).join(''); }

  function header(root) {
    root.innerHTML =
      '<header class="site-header"><div class="site-header__bar">' +
      '<a class="site-header__logo" href="#" data-inert>' + wordmark('site-header__mark') + '</a>' +
      '<nav class="site-header__nav" aria-label="Main"><ul>' + links('site-header__link') + '</ul></nav>' +
      '<a class="btn btn--cta site-header__cta" href="' + bookHref() + '" target="_blank" rel="noopener" data-book>Book a free audit' + chev + '</a>' +
      '<button class="site-header__menu" type="button" aria-expanded="false" aria-controls="site-menu"><span>Menu</span></button>' +
      '</div><div class="site-menu" id="site-menu" hidden><nav aria-label="Menu"><ul>' + links('site-menu__link') + '</ul></nav>' +
      '<a class="btn btn--cta" href="' + bookHref() + '" target="_blank" rel="noopener" data-book>Book a free audit' + chev + '</a></div></header>';
    var el = root.firstChild, btn = el.querySelector('.site-header__menu'), sheet = el.querySelector('.site-menu');
    function setOpen(open) { btn.setAttribute('aria-expanded', String(open)); btn.firstChild.textContent = open ? 'Close' : 'Menu'; sheet.hidden = !open; }
    btn.addEventListener('click', function () { setOpen(sheet.hidden); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) { setOpen(false); btn.focus(); } });
    // Menu links are not wired in the prototypes: they lead nowhere on purpose.
    el.addEventListener('click', function (e) { var a = e.target.closest('[data-inert]'); if (a) { e.preventDefault(); setOpen(false); } });
    var onScroll = function () { el.classList.toggle('is-scrolled', scrollY > 8); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* The live page's next section (green site, hero-d "lead"), as a still. */
  function offer(root) {
    root.innerHTML = '<section class="offer" aria-label="Free AI growth audit"><p class="offer__tag">Next section on the live page, unchanged</p>' +
      '<p class="offer__label">Free AI growth audit</p>' +
      '<p class="offer__say">A free 30-minute call. You leave with your <b>first three steps.</b></p>' +
      '<p class="offer__sub">We go through your store, ads and workflows with you.</p></section>';
  }

  window.AIP = {
    bookHref: bookHref, wordmark: wordmark, mark: mark, chev: chev, header: header, offer: offer,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    clamp: function (v, a, b) { return Math.min(b, Math.max(a, v)); },
    lerp: function (a, b, t) { return a + (b - a) * t; },
  };
  document.addEventListener('DOMContentLoaded', function () {
    var h = document.getElementById('hdr'); if (h) header(h);
    var o = document.getElementById('offer'); if (o) offer(o);
  });
})();
