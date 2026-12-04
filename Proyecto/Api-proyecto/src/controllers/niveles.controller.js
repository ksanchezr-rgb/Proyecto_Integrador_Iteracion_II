const Nivel = require('../models/Nivel');

async function listar(req, res) {
  const registros = await Nivel.find({}).sort({ createdAt: 1 });
  res.json(registros);
}

async function obtener(req, res) {
  const registro = await Nivel.findById(req.params.id);

  if (!registro) {
    return res.status(404).json({ mensaje: 'El nivel no existe' });
  }

  res.json(registro);
}

async function crear(req, res) {
  const { codigo, nombre, descripcion, nivel } = req.body || {};
  const registro = await Nivel.create({ codigo, nombre, descripcion, nivel });

  res.status(201).json({ mensaje: 'Nivel registrado', nivel: registro });
}

async function actualizar(req, res) {
  const { codigo, nombre, descripcion, nivel } = req.body || {};
  const registro = await Nivel.findByIdAndUpdate(
    req.params.id,
    { codigo, nombre, descripcion, nivel },
    { returnDocument: 'after', runValidators: true }
  );

  if (!registro) {
    return res.status(404).json({ mensaje: 'El nivel no existe' });
  }

  res.json({ mensaje: 'Nivel actualizado', nivel: registro });
}

async function eliminar(req, res) {
  const registro = await Nivel.findByIdAndDelete(req.params.id);

  if (!registro) {
    return res.status(404).json({ mensaje: 'El nivel no existe' });
  }

  res.json({ mensaje: 'Nivel eliminado' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
