const Tematica = require('../models/Tematica');

async function listar(req, res) {
  const registros = await Tematica.find({}).sort({ createdAt: 1 });
  res.json(registros);
}

async function obtener(req, res) {
  const registro = await Tematica.findById(req.params.id);

  if (!registro) {
    return res.status(404).json({ mensaje: 'La temática no existe' });
  }

  res.json(registro);
}

async function crear(req, res) {
  const { codigo, nombre, descripcion } = req.body || {};
  const registro = await Tematica.create({ codigo, nombre, descripcion });

  res.status(201).json({ mensaje: 'Temática registrada', tematica: registro });
}

async function actualizar(req, res) {
  const { codigo, nombre, descripcion } = req.body || {};
  const registro = await Tematica.findByIdAndUpdate(
    req.params.id,
    { codigo, nombre, descripcion },
    { returnDocument: 'after', runValidators: true }
  );

  if (!registro) {
    return res.status(404).json({ mensaje: 'La temática no existe' });
  }

  res.json({ mensaje: 'Temática actualizada', tematica: registro });
}

async function eliminar(req, res) {
  const registro = await Tematica.findByIdAndDelete(req.params.id);

  if (!registro) {
    return res.status(404).json({ mensaje: 'La temática no existe' });
  }

  res.json({ mensaje: 'Temática eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };