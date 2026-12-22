/* Índice de la Opción 1 (prototipo): ordena los 28 títulos y muestra la tapa del título apuntado */
(function () {
  document.querySelectorAll('.ixl').forEach(function (l) {
    var box = l.parentElement, v = box.parentElement.querySelector('.ixv');
    var es = new Intl.Collator('es', { sensitivity: 'base' });
    box.querySelectorAll('.ixs button').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = b.dataset.s;
        box.querySelectorAll('.ixs button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        [].slice.call(l.children).sort(function (p, q) {
          var d = s === 'n' ? 0 : es.compare(p.dataset[s], q.dataset[s]);
          return d || q.dataset.n - p.dataset.n;
        }).forEach(function (li) { l.appendChild(li); });
      });
    });
    if (!v) return;
    function show(e) {
      var a = e.target.closest('a'); if (!a) return;
      v.querySelector('img').src = a.dataset.img;
      v.querySelector('.ixf').textContent = a.dataset.full;
      var d = v.querySelector('.ixd'); d.textContent = '';
      [a.parentElement.dataset.c, a.dataset.pg && a.dataset.pg + ' páginas', a.dataset.p].filter(Boolean).forEach(function (x, i) { if (i) d.appendChild(document.createElement('br')); d.appendChild(document.createTextNode(x)); });
    }
    l.addEventListener('mouseover', show); l.addEventListener('focusin', show);
  });
})();
