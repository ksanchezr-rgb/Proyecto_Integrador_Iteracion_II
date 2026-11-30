const express = require('express');
const controlador = require('../controllers/sesion.controller');
const autenticar = require('../middlewares/autenticar');

const router = express.Router();

router.post('/', controlador.iniciar);
router.get('/', autenticar, controlador.actual);
router.delete('/', controlador.cerrar);

module.exports = router;
