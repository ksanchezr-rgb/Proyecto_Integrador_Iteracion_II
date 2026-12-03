// Certificacion.js: define la forma y las reglas de las certificaciones.
const mongoose = require('mongoose');

const certificacionSchema = new mongoose.Schema(
    {
        codigo: {
            type: String,
            required: [true, 'Falta el código'],
            unique: true,
            trim: true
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
        proveedor: {
            type: String,
            trim: true,
            default: ''
        },
        estado: {
            type: String,
            trim: true,
            default: 'Activa'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Certificacion', certificacionSchema, 'certificaciones');