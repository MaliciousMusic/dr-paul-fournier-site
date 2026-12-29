// The moving contour lines, seen from above. Plain script, run inline at the end of <body>, before the first paint:
// the lines in view are drawn before the page shows, so going from one page to the next the background never jumps.
// One terrain for the whole site, laid in page coordinates; one wall clock for every page, so the swell carries on across pages.
// The header keeps the window of the top of the page: same lines on every page, whatever the scroll.
(function () {
  var W = 1200, H = 675, PENTE_X = 72, PENTE_Y = 54;
  var CASE = 10;        // marching-squares cell, CSS px
  var doigt = matchMedia('(pointer: coarse)').matches;
  var lent = doigt;     // phones: every other frame; a computer that draws too slowly comes down to that too
  var MONTEE = 0.16;    // levels per second the terrain rises
  var DERIVE = 0.22;    // how fast each wave of relief drifts, relative
  var calme = matchMedia('(prefers-reduced-motion: reduce)');
  if (calme.matches) return; // the still pattern stays

  function terrain(graine) {
    var s = graine.split('').reduce(function (h, c) { return (h * 31 + c.charCodeAt(0)) >>> 0; }, 1465) || 1;
    function alea() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    function gauss() { return Math.sqrt(-2 * Math.log(alea() + 1e-9)) * Math.cos(2 * Math.PI * alea()); }
    var ondes = [];
    for (var kx = -3; kx <= 3; kx++) for (var ky = -2; ky <= 2; ky++) {
      if (!kx && !ky) continue;
      ondes.push({ a: gauss() / Math.pow(kx * kx + ky * ky, 0.75), kx: (2 * Math.PI * kx) / W, ky: (2 * Math.PI * ky) / H, ph: alea() * 2 * Math.PI, w: (alea() - 0.5) * DERIVE });
    }
    // relief as steep as the slope on average, like the still pattern
    var g = 0, n = 0;
    for (var x = 0; x < W; x += 40) for (var y = 0; y < H; y += 40) {
      var gx = 0, gy = 0;
      ondes.forEach(function (o) { var d = -o.a * Math.sin(o.kx * x + o.ky * y + o.ph); gx += d * o.kx; gy += d * o.ky; });
      g += gx * gx + gy * gy; n++;
    }
    var k = (1.05 * Math.hypot(PENTE_X / W, PENTE_Y / H)) / Math.sqrt(g / n);
    ondes.forEach(function (o) { o.a *= k; });
    return ondes;
  }
  var ondes = terrain('drpaulfournier');
  // wall-clock seconds, kept small; the rise only matters modulo one level
  function maintenant() { return (Date.now() % 864e6) / 1000; }

  // Until the swell starts, the lines stay as first drawn; then they set off and gently catch up with the clock, without a jerk
  var gel = maintenant(), depart = 0, RATTRAPE = 4;
  function temps() {
    if (!lance) return gel;
    var u = Math.min(1, (maintenant() - depart) / RATTRAPE);
    return maintenant() - (depart - gel) * (1 - u * u * (3 - 2 * u));
  }

  function anime(toile, tout_de_suite) {
    var ctx = toile.getContext('2d');
    if (!ctx) return;
    var tete = !!toile.closest('.tete');
    var vite = 'vite' in toile.dataset; // the opening screen: its swell moves from the first frame
    var encre = 'color-mix(in srgb, ' + (getComputedStyle(toile).getPropertyValue('--encre').trim() || '#1b1916') + ' 20%, transparent)';
    var l = 0, h = 0, nx = 0, ny = 0, z, cx, sx, cy, sy;

    function taille() {
      var b = toile.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      l = b.width; h = b.height;
      toile.width = Math.round(l * dpr); toile.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nx = Math.ceil(l / CASE) + 1; ny = Math.ceil(h / CASE) + 1;
      z = new Float32Array(nx * ny);
      cx = ondes.map(function () { return new Float32Array(nx); }); sx = ondes.map(function () { return new Float32Array(nx); });
      cy = ondes.map(function () { return new Float32Array(ny); }); sy = ondes.map(function () { return new Float32Array(ny); });
    }

    function dessine(t) {
      var r = toile.getBoundingClientRect(), ox = r.left + scrollX, oy = tete ? 0 : r.top + scrollY;
      ondes.forEach(function (o, k) {
        for (var i = 0; i < nx; i++) { var a = o.kx * (ox + i * CASE) + o.ph + o.w * t; cx[k][i] = Math.cos(a); sx[k][i] = Math.sin(a); }
        for (var j = 0; j < ny; j++) { var b = o.ky * (oy + j * CASE); cy[k][j] = Math.cos(b); sy[k][j] = Math.sin(b); }
      });
      var montee = (MONTEE * t) % 1, K = ondes.length;
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var v = (PENTE_X * (ox + i * CASE)) / W + (PENTE_Y * (oy + j * CASE)) / H - montee;
        for (var k = 0; k < K; k++) v += ondes[k].a * (cx[k][i] * cy[k][j] - sx[k][i] * sy[k][j]);
        z[j * nx + i] = v;
      }
      ctx.clearRect(0, 0, l, h);
      ctx.beginPath();
      for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
        var A = z[j * nx + i], B = z[j * nx + i + 1], C = z[(j + 1) * nx + i + 1], D = z[(j + 1) * nx + i];
        var lo = Math.ceil(Math.min(A, B, C, D) - 0.5), hi = Math.floor(Math.max(A, B, C, D) - 0.5);
        var x = i * CASE, y = j * CASE;
        for (var m = lo; m <= hi; m++) {
          var w = m + 0.5, p = [];
          if ((A > w) !== (B > w)) p.push(x + ((w - A) / (B - A)) * CASE, y);
          if ((B > w) !== (C > w)) p.push(x + CASE, y + ((w - B) / (C - B)) * CASE);
          if ((D > w) !== (C > w)) p.push(x + ((w - D) / (C - D)) * CASE, y + CASE);
          if ((A > w) !== (D > w)) p.push(x, y + ((w - A) / (D - A)) * CASE);
          if (p.length >= 4) { ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); }
          if (p.length === 8) { ctx.moveTo(p[4], p[5]); ctx.lineTo(p[6], p[7]); }
        }
      }
      ctx.strokeStyle = encre; ctx.lineWidth = 1; ctx.stroke();
    }

    var vu = false, id = 0, dernier = 0, pret = false, cout = 0, heure = vite ? maintenant : temps;
    function boucle(now) {
      id = requestAnimationFrame(boucle);
      if (lent && now - dernier < 30) return;
      dernier = now;
      var t0 = performance.now();
      dessine(heure());
      cout += (performance.now() - t0 - cout) * 0.05;
      if (cout > 5) lent = true;
    }
    function marche() {
      cancelAnimationFrame(id);
      if (vu && (lance || vite) && !document.hidden && !calme.matches) id = requestAnimationFrame(boucle);
    }
    function premier() {
      if (pret) return; pret = true;
      taille(); dessine(heure());
      toile.classList.add('vivant'); // the canvas now holds the lines: the still pattern under it goes
    }
    if (tout_de_suite) premier();
    new IntersectionObserver(function (e) { vu = e[0].isIntersecting; if (vu) premier(); marche(); }).observe(toile);
    new ResizeObserver(function () { if (!pret) return; taille(); dessine(heure()); }).observe(toile);
    document.addEventListener('visibilitychange', marche);
    calme.addEventListener('change', marche);
    attente.push(marche);
  }

  // The swell only starts once the page has loaded: at once on a computer, a little later on a phone, which keeps its whole
  // processor for the page itself
  var lance = false, attente = [];
  function lancer() { setTimeout(function () { depart = maintenant(); lance = true; attente.forEach(function (f) { f(); }); }, doigt ? 2500 : 200); }
  if (document.readyState === 'complete') lancer(); else addEventListener('load', lancer);

  // The windows in view are drawn now, before the first paint; the others when they come into view
  var toiles = [].slice.call(document.querySelectorAll('canvas.topo-anim'));
  toiles.forEach(function (t) {
    var r = t.getBoundingClientRect();
    anime(t, r.bottom > 0 && r.top < innerHeight);
  });
})();
