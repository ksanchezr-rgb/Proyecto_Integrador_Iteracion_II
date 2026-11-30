// metodologias.routes.js: conecta las peticiones de metodologías con su controlador.

const express = require('express');
const controlador = require('../controllers/metodologias.controller');

const router = express.Router();

router.post('/', controlador.crear);

module.exports = router;