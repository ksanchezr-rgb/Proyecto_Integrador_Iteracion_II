// eventos.routes.js: conecta /api/eventos con su controlador.

const express = require('express');
const controlador = require('../controllers/eventos.controller');

const router = express.Router();

router.get('/', controlador.suscribir);

module.exports = router;