const mongoose = require('mongoose');

const tematicaSchema = new mongoose.Schema(
  {
    codigo: {
      type: String,
      required: [true, 'Falta el código'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^[A-Z0-9-]+$/, 'El código solo admite letras, números y guiones']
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
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tematica', tematicaSchema, 'tematicas');
