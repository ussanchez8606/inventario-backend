const express = require('express');
const router = express.Router();

const movimientoController = require('../controllers/movimientoController');
const rolesPermitidos = require('../middlewares/rolMiddleware');


router.get('/',
    rolesPermitidos(['admin', 'operador']),
    movimientoController.getAllMovimientosController);
router.post('/',
    rolesPermitidos(['admin', 'operador']),
    movimientoController.postMovimientoController);
router.put('/:id',
    rolesPermitidos(['admin']),
    movimientoController.putMovimientoController);

module.exports = router;