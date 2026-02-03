const neumaticoService = require('../services/neumaticoService');
const logger = require('../utils/logger');
//Obtener neumáticos
const getAllNeumaticosController = async (req, res) =>{
    try {
        const neumatico = await neumaticoService.getAllNeumaticos(req.query);
        res.json(neumatico);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener neumáticos', error: error.message});
    }
};

//Crear neumático
const postNeumaticoController = async (req, res) => {
    try {
        const neumatico = await neumaticoService.createNeumatico(req.body);
        logger.info(`Usuario ${req.usuario.email} creó neumático:
        ID=${neumatico.id_producto}`);
        res.status(201).json(neumatico);
    } catch (error) {
        logger.error(`Error al crear neumático por Usuario ${req.usuario.email}: ${error.message}`);
        if(error.message === 'Ya existe un neumático con ese id_producto'){
            return res.status(409).json({message: error.message});
        }
        res.status(500).json({message: 'Error al intentar crear neumáticos', error: error.message});
    }
};

//Actualizar neumático
const putNeumaticoController = async (req, res) => {
    try {
        const id = req.params.id;
        const neumatico = await neumaticoService.updateNeumatico(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el neumático con ID=${id}`);
        res.json(neumatico);
    } catch (error) {
        logger.error(`Error al actualizar neumático ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar neumáticos', error: error.message});
    }
};

//Eliminar neumático
const deleteNeumaticoController = async (req, res) =>{
    try {
        const id = req.params.id;
        const result = await neumaticoService.deleteNeumatico(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó el neumático con ID=${id}`);
        res.json(result);
    } catch (error) {
        logger.error(`Error al eliminar neumático ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar neumáticos', error: error.message});
    }
};

const getDisponibilidadNeumaticoController = async (req, res) => {
  try {
    const resultado = await neumaticoService.buscarDisponibilidadNeumatico(req.body);
    res.json(resultado);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = {
    getAllNeumaticosController,
    postNeumaticoController,
    putNeumaticoController,
    deleteNeumaticoController,
    getDisponibilidadNeumaticoController
};