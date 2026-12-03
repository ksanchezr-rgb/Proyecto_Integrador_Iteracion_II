
// Usuario.js: define la forma y las reglas de los usuarios.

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
            trim: true,
            default: ''
        },
        segundoApellido: {
            type: String,
            trim: true,
            default: ''
        },
        identificacion: {
            type: String,
            trim: true,
            unique: true,
            sparse: true
        },
        correo: {
            type: String,
            required: [true, 'Falta el correo electrónico'],
            unique: true,
            lowercase: true,
            trim: true
        },
        telefono: {
            type: String,
            trim: true,
            default: ''
        },
        contrasena: {
            type: String,
            required: [true, 'Falta la contraseña']
        },
        fechaNacimiento: {
            type: String,
            trim: true,
            default: ''
        },
        edadCalculada: {
            type: String,
            trim: true,
            default: ''
        },
        sexo: {
            type: String,
            trim: true,
            default: ''
        },
        imagenPerfil: {
            type: String,
            trim: true,
            default: 'avatar_default.png'
        },
        rol: {
            type: String,
            enum: {
                values: Object.values(ROLES),
                message: 'Rol no válido'
            },
            default: ROLES.DIRECTOR
        },
        escuela: {
            type: String,
            trim: true,
            default: null
        },
        activo: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Usuario', usuarioSchema, 'usuarios');
