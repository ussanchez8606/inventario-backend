const express = require('express');
const router = express.Router();

const vehiculoController = require('../controllers/vehiculoController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

router.get('/',
    rolesPermitidos(['admin', 'operador']),
    vehiculoController.getAllVehiculosController);
router.post('/',
    rolesPermitidos(['admin']),
    vehiculoController.postVehiculoController);
router.put('/:id',
    rolesPermitidos(['admin']),
    vehiculoController.putVehiculoController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    vehiculoController.deleteVehiculoController);

router.post('/disponibilidad',
    rolesPermitidos(['admin', 'operador']),
    vehiculoController.getDisponibilidadVehiculoController
);

module.exports = router;