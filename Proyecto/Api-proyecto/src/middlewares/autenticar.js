const mongoose = require('mongoose');
const cookies = require('../utils/cookies');
const sesiones = require('../data/sesiones');
const Usuario = require('../models/Usuario');

async function autenticar(req, res, next) {
  const token = cookies.leer(req, 'sesion');
  const sesion = token ? sesiones.obtener(token) : null;
  const usuario = sesion && mongoose.isValidObjectId(sesion.usuarioId)
    ? await Usuario.findById(sesion.usuarioId)
    : null;

  if (!usuario || usuario.activo === false) {
    return res.status(401).json({ mensaje: 'Debe iniciar sesión' });
  }

  req.usuario = usuario;
  next();
}

module.exports = autenticar;
