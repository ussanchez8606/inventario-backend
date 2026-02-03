const almacenService = require('../services/almacenService');
const logger = require('../utils/logger');
//Obtener almacenes 
const getAllAlmacenesController = async (req, res) => {
    try {
        const almacen = await almacenService.getAllAlmacenes();
        res.json(almacen)
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener almacén', error: error.message});
    }
};

//Crear almacen
const postAlmacenController = async (req, res) =>{
    try {
        const newAlmacen = await almacenService.createAlmacen(req.body);
        logger.info(`Usuario ${req.usuario.email} creó el almacén:
            ID=${newAlmacen.id}`);
        res.status(201).json(newAlmacen);
    } catch (error) {
        logger.error(`Error al crear almacén por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear almacén', error: error.message});
    }
};

//Actualizar almacen
const putAlmacenController = async (req, res) =>{
    try {
        const id = req.params.id;
        const almacen = await almacenService.updateAlmacen(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el almacén con ID=${id}`);
        res.json(almacen);
    } catch (error) {
        logger.error(`Error al actualizar almacén ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar almacén', error: error.message});
    }
};

//Eliminar de forma logica un almacen
const deleteAlmacenController = async (req, res) =>{
    try {
        const id = req.params.id;
        await almacenService.deleteAlmacen(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó el almacén con ID=${id}`);
        res.json({message: 'Se ha eliminado el almacén correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar almacén ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar almacén', error: error.message});
    }
}

module.exports = {
getAllAlmacenesController,
postAlmacenController,
putAlmacenController,
deleteAlmacenController
};