const mongoose = require('mongoose');

const estadoCursoSchema = new mongoose.Schema(
    {
        codigo: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
            unique: true
        },
        nombre: {
            type: String,
            required: true,
            trim: true
        },
        descripcion: {
            type: String,
            default: '',
            trim: true
        },
        activo: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('EstadoCurso', estadoCursoSchema);