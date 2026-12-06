// cursos.routes.js: conecta las peticiones de cursos con su controlador.
const express = require('express');
const controlador = require('../controllers/cursos.controller');
const autenticar = require('../middlewares/autenticar');
const permitir = require('../middlewares/permitir');
const router = express.Router();
router.use(autenticar);
router.get('/', permitir('cursos:consultar'), controlador.listar);
router.get('/:id', permitir('cursos:consultar'), controlador.obtener);
router.post('/', permitir('cursos:registrar'), controlador.crear);
router.put('/:id', permitir('cursos:editar'), controlador.actualizar);
router.delete('/:id', permitir('cursos:eliminar'), controlador.eliminar);
router.post('/:id/inactivar', permitir('cursos:aprobar'), controlador.desactivar);
module.exports = router;
