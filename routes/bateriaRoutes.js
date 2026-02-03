const express = require('express');
const router = express.Router();

const bateriaController = require('../controllers/bateriaController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

//Rutas
router.get('/',
    rolesPermitidos(['admin', 'operador']),
    bateriaController.getAllBateriasController);
router.post('/',
    rolesPermitidos(['admin']),
    bateriaController.postBateriaController);
router.put('/:id',
    rolesPermitidos(['admin']),
    bateriaController.putBateriaController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    bateriaController.deleteBateriaController);
router.post('/disponibilidad', 
    rolesPermitidos(['admin', 'operador']),
    bateriaController.getDisponibilidadBateriaController);

module.exports = router;