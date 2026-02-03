const Llanta = require('../models/llanta');
const llantaService = require('../services/llantaService');
const logger = require('../utils/logger');
//Obtener llantas
const getAllLlantasController = async (req, res) =>{
    try {
        const llanta = await llantaService.getAllLlantas(req.query);
        res.json(llanta);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener llantas', error: error.message});
    }
};

//Crear llanta
const postLlantaController = async (req, res) =>{
    try {
        const llanta = await llantaService.createLlanta(req.body);
        logger.info(`Usuario ${req.usuario.email} creó llanta:
        ID=${llanta.id_producto}`);
        res.status(201).json(llanta);
    } catch (error) {
        logger.error(`Error al crear llanta por Usuario ${req.usuario.email}: ${error.message}`);
        if(error.message === 'Ya existe una llanta con ese id_producto'){
            return res.status(409).json({message: error.message});
        }
        res.status(500).json({message: 'Error al intentar crear llanta', error: error.message});
    }
};

//Actualizar llanta
const putLlantaController = async (req, res) =>{
    try {
        const id = req.params.id;
        const llanta = await llantaService.updateLlanta(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el llanta con ID=${id}`);
        res.json(llanta);
    } catch (error) {
        logger.error(`Error al actualizar llanta ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar llanta', error: error.message});
    }
};

//Eliminar llanta
const deleteLlantaController = async (req, res) =>{
    try {
        const id = req.params.id;
        await llantaService.deleteLlanta(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó la llanta con ID=${id}`);
        res.json({message: 'Llanta eliminada correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar llanta ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar llanta', error: error.message});
    }
};

const getDisponibilidadLlantaController = async (req, res) =>{
    try {
        const resultado = await llantaService.buscarDisponibilidadLlanta(req.body);
       
        res.json(resultado)
    } catch (error) {
        
        res.status(404).json({ message: error.message });
    }
}

module.exports = {
  getAllLlantasController,
  postLlantaController,
  putLlantaController,
  deleteLlantaController,
  getDisponibilidadLlantaController
    };