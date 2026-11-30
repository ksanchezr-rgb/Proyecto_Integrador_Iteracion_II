// certificaciones.routes.js: conecta las peticiones de certificaciones con su controlador.

const express = require('express');
const controlador = require('../controllers/certificaciones.controller');
const router = express.Router();

router.post('/', controlador.crear);

module.exports = router;