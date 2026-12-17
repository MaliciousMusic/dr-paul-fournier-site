// Every block of content rises into place as it comes into view, a few at a time; leaving a page, what is on screen
// fades out first. The background (page colour, contour lines) and the header never move: only the content does.
// Plain script, inline at the end of <body>: the blocks are hidden before the first paint, so nothing flashes.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var html = document.documentElement;
  var BLOCS = 'h1,h2,h3,h4,p,ul,ol,dl,figure,picture,img,video,table,details,blockquote,form,iframe,.btn,.tuile,.lieu,.membre,.defile,.horaires,.legal-sommaire,svg:not(.topo-fond),canvas:not(.topo-fond)';
  var PAS = 55, MAX = 7;      // stagger between blocks arriving together, ms; at most this many steps
  var SORTIE = 200;           // fade-out before leaving, ms

  var choisis = [];
  [].forEach.call(document.querySelectorAll('main, footer.pied'), function (zone) {
    [].forEach.call(zone.querySelectorAll(BLOCS), function (el) {
      if (el.closest('.accueil-nom, [hidden], .topo-fond') || !el.getClientRects().length) return;
      for (var i = choisis.length - 1; i >= 0; i--) if (choisis[i].contains(el)) return; // its block already moves
      choisis.push(el);
    });
  });
  choisis.forEach(function (el) { el.classList.add('rv'); });

  function fini(e) { if (e.target === this) { this.classList.remove('rv', 'vu'); this.style.removeProperty('--d'); this.removeEventListener('animationend', fini); } }
  var vigie = new IntersectionObserver(function (entrees) {
    var n = 0;
    entrees.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      vigie.unobserve(el);
      el.style.setProperty('--d', Math.min(n++, MAX) * PAS + 'ms');
      el.addEventListener('animationend', fini);
      el.classList.add('vu');
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  choisis.forEach(function (el) { vigie.observe(el); });
  // safety: nothing stays hidden, whatever happens
  setTimeout(function () { choisis.forEach(function (el) { if (el.classList.contains('rv') && !el.classList.contains('vu')) { el.classList.remove('rv'); } }); }, 6000);

  // Leaving: what is in view fades out, the background stays, then the next page takes over
  var enCours = false;
  function partir(url) {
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
  // back to this page from the history: everything shows again at once
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    enCours = false;
    choisis.forEach(function (el) { el.classList.remove('sort', 'rv', 'vu'); });
  });
})();
