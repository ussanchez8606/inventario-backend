
const aceiteService =  require('../services/aceiteService');
const logger = require('../utils/logger');

//Obtener todos los aceites
const getAllAceitesController = async (req, res) => {
    try {
        const aceite = await aceiteService.getAllAceites(req.query);
        res.json(aceite);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener aceites', error: error.message});
    }
};

//Crear aceite
const postAceiteController = async (req, res)=> {
    try {
        const aceite = await aceiteService.createAceite(req.body);
        logger.info(`Usuario ${req.usuario.email} creó aceite:
        ID=${aceite.id_producto}`);
        res.status(201).json(aceite);
    } catch (error) {
        logger.error(`Error al crear aceite por Usuario ${req.usuario.email}: ${error.message}`);
        if (error.message === 'Ya existe un aceite con ese id_producto') {
            return res.status(409).json({ message: error.message });
        }
        res.status(500).json({ message: 'Error al intentar crear aceite', error: error.message });
    }
    
};

//Actualizar aceite
const putAceiteController = async (req, res) => {
    try {
        const id = req.params.id;
        const aceite = await aceiteService.updateAceite(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el aceite con ID=${id}`);
        res.json(aceite);
    } catch (error) {
        logger.error(`Error al actualizar aceite ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar aceite', error: error.message});
    }
};

//Eliminar aceite deforma lógica
const deleteAceiteController = async (req, res) => {
    try {
        const id = req.params.id;
        await aceiteService.deleteAceite(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó el aceite con ID=${id}`);
        res.json({message: 'Aceite eliminado correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar aceite ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar aceite', error: error.message});
    }
};
const getDisponibilidadAceiteController = async (req, res)=> {
    try {
        const resultado = await aceiteService.buscarDisponibilidadAceite(req.body);
        res.json(resultado);
    } catch (error) {
        res.status(404).json({message: error.message});
    }
    
};
module.exports = {
    getAllAceitesController,
    postAceiteController,
    putAceiteController,
    deleteAceiteController,
    getDisponibilidadAceiteController
};