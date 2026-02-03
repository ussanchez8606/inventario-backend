const express = require('express');
const router = express.Router();

const depositoController = require('../controllers/depositoController');
const rolesPermitidos = require('../middlewares/rolMiddleware');
//Rutas para deposito
router.get('/',
    rolesPermitidos(['admin', 'operador']),
    depositoController.getAllDepositosController);
router.post('/',
    rolesPermitidos(['admin']),
    depositoController.postDepositoController);
router.put('/:id',
    rolesPermitidos(['admin']),
    depositoController.putDepositoController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    depositoController.deleteDepositoController);

module.exports = router;