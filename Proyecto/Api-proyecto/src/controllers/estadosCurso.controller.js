const EstadoCurso = require('../models/estadoCurso');

async function listar(req, res, next) {
    try {
        const estados = await EstadoCurso.find().sort({ createdAt: 1 });
        res.json({ estados });
    } catch (error) {
        next(error);
    }
}

async function crear(req, res, next) {
    try {
        const { codigo, nombre, descripcion, activo } = req.body || {};
        const estado = await EstadoCurso.create({
            codigo,
            nombre,
            descripcion,
            activo
        });
        res.status(201).json({
            mensaje: 'Estado de curso registrado',
            estado
        });
    } catch (error) {
        next(error);
    }
}

async function actualizar(req, res, next) {
    try {
        const { id } = req.params;
        const { codigo, nombre, descripcion, activo } = req.body || {};
        const estado = await EstadoCurso.findByIdAndUpdate(
            id,
            { codigo, nombre, descripcion, activo },
            { new: true, runValidators: true }
        );
        if (!estado) {
            return res.status(404).json({ error: 'Estado de curso no encontrado' });
        }
        res.json({
            mensaje: 'Estado de curso actualizado',
            estado
        });
    } catch (error) {
        next(error);
    }
}

async function eliminar(req, res, next) {
    try {
        const { id } = req.params;
        const estado = await EstadoCurso.findByIdAndDelete(id);
        if (!estado) {
            return res.status(404).json({ error: 'Estado de curso no encontrado' });
        }
        res.json({
            mensaje: 'Estado de curso eliminado',
            estado
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    listar,
    crear,
    actualizar,
    eliminar
};