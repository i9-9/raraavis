/* Animación tipográfica y detalles de hover. Corre una sola vez por elemento.
   Si el usuario pide "reducir movimiento" (o no hay IntersectionObserver), no se oculta ni se mueve nada. */
(function () {
  // Filas de Novedades (Opción 2): al pasar sobre la fila, el título se corre 8 px.
  document.querySelectorAll('.o2 .nov').forEach(function (sec) {
    var rows = sec.querySelectorAll('.rowlink');
    var titles = sec.querySelectorAll('.lista');
    rows.forEach(function (row, i) {
      var t = titles[i];
      if (!t) return;
      ['mouseenter', 'focus'].forEach(function (ev) { row.addEventListener(ev, function () { t.classList.add('shift'); }); });
      ['mouseleave', 'blur'].forEach(function (ev) { row.addEventListener(ev, function () { t.classList.remove('shift'); }); });
    });
  });

  var root = document.documentElement;
  if (!root.classList.contains('js') || !('IntersectionObserver' in window)) { root.classList.remove('js'); return; }

  // Parte un título en línea (máscara) o en palabras. El texto completo queda en aria-label.
  function split(el, mode, step) {
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    if (mode === 'line') {
      el.innerHTML = '<span class="ln" aria-hidden="true"><span class="tx"></span></span>';
      el.querySelector('.tx').textContent = text;
      el.classList.add('rv-ln');
    } else {
      el.innerHTML = '';
      text.split(' ').forEach(function (w, i, all) {
        var ln = document.createElement('span');
        ln.className = 'ln'; ln.setAttribute('aria-hidden', 'true');
        ln.style.setProperty('--d', (i * step) + 'ms');
        var tx = document.createElement('span'); tx.className = 'tx'; tx.textContent = w;
        ln.appendChild(tx); el.appendChild(ln);
        if (i < all.length - 1) el.appendChild(document.createTextNode(' '));
      });
      el.classList.add('rv-w');
    }
  }

  var targets = [];
  // Opción 1
  document.querySelectorAll('.o1 h2.a.h').forEach(function (el) { split(el, 'line'); targets.push(el); });
  document.querySelectorAll('.o1 .news .nt').forEach(function (el) { split(el, 'words', 60); targets.push(el); });
  document.querySelectorAll('.o1 .card').forEach(function (el) { targets.push(el); });
  // Opción 2
  document.querySelectorAll('.o2 .sect').forEach(function (sec) {
    var t = sec.querySelector('h2.sec32');
    if (!t) return;
    sec.classList.add('rv-sec');
    var n = sec.querySelector('p.meta'); if (n) n.classList.add('rv-num');
    t.classList.add('rv-t');
    targets.push(sec);
  });
  document.querySelectorAll('.o2 .nov').forEach(function (sec) {
    sec.querySelectorAll('[data-r]').forEach(function (el) { el.style.setProperty('--d', (el.dataset.r * 60) + 'ms'); });
    targets.push(sec);
  });
  document.querySelectorAll('.o2 h3.disp.dark-t').forEach(function (el) { split(el, 'words', 50); targets.push(el); });
  var yr = document.querySelector('.o2 .yr');
  if (yr) { yr.dataset.final = yr.textContent; yr.textContent = '2017'; targets.push(yr); }

  function countYear(el) {
    var a = 2017, b = +el.dataset.final, t0 = null, dur = 900;
    function tick(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(a + (b - a) * e);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('in');
      if (el.classList.contains('nov')) el.classList.add('in-rows');
      if (el.classList.contains('yr')) countYear(el);
      io.unobserve(el);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
