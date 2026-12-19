/* Pantalla de entrada (splash). Ilustración de los 10 años: placeholder hasta recibir el arte de Tito.
   Aparece unos segundos y desaparece sola, o al hacer clic / Esc. Una vez por sesión. ?nosplash la desactiva. */
(function () {
  var KEY = 'ra-splash', SHOW = 3500, FADE = 400;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el, timer;
  function seen() { try { return sessionStorage.getItem(KEY) === '1'; } catch (_) { return false; } }
  function mark() { try { sessionStorage.setItem(KEY, '1'); } catch (_) {} }
  function hide() {
    if (!el) return;
    clearTimeout(timer); var e = el; el = null; mark();
    document.removeEventListener('keydown', onKey);
    if (reduce) { e.remove(); return; }
    e.classList.add('out'); setTimeout(function () { e.remove(); }, FADE);
  }
  function onKey(ev) { if (ev.key === 'Escape') hide(); }
  function show() {
    if (el) return;
    el = document.createElement('div'); el.className = 'splash'; el.setAttribute('role', 'presentation');
    el.innerHTML = '<div class="splash-in"><img src="img/logo-o2.svg" alt="Rara Avis"><p>10 años · 2017–2027</p><small>Ilustración de Tito · en proceso · 1920 × 1080</small></div>';
    document.body.appendChild(el);
    el.addEventListener('click', hide);
    document.addEventListener('keydown', onKey);
    timer = setTimeout(hide, SHOW);
  }
  window.addEventListener('message', function (e) { if (e.data === 'splash:show') show(); });
  if (/[?&]nosplash\b/.test(location.search) || seen()) return;
  show();
})();
