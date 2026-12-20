/* Menú de las versiones mobile (Opciones 1 y 2): el botón abre/cierra la lista de secciones. Esc y clic en un link la cierran. */
(function () {
  document.querySelectorAll('.mob').forEach(function (m) {
    var b = m.querySelector('.mbtn'), n = m.querySelector('.mnav'); if (!b || !n) return;
    [].forEach.call(n.querySelectorAll('a'), function (a, i) { a.style.setProperty('--i', i); });
    function set(on) { if (on) { var h = m.querySelector('.mh'); m.style.setProperty('--mt', Math.max(0, Math.round(h.getBoundingClientRect().bottom)) + 'px'); } n.classList.toggle('open', on); document.body.classList.toggle('mlock', on); b.setAttribute('aria-expanded', String(on)); b.setAttribute('aria-label', on ? 'Cerrar menú' : 'Abrir menú'); }
    b.addEventListener('click', function () { set(!n.classList.contains('open')); });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && n.classList.contains('open')) { set(false); b.focus(); } });
  });
})();

/* Opción 4: mismo botón de menú en el header */
(function () {
  var top = document.querySelector('.o4 .top'); if (!top) return;
  var b = top.querySelector('.mbtn'), n = top.querySelector('.nav'); if (!b || !n) return;
  [].forEach.call(n.querySelectorAll('a'), function (a, i) { a.style.setProperty('--i', i); });
  function set(on) { top.classList.toggle('open', on); document.body.classList.toggle('mlock', on); b.setAttribute('aria-expanded', String(on)); b.setAttribute('aria-label', on ? 'Cerrar menú' : 'Abrir menú'); }
  b.addEventListener('click', function () { set(!top.classList.contains('open')); });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('open')) { set(false); b.focus(); } });
})();
