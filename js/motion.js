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

  // Desplegables del menú (Opción 2): Libros, Blog y Editorial.
  // Abren con mouse (hover) o teclado (Enter/clic); Esc cierra. Dentro de un panel, los botones .sb abren sublistas.
  var dds = Array.prototype.slice.call(document.querySelectorAll('.o2 .nav .dd'));
  if (dds.length) {
    var t, current = null;
    dds.forEach(function (dd) {
      var mega = document.getElementById(dd.dataset.mega); dd.mega = mega;
      mega.querySelectorAll('.mcol li, .mcard').forEach(function (el, i) {
        el.style.setProperty('--i', el.classList.contains('mcard') ? (el.classList.contains('c2') ? 3 : 2) : Array.prototype.indexOf.call(el.parentNode.children, el));
      });
    });
    function close() { clearTimeout(t); dds.forEach(function (d) { d.mega.classList.remove('open'); d.setAttribute('aria-expanded', 'false'); }); current = null; }
    function open(dd) { clearTimeout(t); if (current === dd) return; close(); dd.mega.classList.add('open'); dd.setAttribute('aria-expanded', 'true'); current = dd; }
    function later() { clearTimeout(t); t = setTimeout(close, 180); }
    dds.forEach(function (dd) {
      dd.addEventListener('click', function (e) { e.preventDefault(); current === dd ? close() : open(dd); });
      dd.addEventListener('mouseenter', function () { open(dd); }); dd.addEventListener('mouseleave', later);
      dd.mega.addEventListener('mouseenter', function () { clearTimeout(t); }); dd.mega.addEventListener('mouseleave', later);
      dd.mega.addEventListener('focusout', function (e) { if (!dd.mega.contains(e.relatedTarget) && e.relatedTarget !== dd) close(); });
      dd.mega.querySelectorAll('.sb').forEach(function (b) {
        b.addEventListener('click', function () { b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true')); });
      });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && current) { var d = current; close(); d.focus(); } });
    document.addEventListener('click', function (e) { if (current && !current.mega.contains(e.target) && !current.contains(e.target)) close(); });
  }
})();
