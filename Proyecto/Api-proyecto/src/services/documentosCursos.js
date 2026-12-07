const mongoose = require('mongoose');
const path = require('node:path');
const { finished } = require('node:stream/promises');
const Curso = require('../models/Curso');

const campos = ['programaWord', 'programaPdf'];

function bucket() {
    return new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
        bucketName: 'documentosCursos'
    });
}

async function borrar(ids) {
    for (const id of ids.filter(Boolean)) {
        try {
            await bucket().delete(id);
        } catch (error) {
            console.error('Limpieza de documento:', error.message);
        }
    }
}

async function guardar(curso, archivos = {}) {
    const nuevos = [];
    const anteriores = [];

    try {
        for (const campo of campos) {
            const file = archivos[campo]?.[0];

            if (!file) {
                continue;
            }

            const nombre = path.basename(file.originalname)
                .replace(/[\x00-\x1f\x7f]/g, '_');

            const stream = bucket().openUploadStream(nombre, {
                metadata: {
                    cursoId: curso._id,
                    campo
                }
            });

            nuevos.push(stream.id);

            const fin = finished(stream);

            stream.end(file.buffer);

            await fin;

            anteriores.push(curso[campo]?.archivoId);

            curso[campo] = {
                archivoId: stream.id,
                nombre
            };
        }

        await curso.save();

    } catch (error) {
        await borrar(nuevos);
        throw error;
    }

    await borrar(anteriores);

    return curso;
}

function completos(curso) {
    return campos.every(c => !!curso[c]?.archivoId);
}

async function descargar(req, res, next) {
    const campo = {
        word: 'programaWord',
        pdf: 'programaPdf'
    }[req.params.tipo];

    if (!campos.includes(campo)) {
        return res.status(404).json({
            mensaje: 'Tipo de documento no válido'
        });
    }

    const { alcance } = require('../controllers/cursos.controller');

    const curso = await Curso.findOne({
        _id: req.params.id,
        ...alcance(req.usuario)
    });

    const doc = curso?.[campo];

    if (!doc?.archivoId) {
        return res.status(404).json({
            mensaje: 'Documento no encontrado'
        });
    }

    const archivo = await bucket().find({
        _id: doc.archivoId
    }).next();

    if (!archivo) {
        return res.status(404).json({
            mensaje: 'Documento no encontrado'
        });
    }

    res.attachment(doc.nombre);
    res.set('Content-Type', 'application/octet-stream');
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Cache-Control', 'private, no-store');

    const stream = bucket().openDownloadStream(doc.archivoId);

    stream.on('error', error => {
        if (res.headersSent) {
            res.destroy(error);
        } else {
            next(error);
        }
    });

    res.on('close', () => stream.destroy());

    stream.pipe(res);
}

module.exports = {
    guardar,
    borrar,
    completos,
    descargar
};