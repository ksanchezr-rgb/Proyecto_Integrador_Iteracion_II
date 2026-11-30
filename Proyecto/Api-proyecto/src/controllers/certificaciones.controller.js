// certificaciones.controller.js: recibe las peticiones de /api/certificaciones y responde.
const crypto = require('crypto');
const certificaciones = require('../data/certificaciones');

const OBLIGATORIOS = {
  codigo: 'Falta el código',
  nombre: 'Falta el nombre',
  descripcion: 'Falta la descripción'
};

function limpiar(datos = {}) {
  return {
    codigo: String(datos.codigo ?? '').trim(),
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

  const codigoLimpio = String(datos.codigo).trim();
  if (!/^\d+$/.test(codigoLimpio)) {
    return 'El código debe ser numérico';
  }

  return null;
}
function buscar(id) {
  return certificaciones.find((item) => item._id === id);
}


function listar(req, res) {
  res.json(certificaciones);
}

function obtener(req, res) {
  const certificacion = buscar(req.params.id);
  if (!certificacion) {
    return res.status(404).json({ mensaje: 'La certificación no existe' });
  }
  res.json(certificacion);
}


function crear(req, res) {
  const error = validar(req.body);
  if (error) {
    return res.status(400).json({ mensaje: error });
  }

 const datos = limpiar(req.body);

  if (certificaciones.some((item) => String(item.codigo) === datos.codigo)) {
    return res.status(409).json({
      mensaje: 'Ya existe una certificación con ese código'
    });
  }

  const certificacion = {
 _id: crypto.randomUUID(),
    ...datos
  };

  certificaciones.push(certificacion);
  res.status(201).json({
    mensaje: 'Certificación registrada',
    certificacion
  });
}

function actualizar(req, res) {
  const certificacion = buscar(req.params.id);
  if (!certificacion) {
    return res.status(404).json({ mensaje: 'La certificación no existe' });
  }
  const error = validar(req.body);
  if (error) {
    return res.status(400).json({ mensaje: error });
  }
  const datos = limpiar(req.body);
  const repetido = certificaciones.some(
    (item) => String(item.codigo) === datos.codigo && item._id !== certificacion._id
  );
  if (repetido) {
    return res.status(409).json({
      mensaje: 'Ya existe una certificación con ese código'
    });
  }
  Object.assign(certificacion, datos);
  res.json({
    mensaje: 'Certificación actualizada',
    certificacion
  });
}

function eliminar(req, res) {
  const posicion = certificaciones.findIndex((item) => item._id === req.params.id);
  if (posicion === -1) {
    return res.status(404).json({ mensaje: 'La certificación no existe' });
  }
  certificaciones.splice(posicion, 1);
  res.json({ mensaje: 'Certificación eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };