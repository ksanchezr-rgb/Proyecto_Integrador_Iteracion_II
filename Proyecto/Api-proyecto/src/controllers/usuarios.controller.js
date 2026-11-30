// usuarios.controller.js: recibe las peticiones de /api/usuarios y responde.
const crypto = require('crypto');
const usuarios = require('../data/usuarios');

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


function listar(req, res) { 
  const { sexo } = req.query;
  const resultado = sexo 
    ? usuarios.filter((usuario) => String(usuario.sexo).toLowerCase() === String(sexo).trim().toLowerCase()) 
    : usuarios; 
  res.json(resultado);
} 


function obtener(req, res) { 
  const usuario = buscar(req.params.id); 
  if (!usuario) { 
    return res.status(404).json({ mensaje: 'El usuario no existe' }); 
  } 
  res.json(usuario);
}

function crear(req, res) {
  const error = validar(req.body);
  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  const datos = limpiar(req.body);

  const duplicado = usuarios.some(
    (u) => String(u.identificacion) === datos.identificacion || String(u.correo).toLowerCase() === datos.correo
  );
  if (duplicado) {
    return res.status(409).json({
      mensaje: 'Ya existe una cuenta registrada con esta identificación o correo'
    });
  }

const usuario = {
    _id: crypto.randomUUID(),
    ...datos
  };

  usuarios.push(usuario);
  res.status(201).json({
    mensaje: '¡Su cuenta fue creada con éxito!',
    usuario
  });
}


function actualizar(req, res) {
  const usuario = buscar(req.params.id);
  if (!usuario) {
    return res.status(404).json({ mensaje: 'El usuario no existe' });
  }
  const error = validar(req.body);
  if (error) {
    return res.status(400).json({ mensaje: error });
  }
  const datos = limpiar(req.body);
  const duplicado = usuarios.some(
    (u) =>
      u._id !== usuario._id &&
      (String(u.identificacion) === datos.identificacion || String(u.correo).toLowerCase() === datos.correo)
  );
  if (duplicado) {
    return res.status(409).json({
      mensaje: 'Ya existe una cuenta registrada con esta identificación o correo'
    });
  }
  Object.assign(usuario, datos);
  res.json({
    mensaje: 'Usuario actualizado',
    usuario
  });
}

function eliminar(req, res) {
  const posicion = usuarios.findIndex((usuario) => usuario._id === req.params.id);
  if (posicion === -1) {
    return res.status(404).json({ mensaje: 'El usuario no existe' });
  }
  usuarios.splice(posicion, 1);
  res.json({ mensaje: 'Usuario eliminado' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };