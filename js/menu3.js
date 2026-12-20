/* Menú de la Opción 3 (en la línea de Slanted):
   pasar el mouse o hacer clic en un ítem abre su columna; el botón de menú abre todas a la vez. Esc cierra. */
(function () {
  var top = document.querySelector('.o3 .top'); if (!top) return;
  var items = [].slice.call(top.querySelectorAll('.ni')), btn = top.querySelector('.mbtn'), t;
  function closeAll() { items.forEach(function (n) { n.classList.remove('open'); n.querySelector('.nt').setAttribute('aria-expanded', 'false'); }); }
  function open(n) { clearTimeout(t); if (top.classList.contains('full')) return; closeAll(); n.classList.add('open'); n.querySelector('.nt').setAttribute('aria-expanded', 'true'); }
  function later() { clearTimeout(t); t = setTimeout(closeAll, 160); }
  items.forEach(function (n, c) {
    n.style.setProperty('--c', c);
    [].forEach.call(n.querySelectorAll('.dd li'), function (li, i) { li.style.setProperty('--i', i); });
    var a = n.querySelector('.nt');
    n.addEventListener('mouseenter', function () { open(n); });
    n.addEventListener('mouseleave', later);
    a.addEventListener('click', function (e) { e.preventDefault(); if (top.classList.contains('full')) { var was = n.classList.contains('open'); closeAll(); if (!was) { n.classList.add('open'); a.setAttribute('aria-expanded', 'true'); } return; } n.classList.contains('open') ? closeAll() : open(n); });
    n.addEventListener('focusout', function (e) { if (!n.contains(e.relatedTarget)) n.classList.remove('open'); });
  });
  function setFull(on) {
    top.classList.toggle('full', on); document.body.classList.toggle('mlock', on); closeAll();
    btn.setAttribute('aria-expanded', String(on)); btn.setAttribute('aria-label', on ? 'Cerrar menú' : 'Abrir menú');
  }
  btn.addEventListener('click', function () { setFull(!top.classList.contains('full')); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (top.classList.contains('full')) { setFull(false); btn.focus(); }
    else { var o = top.querySelector('.ni.open'); if (o) { closeAll(); o.querySelector('.nt').focus(); } }
  });
  document.addEventListener('click', function (e) { if (!top.contains(e.target)) { closeAll(); if (top.classList.contains('full')) setFull(false); } });
})();
