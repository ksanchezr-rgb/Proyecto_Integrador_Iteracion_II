// cursos.routes.js: conecta las peticiones de cursos con su controlador.

const express = require('express');
const controlador = require('../controllers/cursos.controller');

const router = express.Router();

// Ruta para registrar un curso.
router.post('/', controlador.crear);

module.exports = router;