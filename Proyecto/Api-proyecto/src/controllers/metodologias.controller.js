// metodologias.controller.js: recibe las peticiones de /api/metodologias y responde.
const crypto = require('crypto');
const metodologias = require('../data/metodologias');

const OBLIGATORIOS = {
  codigo: 'Falta el código',
  nombre: 'Falta el nombre',
  descripcion: 'Falta la descripción'
};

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

function listar(req, res) { 
  res.json(metodologias); 
} 


function obtener(req, res) { 
  const metodologia = buscar(req.params.id); 
  if (!metodologia) { 
    return res.status(404).json({ mensaje: 'La metodología no existe' }); 
  } 
  res.json(metodologia); 
} 

function crear(req, res) {
  const error = validar(req.body);
  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  const codigo = String(req.body.codigo).trim().toUpperCase();
  const nombre = String(req.body.nombre).trim();
  const descripcion = String(req.body.descripcion).trim();

  if (metodologias.some((item) => item.codigo === codigo)) {
    return res.status(409).json({
      mensaje: 'Ya existe una metodología con ese código'
    });
  }

  const metodologia = {
    _id: crypto.randomUUID(),
    codigo,
    nombre,
    descripcion
  };

  metodologias.push(metodologia);
  res.status(201).json({
    mensaje: 'Metodología registrada',
    metodologia
  });
}

module.exports = { listar, obtener, crear };