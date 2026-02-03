const express = require('express');
const router = express.Router();

const stockController = require('../controllers/stockController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

router.get('/',
    rolesPermitidos(['admin', 'operador']),
    stockController.getAllStocksController);
router.post('/',
    rolesPermitidos(['admin']),
    stockController.postStockController);
router.put('/:id',
    rolesPermitidos(['admin']),
    stockController.putStockController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    stockController.deleteStockController);

module.exports = router;