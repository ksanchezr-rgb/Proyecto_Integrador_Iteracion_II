// metodologias.controller.js: recibe las peticiones de /api/metodologias y responde.
const crypto = require('crypto');
const Metodologia = require('../models/Metodologia');
const metodologias = require('../data/metodologias');

const OBLIGATORIOS = {
  codigo: 'Falta el código',
  nombre: 'Falta el nombre',
  descripcion: 'Falta la descripción'
};

function limpiar(datos = {}) {
  return {
    codigo: String(datos.codigo ?? '').trim().toUpperCase(),
    nombre: String(datos.nombre ?? '').trim(),
    descripcion: String(datos.descripcion ?? '').trim()
  };
}

function validar(datos = {}) {
  const faltante = Object.keys(OBLIGATORIOS).find(
    (campo) => datos[campo] === undefined || datos[campo] === null || String(datos[campo]).trim() === ''
  );
  if (faltante) {
    return OBLIGATORIOS[faltante];
  }

  const codigoLimpio = String(datos.codigo).trim().toUpperCase();
  if (!/^[A-Z0-9-]+$/.test(codigoLimpio)) {
    return 'El código solo admite letras, números y guiones';
  }

  return null;
}

function buscar(id) { 
  return metodologias.find((item) => item._id === id);
} 

async function listar(req, res) {
  const metodologias = await Metodologia.find({}).sort({ nombre: 1 }); 
  res.json(metodologias); 
} 


async function obtener(req, res) { 
  const metodologia = await Metodologia.findById(req.params.id); 
  if (!metodologia) { 
    return res.status(404).json({ mensaje: 'La metodología no existe' }); 
  } 
  res.json(metodologia); 
} 

async function crear(req, res) {
const { codigo, nombre, descripcion, activa } = req.body;
  const metodologia = await Metodologia.create({
    codigo,
    nombre,
    descripcion,
    activa
  });

  res.status(201).json({
    mensaje: 'Metodología registrada',
    metodologia
  });
}

async function actualizar(req, res) {
 const { codigo, nombre, descripcion, activa } = req.body;
  const metodologia = await Metodologia.findByIdAndUpdate(
    req.params.id,
    { codigo, nombre, descripcion, activa },
    { returnDocument: 'after', runValidators: true }
  );
  if (!metodologia) {
    return res.status(404).json({ mensaje: 'La metodología no existe' });
  }
  res.json({ mensaje: 'Metodología actualizada', metodologia });
}


function eliminar(req, res) {
  const posicion = metodologias.findIndex((item) => item._id === req.params.id);
  if (posicion === -1) {
    return res.status(404).json({ mensaje: 'La metodología no existe' });
  }
  metodologias.splice(posicion, 1);
  res.json({ mensaje: 'Metodología eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar  };