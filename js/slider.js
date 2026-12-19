/* Carrusel de autorxs (Opción 1): 4 por vista, flechas, teclado, arrastre y scroll horizontal. */
(function () {
  document.querySelectorAll('.aslider').forEach(function (root) {
    var view = root.querySelector('.aview'), prev = root.querySelector('.aprev'), next = root.querySelector('.anext');
    var count = root.querySelector('.acount'), items = root.querySelectorAll('.as'), n = items.length;
    function step() { var it = items[0], gap = parseFloat(getComputedStyle(root.querySelector('.atrack')).columnGap) || 0; return it.offsetWidth + gap; }
    function update() {
      var s = step(), first = Math.round(view.scrollLeft / s), per = Math.max(1, Math.round((view.clientWidth + 1) / s));
      var last = Math.min(n, first + per);
      count.textContent = (first + 1) + '–' + last + ' de ' + n;
      prev.disabled = view.scrollLeft < 4;
      next.disabled = view.scrollLeft + view.clientWidth >= view.scrollWidth - 4;
    }
    function go(dir) { view.scrollBy({ left: dir * Math.round(view.clientWidth / step()) * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    view.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    view.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    // Arrastre con mouse (el táctil y el trackpad ya scrollean solos)
    var x0, s0, moved = false;
    view.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      x0 = e.clientX; s0 = view.scrollLeft; moved = false;
      function mv(ev) { var dx = ev.clientX - x0; if (Math.abs(dx) > 4) { moved = true; view.classList.add('drag'); } if (moved) view.scrollLeft = s0 - dx; }
      function up() {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        if (moved) { var s = step(); view.classList.remove('drag'); view.scrollTo({ left: Math.round(view.scrollLeft / s) * s, behavior: 'smooth' }); }
      }
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    });
    view.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    update();
  });
})();
