// Metodologia.js: define la forma y las reglas de las metodologías.
const mongoose = require('mongoose');

const metodologiaSchema = new mongoose.Schema(
    {
        codigo: {
            type: String,
            required: [true, 'Falta el código'],
            unique: true,
            trim: true,
            uppercase: true
        },
        nombre: {
            type: String,
            required: [true, 'Falta el nombre'],
            trim: true
        },
        descripcion: {
            type: String,
            required: [true, 'Falta la descripción'],
            trim: true
        },
        activa: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Metodologia', metodologiaSchema, 'metodologias');