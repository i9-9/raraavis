/* Opción 5: reloj, tiempo en pantalla y vista previa de tapa al pasar por el índice */
(function () {
  var clk = document.getElementById('clk'), scr = document.getElementById('scr'), t0 = Date.now();
  function p(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var d = new Date(), s = Math.floor((Date.now() - t0) / 1000);
    clk.textContent = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Argentina/Buenos_Aires' }).format(d);
    scr.textContent = p(Math.floor(s / 60)) + ':' + p(s % 60);
  }
  tick(); setInterval(tick, 1000);
  var peek = document.getElementById('peek');
  document.querySelectorAll('.idx .ix a[data-cover]').forEach(function (a) {
    a.addEventListener('mouseenter', function () { peek.src = a.dataset.cover; peek.classList.add('on'); });
    a.addEventListener('mouseleave', function () { peek.classList.remove('on'); });
    a.addEventListener('mousemove', function (e) { peek.style.left = (window.innerWidth - 250) + 'px'; peek.style.top = Math.max(48, Math.min(e.clientY - 110, window.innerHeight - 240)) + 'px'; });
  });
})();
