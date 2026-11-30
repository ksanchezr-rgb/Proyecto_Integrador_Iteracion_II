// carreras.routes.js: conecta las peticiones de carreras con su controlador.

const express = require('express');
const controlador = require('../controllers/carreras.controller');

const router = express.Router();

router.get('/', controlador.listar);
router.get('/:id', controlador.obtener);
router.post('/', controlador.crear);

module.exports = router;