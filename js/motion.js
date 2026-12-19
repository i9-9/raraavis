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
})();
