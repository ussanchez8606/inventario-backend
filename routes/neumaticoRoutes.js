const express = require('express');
const router = express.Router();

const neumaticoController = require('../controllers/neumaticoController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

router.get('/',
    rolesPermitidos(['admin', 'operador']),
    neumaticoController.getAllNeumaticosController);
router.post('/',
    rolesPermitidos(['admin']),
    neumaticoController.postNeumaticoController);
router.put('/:id',
    rolesPermitidos(['admin']),
    neumaticoController.putNeumaticoController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    neumaticoController.deleteNeumaticoController);

router.post('/disponibilidad', rolesPermitidos(['admin', 'operador']), neumaticoController.getDisponibilidadNeumaticoController);


module.exports = router;