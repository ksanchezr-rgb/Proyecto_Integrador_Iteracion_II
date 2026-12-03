const AreaSfia = require('../models/AreaSfia');

async function listar(req, res) {
  const registros = await AreaSfia.find({}).sort({ createdAt: 1 });
  res.json(registros);
}

async function obtener(req, res) {
  const registro = await AreaSfia.findById(req.params.id);

  if (!registro) {
    return res.status(404).json({ mensaje: 'El área no existe' });
  }

  res.json(registro);
}

async function crear(req, res) {
  const { codigo, nombre, descripcion } = req.body || {};
  const registro = await AreaSfia.create({ codigo, nombre, descripcion });

  res.status(201).json({ mensaje: 'Área registrada', area: registro });
}

async function actualizar(req, res) {
  const { codigo, nombre, descripcion } = req.body || {};
  const registro = await AreaSfia.findByIdAndUpdate(
    req.params.id,
    { codigo, nombre, descripcion },
    { returnDocument: 'after', runValidators: true }
  );

  if (!registro) {
    return res.status(404).json({ mensaje: 'El área no existe' });
  }

  res.json({ mensaje: 'Área actualizada', area: registro });
}

async function eliminar(req, res) {
  const registro = await AreaSfia.findByIdAndDelete(req.params.id);

  if (!registro) {
    return res.status(404).json({ mensaje: 'El área no existe' });
  }

  res.json({ mensaje: 'Área eliminada' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
