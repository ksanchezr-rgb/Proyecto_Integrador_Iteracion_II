// Certificacion.js: define la forma y las reglas de las certificaciones.
const mongoose = require('mongoose');

const certificacionSchema = new mongoose.Schema(
    {
        codigo: {
            type: String,
            required: [true, 'Falta el código'],
            unique: true,
            trim: true,
            match: [/^\d+$/, 'El código debe ser numérico']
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
    },
    { timestamps: true }
);

module.exports = mongoose.model('Certificacion', certificacionSchema, 'certificaciones');