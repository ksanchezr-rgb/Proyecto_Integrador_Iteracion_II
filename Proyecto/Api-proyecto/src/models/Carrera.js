// Carrera.js: define la forma y las reglas de las escuelas.
const mongoose = require('mongoose');

const carreraSchema = new mongoose.Schema({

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

    escuela: {
        type: String,
        required: [true, 'Falta la escuela'],
        trim: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Carrera', carreraSchema, 'carreras');