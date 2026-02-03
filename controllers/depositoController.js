const { Model } = require('sequelize');
const depositoService = require('../services/depositoService');
const logger = require('../utils/logger');
//Obtener todos los depositos
const getAllDepositosController = async (req, res) =>{
    try {
        const deposito = await depositoService.getAllDepositos(
           );
        res.json(deposito);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtner depositos', error: error.message});
    }
};

//Crear almacen
const postDepositoController = async (req, res) =>{
    try {
        const deposito  = await depositoService.createDeposito(req.body);
        logger.info(`Usuario ${req.usuario.email} creó depósito:
        ID=${deposito.id}`);
        res.status(201).json(deposito);
    } catch (error) {
        logger.error(`Error al crear depósito por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear deposito', error: error.message});
    }
};

//Actualizar Deposito
const putDepositoController = async (req, res) =>{
    try {
        const id = parseInt(req.params.id);
        const deposito = await depositoService.updateDeposito(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el depósito con ID=${id}`);
        res.json(deposito);
    } catch (error) {
        logger.error(`Error al actualizar depósito ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar deposito', error: error.message});
    }
};

//Eliminar un deposito de forma lógica
const deleteDepositoController = async (req, res) =>{
    try {
        const id = req.params.id;
        await depositoService.deleteDeposito(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó el depósito con ID=${id}`);
        res.json({message: 'Se ha eliminado el deposito correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar depósito ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar depósito', error: error.message});
    }
};


module.exports = {
    getAllDepositosController,
    postDepositoController,
    putDepositoController,
    deleteDepositoController
}
