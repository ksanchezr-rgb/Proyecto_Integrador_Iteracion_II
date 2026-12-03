const mongoose = require('mongoose');

const nivelSchema = new mongoose.Schema(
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
    nivel: {
      type: String,
      required: [true, 'Falta el nivel de complejidad'],
      trim: true,
      enum: {
        values: ['Básico', 'Intermedio', 'Avanzado', 'Certificación'],
        message: 'Nivel de complejidad no válido'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Nivel', nivelSchema, 'niveles');
