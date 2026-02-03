const bateriaService = require('../services/bateriaService');
const logger = require('../utils/logger');
//Obtener las batarias
const getAllBateriasController = async (req, res) => {
    try {
        const bateria = await bateriaService.getAllBaterias(req.query);
        res.json(bateria);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener baterías', error: error.message});
    }
};

//Crear baterías
const postBateriaController = async (req, res) =>{
    try {
        const bateria = await bateriaService.createBateria(req.body);
        logger.info(`Usuario ${req.usuario.email} creó batería:
        ID=${bateria.id_producto}`);
        res.status(201).json(bateria);
    } catch (error) {
        logger.error(`Error al crear batería por Usuario ${req.usuario.email}: ${error.message}`);
        if(error.message === 'Ya existe una batería con ese id_producto'){
            return res.status(409).json({message: error.message});
        }
        res.status(500).json({message: 'Error al intentar crear batería', error: error.message});
    }
};

//Actualizar batería
const putBateriaController = async (req, res) => {
    try {
        const id = req.params.id;
        const bateria  = await bateriaService.updateBateria(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el batería con ID=${id}`);
        res.json(bateria);
    } catch (error) {
        logger.error(`Error al actualizar batería ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar batería', error: error.message});
    }
};

//Eliminar batería
const deleteBateriaController = async (req, res) =>{
    try {
        const id = req.params.id;
        await bateriaService.deleteBateria(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó la batería con ID=${id}`);
        res.json({message: 'Batería eliminada correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar batería ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar batería', error: error.message});
    }
};

const getDisponibilidadBateriaController = async (req, res) =>{
    try {
        const resultado = await bateriaService.buscarDisponibilidadBateria(req.body);
        res.json(resultado);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

module.exports = {
    getAllBateriasController,
    postBateriaController,
    putBateriaController,
    deleteBateriaController,
    getDisponibilidadBateriaController
}