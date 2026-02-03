const express = require('express');
const router = express.Router();

const productoController = require('../controllers/productoController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

router.get('/',
    rolesPermitidos(['admin', 'operador']),    
    productoController.getAllProductosController);
router.post('/',
    rolesPermitidos(['admin']),
    productoController.postProductoController);
router.put('/:id',
    rolesPermitidos(['admin']),
    productoController.putProductoController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    productoController.deleteProductoController);

module.exports = router;