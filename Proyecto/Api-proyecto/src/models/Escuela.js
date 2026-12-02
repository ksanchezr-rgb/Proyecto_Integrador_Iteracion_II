// Escuela.js: define la forma y las reglas de las escuelas.

const mongoose = require('mongoose');

const escuelaSchema = new mongoose.Schema(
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
        director: {
            type: String,
            required: [true, 'Falta el director'],
            trim: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Escuela', escuelaSchema, 'escuelas');