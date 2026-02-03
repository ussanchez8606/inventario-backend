const express = require('express');
const router = express.Router();

const llantaController = require('../controllers/llantaController');
const rolesPermitidos = require('../middlewares/rolMiddleware');



router.get('/',
    rolesPermitidos(['admin', 'operador']),
    llantaController.getAllLlantasController);
router.post('/',
    rolesPermitidos(['admin']),
    llantaController.postLlantaController);
router.put('/:id',
    rolesPermitidos(['admin']),
    llantaController.putLlantaController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    llantaController.deleteLlantaController);

router.post('/disponibilidad',
    rolesPermitidos(['admin', 'operador']),
    llantaController.getDisponibilidadLlantaController);

module.exports = router;

