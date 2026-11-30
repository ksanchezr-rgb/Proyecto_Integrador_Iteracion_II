const crypto = require('crypto');
const tematicas = require('../data/tematicas');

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

function validar(datos) {
  const faltante = Object.keys(OBLIGATORIOS).find((campo) => datos[campo] === '');

  if (faltante) {
    return OBLIGATORIOS[faltante];
  }

  if (!/^[A-Z0-9-]+$/.test(datos.codigo)) {
    return 'El código solo admite letras, números y guiones';
  }

  return null;
}

function buscar(id) {
  return tematicas.find((item) => item._id === id);
}

function listar(req, res) {
  res.json(tematicas);
}

function obtener(req, res) {
  const item = buscar(req.params.id);

  if (!item) {
    return res.status(404).json({ mensaje: 'La temática no existe' });
  }

  res.json(item);
}

function crear(req, res) {
  const datos = limpiar(req.body);
  const error = validar(datos);

  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  if (tematicas.some((item) => item.codigo === datos.codigo)) {
    return res.status(409).json({ mensaje: 'Ya existe una temática con ese código' });
  }

  const item = { _id: crypto.randomUUID(), ...datos };
  tematicas.push(item);

  res.status(201).json({ mensaje: 'Temática registrada', tematica: item });
}

function actualizar(req, res) {
  const item = buscar(req.params.id);

  if (!item) {
    return res.status(404).json({ mensaje: 'La temática no existe' });
  }

  const datos = limpiar(req.body);
  const error = validar(datos);

  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  const repetido = tematicas.some(
    (otro) => otro.codigo === datos.codigo && otro._id !== item._id
  );

  if (repetido) {
    return res.status(409).json({ mensaje: 'Ya existe una temática con ese código' });
  }

  Object.assign(item, datos);

  res.json({ mensaje: 'Temática actualizada', tematica: item });
}

function eliminar(req, res) {
  const posicion = tematicas.findIndex((item) => item._id === req.params.id);

  if (posicion === -1) {
    return res.status(404).json({ mensaje: 'La temática no existe' });
  }

  tematicas.splice(posicion, 1);

  res.json({ mensaje: 'Temática eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
