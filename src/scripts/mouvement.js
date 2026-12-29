// Every block of content settles into place as it comes into view, short and calm, always readable; leaving a page, what is on screen
// fades out first. The background (page colour, contour lines) and the header never move: only the content does.
// Plain script, inline at the end of <body>. Without it the page is complete: only this script makes a block wait.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var html = document.documentElement;
  var BLOCS = 'h1,h2,h3,h4,p,ul,ol,dl,figure,picture,img,video,table,details,blockquote,form,iframe,.btn,.boite,.fait,.sur,.evenement,.ligne-media,.tuile,.lieu,.membre,.defile,.horaires,.legal-sommaire,svg:not(.topo-fond),canvas:not(.topo-fond)';
  var PAS = 25, MAX = 3;      // stagger between blocks arriving together, ms; at most this many steps
  var SORTIE = 130;           // fade-out before leaving, ms

  var choisis = [];
  [].forEach.call(document.querySelectorAll('main, footer.pied'), function (zone) {
    [].forEach.call(zone.querySelectorAll(BLOCS), function (el) {
      if (el.closest('.accueil-intro, [hidden], .topo-fond') || !el.getClientRects().length) return;
      for (var i = choisis.length - 1; i >= 0; i--) if (choisis[i].contains(el)) return; // its block already moves
      choisis.push(el);
    });
  });
  // the first screen of the home page has its own arrival (html.entree): only the rest waits here
  var entrants = choisis.filter(function (el) { return !(html.classList.contains('entree') && el.closest('.accueil, #defile')); });
  entrants.forEach(function (el) { el.classList.add('rv'); });

  function fini(e) { if (e.target === this && e.animationName === 'monte') { this.classList.remove('rv', 'vu'); this.style.removeProperty('--d'); this.removeEventListener('animationend', fini); } }
  var fond = 'onpagereveal' in window && 'CSSViewTransitionRule' in window;
  var deja = false;
  var vigie = new IntersectionObserver(function (entrees) {
    var n = 0, premiere = !deja;
    deja = true;
    entrees.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      vigie.unobserve(el);
      // arriving on a page: the melt from the last one is the only movement, the first screen is already in place
      if (premiere && fond) { el.classList.remove('rv'); return; }
      // a fast scroll or a jump: what is already well up the screen shows at once, no empty area to wait for
      if (!premiere && e.boundingClientRect.top < innerHeight * 0.4) { el.classList.remove('rv'); return; }
      el.style.setProperty('--d', Math.min(n++, MAX) * PAS + 'ms');
      el.addEventListener('animationend', fini);
      el.classList.add('vu');
    });
  }, { rootMargin: '0px' });
  entrants.forEach(function (el) { vigie.observe(el); });

  // Leaving: where the browser melts one page into the next by itself (view transitions, in the style sheet), it goes at once,
  // with no empty screen in between. Elsewhere, what is in view fades out, the background stays, then the next page takes over.
  var enCours = false;
  function partir(url) {
    if (fond) { location.href = url; return; }
    if (enCours) return; enCours = true;
    choisis.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) { el.classList.remove('rv', 'vu'); el.classList.add('sort'); }
    });
    setTimeout(function () { location.href = url; }, SORTIE);
  }
  window.partir = partir;
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
    if (a.pathname === location.pathname && a.search === location.search) return; // same page: anchors, the top
    e.preventDefault();
    partir(a.href);
  });
  // The next page is fetched as soon as the pointer or the finger is on its link: it is there when the fade ends
  var pris = {};
  function prend(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.origin !== location.origin || a.pathname === location.pathname || pris[a.pathname] || a.hasAttribute('download')) return;
    if (navigator.connection && navigator.connection.saveData) return;
    pris[a.pathname] = 1;
    var l = document.createElement('link');
    l.rel = 'prefetch'; l.href = a.href;
    document.head.appendChild(l);
  }
  document.addEventListener('pointerover', prend, { passive: true });
  document.addEventListener('touchstart', prend, { passive: true });
  // back to this page from the history: everything shows again at once
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    enCours = false;
    choisis.forEach(function (el) { el.classList.remove('sort', 'rv', 'vu'); });
  });
})();
