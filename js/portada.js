/* Portada de la Opción 2: al apuntar (mouse o teclado) un nombre o una entrada, la foto de su columna cambia a la suya.
   Queda la última elegida. En pantallas táctiles no hay hover y se ve la primera. */
(function () {
  document.querySelectorAll('.port .pcol').forEach(function (col) {
    var img = col.querySelector('.pimgl img'), links = [].slice.call(col.querySelectorAll('[data-img]'));
    if (!img || !links.length) return;
    function show(e) {
      var a = e.target.closest('[data-img]'); if (!a || img.getAttribute('src') === a.dataset.img) return;
      img.src = a.dataset.img; img.alt = (a.querySelector('b') || a).textContent;
    }
    col.addEventListener('mouseover', show); col.addEventListener('focusin', show);
    // Precarga al entrar a la columna para que el cambio sea inmediato
    col.addEventListener('pointerenter', function () { links.forEach(function (a) { new Image().src = a.dataset.img; }); }, { once: true });
  });
})();
