// cursos.routes.js: conecta las peticiones de cursos con su controlador.
const express = require('express');
const controlador = require('../controllers/cursos.controller');
const autenticar = require('../middlewares/autenticar');
const permitir = require('../middlewares/permitir');
const uploadCursos = require('../middlewares/uploadCursos');
const documentos = require('../services/documentosCursos');
const router = express.Router();
router.use(autenticar);
router.get('/', permitir('cursos:consultar'), controlador.listar);
router.get('/:id/documentos/:tipo', permitir('cursos:consultar'), documentos.descargar);
router.get('/:id', permitir('cursos:consultar'), controlador.obtener);
router.post('/', permitir('cursos:registrar'), uploadCursos, controlador.crear);
router.put('/:id', permitir('cursos:editar'), uploadCursos, controlador.actualizar);
router.delete('/:id', permitir('cursos:eliminar'), controlador.eliminar);
router.post('/:id/inactivar', permitir('cursos:aprobar'), controlador.desactivar);
module.exports = router;
