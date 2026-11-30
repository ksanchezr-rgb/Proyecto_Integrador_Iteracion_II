const { PERMISOS } = require('../config/roles');

function permitir(accion) {
  const roles = PERMISOS[accion];

  if (!roles) {
    throw new Error(`Acción sin permisos definidos: ${accion}`);
  }

  return (req, res, next) => {
    if (!roles.includes(req.usuario.rol)) {
      return res.status(403).json({
        mensaje: 'No tiene permiso para realizar esta acción'
      });
    }

    next();
  };
}

module.exports = permitir;
