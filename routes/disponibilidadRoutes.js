const express = require('express');
const router = express.Router();
const {postDisponibilidadLoteController} = require('../controllers/disponibilidadController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

router.post('/lote',
    rolesPermitidos(['admin', 'operador']),
    postDisponibilidadLoteController
);
module.exports = router;