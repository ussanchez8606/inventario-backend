const express = require('express');
const router = express.Router();
const {getResumenController} = require('../controllers/resumenInventarioController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

router.get('/resumen',
    rolesPermitidos(['admin', 'operador']),
    getResumenController
);
module.exports = router;