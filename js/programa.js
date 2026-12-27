/* El programa: lee los parámetros, arma la caja y genera la home.
   Cada opción puede vivir en su rama y declarar su combinación en programa/opcion.json;
   esta página la lee de GitHub, así el tronco siempre muestra lo que cada rama dice hoy. */
(function () {
  var RAW = 'https://raw.githubusercontent.com/i9-9/raraavis/';
  var $ = function (s) { return document.querySelector(s); }, home = $('#home'), P, est = {}, ops = {};
  var orden = { ensayo: ['producir-la-muerte-y-la-vida-en-palestin', 'generar-parentesco-no-poblacion', 'la-teoria-de-la-bolsa-de-la-ficcion', 'feminismo-para-el-99'], 'rara-avis': ['las-gemelas-el-sueno', 'ni-bosque-ni-sonido', 'derecho-de-nacimiento', 'correspondencia-erotica'], gallinero: ['un-secreto-sucio', 'estos-son-los-huesos', 'liturgia', 'shinigami'] };
  var nombres = { ensayo: 'Ensayo', 'rara-avis': 'Rara Avis', gallinero: 'Gallinero' };
  function esc(s) { var d = document.createElement('i'); d.textContent = s; return d.innerHTML; }
  function autor(a) { var l = a.split(', '); return l.length < 3 ? l.join(' y ') : l[0] + ' y otrxs'; }
  function precio(p) { return '$ ' + String(p).replace(/\B(?=(\d{3})+$)/g, '.'); }
  function libros(c) {
    var r = Object.keys(RA_BOOKS).filter(function (k) { return RA_META[k].c === c && orden[c].indexOf(k) < 0; });
    return orden[c].concat(r);
  }
  // Sin restos: se muestran los libros que completan filas enteras
  function cuantos(total) {
    var n = +est.columnas, dentro = est.nombre === 'dentro' && (est.unidad === 'tapa' || est.unidad === 'ficha') ? 1 : 0, celdas = n;
    if (est.unidad === 'palabra') return 4;
    while (celdas - dentro < 4) celdas += n;
    return Math.min(total, celdas - dentro);
  }
  function libro(k) {
    var b = RA_BOOKS[k], m = RA_META[k], d = [['Género', m.g], ['Publicación', m.f], ['Páginas', m.pg]].filter(function (x) { return x[1]; });
    var img = '<img src="' + b.c + '" alt="" loading="lazy"> ', tit = '<b><a href="#home">' + esc(b.t) + '</a></b> ';
    return '<li class="b">' + (est.unidad === 'palabra' ? tit + img : img + tit) + '<span class="au">' + esc(autor(b.a)) + '</span> <span class="p">' + precio(b.p) + '</span><dl>' +
      d.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl></li> ';
  }
  function armar() {
    Object.keys(est).forEach(function (p) { home.dataset[p] = est[p]; });
    var u = ''; for (var i = 0; i < +est.columnas; i++) u += '<u></u>';
    home.innerHTML = '<div class="gr" aria-hidden="true"><i>' + u + '</i></div><h2 class="lema">Editorial argentina de ensayo y dramaturgia</h2>' + Object.keys(nombres).map(function (c) {
      var l = libros(c), h = '<h3><span>' + nombres[c] + '</span></h3>', d = est.nombre === 'dentro';
      return '<section class="sec" data-c="' + c + '">' + (d ? '' : h) + '<ul class="bs">' + (d ? '<li class="nm">' + h + '</li> ' : '') + l.slice(0, cuantos(l.length)).map(libro).join('') + '</ul></section>';
    }).join('');
    $('#cadena').textContent = Object.keys(P.parametros).map(function (p) { return P.parametros[p].nombre + ' ' + P.parametros[p].componentes[est[p]].toLowerCase(); }).join(', ');
    document.querySelectorAll('#caja input').forEach(function (i) { i.checked = est[i.name] === i.value; });
    document.querySelectorAll('#ops button').forEach(function (b) { b.setAttribute('aria-pressed', igual(ops[b.dataset.o].cadena)); });
    history.replaceState(null, '', '#' + Object.keys(P.parametros).map(function (p) { return est[p]; }).join('-'));
  }
  function igual(c) { return Object.keys(P.parametros).every(function (p) { return c[p] === est[p]; }); }
  function valida(c) { return c && Object.keys(P.parametros).every(function (p) { return c[p] in P.parametros[p].componentes; }); }
  function poner(c) { est = Object.assign({}, c); armar(); }
  function deHash() { var v = location.hash.slice(1).split('-'), c = {}; Object.keys(P.parametros).forEach(function (p, i) { c[p] = v[i]; }); return valida(c) ? c : null; }

  fetch('programa/programa.json').then(function (r) { return r.json(); }).then(function (j) {
    P = j; ops = j.opciones;
    $('#caja').innerHTML = Object.keys(P.parametros).map(function (p) {
      var q = P.parametros[p];
      return '<fieldset><legend><b>' + q.nombre + '</b> <span>' + q.que + '</span></legend><div class="cs">' + Object.keys(q.componentes).map(function (c) { return '<label><input type="radio" name="' + p + '" value="' + c + '"> ' + q.componentes[c] + '</label>'; }).join('') + '</div></fieldset>';
    }).join('');
    $('#ops').innerHTML = Object.keys(ops).map(function (o) { return '<button type="button" data-o="' + o + '">Opción ' + o + '</button>'; }).join('');
    var total = Object.keys(P.parametros).reduce(function (t, p) { return t * Object.keys(P.parametros[p].componentes).length; }, 1);
    $('#cuenta').textContent = Object.keys(P.parametros).length + ' parámetros, ' + String(total).replace(/\B(?=(\d{3})+$)/g, '.') + ' combinaciones. Las opciones son cuatro de ellas.';
    $('#caja').addEventListener('change', function (e) { est[e.target.name] = e.target.value; armar(); });
    $('#ops').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) poner(ops[b.dataset.o].cadena); });
    $('#azar').addEventListener('click', function () { var c = {}; Object.keys(P.parametros).forEach(function (p) { var k = Object.keys(P.parametros[p].componentes); c[p] = k[Math.floor(Math.random() * k.length)]; }); poner(c); });
    $('#ver').addEventListener('click', function () { this.setAttribute('aria-pressed', home.classList.toggle('grilla')); });
    addEventListener('hashchange', function () { var c = deHash(); if (c && !igual(c)) poner(c); });
    poner(deHash() || ops['4'].cadena);
    // Lo que dice cada rama manda sobre la copia del tronco
    Object.keys(ops).forEach(function (o) {
      if (!ops[o].rama) return;
      fetch(RAW + ops[o].rama + '/programa/opcion.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (!d || !valida(d.cadena)) return;
        var activa = igual(ops[o].cadena); ops[o].cadena = d.cadena; if (activa) poner(d.cadena);
      }).catch(function () {});
    });
  });
})();
