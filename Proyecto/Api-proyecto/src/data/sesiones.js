const crypto = require('crypto');

const DURACION_MS = 8 * 60 * 60 * 1000;
const sesiones = new Map();

function crear(usuarioId) {
  const token = crypto.randomBytes(32).toString('hex');
  sesiones.set(token, { usuarioId, expira: Date.now() + DURACION_MS });
  return token;
}

function obtener(token) {
  const sesion = sesiones.get(token);

  if (!sesion) {
    return null;
  }

  if (sesion.expira < Date.now()) {
    sesiones.delete(token);
    return null;
  }

  return sesion;
}

function cerrar(token) {
  sesiones.delete(token);
}

module.exports = { crear, obtener, cerrar, DURACION_MS };
