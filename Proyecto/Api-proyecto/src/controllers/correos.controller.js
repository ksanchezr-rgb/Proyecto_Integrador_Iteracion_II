// correos.controller.js: recibe los datos del curso y envía las notificaciones.
const documentos = require('../services/documentosCursos');
const Curso = require('../models/Curso');
const Escuela = require('../models/Escuela');
const { alcance, salida } = require('./cursos.controller');
const { BORRADOR, APROBADO, estadoCurso } = require('../config/estadosCurso');
const { destinatarios, notificar, resumen } = require('../services/notificacionesCurso');

// Consulta los datos del curso y los destinatarios de la notificación.
async function datos(req, res) {

    const curso = await Curso.findOne({
        _id: req.params.id,
        ...alcance(req.usuario)
    });

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    const estado = estadoCurso(curso.estado);

    if (![BORRADOR, APROBADO].includes(estado)) {
        return res.status(409).json({
            mensaje: 'El estado no admite notificaciones'
        });
    }

    const { usuarios, faltantes } = await destinatarios(curso, estado === APROBADO);
    const escuela = await Escuela.findOne({ codigo: curso.escuela }).lean();

    res.json({
        curso: salida(curso),
        escuela: escuela?.nombre || curso.escuela,
        destinatarios: usuarios.map(usuario => ({
            nombre: usuario.nombre,
            rol: usuario.rol
        })),
        faltantes
    });
}

// Valida los datos y envía el correo correspondiente al estado del curso.
async function enviar(req, res, aprobado) {

    const { cursoId, observaciones = '' } = req.body || {};

    if (typeof cursoId !== 'string' || !cursoId) {
        return res.status(400).json({
            mensaje: 'Seleccione un curso'
        });
    }

    if (typeof observaciones !== 'string' || observaciones.length > 1000) {
        return res.status(400).json({
            mensaje: 'Observaciones no válidas (máximo 1000 caracteres)'
        });
    }

    const curso = await Curso.findOne({
        _id: cursoId,
        ...alcance(req.usuario)
    });

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    // La confirmación corresponde a un borrador y el resultado a un aprobado.
    const estadoEsperado = aprobado ? APROBADO : BORRADOR;

    if (estadoCurso(curso.estado) !== estadoEsperado) {
        return res.status(409).json({
            mensaje: 'El estado del curso no corresponde a esta notificación'
        });
    }

    if (!aprobado && !documentos.completos(curso)) {
        return res.status(400).json({mensaje:'Adjunte el programa del curso en Word y PDF antes de solicitar revisión'});
    }

    // Registrar la primera solicitud de revisión en MongoDB.
    if (!aprobado && !curso.revisionSolicitada) {
        curso.revisionSolicitada = true;
        curso.fechaSolicitudRevision = new Date();

        await curso.save();
    }

    // Enviar la notificación y devolver el enlace de Ethereal.
    try {
        const notificacion = await notificar(salida(curso), aprobado, observaciones);
        const mensaje = aprobado ? 'Confirmación: ' : 'Solicitud registrada. ';

        res.status(notificacion.enviados ? 200 : 502).json({
            mensaje: mensaje + resumen(notificacion),
            ...notificacion
        });
    } catch (error) {
        console.error(error.message);

        res.status(502).json({
            mensaje: 'No se pudo enviar el correo. Puede reintentar desde Reportes.'
        });
    }
}

// POST /api/correos/confirmacion
async function confirmacion(req, res) {
    return enviar(req, res, false);
}

// POST /api/correos/resultado
async function resultado(req, res) {
    return enviar(req, res, true);
}

module.exports = { datos, confirmacion, resultado };
