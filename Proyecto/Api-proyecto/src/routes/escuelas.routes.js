// escuelas.routes.js: conecta las peticiones de escuelas con su controlador.

const express = require('express');
const controlador = require('../controllers/escuelas.controller');

const router = express.Router();

// Ruta para registrar una escuela.
router.post('/', controlador.crear);

module.exports = router;