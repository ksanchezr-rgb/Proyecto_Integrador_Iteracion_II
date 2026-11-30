const cookies = require('../utils/cookies');
const sesiones = require('../data/sesiones');
const usuarios = require('../data/usuarios');

function autenticar(req, res, next) {
  const token = cookies.leer(req, 'sesion');
  const sesion = token ? sesiones.obtener(token) : null;
  const usuario = sesion
    ? usuarios.find((item) => item._id === sesion.usuarioId)
    : null;

  if (!usuario) {
    return res.status(401).json({ mensaje: 'Debe iniciar sesión' });
  }

  req.usuario = usuario;
  next();
}

module.exports = autenticar;
