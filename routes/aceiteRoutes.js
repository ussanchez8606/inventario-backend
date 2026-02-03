const express = require('express');
const router = express.Router();

const aceiteController = require('../controllers/aceiteController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

//Rutas para aceite
router.get('/',
    rolesPermitidos(['admin', 'operador']),
    aceiteController.getAllAceitesController);
router.post('/',
    rolesPermitidos(['admin']),
    aceiteController.postAceiteController);
router.put('/:id',
    rolesPermitidos(['admin']),
    aceiteController.putAceiteController);
router.delete('/:id',
    rolesPermitidos(['admin']),
    aceiteController.deleteAceiteController);

router.post('/disponibilidad',
    rolesPermitidos(['admin', 'operador']),
    aceiteController.getDisponibilidadAceiteController);

module.exports = router;