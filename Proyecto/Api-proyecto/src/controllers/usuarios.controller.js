// usuarios.controller.js: recibe las peticiones de /api/usuarios y responde.
const Usuario = require('../models/Usuario');
const usuarios = require('../data/usuarios');
const { ROLES } = require('../config/roles');

const OBLIGATORIOS = {
  nombre: 'Falta el nombre',
  primerApellido: 'Falta el primer apellido',
  segundoApellido: 'Falta el segundo apellido',
  identificacion: 'Falta la identificación',
  correo: 'Falta el correo electrónico',
  telefono: 'Falta el teléfono',
  fechaNacimiento: 'Falta la fecha de nacimiento',
  sexo: 'Falta el género',
  contrasena: 'Falta la contraseña'
};

function limpiar(datos = {}) {
  return {
    nombre: String(datos.nombre ?? '').trim(),
    primerApellido: String(datos.primerApellido ?? '').trim(),
    segundoApellido: String(datos.segundoApellido ?? '').trim(),
    identificacion: String(datos.identificacion ?? '').trim(),
    correo: String(datos.correo ?? '').trim().toLowerCase(),
    telefono: String(datos.telefono ?? '').trim(),
    contrasena: String(datos.contrasena ?? '').trim(),
    fechaNacimiento: String(datos.fechaNacimiento ?? '').trim(),
    edadCalculada: String(datos.edadCalculada ?? '').trim(),
    sexo: String(datos.sexo ?? '').trim(),
    imagenPerfil: String(datos.imagenPerfil ?? 'avatar_default.png').trim() || 'avatar_default.png'
  };
}

function validar(datos = {}) {
  const faltante = Object.keys(OBLIGATORIOS).find(
    (campo) => datos[campo] === undefined || datos[campo] === null || String(datos[campo]).trim() === ''
  );
  if (faltante) {
    return OBLIGATORIOS[faltante];
  }

  if (String(datos.nombre).trim().length < 3) {
    return 'El nombre debe tener al menos 3 caracteres';
  }
  if (String(datos.primerApellido).trim().length < 3 || String(datos.segundoApellido).trim().length < 3) {
    return 'Los apellidos deben tener al menos 3 caracteres';
  }
  if (!/^\d+$/.test(String(datos.identificacion).trim())) {
    return 'La identificación solo admite dígitos';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(datos.correo).trim())) {
    return 'El correo electrónico no es válido';
  }
  if (!/^\d{8}$/.test(String(datos.telefono).trim())) {
    return 'El teléfono debe tener 8 dígitos';
  }
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,15}$/.test(String(datos.contrasena).trim())) {
    return 'La contraseña no cumple con los requisitos';
  }

  return null;
}

function buscar(id) {
  return usuarios.find((usuario) => usuario._id === id); 
} 


async function listar(req, res) { 
  const filtro = {};
  if (req.query.sexo && String(req.query.sexo).trim() !== '') {
    filtro.sexo = String(req.query.sexo).trim();
} 
  const usuarios = await Usuario.find(filtro).sort({ nombre: 1 });
  res.json(usuarios);
}

async function obtener(req, res) { 
  const usuario = await Usuario.findById(req.params.id); 
  if (!usuario) { 
    return res.status(404).json({ mensaje: 'El usuario no existe' }); 
  } 
  res.json(usuario);
}


// POST /api/usuarios
async function crear(req, res) {
  const {
    nombre,
    primerApellido,
    segundoApellido,
    identificacion,
    correo,
    telefono,
    contrasena,
    fechaNacimiento,
    edadCalculada,
    sexo,
    imagenPerfil
  } = req.body || {};

  const usuario = await Usuario.create({
    nombre,
    primerApellido,
    segundoApellido,
    identificacion,
    correo,
    telefono,
    contrasena,
    fechaNacimiento,
    edadCalculada,
    sexo,
    imagenPerfil
  });
  res.status(201).json({
    mensaje: '¡Su cuenta fue creada con éxito!',
    usuario
  });
}


async function actualizar(req, res) {
  // No permitir que una cuenta se otorgue permisos de aprobación a sí misma.
  if (req.usuario?.rol !== ROLES.ADMINISTRADOR) {
    for (const campo of ['rol', 'escuela', 'activo']) delete req.body[campo];
  }
  const {
    nombre,
    primerApellido,
    segundoApellido,
    identificacion,
    correo,
    telefono,
    contrasena,
    fechaNacimiento,
    edadCalculada,
    sexo,
    imagenPerfil,
    rol,
    escuela,
    activo
  } = req.body;

  const usuario = await Usuario.findByIdAndUpdate(
    req.params.id,
    {
      nombre,
      primerApellido,
      segundoApellido,
      identificacion,
      correo,
      telefono,
      contrasena,
      fechaNacimiento,
      edadCalculada,
      sexo,
      imagenPerfil,
      rol,
      escuela,
      activo
    },
    { returnDocument: 'after', runValidators: true }
  );

  if (!usuario) {
    return res.status(404).json({ mensaje: 'El usuario no existe' });
  }

  res.json({ mensaje: 'Usuario actualizado', usuario });
}

async function eliminar(req, res) {
  const usuario = await Usuario.findByIdAndDelete(req.params.id);
  if (!usuario) {
    return res.status(404).json({ mensaje: 'El usuario no existe' });
  }
  res.json({ mensaje: 'Usuario eliminado' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };