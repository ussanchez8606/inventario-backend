const express = require('express');
const router = express.Router();

const usuarioController = require('../controllers/usuarioController');
const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/rolMiddleware');

router.post(
    '/register',
    verificarToken,
    verificarRol(['admin']),
    usuarioController.postRegistroUsuarioController);
    
router.post('/login', usuarioController.postLoginUsuarioController);

module.exports = router;