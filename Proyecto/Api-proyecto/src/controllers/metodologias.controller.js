// metodologias.controller.js: recibe las peticiones de /api/metodologias y responde.
const crypto = require('crypto');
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



  const datos = limpiar(req.body);
  if (metodologias.some((item) => item.codigo === datos.codigo)) {
    return res.status(409).json({
      mensaje: 'Ya existe una metodología con ese código'
    });
  }

  
  const metodologia = {
   _id: crypto.randomUUID(), 
    ...datos
  };

  metodologias.push(metodologia);
  res.status(201).json({
    mensaje: 'Metodología registrada',
    metodologia
  });
}

function actualizar(req, res) {
  const metodologia = buscar(req.params.id);
  if (!metodologia) {
    return res.status(404).json({ mensaje: 'La metodología no existe' });
  }
  const error = validar(req.body);
  if (error) {
    return res.status(400).json({ mensaje: error });
  }
  const datos = limpiar(req.body);
  const repetido = metodologias.some(
    (item) => item.codigo === datos.codigo && item._id !== metodologia._id
  );
  if (repetido) {
    return res.status(409).json({
      mensaje: 'Ya existe una metodología con ese código'
    });
  }
  Object.assign(metodologia, datos);
  res.json({
    mensaje: 'Metodología actualizada',
    metodologia
  });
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