/* Opción 4: encabezado que se retira al leer, menú y tapa del título activo */
(function () {
  var hd = document.querySelector('.hd'), last = 0;
  addEventListener('scroll', function () { var y = scrollY; hd.classList.toggle('up', y > last && y > 120); last = y; }, { passive: true });
  var m = document.querySelector('.mn');
  document.querySelector('.mb').addEventListener('click', function () { m.showModal(); });
  document.querySelector('.mx').addEventListener('click', function () { m.close(); });
  m.addEventListener('click', function (e) { if (e.target === m && e.clientY > m.getBoundingClientRect().bottom) m.close(); });
  [].forEach.call(document.querySelectorAll('.tx'), function (s) {
    var i = s.querySelector('.sd img'); if (!i) return;
    function show(e) {
      var li = e.target.closest('li'), a = li && li.querySelector('[data-img]');
      if (a && i.getAttribute('src') !== a.dataset.img) i.src = a.dataset.img;
    }
    s.addEventListener('mouseover', show); s.addEventListener('focusin', show);
  });
})();
