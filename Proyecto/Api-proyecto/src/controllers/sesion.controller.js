const cookies = require('../utils/cookies');
const sesiones = require('../data/sesiones');
const usuarios = require('../data/usuarios');
const { verificar, HASH_FALSO } = require('../utils/contrasenas');

function publico(usuario) {
  return {
    _id: usuario._id,
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol,
    escuela: usuario.escuela
  };
}

function iniciar(req, res) {
  const correo = String((req.body || {}).correo ?? '').trim().toLowerCase();
  const contrasena = String((req.body || {}).contrasena ?? '');

  if (correo === '' && contrasena === '') {
    return res.status(400).json({
      mensaje: 'El correo y la contraseña son obligatorios.'
    });
  }

  if (correo === '') {
    return res.status(400).json({ mensaje: 'El correo es obligatorio.' });
  }

  if (contrasena === '') {
    return res.status(400).json({ mensaje: 'La contraseña es obligatoria.' });
  }

  const usuario = usuarios.find((item) => item.correo.toLowerCase() === correo);
  const valida = verificar(contrasena, usuario ? usuario.contrasena : HASH_FALSO);

  if (!usuario || !valida) {
    return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos.' });
  }

  if (!usuario.rol) {
    return res.status(403).json({
      mensaje: 'Su cuenta aún no tiene un rol asignado. Contacte al Administrador.'
    });
  }

  const token = sesiones.crear(usuario._id);
  cookies.escribir(res, 'sesion', token, sesiones.DURACION_MS / 1000);

  res.json({ mensaje: 'Sesión iniciada', usuario: publico(usuario) });
}

function actual(req, res) {
  res.json({ usuario: publico(req.usuario) });
}

function cerrar(req, res) {
  const token = cookies.leer(req, 'sesion');

  if (token) {
    sesiones.cerrar(token);
  }

  cookies.borrar(res, 'sesion');
  res.json({ mensaje: 'Sesión cerrada' });
}

module.exports = { iniciar, actual, cerrar };
const cookies = require('../utils/cookies');
const sesiones = require('../data/sesiones');
const usuarios = require('../data/usuarios');
const { verificar, HASH_FALSO } = require('../utils/contrasenas');

function publico(usuario) {
  return {
    _id: usuario._id,
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol,
    escuela: usuario.escuela
  };
}

function iniciar(req, res) {
  const correo = String((req.body || {}).correo ?? '').trim().toLowerCase();
  const contrasena = String((req.body || {}).contrasena ?? '');

  if (correo === '' && contrasena === '') {
    return res.status(400).json({
      mensaje: 'El correo y la contraseña son obligatorios.'
    });
  }

  if (correo === '') {
    return res.status(400).json({ mensaje: 'El correo es obligatorio.' });
  }

  if (contrasena === '') {
    return res.status(400).json({ mensaje: 'La contraseña es obligatoria.' });
  }

  const usuario = usuarios.find((item) => item.correo.toLowerCase() === correo);
  const valida = verificar(contrasena, usuario ? usuario.contrasena : HASH_FALSO);

  if (!usuario || !valida) {
    return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos.' });
  }

  if (!usuario.rol) {
    return res.status(403).json({
      mensaje: 'Su cuenta aún no tiene un rol asignado. Contacte al Administrador.'
    });
  }

  const token = sesiones.crear(usuario._id);
  cookies.escribir(res, 'sesion', token, sesiones.DURACION_MS / 1000);

  res.json({ mensaje: 'Sesión iniciada', usuario: publico(usuario) });
}

function actual(req, res) {
  res.json({ usuario: publico(req.usuario) });
}

function cerrar(req, res) {
  const token = cookies.leer(req, 'sesion');

  if (token) {
    sesiones.cerrar(token);
  }

  cookies.borrar(res, 'sesion');
  res.json({ mensaje: 'Sesión cerrada' });
}

module.exports = { iniciar, actual, cerrar };
