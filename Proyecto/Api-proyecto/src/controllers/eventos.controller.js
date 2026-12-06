// eventos.controller.js: abre la conexión de avisos de una página.

const eventos = require('../services/eventos');

// GET /api/eventos
function suscribir(req, res) {
  // 1. Encabezados de SSE: la respuesta es un flujo de avisos que no termina.
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive'
  });
  res.flushHeaders();

  // 2. Guarda la conexión, y la quita cuando la página se cierra.
  eventos.agregar(res);
  req.on('close', () => eventos.quitar(res));

  // 3. Primer mensaje: confirma que la conexión quedó abierta.
  res.write(': conectado\n\n');
}

module.exports = { suscribir };