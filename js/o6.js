/* Opción 4: encabezado según la sección, menú a pantalla completa, tapa y foto que cambian con la lista */
(function () {
  var hd = document.querySelector('.hd'), secs = [].slice.call(document.querySelectorAll('main > section, .ft')), last = 0;
  function tone() {
    var y = scrollY; hd.classList.toggle('up', y > last && y > 120); last = y;
    var s = secs.filter(function (x) { return x.getBoundingClientRect().top <= 40; }).pop() || secs[0], c = getComputedStyle(s);
    hd.style.setProperty('--hb', c.backgroundColor); hd.style.setProperty('--hc', c.color);
  }
  addEventListener('scroll', tone, { passive: true }); addEventListener('resize', tone); tone();
  // Las piezas del isotipo llevan a su colección (common.js frena solo los links "#")
  var m = document.querySelector('.mn');
  document.querySelector('.mb').addEventListener('click', function () { m.showModal(); });
  document.querySelector('.mx').addEventListener('click', function () { m.close(); });
  // La fila activa cambia la imagen grande de su sección
  [].forEach.call(document.querySelectorAll('.col, .blog'), function (b) {
    var i = b.querySelector('.big, .bi'), l = b.querySelectorAll('[data-img]');
    function show(e) { var a = e.target.closest('[data-img]'); if (a && i.getAttribute('src') !== a.dataset.img) i.src = a.dataset.img; }
    b.addEventListener('mouseover', show); b.addEventListener('focusin', show);
    b.addEventListener('pointerenter', function () { l.forEach(function (a) { new Image().src = a.dataset.img; }); }, { once: true });
  });
})();
