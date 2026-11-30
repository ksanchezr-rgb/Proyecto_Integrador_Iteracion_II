// carreras.controller.js: recibe las peticiones de carreras.

const crypto = require('crypto');
const carreras = require('../data/carreras');

// Mensajes para los campos obligatorios.
const OBLIGATORIOS = {
  codigo: 'Falta el código',
  nombre: 'Falta el nombre',
  escuela: 'Falta la escuela'
};

// Revisa los datos recibidos antes de registrar una carrera.
function validar(datos) {
  const faltante = Object.keys(OBLIGATORIOS).find(
    (campo) => datos[campo] === undefined ||
               datos[campo] === null ||
               datos[campo] === ''
  );

  if (faltante) {
    return OBLIGATORIOS[faltante];
  }

  return null;
}

// Busca una carrera por su id.
function buscar(id) {
    return carreras.find((carrera) => carrera._id === id);
}

// GET /api/carreras
function listar(req, res) {
    const { escuela } = req.query;

    const resultado = escuela
        ? carreras.filter((carrera) => carrera.escuela === escuela)
        : carreras;

    res.json(resultado);
}

// GET /api/carreras/:id
function obtener(req, res) {
    const carrera = buscar(req.params.id);

    if (!carrera) {
        return res.status(404).json({
            mensaje: 'La carrera no existe'
        });
    }

    res.json(carrera);
}

 // POST /api/carreras
function crear(req, res) {
  const error = validar(req.body);

  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  const { codigo, nombre, escuela } = req.body;

  // Comprueba que no exista otra carrera con el mismo código.
  if (carreras.some((carrera) => carrera.codigo === codigo)) {
    return res.status(409).json({
      mensaje: 'Ya existe una carrera con ese código'
    });
  }

  // Crea la nueva carrera.
  const carrera = {
    _id: crypto.randomUUID(),
    codigo,
    nombre,
    escuela
  };

  // Guarda la carrera temporalmente.
  carreras.push(carrera);

  // Responde que el registro fue exitoso.
  res.status(201).json({
    mensaje: 'Carrera registrada',
    carrera
  });
}

// PUT /api/carreras/:id
function actualizar(req, res) {
    const carrera = buscar(req.params.id);

    if (!carrera) {
        return res.status(404).json({
            mensaje: 'La carrera no existe'
        });
    }

    const error = validar(req.body);

    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    const { codigo, nombre, escuela } = req.body;

    const repetido = carreras.some(
        (otra) => otra.codigo === codigo && otra._id !== carrera._id
    );

    if (repetido) {
        return res.status(409).json({
            mensaje: 'Ya existe una carrera con ese código'
        });
    }

    carrera.codigo = codigo;
    carrera.nombre = nombre;
    carrera.escuela = escuela;

    res.json({
        mensaje: 'Carrera actualizada',
        carrera
    });
}

// DELETE /api/carreras/:id
function eliminar(req, res) {
    const posicion = carreras.findIndex(
        (carrera) => carrera._id === req.params.id
    );

    if (posicion === -1) {
        return res.status(404).json({
            mensaje: 'La carrera no existe'
        });
    }

    carreras.splice(posicion, 1);

    res.json({ mensaje: 'Carrera eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };