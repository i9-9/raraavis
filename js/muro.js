/* Muro de la Opción 3 (prototipo): el libro apuntado escribe su título en el cabezal; los filtros atenúan el resto */
(function () {
  var w = document.querySelector('.wall'); if (!w) return;
  var t = w.querySelector('.wt'), m = w.querySelector('.wm'), g = w.querySelector('.wg'), on;
  function set(a) {
    if (on) on.classList.remove('on'); on = a;
    t.textContent = a ? a.dataset.t : t.dataset.d; m.hidden = !a;
    if (a) { a.classList.add('on'); m.querySelector('.wa').textContent = a.dataset.a + ', ' + a.dataset.p; m.querySelector('button').dataset.add = a.dataset.k; }
  }
  var hov = matchMedia('(hover:hover)').matches;
  if (hov) { g.addEventListener('mouseover', function (e) { var a = e.target.closest('a'); if (a) set(a); }); g.addEventListener('mouseleave', function () { set(null); }); }
  else g.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) { e.preventDefault(); set(a === on ? null : a); } });
  g.addEventListener('focusin', function (e) { if (hov) set(e.target.closest('a')); });
  w.querySelectorAll('.wf button').forEach(function (b) {
    b.addEventListener('click', function () {
      w.querySelectorAll('.wf button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      t.dataset.d = b.dataset.f ? 'Colección ' + b.dataset.f : 'Libros'; set(null);
      g.querySelectorAll('li').forEach(function (li) { li.classList.toggle('off', !!b.dataset.f && li.dataset.c !== b.dataset.f); });
    });
  });
})();
