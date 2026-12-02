/**
 * Registro de confirmaciones - XV Años María José Torres
 * Pega este código en Google Apps Script (ver LEEME.txt).
 */
var PIN = 'CAMBIA-ESTE-PIN';      // <-- cambia esto: es la clave del dashboard
var HOJA = 'Confirmaciones';

function hoja_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var s = ss.getSheetByName(HOJA);
  if (!s) {
    s = ss.insertSheet(HOJA);
    s.appendRow(['Fecha', 'Nombre', 'Asistencia', 'Personas', 'Mensaje']);
    s.setFrozenRows(1);
  }
  return s;
}

function limpio_(v, max) {
  var t = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t; // evita fórmulas en la hoja
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);

    if (d.action === 'list') {
      if (d.pin !== PIN) return salida_({ ok: false, error: 'pin' });
      var v = hoja_().getDataRange().getValues();
      var items = [];
      for (var i = 1; i < v.length; i++) {
        items.push({
          fecha: v[i][0] instanceof Date ? v[i][0].toISOString() : String(v[i][0]),
          nombre: String(v[i][1]),
          asistencia: String(v[i][2]),
          personas: Number(v[i][3]) || 0,
          mensaje: String(v[i][4] || '')
        });
      }
      return salida_({ ok: true, items: items });
    }

    if (d.action === 'rsvp') {
      var nombre = limpio_(d.nombre, 80);
      if (nombre.length < 3) return salida_({ ok: false, error: 'nombre' });
      var asiste = d.asistencia === 'Sí' ? 'Sí' : 'No';
      var personas = asiste === 'Sí' ? Math.min(10, Math.max(1, parseInt(d.personas, 10) || 1)) : 0;
      var lock = LockService.getScriptLock();
      lock.waitLock(10000);
      hoja_().appendRow([new Date(), nombre, asiste, personas, limpio_(d.mensaje, 300)]);
      lock.releaseLock();
      return salida_({ ok: true });
    }
    return salida_({ ok: false, error: 'accion' });
  } catch (err) {
    return salida_({ ok: false, error: 'invalido' });
  }
}
