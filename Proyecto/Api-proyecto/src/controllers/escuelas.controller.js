// escuelas.controller.js: recibe las peticiones de escuelas.

const crypto = require('crypto');
const escuelas = require('../data/escuelas');

// Mensajes para los campos obligatorios.
const OBLIGATORIOS = {
  codigo: 'Falta el código',
  nombre: 'Falta el nombre',
  director: 'Falta el director'
};

// Revisa los datos recibidos antes de registrar una escuela.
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

// Busca una escuela por su id.
function buscar(id) {
    return escuelas.find((escuela) => escuela._id === id);
}

// GET /api/escuelas
function listar(req, res) {
    res.json(escuelas);
}

// GET /api/escuelas/:id
function obtener(req, res) {
    const escuela = buscar(req.params.id);

    if (!escuela) {
        return res.status(404).json({
            mensaje: 'La escuela no existe'
        });
    }

    res.json(escuela);
}

// POST /api/escuelas
function crear(req, res) {
  const error = validar(req.body);

  if (error) {
    return res.status(400).json({ mensaje: error });
  }

  const { codigo, nombre, director } = req.body;

  // Comprueba que no exista otra escuela con el mismo código.
  if (escuelas.some((escuela) => escuela.codigo === codigo)) {
    return res.status(409).json({
      mensaje: 'Ya existe una escuela con ese código'
    });
  }

  // Crea la nueva escuela.
  const escuela = {
    _id: crypto.randomUUID(),
    codigo,
    nombre,
    director
  };

  // Guarda la escuela temporalmente.
  escuelas.push(escuela);

  // Responde que el registro fue exitoso.
  res.status(201).json({
    mensaje: 'Escuela registrada',
    escuela
  });
}

// PUT /api/escuelas/:id
function actualizar(req, res) {
    const escuela = buscar(req.params.id);

    if (!escuela) {
        return res.status(404).json({
            mensaje: 'La escuela no existe'
        });
    }

    const error = validar(req.body);

    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    const { codigo, nombre, director } = req.body;

    const repetido = escuelas.some(
        (otra) => otra.codigo === codigo && otra._id !== escuela._id
    );

    if (repetido) {
        return res.status(409).json({
            mensaje: 'Ya existe una escuela con ese código'
        });
    }

    escuela.codigo = codigo;
    escuela.nombre = nombre;
    escuela.director = director;

    res.json({
        mensaje: 'Escuela actualizada',
        escuela
    });
}

// DELETE /api/escuelas/:id
function eliminar(req, res) {
    const posicion = escuelas.findIndex(
        (escuela) => escuela._id === req.params.id
    );

    if (posicion === -1) {
        return res.status(404).json({
            mensaje: 'La escuela no existe'
        });
    }

    escuelas.splice(posicion, 1);

    res.json({ mensaje: 'Escuela eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };