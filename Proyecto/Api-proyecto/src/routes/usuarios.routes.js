const express = require('express');
const controlador = require('../controllers/usuarios.controller');
const autenticar = require('../middlewares/autenticar');
const permitir = require('../middlewares/permitir');
const { ROLES } = require('../config/roles');

const router = express.Router();

function administradorOPropio(req, res, next) {
  if (req.usuario.rol === ROLES.ADMINISTRADOR || String(req.usuario._id) === req.params.id) {
    return next();
  }

  res.status(403).json({ mensaje: 'No tiene permiso para realizar esta acción' });
}

router.get('/', autenticar, permitir('usuarios:gestionar'), controlador.listar);
router.get('/:id', autenticar, administradorOPropio, controlador.obtener);
router.post('/', controlador.crear);
router.put('/:id', autenticar, administradorOPropio, controlador.actualizar);
router.delete('/:id', autenticar, permitir('usuarios:gestionar'), controlador.eliminar);

module.exports = router;
