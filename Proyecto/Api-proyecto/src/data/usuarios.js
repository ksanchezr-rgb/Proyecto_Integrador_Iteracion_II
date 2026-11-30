// usuarios.js: almacena temporalmente los usuarios registrados.
const crypto = require('crypto');
const { crearHash } = require('../utils/contrasenas');
const { ROLES } = require('../config/roles');
const usuarios = [
  {
    _id: crypto.randomUUID(),
    nombre: 'Administrador',
    correo: 'admin@ucenfotec.ac.cr',
    contrasena: crearHash('Admin123'),
    rol: ROLES.ADMINISTRADOR,
    escuela: null
  },
  {
    _id: crypto.randomUUID(),
    nombre: 'Director de Escuela',
    correo: 'director@ucenfotec.ac.cr',
    contrasena: crearHash('Director123'),
    rol: ROLES.DIRECTOR,
    escuela: 'SOF'
  },
  {
    _id: crypto.randomUUID(),
    nombre: 'Desarrollo Curricular',
    correo: 'curricular@ucenfotec.ac.cr',
    contrasena: crearHash('Curricular123'),
    rol: ROLES.DESARROLLO,
    escuela: null
  },
  {
    _id: crypto.randomUUID(),
    nombre: 'Rectoría',
    correo: 'rectoria@ucenfotec.ac.cr',
    contrasena: crearHash('Rectoria123'),
    rol: ROLES.RECTORIA,
    escuela: null
  },
  {
    _id: crypto.randomUUID(),
    nombre: 'Vicerrectoría',
    correo: 'vicerrectoria@ucenfotec.ac.cr',
    contrasena: crearHash('Vicerrectoria123'),
    rol: ROLES.VICERRECTORIA,
    escuela: null
  }
];

module.exports = usuarios;

