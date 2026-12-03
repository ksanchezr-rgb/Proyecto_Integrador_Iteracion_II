const mongoose = require('mongoose');

const areaSfiaSchema = new mongoose.Schema(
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
      default: '',
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('AreaSfia', areaSfiaSchema, 'areas_sfia');
