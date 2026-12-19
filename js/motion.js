/* Detalles de hover. Sin animaciones de entrada: el texto aparece estático. */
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

  // Desplegable "Libros" (Opción 2): abre con mouse (hover) o teclado (Enter/clic), Esc cierra.
  var dd = document.querySelector('.o2 .nav .dd'), mega = document.getElementById('mega-libros');
  if (dd && mega) {
    var t;
    mega.querySelectorAll('.mcol li, .mcard').forEach(function (el, i) { el.style.setProperty('--i', el.classList.contains('mcard') ? 2 + (el.classList.contains('c2') ? 1 : 0) : (Array.prototype.indexOf.call(el.parentNode.children, el))); });
    function open() { clearTimeout(t); mega.classList.add('open'); dd.setAttribute('aria-expanded', 'true'); }
    function close() { clearTimeout(t); mega.classList.remove('open'); dd.setAttribute('aria-expanded', 'false'); }
    function later() { clearTimeout(t); t = setTimeout(close, 180); }
    dd.addEventListener('click', function (e) { e.preventDefault(); mega.classList.contains('open') ? close() : open(); });
    dd.addEventListener('mouseenter', open); dd.addEventListener('mouseleave', later);
    mega.addEventListener('mouseenter', function () { clearTimeout(t); }); mega.addEventListener('mouseleave', later);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mega.classList.contains('open')) { close(); dd.focus(); } });
    mega.addEventListener('focusout', function (e) { if (!mega.contains(e.relatedTarget) && e.relatedTarget !== dd) close(); });
    document.addEventListener('click', function (e) { if (mega.classList.contains('open') && !mega.contains(e.target) && !dd.contains(e.target)) close(); });
  }
})();
