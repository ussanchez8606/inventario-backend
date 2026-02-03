const categoriaService = require('../services/categoriaService');
const logger = require('../utils/logger');

//Obtener Categrías
const getAllCategoriasController = async (req, res) =>{
    try {
        const categoria = await categoriaService.getAllCategorias();
        res.json(categoria);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener categorías', error: error.message});
    }
};

//Crear Categoría
const postCategoriaController = async (req, res) =>{
    try {
        const newCategoria = await categoriaService.createCategoria(req.body);
        console.log("Body recibido en createCategoria:", req.body);
        logger.info(`Usuario ${req.usuario.email} creó la categoría:
            ID=${newCategoria.id}`);
            res.status(201).json(newCategoria);
    } catch (error) {
        logger.error(`Error al crear categoría por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear categoría', error: error.message});
    }
};

//Actualizar Categoría
const putCategoriaController = async (req, res) =>{
    try {
        const id = parseInt(req.params.id);
        const categoria = await categoriaService.updateCategoria(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó la categoría con ID=${id}`);
        res.json(categoria);
    } catch (error) {
        logger.error(`Error al actualizar categoría ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar categoría', error: error.message});
    }
};

//Eliminar categoría lógicamente
const deleteCategoriaController = async (req, res) =>{
    try {
        const id = req.params.id;
        await categoriaService.deleteCategoria(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó la categoría con ID=${id}`);
        res.json({message: 'Se ha eliminado la categoría correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar categoría ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar categoría', error: error.message});
        
    }
};

module.exports = {
    getAllCategoriasController,
    postCategoriaController,
    putCategoriaController,
    deleteCategoriaController
};

