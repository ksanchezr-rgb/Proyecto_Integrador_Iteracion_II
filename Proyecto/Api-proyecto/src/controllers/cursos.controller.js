// cursos.controller.js: recibe las peticiones de cursos.
const mongoose = require('mongoose');
const Curso = require('../models/Curso');
const { ROLES } = require('../config/roles');
const { BORRADOR, APROBADO, INACTIVO, estadoCurso } = require('../config/estadosCurso');
const { notificar, resumen } = require('../services/notificacionesCurso');
const documentos = require('../services/documentosCursos');
const eventos = require('../services/eventos');

// Revisa si el usuario tiene permiso para aprobar cursos.
function puedeAprobar(usuario) {
    return [ROLES.ADMINISTRADOR, ROLES.DESARROLLO].includes(usuario.rol);
}

// Los directores solamente pueden consultar los cursos de su escuela.
function alcance(usuario) {
    if (usuario.rol === ROLES.DIRECTOR) {
        return { escuela: usuario.escuela || '__sin_escuela__' };
    }

    return {};
}

// Prepara los datos del curso para la respuesta de la API.
function salida(curso) {
    const datos = curso.toObject();
    datos.estado = estadoCurso(datos.estado) || datos.estado;

    return datos;
}

// Busca un curso por su id, respetando el alcance del usuario.
async function buscar(req) {
    return Curso.findOne({
        _id: req.params.id,
        ...alcance(req.usuario)
    });
}

// Normaliza los campos recibidos antes de guardarlos.
function normalizarDatos(datos) {
    if ('codigo' in datos) {
        datos.codigo = String(datos.codigo ?? '').trim().toUpperCase();
    }

    for (const campo of ['creditos', 'horas', 'horasExtraclase']) {
        if (datos[campo] === '') {
            datos[campo] = null;
        }
    }

    if ('estado' in datos) {
        datos.estado = estadoCurso(datos.estado);
    }

    return datos;
}

// GET /api/cursos
async function listar(req, res) {

    const cursos = await Curso.find(alcance(req.usuario)).sort({ nombre: 1 });

    res.json(cursos.map(salida));
}

// GET /api/cursos/:id
async function obtener(req, res) {

    const curso = await buscar(req);

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    res.json(salida(curso));
}

// POST /api/cursos
async function crear(req, res) {
    const {
        escuela,carrera,programa,codigo,generarCodigo,nombre,periodoEcommerce,estado,nombrePowerCampus,descripcion,descripcionCorta,
        descripcionLarga,metaDescripcion,modalidad,nivel,creditos,horas,horasExtraclase,requisitos,requisitosIndispensables,requisitosDeseables,
        moneda,tematica,areaSfia,metodologias,descripcionMetodologia,competencias,capacidades,
        perfiles,perfilIngreso,perfilSalida,casaCertificadora,certificacion,palabrasClave,metadatos
    } = req.body || {};

    const datos = {
        escuela,
        carrera,
        programa,
        codigo,
        generarCodigo,
        nombre,
        periodoEcommerce,
        estado,
        nombrePowerCampus,
        descripcion,
        descripcionCorta,
        descripcionLarga,
        metaDescripcion,
        modalidad,
        nivel,
        creditos,
        horas,
        horasExtraclase,
        requisitos,
        requisitosIndispensables,
        requisitosDeseables,
        moneda,
        tematica,
        areaSfia,
        metodologias,
        descripcionMetodologia,
        competencias,
        capacidades,
        perfiles,
        perfilIngreso,
        perfilSalida,
        casaCertificadora,
        certificacion,
        palabrasClave,
        metadatos
    };

    // Eliminar propiedades que no fueron enviadas.
    Object.keys(datos).forEach(campo => {
        if (datos[campo] === undefined) {
            delete datos[campo];
        }
    });

    normalizarDatos(datos);

    // Los cursos nuevos se registran como borradores.
    if (datos.estado !== BORRADOR) {
        return res.status(400).json({
            mensaje: 'Los cursos nuevos se registran como borrador'
        });
    }

    if (req.usuario.rol === ROLES.DIRECTOR &&
        (!req.usuario.escuela || datos.escuela !== req.usuario.escuela)) {
        return res.status(403).json({
            mensaje: 'Solo puede registrar cursos de su escuela'
        });
    }

    // Si se solicita la asignación del código, se guarda vacío.
    if (datos.generarCodigo) {
        datos.codigo = '';
    }

    if (datos.codigo && await Curso.exists({ codigo: datos.codigo })) {
        return res.status(409).json({
            mensaje: 'Ya existe un curso con este código'
        });
    }

    if (datos.metadatos) {
        datos.fechaModificacionMetadata = new Date();
    }

    const curso = await documentos.guardar(new Curso(datos), req.files);
    eventos.avisar('curso', {
    accion: 'registrado',
    nombre: curso.nombre,
    codigo: curso.codigo || ''
});

    res.status(201).json({
        mensaje: 'Curso registrado como borrador',
        curso: salida(curso)
    });
}

// PUT /api/cursos/:id
async function actualizar(req, res) {

    const cursoAnterior = await buscar(req);

    if (!cursoAnterior) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    const estadoAnterior = estadoCurso(cursoAnterior.estado);

    // Un curso aprobado no se puede editar directamente.
    if (estadoAnterior === APROBADO) {
        return res.status(409).json({
            mensaje: 'Un curso aprobado no se puede editar'
        });
    }

    if (!estadoAnterior) {
        return res.status(400).json({
            mensaje: 'Estado actual no reconocido'
        });
    }

    const {
        escuela,
        carrera,
        programa,
        codigo,
        generarCodigo,
        nombre,
        periodoEcommerce,
        estado,
        nombrePowerCampus,
        descripcion,
        descripcionCorta,
        descripcionLarga,
        metaDescripcion,
        modalidad,
        nivel,
        creditos,
        horas,
        horasExtraclase,
        requisitos,
        requisitosIndispensables,
        requisitosDeseables,
        moneda,
        tematica,
        areaSfia,
        metodologias,
        descripcionMetodologia,
        competencias,
        capacidades,
        perfiles,
        perfilIngreso,
        perfilSalida,
        casaCertificadora,
        certificacion,
        palabrasClave,
        metadatos
    } = req.body || {};

    const datos = {
        escuela,
        carrera,
        programa,
        codigo,
        generarCodigo,
        nombre,
        periodoEcommerce,
        estado,
        nombrePowerCampus,
        descripcion,
        descripcionCorta,
        descripcionLarga,
        metaDescripcion,
        modalidad,
        nivel,
        creditos,
        horas,
        horasExtraclase,
        requisitos,
        requisitosIndispensables,
        requisitosDeseables,
        moneda,
        tematica,
        areaSfia,
        metodologias,
        descripcionMetodologia,
        competencias,
        capacidades,
        perfiles,
        perfilIngreso,
        perfilSalida,
        casaCertificadora,
        certificacion,
        palabrasClave,
        metadatos
    };

    // Eliminar propiedades que no fueron enviadas.
    Object.keys(datos).forEach(campo => {
        if (datos[campo] === undefined) {
            delete datos[campo];
        }
    });

    normalizarDatos(datos);

    const estadoSiguiente = Object.hasOwn(datos, 'estado')
        ? datos.estado
        : estadoAnterior;

    if (!estadoSiguiente) {
        return res.status(400).json({
            mensaje: 'Estado no válido'
        });
    }

    // Un curso inactivo debe volver a borrador antes de aprobarse.
    if (estadoAnterior === INACTIVO && estadoSiguiente === APROBADO) {
        return res.status(409).json({
            mensaje: 'Primero reactive el curso como borrador'
        });
    }

    if (estadoSiguiente === APROBADO && !puedeAprobar(req.usuario)) {
        return res.status(403).json({
            mensaje: 'No tiene permiso para aprobar cursos'
        });
    }

    if (estadoSiguiente === APROBADO && !cursoAnterior.revisionSolicitada) {
        return res.status(409).json({
            mensaje: 'Primero debe solicitar revisión'
        });
    }

    if (req.usuario.rol === ROLES.DIRECTOR &&
        Object.hasOwn(datos, 'escuela') && datos.escuela !== req.usuario.escuela) {
        return res.status(403).json({
            mensaje: 'No puede cambiar la escuela'
        });
    }

    // Solo los roles autorizados pueden asignar un código pendiente.
    if (cursoAnterior.generarCodigo && datos.generarCodigo === false &&
        !puedeAprobar(req.usuario)) {
        return res.status(403).json({
            mensaje: 'El código pendiente lo asigna Desarrollo Curricular o Administrador'
        });
    }

    // No se permite modificar un código que ya fue asignado.
    if (cursoAnterior.codigo && !cursoAnterior.generarCodigo &&
        ((Object.hasOwn(datos, 'codigo') && datos.codigo !== cursoAnterior.codigo) ||
        datos.generarCodigo === true)) {
        return res.status(400).json({
            mensaje: 'El código asignado no se puede cambiar'
        });
    }

    if (datos.generarCodigo === true) {
        datos.codigo = '';
    }

    datos.estado = estadoSiguiente;

    // Actualizar la fecha solamente si cambia la metadata.
    if (metadatos !== undefined && metadatos !== cursoAnterior.metadatos) {
        datos.fechaModificacionMetadata = new Date();
    }

    // Validar el documento completo antes de guardar.
    cursoAnterior.set(datos);

    if (cursoAnterior.codigo && await Curso.exists({
        _id: mongoose.trusted({ $ne: cursoAnterior._id }),
        codigo: cursoAnterior.codigo
    })) {
        return res.status(409).json({
            mensaje: 'Ya existe un curso con este código'
        });
    }

    if (estadoSiguiente === APROBADO &&
        (cursoAnterior.generarCodigo || !cursoAnterior.codigo)) {
        return res.status(400).json({
            mensaje: 'Asigne manualmente un código antes de aprobar'
        });
    }

    if (estadoSiguiente === APROBADO && !['programaWord','programaPdf'].every(c => cursoAnterior[c]?.archivoId || req.files?.[c]?.[0])) {
        return res.status(400).json({mensaje:'Adjunte el programa en Word y PDF antes de aprobar'});
    }

    // Reiniciar la solicitud cuando se inactiva o reactiva el curso.
    if (estadoAnterior === INACTIVO || estadoSiguiente === INACTIVO) {
        cursoAnterior.revisionSolicitada = false;
    }

    if (estadoSiguiente === APROBADO) {
        cursoAnterior.fechaAprobacion = new Date();
    }

    // save valida el documento y guarda los cambios en MongoDB.
    const curso = await documentos.guardar(cursoAnterior, req.files);

    // Notificar la aprobación después de guardar el curso.
    let notificacion = null;
    let mensaje = 'Curso actualizado';

    if (estadoSiguiente === APROBADO) {
        try {
            notificacion = await notificar(salida(curso), true);
            mensaje += '; ' + resumen(notificacion);
        } catch (error) {
            console.error(error.message);
            mensaje += '; no se pudo enviar la notificación. Reintente desde Reportes.';
        }
    }
    eventos.avisar('curso', {
    accion: 'actualizado',
    nombre: curso.nombre,
    codigo: curso.codigo || ''
});
    res.json({
        mensaje,
        curso: salida(curso),
        notificacion
    });
}

// DELETE /api/cursos/:id
async function eliminar(req, res) {

    const curso = await buscar(req);

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    if (estadoCurso(curso.estado) !== BORRADOR) {
        return res.status(409).json({
            mensaje: 'Solo se pueden eliminar borradores'
        });
    }

    // Verificar que el curso no haya cambiado antes de eliminarlo.
    const resultado = await Curso.deleteOne({
        _id: curso._id,
        __v: curso.__v,
        estado: curso.estado
    });

    if (!resultado.deletedCount) {
        return res.status(409).json({
            mensaje: 'El curso cambió; actualice la lista'
        });
    }
    await documentos.borrar([curso.programaWord?.archivoId, curso.programaPdf?.archivoId]);
    eventos.avisar('curso', {
        accion: 'eliminado',
        nombre: curso.nombre,
        codigo: curso.codigo || ''
    });
    res.json({
        mensaje: 'Curso eliminado'
    });
}

// Inactivar un curso aprobado sin modificar su información.
async function desactivar(req, res) {

    const curso = await buscar(req);

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    if (estadoCurso(curso.estado) !== APROBADO) {
        return res.status(409).json({
            mensaje: 'Solo se puede desactivar un curso aprobado'
        });
    }

    curso.estado = INACTIVO;
    curso.revisionSolicitada = false;

    await curso.save();

    res.json({
        mensaje: 'Curso inactivado',
        curso: salida(curso)
    });
}

module.exports = { listar, obtener, crear, actualizar, eliminar, desactivar, alcance, salida };
