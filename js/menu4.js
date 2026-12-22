/* Menú de la Opción 3 (en la línea de whitney.org): al pasar el mouse o hacer clic en un rubro se abre su panel;
   los demás rubros bajan de tono. Esc cierra. En pantallas angostas los paneles no se usan (el menú es una lista). */
(function () {
  var top = document.querySelector('.o4 .top'); if (!top) return;
  var items = [].slice.call(top.querySelectorAll('.ni')), t, wide = function () { return window.innerWidth > 1100; };
  function closeAll() { items.forEach(function (n) { n.classList.remove('open'); var a = n.querySelector('.nt'); if (a.hasAttribute('aria-expanded')) a.setAttribute('aria-expanded', 'false'); }); top.classList.remove('dim'); }
  function open(n) { if (!wide() || !n.querySelector('.dd')) { closeAll(); return; } clearTimeout(t); closeAll(); n.classList.add('open'); top.classList.add('dim'); n.querySelector('.nt').setAttribute('aria-expanded', 'true'); }
  function later() { clearTimeout(t); t = setTimeout(closeAll, 160); }
  items.forEach(function (n) {
    [].forEach.call(n.querySelectorAll('.dd li'), function (li, i) { li.style.setProperty('--i', i); });
    n.addEventListener('mouseenter', function () { open(n); });
    n.addEventListener('mouseleave', later);
    n.querySelector('.nt').addEventListener('click', function (e) { if (wide() && n.querySelector('.dd')) { e.preventDefault(); n.classList.contains('open') ? closeAll() : open(n); } });
    n.addEventListener('focusout', function (e) { if (!n.contains(e.relatedTarget)) closeAll(); });
  });
  /* Como en la referencia, la cabecera se compacta al bajar */
  function onScroll() { top.classList.toggle('compact', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  document.addEventListener('click', function (e) { if (!top.contains(e.target)) closeAll(); });
})();
