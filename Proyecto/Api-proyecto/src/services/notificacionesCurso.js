// notificacionesCurso.js: consulta los destinatarios y envía los correos de cursos.
const mongoose = require('mongoose');
const Usuario = require('../models/Usuario');
const Escuela = require('../models/Escuela');
const { ROLES } = require('../config/roles');
const { enviarCorreo } = require('./correo');
const plantillas = require('./plantillas');

// Busca los usuarios activos según el tipo de notificación.
async function destinatarios(curso, aprobado) {

    const grupos = aprobado
        ? [ROLES.DIRECTOR, ROLES.RECTORIA, ROLES.VICERRECTORIA]
        : [ROLES.DESARROLLO, ROLES.RECTORIA];

    // Los operadores se definen aquí, no provienen de los datos del usuario.
    const usuarios = await Usuario.find({
        rol: mongoose.trusted({ $in: grupos }),
        activo: mongoose.trusted({ $ne: false })
    }).select('nombre correo rol escuela').lean();

    const lista = usuarios.filter(usuario =>
        usuario.rol !== ROLES.DIRECTOR ||
        String(usuario.escuela) === String(curso.escuela)
    );

    const validos = lista.filter(usuario =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(usuario.correo || '')
    );

    const faltantes = grupos.filter(rol =>
        !validos.some(usuario => usuario.rol === rol)
    );

    return { usuarios: validos, faltantes };
}

// Envía la plantilla correspondiente a cada destinatario.
async function notificar(curso, aprobado, observaciones = '') {

    const { usuarios, faltantes } = await destinatarios(curso, aprobado);
    const escuela = await Escuela.findOne({ codigo: curso.escuela }).lean();
    const vistasPrevias = [];
    const fallidos = [];

    for (const usuario of usuarios) {
        try {
            const plantilla = aprobado
                ? plantillas.resultado
                : plantillas.confirmacion;

            const mensaje = plantilla(
                curso,
                escuela?.nombre || curso.escuela,
                usuario.nombre,
                observaciones
            );

            const url = await enviarCorreo({
                para: usuario.correo,
                ...mensaje
            });

            if (url) {
                vistasPrevias.push(url);
            }
        } catch (error) {
            console.error('Error SMTP:', error.message);
            fallidos.push(usuario.rol);
        }
    }

    return {
        enviados: usuarios.length - fallidos.length,
        faltantes,
        fallidos,
        vistasPrevias,
        vistaPrevia: vistasPrevias[0] || null
    };
}

// Prepara el mensaje de respuesta de la API.
function resumen(notificacion) {

    let mensaje = `${notificacion.enviados} correo(s) enviado(s).`;

    if (notificacion.faltantes.length) {
        mensaje += ' Sin destinatario: ' + notificacion.faltantes.join(', ') + '.';
    }

    if (notificacion.fallidos.length) {
        mensaje += ' Falló el envío a: ' + notificacion.fallidos.join(', ') + '.';
    }

    return mensaje;
}

module.exports = { destinatarios, notificar, resumen };
