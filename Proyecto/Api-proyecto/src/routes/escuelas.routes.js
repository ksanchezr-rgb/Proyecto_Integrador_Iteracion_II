// escuelas.routes.js: conecta las peticiones de escuelas con su controlador.

const express = require('express');
const controlador = require('../controllers/escuelas.controller');

const router = express.Router();

router.get('/', controlador.listar);
router.get('/:id', controlador.obtener);
router.post('/', controlador.crear);
router.put('/:id', controlador.actualizar);
router.delete('/:id', controlador.eliminar);

module.exports = router;