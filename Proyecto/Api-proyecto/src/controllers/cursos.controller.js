// cursos.controller.js: recibe las peticiones de cursos.
const Curso = require('../models/Curso');
const eventos = require('../services/eventos');
const cursos = require('../data/cursos');

// Mensajes para los campos obligatorios.
const OBLIGATORIOS = {
  codigo: 'Falta el código',
  escuela: 'Falta la escuela',
  nombre: 'Falta el nombre',
  estado: 'Falta el estado'
};

// Campos obligatorios cuando el curso no es un borrador.
const OBLIGATORIOS_COMPLETOS = {
  modalidad: 'Falta la modalidad',
  nivel: 'Falta el nivel',
  creditos: 'Faltan los créditos',
  horas: 'Faltan las horas',
  moneda: 'Falta la moneda',
  tematica: 'Falta la temática'
};

// Revisa los datos recibidos antes de registrar un curso.
function validar(datos) {

  const faltante = Object.keys(OBLIGATORIOS).find(
    (campo) => datos[campo] === undefined ||
               datos[campo] === null ||
               datos[campo] === ''
  );

  if (faltante) {
    return OBLIGATORIOS[faltante];
  }

  // Valida el código si no se solicita su generación.
  if (!datos.generarCodigo && !datos.codigo) {
    return 'Falta el código';
  }

  // Valida los campos adicionales si no es un borrador.
  if (datos.estado !== 'Borrador') {
    const faltante = Object.keys(OBLIGATORIOS_COMPLETOS).find(
      (campo) => datos[campo] === undefined ||
                 datos[campo] === null ||
                 datos[campo] === ''
    );

    if (faltante) {
      return OBLIGATORIOS_COMPLETOS[faltante];
    }
  }

  // Valida los créditos.
  if (datos.creditos !== '' && datos.creditos != null) {
    const creditos = Number(datos.creditos);

    if (!Number.isInteger(creditos) || creditos < 1 || creditos > 30) {
      return 'Créditos no válidos';
    }
  }

  // Valida las horas.
  if (datos.horas !== '' && datos.horas != null) {
    const horas = Number(datos.horas);

    if (!Number.isInteger(horas) || horas < 1 || horas > 1000) {
      return 'Horas no válidas';
    }
  }

  return null;
}

// Busca un curso por su id.
function buscar(id) {
    return cursos.find((curso) => curso._id === id);
}

// GET /api/cursos
async function listar(req, res) {

    const cursos = await Curso.find({}).sort({ nombre: 1 });

    res.json(cursos);
}

// GET /api/cursos/:id
async function obtener(req, res) {

    const curso = await Curso.findById(req.params.id);

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    res.json(curso);
}

// POST /api/cursos
async function crear(req, res) {
    const {
        escuela, carrera, programa, codigo, generarCodigo, nombre, periodoEcommerce, estado, nombrePowerCampus, descripcion, descripcionCorta, descripcionLarga,
        metaDescripcion, modalidad,nivel, creditos, horas, horasExtraclase, requisitos, requisitosIndispensables, requisitosDeseables, moneda, tematica,
        areaSfia, metodologias, descripcionMetodologia, competencias, capacidades, perfiles, perfilIngreso, perfilSalida, casaCertificadora,certificacion,
        palabrasClave,metadatos
    } = req.body;

    const curso = await Curso.create({
        escuela,
        carrera,
        programa,
        codigo: generarCodigo ? '' : codigo,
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
        metadatos,
        fechaModificacionMetadata: metadatos
            ? new Date()
            : undefined
    });

    eventos.avisar('curso', { accion: 'registrado', nombre: curso.nombre });
    res.status(201).json({
        mensaje: 'Curso registrado',
        curso
    });
}

// PUT /api/cursos/:id
async function actualizar(req, res) {

    const cursoAnterior = await Curso.findById(req.params.id);

    if (!cursoAnterior) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    const {
        escuela,carrera,programa,codigo,generarCodigo,nombre,periodoEcommerce,estado,nombrePowerCampus,descripcion,descripcionCorta,descripcionLarga,metaDescripcion,
        modalidad, nivel, creditos,horas,horasExtraclase,requisitos,requisitosIndispensables,requisitosDeseables,moneda,
        tematica,areaSfia,metodologias,descripcionMetodologia,competencias,capacidades,perfiles,perfilIngreso,
        perfilSalida,casaCertificadora,certificacion,palabrasClave,metadatos
    } = req.body;

    const datos = {
        escuela,carrera,programa,codigo,generarCodigo,nombre,periodoEcommerce,estado,nombrePowerCampus,descripcion,descripcionCorta,
        descripcionLarga,metaDescripcion,modalidad,nivel,creditos,horas,horasExtraclase,requisitos,requisitosIndispensables,requisitosDeseables,moneda,
        tematica,areaSfia,metodologias,descripcionMetodologia,competencias,capacidades,perfiles,
        perfilIngreso,perfilSalida,casaCertificadora,certificacion,palabrasClave,metadatos
    };

    // Eliminar propiedades que no fueron enviadas.
    Object.keys(datos).forEach(campo => {
        if (datos[campo] === undefined) {
            delete datos[campo];
        }
    });

    // Si se solicita generar el código, se guarda vacío.
    if (generarCodigo === true) {
        datos.codigo = '';
    }

    // Actualizar la fecha solamente si cambia la metadata.
    if (metadatos !== undefined &&
        metadatos !== cursoAnterior.metadatos) {

        datos.fechaModificacionMetadata = new Date();
    }

    // Validar el documento completo antes de actualizar.
    cursoAnterior.set(datos);
    await cursoAnterior.validate();

    const curso = await Curso.findByIdAndUpdate(
        req.params.id,
        datos,
        { returnDocument: 'after', runValidators: true }
    );

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    eventos.avisar('curso', { accion: 'actualizado', nombre: curso.nombre });
    res.json({
        mensaje: 'Curso actualizado',
        curso
    });
}

// DELETE /api/cursos/:id
async function eliminar(req, res) {

    const curso = await Curso.findByIdAndDelete(req.params.id);

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }
    
    eventos.avisar('curso', { accion: 'eliminado', nombre: curso.nombre });
    res.json({
        mensaje: 'Curso eliminado'
    });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };