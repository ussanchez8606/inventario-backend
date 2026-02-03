const express = require('express');
const router = express.Router();
const almacenController = require('../controllers/almacenController');
const rolesPermitidos = require('../middlewares/rolMiddleware');



//Rutas para almacen
router.get('/',
    rolesPermitidos(['admin', 'operador']),
    almacenController.getAllAlmacenesController);
router.post('/',
    rolesPermitidos(['admin']),
    almacenController.postAlmacenController);
router.put('/:id',
    rolesPermitidos(['admin']),
    almacenController.putAlmacenController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    almacenController.deleteAlmacenController);

module.exports = router;

