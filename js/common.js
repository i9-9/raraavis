/* Comportamiento mínimo de las páginas de diseño */
(function () {
  // Los links son maquetas: no navegan.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });

  // Newsletter: reposo / foco / hover (CSS) + error de validación + enviado.
  // Es solo maqueta: no se envía nada a ningún lado.
  var valid = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); };
  document.querySelectorAll('form.nl').forEach(function (f) {
    var input = f.querySelector('input');
    var btn = f.querySelector('button');
    var msg = f.querySelector('.msg');
    function set(state) {
      f.dataset.state = state;
      msg.textContent = state === 'error' ? f.dataset.err : state === 'ok' ? f.dataset.ok : '';
      btn.textContent = state === 'ok' ? 'Enviado' : btn.dataset.label;
      input.readOnly = state === 'ok';
      input.setAttribute('aria-invalid', String(state === 'error'));
    }
    btn.dataset.label = btn.textContent.trim();
    msg.id = msg.id || input.id + '-msg'; input.setAttribute('aria-describedby', msg.id);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.dataset.state === 'ok') return;
      var ok = valid(input.value); set(ok ? 'ok' : 'error'); if (!ok) input.focus();
    });
    input.addEventListener('input', function () {
      if (f.dataset.state === 'error') set('');
    });
  });
})();
