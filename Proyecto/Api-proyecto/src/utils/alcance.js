const { ROLES } = require('../config/roles');

function filtrarPorEscuela(usuario, registros) {
  if (usuario.rol === ROLES.DIRECTOR) {
    return registros.filter((registro) => registro.escuela === usuario.escuela);
  }

  return registros;
}

function esDeSuEscuela(usuario, registro) {
  if (usuario.rol === ROLES.DIRECTOR) {
    return registro.escuela === usuario.escuela;
  }

  return true;
}

module.exports = { filtrarPorEscuela, esDeSuEscuela };
