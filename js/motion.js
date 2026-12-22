/* Detalles de hover. Sin animaciones de entrada: el texto aparece estático. */
(function () {
  // Filas de Novedades (Opción 2): al pasar sobre la fila, el título se corre 8 px.
  document.querySelectorAll('.o2 .nov').forEach(function (sec) {
    // Cada fila se identifica por data-r; el botón "+ Carrito" de la fila aparece junto con el corrimiento.
    sec.querySelectorAll('.rowlink').forEach(function (row) {
      var r = row.dataset.r;
      var t = sec.querySelector('.lista[data-r="' + r + '"]'), q = sec.querySelector('.qa2[data-r="' + r + '"]');
      if (!t) return;
      var on = function () { t.classList.add('shift'); if (q) q.classList.add('show'); };
      var off = function (e) { if (e && e.relatedTarget === q) return; t.classList.remove('shift'); if (q) q.classList.remove('show'); };
      row.addEventListener('mouseenter', on); row.addEventListener('focus', on);
      row.addEventListener('mouseleave', off); row.addEventListener('blur', off);
      if (q) q.addEventListener('mouseleave', function (e) { if (e.relatedTarget !== row) off(); });
    });
  });

  // Novedades (Opción 1) como acordeón: al abrir un libro se cierra el que estaba abierto; un segundo clic lo cierra.
  document.querySelectorAll('.o2 .nvl').forEach(function (list) {
    var items = [].slice.call(list.querySelectorAll('.nv'));
    function set(it, on) { it.classList.toggle('open', on); it.querySelector('.nvb').setAttribute('aria-expanded', String(on)); }
    items.forEach(function (it) {
      it.querySelector('.nvb').addEventListener('click', function () {
        var was = it.classList.contains('open');
        items.forEach(function (x) { set(x, false); });
        set(it, !was);
      });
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
