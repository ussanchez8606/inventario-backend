const express = require('express');
const { getAlertasController, marcarAlertaComoLeida, marcarTodasComoLeidas } = require('../controllers/alertaController');

const router = express.Router();



router.get('/', getAlertasController);
router.patch('/:id/leida', marcarAlertaComoLeida);
router.patch('/marcar-todas', marcarTodasComoLeidas);

module.exports = router;