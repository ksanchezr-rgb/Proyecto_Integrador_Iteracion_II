// cursos.controller.js: recibe las peticiones de cursos.
const Curso = require('../models/Curso');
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
function listar(req, res) {
    const { estado } = req.query;

    const resultado = estado
        ? cursos.filter((curso) => curso.estado === estado)
        : cursos;

    res.json(resultado);
}

// GET /api/cursos/:id
function obtener(req, res) {
    const curso = buscar(req.params.id);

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

    res.status(201).json({
        mensaje: 'Curso registrado',
        curso
    });
}

// PUT /api/cursos/:id
function actualizar(req, res) {
    const curso = buscar(req.params.id);

    if (!curso) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    const error = validar(req.body);

    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    const {
        escuela,
        carrera,
        codigo,
        generarCodigo,
        nombre,
        estado,
        nombrePowerCampus,
        descripcionCorta,
        metaDescripcion,
        modalidad,
        nivel,
        creditos,
        horas,
        requisitos,
        moneda,
        certificacion,
        tematica,
        areaSfia,
        metodologias,
        metadatos,
        competencias,
        capacidades,
        perfiles
    } = req.body;

    const repetido = cursos.some(
        (otro) => !generarCodigo &&
                  otro.codigo === codigo &&
                  otro._id !== curso._id
    );

    if (repetido) {
        return res.status(409).json({
            mensaje: 'Ya existe un curso con ese código'
        });
    }

    curso.escuela = escuela;
    curso.carrera = carrera;
    curso.codigo = generarCodigo ? '' : codigo;
    curso.generarCodigo = generarCodigo;
    curso.nombre = nombre;
    curso.estado = estado;
    curso.nombrePowerCampus = nombrePowerCampus;
    curso.descripcionCorta = descripcionCorta;
    curso.metaDescripcion = metaDescripcion;
    curso.modalidad = modalidad;
    curso.nivel = nivel;
    curso.creditos = creditos === '' || creditos == null ? '' : Number(creditos);
    curso.horas = horas === '' || horas == null ? '' : Number(horas);
    curso.requisitos = requisitos;
    curso.moneda = moneda;
    curso.certificacion = certificacion;
    curso.tematica = tematica;
    curso.areaSfia = areaSfia;
    curso.metodologias = metodologias;
    curso.metadatos = metadatos;
    curso.competencias = competencias;
    curso.capacidades = capacidades;
    curso.perfiles = perfiles;

    res.json({
        mensaje: 'Curso actualizado',
        curso
    });
}

// DELETE /api/cursos/:id
function eliminar(req, res) {
    const posicion = cursos.findIndex(
        (curso) => curso._id === req.params.id
    );

    if (posicion === -1) {
        return res.status(404).json({
            mensaje: 'El curso no existe'
        });
    }

    cursos.splice(posicion, 1);

    res.json({ mensaje: 'Curso eliminado' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };