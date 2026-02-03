const express = require('express');
const router = express.Router();

const categoriaController = require('../controllers/categoriaController');
const rolesPermitidos = require('../middlewares/rolMiddleware');

//Rutas para catagoría
router.get('/',
    rolesPermitidos(['admin', 'operador']),
    categoriaController.getAllCategoriasController
);
router.post('/',
    rolesPermitidos(['admin']),
    categoriaController.postCategoriaController
);
router.put('/:id',
    rolesPermitidos(['admin']),
    categoriaController.putCategoriaController
);
router.delete('/:id',
    rolesPermitidos(['admin']),
    categoriaController.deleteCategoriaController
);
module.exports = router;


