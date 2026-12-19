/* Carrito de la maqueta: agregar, cantidades, quitar, subtotal y paso de checkout simulado.
   Cada opción guarda su propio carrito en la sesión del navegador. */
(function () {
  var B = window.RA_BOOKS || {};
  var canvas = document.querySelector('.canvas');
  var opt = document.body.dataset.opt || (canvas && canvas.classList.contains('o2') ? 'o2' : 'o1');
  var KEY = 'ra-cart-' + opt;
  var items = [];
  try { items = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) {}
  items = items.filter(function (it) { return B[it.s]; });
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  var money = function (n) { return '$ ' + n.toLocaleString('es-AR'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // Panel
  var wrap = document.createElement('div');
  wrap.className = 'rc rc-' + opt;
  wrap.innerHTML =
    '<div class="rc-veil" data-close></div>' +
    '<aside class="rc-panel" role="dialog" aria-modal="true" aria-labelledby="rc-t" tabindex="-1">' +
    '<header class="rc-head"><h2 id="rc-t">Carrito</h2><button class="rc-x" type="button" data-close aria-label="Cerrar carrito">Cerrar</button></header>' +
    '<div class="rc-body"></div>' +
    '<footer class="rc-foot"></footer>' +
    '</aside>';
  document.body.appendChild(wrap);
  var panel = wrap.querySelector('.rc-panel'), body = wrap.querySelector('.rc-body'), foot = wrap.querySelector('.rc-foot');
  var lastFocus = null, step = 'cart', flash = null;

  function count() { return items.reduce(function (n, it) { return n + it.q; }, 0); }
  function total() { return items.reduce(function (n, it) { return n + it.q * B[it.s].p; }, 0); }

  function renderCount() {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      var f = el.dataset.fmt || 'Carrito (%)', sp = el.querySelector('span');
      if (sp && f === '%') sp.textContent = count(); else el.textContent = f.replace('%', count());
      el.setAttribute('aria-label', 'Abrir carrito, ' + count() + (count() === 1 ? ' libro' : ' libros'));
    });
  }

  function render() {
    renderCount();
    if (step === 'checkout') {
      body.innerHTML = '<div class="rc-empty"><p class="rc-big">Siguiente paso: envío y pago</p>' +
        '<p>Esto es una maqueta. En la web real, este botón lleva al checkout de la tienda con ' + count() + (count() === 1 ? ' libro' : ' libros') + ' por ' + money(total()) + '.</p></div>';
      foot.innerHTML = '<button type="button" class="rc-sec" data-back>Volver al carrito</button>';
      return;
    }
    if (!items.length) {
      body.innerHTML = '<div class="rc-empty"><p class="rc-big">Tu carrito está vacío</p><p>Sumá libros desde Novedades, Destacados o cada ficha.</p></div>';
      foot.innerHTML = '<button type="button" class="rc-sec" data-close>Seguir mirando</button>';
      return;
    }
    body.innerHTML = '<ul class="rc-list">' + items.map(function (it) {
      var b = B[it.s];
      return '<li class="rc-it' + (flash === it.s ? ' is-new' : '') + '" data-s="' + it.s + '">' +
        '<img src="' + b.c + '" alt="">' +
        '<div class="rc-info"><p class="rc-ti">' + esc(b.t) + '</p><p class="rc-au">' + esc(b.a) + '</p>' +
        (b.pre ? '<p class="rc-tag">Preventa</p>' : '') +
        '<div class="rc-row"><div class="rc-q" role="group" aria-label="Cantidad de ' + esc(b.t) + '">' +
        '<button type="button" data-dec aria-label="Restar uno"' + (it.q < 2 ? ' disabled' : '') + '>−</button>' +
        '<span aria-live="polite">' + it.q + '</span>' +
        '<button type="button" data-inc aria-label="Sumar uno">+</button></div>' +
        '<p class="rc-pr">' + money(b.p * it.q) + '</p></div>' +
        '<button type="button" class="rc-rm" data-rm>Quitar</button></div></li>';
    }).join('') + '</ul>';
    foot.innerHTML = '<div class="rc-sum"><span>Subtotal</span><b>' + money(total()) + '</b></div>' +
      '<p class="rc-note">El envío se calcula en el siguiente paso.</p>' +
      '<button type="button" class="rc-go" data-checkout>Finalizar compra</button>' +
      '<button type="button" class="rc-sec" data-close>Seguir comprando</button>';
    flash = null;
  }

  function open() {
    if (wrap.classList.contains('open')) return;
    lastFocus = document.activeElement;
    wrap.classList.add('open'); document.documentElement.classList.add('rc-lock');
    setTimeout(function () { panel.focus(); }, 30);
  }
  function close() {
    wrap.classList.remove('open'); document.documentElement.classList.remove('rc-lock'); step = 'cart';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    setTimeout(render, 260);
  }
  function add(s) {
    if (!B[s]) return;
    var it = items.filter(function (x) { return x.s === s; })[0];
    if (it) it.q++; else items.unshift({ s: s, q: 1 });
    save(); step = 'cart'; flash = s; render(); open();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); e.stopPropagation(); add(a.dataset.add); return; }
    if (e.target.closest('[data-cart-count]')) { e.preventDefault(); step = 'cart'; render(); open(); return; }
    if (!wrap.contains(e.target)) return;
    if (e.target.closest('[data-close]')) { close(); return; }
    if (e.target.closest('[data-checkout]')) { step = 'checkout'; render(); panel.focus(); return; }
    if (e.target.closest('[data-back]')) { step = 'cart'; render(); return; }
    var li = e.target.closest('.rc-it'); if (!li) return;
    var it = items.filter(function (x) { return x.s === li.dataset.s; })[0];
    if (e.target.closest('[data-inc]')) it.q++;
    else if (e.target.closest('[data-dec]')) it.q = Math.max(1, it.q - 1);
    else if (e.target.closest('[data-rm]')) items = items.filter(function (x) { return x !== it; });
    else return;
    save(); render();
    var again = body.querySelector('.rc-it[data-s="' + li.dataset.s + '"] ' + (e.target.closest('[data-inc]') ? '[data-inc]' : '[data-dec]'));
    (again || panel).focus();
  }, true);

  document.addEventListener('keydown', function (e) {
    if (!wrap.classList.contains('open')) return;
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(panel.querySelectorAll('button,a[href]'), function (x) { return !x.disabled; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  }, true);

  render();
})();
