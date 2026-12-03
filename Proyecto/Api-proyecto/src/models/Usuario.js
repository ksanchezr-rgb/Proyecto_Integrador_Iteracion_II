const mongoose = require('mongoose');
const { ROLES } = require('../config/roles');

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'Falta el nombre'],
      trim: true
    },
    primerApellido: {
      type: String,
      required: [true, 'Falta el primer apellido'],
      trim: true
    },
    segundoApellido: {
      type: String,
      required: [true, 'Falta el segundo apellido'],
      trim: true
    },
    identificacion: {
      type: String,
      required: [true, 'Falta la identificación'],
      unique: true,
      trim: true
    },
    correo: {
      type: String,
      required: [true, 'Falta el correo electrónico'],
      unique: true,
      trim: true,
      lowercase: true
    },
    telefono: {
      type: String,
      required: [true, 'Falta el teléfono'],
      trim: true
    },
    contrasena: {
      type: String,
      required: [true, 'Falta la contraseña'],
      select: false
    },
    fechaNacimiento: {
      type: String,
      required: [true, 'Falta la fecha de nacimiento'],
      trim: true
    },
    edadCalculada: {
      type: String,
      default: '',
      trim: true
    },
    sexo: {
      type: String,
      required: [true, 'Falta el género'],
      trim: true
    },
    imagenPerfil: {
      type: String,
      default: 'avatar_default.png',
      trim: true
    },
    rol: {
      type: String,
      enum: {
        values: Object.values(ROLES),
        message: 'Rol no válido'
      },
      default: null
    },
    escuela: {
      type: String,
      default: null,
      trim: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.contrasena;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model('Usuario', usuarioSchema, 'usuarios');
