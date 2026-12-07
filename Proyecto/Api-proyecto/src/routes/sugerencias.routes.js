const express = require('express');
const controlador = require('../controllers/sugerencias.controller');
const autenticar = require('../middlewares/autenticar');
const permitir = require('../middlewares/permitir');

const router = express.Router();

router.post('/', autenticar, permitir('cursos:registrar'), controlador.sugerir);

module.exports = router;