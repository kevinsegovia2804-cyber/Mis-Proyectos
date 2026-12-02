(function () {
  var U = (window.XV && XV.SCRIPT_URL) || '';
  var $ = function (i) { return document.getElementById(i); };
  var items = [], filtro = 'all', pin = sessionStorage.getItem('xv_pin') || '', timer = null;

  function api(body) {
    return fetch(U, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  function entrar() { $('lg').hidden = true; $('pn').hidden = false; cargar(); timer = setInterval(cargar, 60000); }
  function salir(msg) {
    clearInterval(timer); sessionStorage.removeItem('xv_pin'); pin = '';
    $('pn').hidden = true; $('lg').hidden = false; $('pin').value = ''; $('le').textContent = msg || '';
  }
  function cargar() {
    if (!U) { salir('Falta configurar SCRIPT_URL en js/config.js'); return; }
    $('st').textContent = 'Actualizando…';
    api({ action: 'list', pin: pin }).then(function (r) {
      if (!r.ok) { if (r.error === 'pin') { salir('PIN incorrecto'); return; } throw 0; }
      items = (r.items || []).slice().reverse();
      pintar();
      $('st').textContent = 'Actualizado ' + new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
    }).catch(function () { $('st').textContent = 'No se pudo cargar. Revisa tu conexión.'; });
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function pintar() {
    var si = items.filter(function (i) { return i.asistencia === 'Sí'; });
    $('s1').textContent = items.length;
    $('s2').textContent = si.length;
    $('s3').textContent = items.length - si.length;
    $('s4').textContent = si.reduce(function (a, i) { return a + (i.personas || 0); }, 0);
    var q = $('q').value.trim().toLowerCase();
    var vis = items.filter(function (i) {
      return (filtro === 'all' || i.asistencia === filtro) &&
        (!q || (i.nombre + ' ' + i.mensaje).toLowerCase().indexOf(q) > -1);
    });
    var ls = $('ls'); ls.textContent = '';
    if (!vis.length) { ls.appendChild(el('div', 'empty', items.length ? 'Sin resultados.' : 'Aún no hay confirmaciones.')); return; }
    vis.forEach(function (i) {
      var c = el('div', 'it'), t = el('div', 'top');
      t.appendChild(el('span', 'nm', i.nombre));
      t.appendChild(el('span', 'bd' + (i.asistencia === 'Sí' ? '' : ' no'),
        i.asistencia === 'Sí' ? 'Asiste · ' + i.personas + (i.personas === 1 ? ' persona' : ' personas') : 'No asiste'));
      c.appendChild(t);
      if (i.mensaje) c.appendChild(el('p', 'ms', i.mensaje));
      var d = new Date(i.fecha);
      c.appendChild(el('p', 'dt', isNaN(d) ? '' : d.toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })));
      ls.appendChild(c);
    });
  }
  function csv() {
    var f = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    var rows = [['Fecha', 'Nombre', 'Asistencia', 'Personas', 'Mensaje']].concat(items.slice().reverse().map(function (i) { return [i.fecha, i.nombre, i.asistencia, i.personas, i.mensaje]; }));
    var b = new Blob(['\ufeff' + rows.map(function (r) { return r.map(f).join(','); }).join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'confirmaciones.csv'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  $('lf').onsubmit = function (e) { e.preventDefault(); pin = $('pin').value; if (!pin) return; sessionStorage.setItem('xv_pin', pin); $('le').textContent = ''; entrar(); };
  $('rf').onclick = cargar; $('csv').onclick = csv; $('out').onclick = function () { salir(''); };
  $('q').oninput = pintar;
  document.querySelectorAll('.chip').forEach(function (c) {
    c.onclick = function () {
      document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on'); filtro = c.getAttribute('data-f'); pintar();
    };
  });
  if (pin) entrar();
})();
