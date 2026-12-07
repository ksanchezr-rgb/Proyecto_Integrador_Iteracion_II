const mongoose = require('mongoose');
const { BORRADOR, APROBADO, INACTIVO, estadoCurso } = require('../config/estadosCurso');
const cursoSchema = new mongoose.Schema({

    programaWord: { archivoId: mongoose.Schema.Types.ObjectId, nombre: String },
    programaPdf: { archivoId: mongoose.Schema.Types.ObjectId, nombre: String },

    // INFORMACIÓN GENERAL
    escuela: {
        type: String,
        required: [true, 'Falta la escuela'],
        trim: true
    },

    carrera: String,
    programa: String,

    codigo: {
        type: String,
        required: [
            function () {
                return !this.generarCodigo || estadoCurso(this.estado) === APROBADO;
            },
            'Falta el código'
        ],
        trim: true,
        validate: { validator: v => !v || /^[A-Z0-9][A-Z0-9_-]{1,19}$/.test(v), message: 'Código no válido' }
    },

    generarCodigo: {
        type: Boolean,
        default: false
    },

    nombre: {
        type: String,
        required: [true, 'Falta el nombre'],
        trim: true
    },

    periodoEcommerce: String,

    estado: {
        type: String,
        required: [true, 'Falta el estado'],
        validate: { validator: v => !!estadoCurso(v), message: 'Estado no válido' }
    },

    revisionSolicitada: { type: Boolean, default: false },
    fechaSolicitudRevision: Date,
    fechaAprobacion: Date,

    nombrePowerCampus: {
        type: String,
        maxlength: [
            40,
            'El nombre en Power Campus no puede superar los 40 caracteres'
        ],
        trim: true
    },

    // DESCRIPCIONES DEL CURSO

    descripcion: {
        type: String,
        maxlength: [
            200,
            'La descripción no puede superar los 200 caracteres'
        ]
    },

    descripcionCorta: {
        type: String,
        maxlength: [
            250,
            'La descripción corta no puede superar los 250 caracteres'
        ]
    },

    descripcionLarga: String,

    metaDescripcion: {
        type: String,
        maxlength: [
            155,
            'La meta descripción no puede superar los 155 caracteres'
        ]
    },

    // INFORMACIÓN ACADÉMICA

    modalidad: {
        type: String,
        required: [
            function () {
                return estadoCurso(this.estado) === APROBADO;
            },
            'Falta la modalidad'
        ]
    },

    nivel: {
        type: String,
        required: [
            function () {
                return estadoCurso(this.estado) === APROBADO;
            },
            'Falta el nivel'
        ]
    },

    creditos: {
        type: Number,
        required: [
            function () {
                return estadoCurso(this.estado) === APROBADO;
            },
            'Faltan los créditos'
        ],
        validate: {
            validator: function (valor) {
                return valor == null ||
                    (Number.isInteger(valor) &&
                    valor >= 1 && valor <= 30);
            },
            message: 'Créditos no válidos'
        }
    },

    horas: {
        type: Number,
        required: [
            function () {
                return estadoCurso(this.estado) === APROBADO;
            },
            'Faltan las horas'
        ],
        validate: {
            validator: function (valor) {
                return valor == null ||
                    (Number.isInteger(valor) &&
                    valor >= 1 && valor <= 1000);
            },
            message: 'Horas no válidas'
        }
    },

    horasExtraclase: {
        type: Number,
        min: [0, 'Las horas extraclase no pueden ser negativas']
    },

    // REQUISITOS
    requisitos: String,
    requisitosIndispensables: String,
    requisitosDeseables: String,

    // CLASIFICACIÓN DEL CURSO
    moneda: {
        type: String,
        required: [
            function () {
                return estadoCurso(this.estado) === APROBADO;
            },
            'Falta la moneda'
        ]
    },

    tematica: {
        type: String,
        required: [
            function () {
                return estadoCurso(this.estado) === APROBADO;
            },
            'Falta la temática'
        ]
    },

    areaSfia: String,

    // METODOLOGÍA Y COMPETENCIAS

    metodologias: [String],

    descripcionMetodologia: String,
    competencias: String,
    capacidades: String,

    // PERFILES
    perfiles: String,
    perfilIngreso: String,
    perfilSalida: String,

    // CERTIFICACIONES
    casaCertificadora: String,
    certificacion: String,

    // METADATA
    palabrasClave: [String],
    metadatos: String,
    fechaModificacionMetadata: Date

}, { timestamps: true, optimisticConcurrency: true });

// Impide códigos repetidos, excepto códigos vacíos.

cursoSchema.index(
    { codigo: 1 },
    {
        unique: true,
        partialFilterExpression: {
            codigo: { $gt: '' }
        }
    }
);

module.exports = mongoose.model(
    'Curso', cursoSchema, 'cursos'
);